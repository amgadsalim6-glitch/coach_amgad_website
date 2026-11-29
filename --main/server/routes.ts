import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type Router } from 'express';
import multer from 'multer';
import { buildPackageWhatsAppMessage, buildWhatsAppUrl } from '../src/utils/whatsapp';
import {
  claimInitialAdminPassword,
  getAdminAuthStatus,
  issueAdminToken,
  requireAdminAuth,
  verifyAdminPassword,
} from './auth';
import {
  createFaq,
  createFutureClient,
  createFuturePlan,
  createLead,
  createTestimonial,
  createTransformation,
  deleteFaq,
  deleteFutureClient,
  deleteFuturePlan,
  deleteLead,
  deleteTestimonial,
  deleteTransformation,
  getAboutProfile,
  getSiteContent,
  getUploadDir,
  listFaqs,
  listFutureClients,
  listFuturePlans,
  listLeads,
  listPackages,
  listTestimonials,
  listTransformations,
  reorderTable,
  saveAboutProfile,
  saveSiteContent,
  updateFaq,
  updateLeadStatus,
  updatePackage,
  updateTestimonial,
  updateTransformation,
} from './db';
import {
  aboutProfileSchema,
  adminPasswordSchema,
  faqSchema,
  futureClientSchema,
  futurePlanSchema,
  leadCreateSchema,
  leadStatusUpdateSchema,
  packageUpdateSchema,
  reorderSchema,
  siteContentSchema,
  testimonialSchema,
  transformationSchema,
} from './validation';

const ALLOWED_IMAGE_MIME_TO_EXT: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

const uploadMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_IMAGE_MIME_TO_EXT[file.mimetype]) {
      cb(null, true);
    } else {
      cb(new Error('يُسمح فقط برفع صور بصيغة JPG أو PNG أو WebP'));
    }
  },
});

