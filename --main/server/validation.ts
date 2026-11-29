import { z } from 'zod';

const safeUrlSchema = z
  .string()
  .trim()
  .max(600)
  .refine((val) => {
    if (!val) return true;
    if (val.startsWith('/uploads/') || val.startsWith('/assets/')) return true;
    try {
      const parsed = new URL(val);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  }, 'Invalid URL scheme');

export const adminPasswordSchema = z.object({
  password: z.string().min(6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل').max(128),
});

export const leadCreateSchema = z.object({
  fullName: z.string().trim().min(2, 'الاسم الكامل مطلوب').max(120),
  age: z.coerce.number().int().min(14, 'العمر يجب أن يكون 14 سنة على الأقل').max(90),
  gender: z.string().trim().max(30).optional().default(''),
  currentWeightKg: z.coerce.number().min(30, 'الوزن غير صالح').max(300),
  heightCm: z.coerce.number().min(110, 'الطول غير صالح').max(250),
  mainGoal: z.string().trim().min(2, 'اختر الهدف الرئيسي').max(120),
  trainingExperience: z.string().trim().min(2, 'اختر مستوى الخبرة').max(120),
  selectedPackage: z.enum(['BASIC', 'PRO', 'VIP']),
  whatsappNumber: z
    .string()
    .trim()
    .min(8, 'رقم الواتساب مطلوب')
    .max(25)
    .refine((v) => v.replace(/\D/g, '').length >= 8, 'أدخل رقم واتساب صحيح'),
  notes: z.string().trim().max(1000).optional().default(''),
});

export const leadStatusUpdateSchema = z.object({
  status: z.enum(['new', 'contacted', 'converted', 'archived']),
  notes: z.string().trim().max(1000).optional(),
});

export const siteContentSchema = z.object({
  brandName: z.string().trim().min(1).max(100),
  coachTitle: z.string().trim().min(1).max(160),
  heroHeadlineEn: z.string().trim().min(1).max(200),
  heroHeadlineAr: z.string().trim().min(1).max(200),
  heroSubtextEn: z.string().trim().min(1).max(400),
  heroSubtextAr: z.string().trim().min(1).max(400),
  heroPrimaryCta: z.string().trim().min(1).max(60),
  heroSecondaryCta: z.string().trim().min(1).max(60),
  heroImageUrl: safeUrlSchema,
  packagesBannerTagline: z.string().trim().min(1).max(160),
  whatsappNumber: z.string().trim().min(6).max(30),
  socialInstagram: safeUrlSchema,
  socialTiktok: safeUrlSchema,
  socialYoutube: safeUrlSchema,
  socialFacebook: safeUrlSchema,
  seoTitle: z.string().trim().min(1).max(120),
  seoDescription: z.string().trim().min(1).max(260),
  sectionsEnabled: z.object({
    about: z.boolean(),
    whoICoach: z.boolean(),
    transformations: z.boolean(),
    process: z.boolean(),
    packages: z.boolean(),
    whyChoose: z.boolean(),
    quiz: z.boolean(),
    testimonials: z.boolean(),
    futurePortal: z.boolean(),
    faq: z.boolean(),
    contact: z.boolean(),
  }),
});

export const aboutProfileSchema = z.object({
  fullName: z.string().trim().max(120),
  professionalTitle: z.string().trim().max(160),
  photoUrls: z.array(safeUrlSchema).max(12),
  biography: z.string().trim().max(3000),
  professionalBackground: z.string().trim().max(2000),
  coachingExperience: z.string().trim().max(2000),
  certifications: z.array(z.string().trim().min(1).max(200)).max(20),
  trainingPhilosophy: z.string().trim().max(2000),
  personalAchievements: z.array(z.string().trim().min(1).max(200)).max(20),
});

export const packageUpdateSchema = z.object({
  name: z.string().trim().min(1).max(60),
  durationDays: z.coerce.number().int().min(7).max(730),
  durationLabel: z.string().trim().min(1).max(40),
  priceEgp: z.coerce.number().int().min(0).max(500000),
  taglineAr: z.string().trim().max(200),
  isHighlighted: z.boolean(),
  isActive: z.boolean(),
  sortOrder: z.coerce.number().int().min(0).max(100),
  features: z.array(z.string().trim().min(1).max(200)).min(1).max(20),
  whatsappMessageTemplate: z.string().trim().min(5).max(500),
});

export const transformationSchema = z.object({
  clientName: z.string().trim().min(1).max(100),
  beforeImageUrl: safeUrlSchema.refine((v) => v.length > 0, 'صورة قبل مطلوبة'),
  afterImageUrl: safeUrlSchema.refine((v) => v.length > 0, 'صورة بعد مطلوبة'),
  startingWeight: z.string().trim().max(40).default(''),
  finalWeight: z.string().trim().max(40).default(''),
  durationLabel: z.string().trim().min(1).max(60),
  mainGoal: z.string().trim().min(1).max(100),
  story: z.string().trim().min(1).max(1200),
  testimonialQuote: z.string().trim().max(600).default(''),
  sortOrder: z.coerce.number().int().min(0).max(1000).optional().default(1),
  isPublished: z.boolean().optional().default(true),
});

export const testimonialSchema = z.object({
  clientName: z.string().trim().min(1).max(100),
  clientImageUrl: safeUrlSchema.default(''),
  reviewText: z.string().trim().min(3).max(1000),
  rating: z.coerce.number().int().min(1).max(5).nullable().optional().default(null),
  sortOrder: z.coerce.number().int().min(0).max(1000).optional().default(1),
  isPublished: z.boolean().optional().default(true),
});

export const faqSchema = z.object({
  question: z.string().trim().min(3).max(300),
  answer: z.string().trim().min(3).max(2000),
  sortOrder: z.coerce.number().int().min(0).max(1000).optional().default(1),
  isPublished: z.boolean().optional().default(true),
});

export const reorderSchema = z.object({
  ids: z.array(z.string().trim().min(1)).min(1),
});

export const futureClientSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  whatsappNumber: z.string().trim().min(6).max(30),
  heightCm: z.coerce.number().min(100).max(250).nullable().optional().default(null),
  currentWeightKg: z.coerce.number().min(30).max(300).nullable().optional().default(null),
  fitnessGoal: z.string().trim().min(2).max(120),
  activePackageCode: z.enum(['BASIC', 'PRO', 'VIP']),
  subscriptionStart: z.string().trim().min(4).max(30),
  subscriptionEnd: z.string().trim().min(4).max(30),
  status: z.enum(['planned', 'active', 'paused', 'completed']).default('planned'),
});

export const futurePlanSchema = z.object({
  clientId: z.string().trim().nullable().optional().default(null),
  planType: z.enum(['workout', 'nutrition']),
  title: z.string().trim().min(2).max(160),
  summary: z.string().trim().min(2).max(1000),
  targetCalories: z.coerce.number().int().min(800).max(10000).nullable().optional().default(null),
  proteinGrams: z.coerce.number().int().min(20).max(600).nullable().optional().default(null),
  carbsGrams: z.coerce.number().int().min(0).max(1200).nullable().optional().default(null),
  fatsGrams: z.coerce.number().int().min(10).max(400).nullable().optional().default(null),
  scheduleJson: z.string().trim().max(4000).default('[]'),
});