export function createApiRouter(): Router {
  const router = express.Router();

  // Public bootstrap endpoint
  router.get('/public/bootstrap', (_req, res) => {
    res.json({
      siteContent: getSiteContent(),
      aboutProfile: getAboutProfile(),
      packages: listPackages(true),
      transformations: listTransformations(true),
      testimonials: listTestimonials(true),
      faqs: listFaqs(true),
    });
  });

  // Public lead submission endpoint
  router.post('/leads', (req, res) => {
    const parsed = leadCreateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'بيانات النموذج غير مكتملة',
        issues: parsed.error.issues,
      });
      return;
    }

    const lead = createLead({
      fullName: parsed.data.fullName,
      age: parsed.data.age,
      gender: parsed.data.gender,
      currentWeightKg: parsed.data.currentWeightKg,
      heightCm: parsed.data.heightCm,
      mainGoal: parsed.data.mainGoal,
      trainingExperience: parsed.data.trainingExperience,
      selectedPackage: parsed.data.selectedPackage,
      whatsappNumber: parsed.data.whatsappNumber,
      notes: parsed.data.notes,
    });

    const site = getSiteContent();
    const matchedPkg = listPackages(false).find((p) => p.code === lead.selectedPackage);
    const msg = buildPackageWhatsAppMessage(matchedPkg ?? lead.selectedPackage, {
      fullName: lead.fullName,
      mainGoal: lead.mainGoal,
    });
    const whatsappFollowUpUrl = buildWhatsAppUrl(site.whatsappNumber, msg);

    res.status(201).json({
      lead,
      whatsappFollowUpUrl,
    });
  });

  // Admin auth status & login/setup
  router.get('/admin/auth/status', (_req, res) => {
    res.json(getAdminAuthStatus());
  });

  router.post('/admin/auth/setup', (req, res) => {
    const status = getAdminAuthStatus();
    if (!status.setupRequired) {
      res.status(409).json({ error: 'تم إعداد كلمة المرور مسبقاً.' });
      return;
    }

    const parsed = adminPasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'كلمة مرور غير صالحة' });
      return;
    }

    const claimed = claimInitialAdminPassword(parsed.data.password);
    if (!claimed.ok) {
      res.status(409).json({ error: claimed.error || 'تعذر إعداد كلمة المرور' });
      return;
    }

    const token = issueAdminToken();
    res.status(201).json({ token });
  });

  router.post('/admin/auth/login', (req, res) => {
    const status = getAdminAuthStatus();
    if (status.setupRequired) {
      res.status(400).json({ error: 'يرجى إنشاء كلمة مرور الإدارة أولاً.' });
      return;
    }

    const parsed = adminPasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'أدخل كلمة مرور صالحة.' });
      return;
    }

    if (!verifyAdminPassword(parsed.data.password)) {
      res.status(401).json({ error: 'كلمة المرور غير صحيحة.' });
      return;
    }

    const token = issueAdminToken();
    res.json({ token });
  });

  // Protected Admin routes
  router.get('/admin/dashboard', requireAdminAuth, (_req, res) => {
    res.json({
      siteContent: getSiteContent(),
      aboutProfile: getAboutProfile(),
      packages: listPackages(false),
      transformations: listTransformations(false),
      testimonials: listTestimonials(false),
      faqs: listFaqs(false),
      leads: listLeads(),
      futureClients: listFutureClients(),
      futurePlans: listFuturePlans(),
    });
  });

  router.put('/admin/site-content', requireAdminAuth, (req, res) => {
    const parsed = siteContentSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' });
      return;
    }
    const updated = saveSiteContent(parsed.data);
    res.json({ siteContent: updated });
  });

  router.put('/admin/about', requireAdminAuth, (req, res) => {
    const parsed = aboutProfileSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' });
      return;
    }
    const updated = saveAboutProfile(parsed.data);
    res.json({ aboutProfile: updated });
  });

  router.put('/admin/packages/:id', requireAdminAuth, (req, res) => {
    const parsed = packageUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات الباقة غير صالحة' });
      return;
    }
    const updated = updatePackage(String(req.params.id), parsed.data);
    if (!updated) {
      res.status(404).json({ error: 'الباقة غير موجودة' });
      return;
    }
    res.json({ pkg: updated });
  });

  router.post('/admin/packages/reorder', requireAdminAuth, (req, res) => {
    const parsed = reorderSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'قائمة الترتيب غير صالحة' });
      return;
    }
    reorderTable('packages', parsed.data.ids);
    res.json({ packages: listPackages(false) });
  });

  // Transformations CRUD
  router.post('/admin/transformations', requireAdminAuth, (req, res) => {
    const parsed = transformationSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات التحول غير صالحة' });
      return;
    }
    const created = createTransformation({
      clientName: parsed.data.clientName,
      beforeImageUrl: parsed.data.beforeImageUrl,
      afterImageUrl: parsed.data.afterImageUrl,
      startingWeight: parsed.data.startingWeight,
      finalWeight: parsed.data.finalWeight,
      durationLabel: parsed.data.durationLabel,
      mainGoal: parsed.data.mainGoal,
      story: parsed.data.story,
      testimonialQuote: parsed.data.testimonialQuote,
      isPublished: parsed.data.isPublished,
    });
    res.status(201).json({ transformation: created });
  });

  router.put('/admin/transformations/:id', requireAdminAuth, (req, res) => {
    const parsed = transformationSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات التحول غير صالحة' });
      return;
    }
    const updated = updateTransformation(String(req.params.id), parsed.data);
    if (!updated) {
      res.status(404).json({ error: 'العنصر غير موجود' });
      return;
    }
    res.json({ transformation: updated });
  });

  router.delete('/admin/transformations/:id', requireAdminAuth, (req, res) => {
    const deleted = deleteTransformation(String(req.params.id));
    if (!deleted) {
      res.status(404).json({ error: 'العنصر غير موجود' });
      return;
    }
    res.json({ deleted: true });
  });

  router.post('/admin/transformations/reorder', requireAdminAuth, (req, res) => {
    const parsed = reorderSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'قائمة الترتيب غير صالحة' });
      return;
    }
    reorderTable('transformations', parsed.data.ids);
    res.json({ transformations: listTransformations(false) });
  });

  // Testimonials CRUD
  router.post('/admin/testimonials', requireAdminAuth, (req, res) => {
    const parsed = testimonialSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات التقييم غير صالحة' });
      return;
    }
    const created = createTestimonial({
      clientName: parsed.data.clientName,
      clientImageUrl: parsed.data.clientImageUrl,
      reviewText: parsed.data.reviewText,
      rating: parsed.data.rating,
      isPublished: parsed.data.isPublished,
    });
    res.status(201).json({ testimonial: created });
  });

  router.put('/admin/testimonials/:id', requireAdminAuth, (req, res) => {
    const parsed = testimonialSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات التقييم غير صالحة' });
      return;
    }
    const updated = updateTestimonial(String(req.params.id), parsed.data);
    if (!updated) {
      res.status(404).json({ error: 'العنصر غير موجود' });
      return;
    }
    res.json({ testimonial: updated });
  });

  router.delete('/admin/testimonials/:id', requireAdminAuth, (req, res) => {
    const deleted = deleteTestimonial(String(req.params.id));
    if (!deleted) {
      res.status(404).json({ error: 'العنصر غير موجود' });
      return;
    }
    res.json({ deleted: true });
  });

  router.post('/admin/testimonials/reorder', requireAdminAuth, (req, res) => {
    const parsed = reorderSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'قائمة الترتيب غير صالحة' });
      return;
    }
    reorderTable('testimonials', parsed.data.ids);
    res.json({ testimonials: listTestimonials(false) });
  });

  // FAQ CRUD
  router.post('/admin/faqs', requireAdminAuth, (req, res) => {
    const parsed = faqSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات السؤال غير صالحة' });
      return;
    }
    const created = createFaq({
      question: parsed.data.question,
      answer: parsed.data.answer,
      isPublished: parsed.data.isPublished,
    });
    res.status(201).json({ faq: created });
  });

  router.put('/admin/faqs/:id', requireAdminAuth, (req, res) => {
    const parsed = faqSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات السؤال غير صالحة' });
      return;
    }
    const updated = updateFaq(String(req.params.id), parsed.data);
    if (!updated) {
      res.status(404).json({ error: 'السؤال غير موجود' });
      return;
    }
    res.json({ faq: updated });
  });

  router.delete('/admin/faqs/:id', requireAdminAuth, (req, res) => {
    const deleted = deleteFaq(String(req.params.id));
    if (!deleted) {
      res.status(404).json({ error: 'السؤال غير موجود' });
      return;
    }
    res.json({ deleted: true });
  });

  router.post('/admin/faqs/reorder', requireAdminAuth, (req, res) => {
    const parsed = reorderSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'قائمة الترتيب غير صالحة' });
      return;
    }
    reorderTable('faqs', parsed.data.ids);
    res.json({ faqs: listFaqs(false) });
  });

  // Leads management
  router.patch('/admin/leads/:id', requireAdminAuth, (req, res) => {
    const parsed = leadStatusUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'حالة الطلب غير صالحة' });
      return;
    }
    const updated = updateLeadStatus(String(req.params.id), parsed.data.status, parsed.data.notes);
    if (!updated) {
      res.status(404).json({ error: 'الطلب غير موجود' });
      return;
    }
    res.json({ lead: updated });
  });

  router.delete('/admin/leads/:id', requireAdminAuth, (req, res) => {
    const deleted = deleteLead(String(req.params.id));
    if (!deleted) {
      res.status(404).json({ error: 'الطلب غير موجود' });
      return;
    }
    res.json({ deleted: true });
  });

  // Future Phase 2 Client & Plan management (DB-backed)
  router.post('/admin/future/clients', requireAdminAuth, (req, res) => {
    const parsed = futureClientSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات المتدرب غير صالحة' });
      return;
    }
    const client = createFutureClient({
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      whatsappNumber: parsed.data.whatsappNumber,
      heightCm: parsed.data.heightCm,
      currentWeightKg: parsed.data.currentWeightKg,
      fitnessGoal: parsed.data.fitnessGoal,
      activePackageCode: parsed.data.activePackageCode,
      subscriptionStart: parsed.data.subscriptionStart,
      subscriptionEnd: parsed.data.subscriptionEnd,
      status: parsed.data.status,
    });
    res.status(201).json({ client });
  });

  router.delete('/admin/future/clients/:id', requireAdminAuth, (req, res) => {
    const deleted = deleteFutureClient(String(req.params.id));
    if (!deleted) {
      res.status(404).json({ error: 'المتدرب غير موجود' });
      return;
    }
    res.json({ deleted: true });
  });

  router.post('/admin/future/plans', requireAdminAuth, (req, res) => {
    const parsed = futurePlanSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات الخطة غير صالحة' });
      return;
    }
    const plan = createFuturePlan({
      clientId: parsed.data.clientId,
      planType: parsed.data.planType,
      title: parsed.data.title,
      summary: parsed.data.summary,
      targetCalories: parsed.data.targetCalories,
      proteinGrams: parsed.data.proteinGrams,
      carbsGrams: parsed.data.carbsGrams,
      fatsGrams: parsed.data.fatsGrams,
      scheduleJson: parsed.data.scheduleJson,
    });
    res.status(201).json({ plan });
  });

  router.delete('/admin/future/plans/:id', requireAdminAuth, (req, res) => {
    const deleted = deleteFuturePlan(String(req.params.id));
    if (!deleted) {
      res.status(404).json({ error: 'الخطة غير موجودة' });
      return;
    }
    res.json({ deleted: true });
  });

  // Secure image upload endpoint
  router.post(
    '/admin/upload',
    requireAdminAuth,
    (req, res, next) => {
      uploadMiddleware.single('image')(req, res, (err) => {
        if (err) {
          res.status(400).json({ error: err instanceof Error ? err.message : 'فشل رفع الصورة' });
          return;
        }
        next();
      });
    },
    (req, res) => {
      if (!req.file) {
        res.status(400).json({ error: 'لم يتم اختيار صورة للرفع' });
        return;
      }

      const ext = ALLOWED_IMAGE_MIME_TO_EXT[req.file.mimetype];
      if (!ext) {
        res.status(400).json({ error: 'صيغة الصورة غير مدعومة' });
        return;
      }

      const uploadDir = getUploadDir();
      const safeName = `${crypto.randomUUID()}${ext}`;
      const targetPath = path.resolve(uploadDir, safeName);

      if (!targetPath.startsWith(uploadDir + path.sep)) {
        res.status(400).json({ error: 'مسار ملف غير صالح' });
        return;
      }

      fs.writeFileSync(targetPath, req.file.buffer);
      res.status(201).json({ url: `/uploads/${safeName}` });
    },
  );

  return router;
}
