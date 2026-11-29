import Database from 'better-sqlite3';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type {
  AboutProfile,
  CoachingPackage,
  FaqItem,
  FutureClientAccount,
  FuturePlanTemplate,
  LeadStatus,
  PackageCode,
  SiteContent,
  SubscriptionLead,
  TestimonialItem,
  TransformationItem,
} from '../src/types/coaching';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const UPLOAD_DIR = path.resolve(DATA_DIR, 'uploads');
const DB_PATH = path.resolve(DATA_DIR, 'coaching.db');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

export const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

export function getUploadDir(): string {
  return UPLOAD_DIR;
}

export function initDatabase(): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS admin_auth (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      password_hash TEXT NOT NULL,
      salt TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      content_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS about_profile (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      profile_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS packages (
      id TEXT PRIMARY KEY,
      code TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      duration_days INTEGER NOT NULL,
      duration_label TEXT NOT NULL,
      price_egp INTEGER NOT NULL,
      tagline_ar TEXT NOT NULL,
      is_highlighted INTEGER NOT NULL DEFAULT 0,
      is_active INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      features_json TEXT NOT NULL,
      whatsapp_message_template TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS transformations (
      id TEXT PRIMARY KEY,
      client_name TEXT NOT NULL,
      before_image_url TEXT NOT NULL,
      after_image_url TEXT NOT NULL,
      starting_weight TEXT NOT NULL DEFAULT '',
      final_weight TEXT NOT NULL DEFAULT '',
      duration_label TEXT NOT NULL,
      main_goal TEXT NOT NULL,
      story TEXT NOT NULL,
      testimonial_quote TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id TEXT PRIMARY KEY,
      client_name TEXT NOT NULL,
      client_image_url TEXT NOT NULL DEFAULT '',
      review_text TEXT NOT NULL,
      rating INTEGER,
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS faqs (
      id TEXT PRIMARY KEY,
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS leads (
      id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      age INTEGER NOT NULL,
      gender TEXT NOT NULL DEFAULT '',
      current_weight_kg REAL NOT NULL,
      height_cm REAL NOT NULL,
      main_goal TEXT NOT NULL,
      training_experience TEXT NOT NULL,
      selected_package TEXT NOT NULL,
      whatsapp_number TEXT NOT NULL,
      notes TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL
    );

    -- Phase 2 & 3 Future-Ready Tables (Client Portal, Workouts, Nutrition, Progress, Check-ins)
    CREATE TABLE IF NOT EXISTS clients (
      id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      whatsapp_number TEXT NOT NULL,
      password_hash TEXT NOT NULL DEFAULT '',
      height_cm REAL,
      current_weight_kg REAL,
      fitness_goal TEXT NOT NULL,
      active_package_code TEXT NOT NULL,
      subscription_start TEXT NOT NULL,
      subscription_end TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'planned',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS workout_plans (
      id TEXT PRIMARY KEY,
      client_id TEXT,
      title TEXT NOT NULL,
      summary TEXT NOT NULL,
      schedule_json TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS nutrition_plans (
      id TEXT PRIMARY KEY,
      client_id TEXT,
      title TEXT NOT NULL,
      summary TEXT NOT NULL,
      target_calories INTEGER,
      protein_grams INTEGER,
      carbs_grams INTEGER,
      fats_grams INTEGER,
      schedule_json TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS progress_records (
      id TEXT PRIMARY KEY,
      client_id TEXT NOT NULL,
      recorded_at TEXT NOT NULL,
      weight_kg REAL,
      body_fat_pct REAL,
      measurements_json TEXT NOT NULL DEFAULT '{}',
      photo_url TEXT NOT NULL DEFAULT '',
      FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS check_ins (
      id TEXT PRIMARY KEY,
      client_id TEXT NOT NULL,
      submitted_at TEXT NOT NULL,
      weight_kg REAL,
      adherence_score INTEGER,
      training_feedback TEXT NOT NULL DEFAULT '',
      nutrition_feedback TEXT NOT NULL DEFAULT '',
      coach_feedback TEXT NOT NULL DEFAULT '',
      FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE
    );
  `);

  seedInitialData();
}

const DEFAULT_SITE_CONTENT: SiteContent = {
  brandName: 'COACH PLATFORM',
  coachTitle: 'Personal Trainer & Online Fitness Coach',
  heroHeadlineEn: 'BUILD YOUR BODY. CHANGE YOUR MINDSET.',
  heroHeadlineAr: 'ابنِ جسمك. غيّر عقليتك.',
  heroSubtextEn:
    'Your goals need more than motivation. They need a structured plan, consistency, and the right coaching.',
  heroSubtextAr:
    'أهدافك تحتاج إلى أكثر من مجرد حماس مؤقت؛ تحتاج إلى خطة تدريبية وغذائية منظمة، استمرارية، وتوجيه احترافي مستمر.',
  heroPrimaryCta: 'ابدأ تحولك الآن',
  heroSecondaryCta: 'استكشف الباقات',
  heroImageUrl: '',
  packagesBannerTagline: 'MUSCLE GAIN • FAT LOSS • BODY RECOMPOSITION',
  whatsappNumber: '201000000000',
  socialInstagram: '',
  socialTiktok: '',
  socialYoutube: '',
  socialFacebook: '',
  seoTitle: 'منصة التدريب الشخصي والأونلاين كوتشينج | بناء الجسم وتغيير العقلية',
  seoDescription:
    'برامج تدريب وتغذية مخصصة، متابعة أسبوعية ويومية، وتحليل شامل للوصول لأفضل نسخة من جسمك مع باقات BASIC و PRO و VIP.',
  sectionsEnabled: {
    about: true,
    whoICoach: true,
    transformations: true,
    process: true,
    packages: true,
    whyChoose: true,
    quiz: true,
    testimonials: true,
    futurePortal: true,
    faq: true,
    contact: true,
  },
};

const DEFAULT_ABOUT_PROFILE: AboutProfile = {
  fullName: '',
  professionalTitle: 'مدرب شخصي وكوتش تدريب أونلاين',
  photoUrls: [],
  biography: '',
  professionalBackground: '',
  coachingExperience: '',
  certifications: [],
  trainingPhilosophy:
    'التدريب الحقيقي يجمع بين الأساس العلمي، التدرج الذكي في الأحمال، ونظام غذائي واقعي يناسب نمط حياتك دون حرمان عشوائي.',
  personalAchievements: [],
};

const DEFAULT_PACKAGES: CoachingPackage[] = [
  {
    id: 'pkg-basic',
    code: 'BASIC',
    name: 'BASIC',
    durationDays: 45,
    durationLabel: '45 DAYS',
    priceEgp: 1500,
    taglineAr: 'خطة واضحة لبداية قوية وتطبيق منظم',
    isHighlighted: false,
    isActive: true,
    sortOrder: 1,
    features: [
      'Personalized Workout Plan',
      'Customized Nutrition Plan',
      'Calories & Macros Calculation',
      'Supplement Guidance',
    ],
    whatsappMessageTemplate:
      "Hello Coach! I'm interested in the BASIC 45-day online coaching package. I'd like to know how to get started.",
  },
  {
    id: 'pkg-pro',
    code: 'PRO',
    name: 'PRO',
    durationDays: 90,
    durationLabel: '90 DAYS',
    priceEgp: 3000,
    taglineAr: 'الباقة الأكثر اختياراً للنتائج المستمرة والتعديلات الدورية',
    isHighlighted: true,
    isActive: true,
    sortOrder: 2,
    features: [
      'Everything in BASIC',
      'Weekly Check-ins',
      'Progress Tracking',
      'Workout & Nutrition Adjustments',
    ],
    whatsappMessageTemplate:
      "Hello Coach! I'm interested in the PRO 90-day online coaching package. I'd like to start my transformation.",
  },
  {
    id: 'pkg-vip',
    code: 'VIP',
    name: 'VIP',
    durationDays: 135,
    durationLabel: '135 DAYS',
    priceEgp: 4500,
    taglineAr: 'متابعة يومية ومراجعة تكنيك وتواصل مباشر مع المدرب',
    isHighlighted: false,
    isActive: true,
    sortOrder: 3,
    features: [
      'Everything in PRO',
      'Daily Check-ins',
      'Direct Coach Support',
      'Exercise Form Review',
      'Personalized Plan Updates',
    ],
    whatsappMessageTemplate:
      "Hello Coach! I'm interested in the VIP 135-day online coaching package. I'd like to know more about the VIP coaching experience.",
  },
];

const DEFAULT_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'كيف يعمل نظام الأونلاين كوتشينج؟',
    answer:
      'بعد اختيار الباقة وإرسال بياناتك، نبدأ بتقييم شامل لمستواك، جدولك اليومي، وأدوات التمرين المتاحة لديك، ثم تحصل على خطة تدريب وتغذية مخصصة بالكامل مع متابعة دورية حسب باقتك.',
    sortOrder: 1,
    isPublished: true,
  },
  {
    id: 'faq-2',
    question: 'كيف أختار الباقة المناسبة لي؟',
    answer:
      'يمكنك استخدام أداة "اكتشف باقتك المثالية" الموجودة في الموقع للحصول على توصية مبدئية بناءً على هدفك ومستوى المتابعة المطلوب، أو مقارنة باقات BASIC و PRO و VIP مباشرة.',
    sortOrder: 2,
    isPublished: true,
  },
  {
    id: 'faq-3',
    question: 'هل أحتاج إلى خبرة سابقة في الجيم؟',
    answer:
      'لا يشترط وجود خبرة سابقة. يتم تصميم البرنامج التدريبي بما يناسب مستواك الحالي سواء كنت مبتدئاً تماماً أو لديك خبرة وتبحث عن تطوير مستواك.',
    sortOrder: 3,
    isPublished: true,
  },
  {
    id: 'faq-4',
    question: 'هل سأحصل على برنامج تدريبي مخصص لحالتي؟',
    answer:
      'نعم، كل برنامج يُبنى بناءً على عدد أيام تدريبك المتاحة، مستواك البدني، إصاباتك أو قيودك الحركية إن وجدت، والأجهزة المتوفرة في مكان تمرينك.',
    sortOrder: 4,
    isPublished: true,
  },
  {
    id: 'faq-5',
    question: 'هل نظام التغذية مشمول في الباقات؟',
    answer:
      'نعم، جميع الباقات تشمل نظاماً غذائياً مخصصاً مع حساب دقيق للسعرات الحرارية والماكروز (البروتين، الكربوهيدرات، والدهون) وبدائل مرنة تناسب ذوقك وميزانيتك.',
    sortOrder: 5,
    isPublished: true,
  },
  {
    id: 'faq-6',
    question: 'كيف يتم نظام المتابعة الأسبوعية أو اليومية؟',
    answer:
      'في باقة PRO يتم مراجعة الوزن والقياسات والالتزام أسبوعياً وتحديث الخطة حسب التطور. وفي باقة VIP تكون المتابعة يومية مع مراجعة فيديوهات أداء التمارين لتصحيح التكنيك.',
    sortOrder: 6,
    isPublished: true,
  },
  {
    id: 'faq-7',
    question: 'هل يمكنني التواصل مع المدرب مباشرة؟',
    answer:
      'نعم، التواصل متاح عبر الواتساب للاستفسارات، وفي باقة VIP تحصل على دعم مباشر ومستمر مع المدرب لمراجعة الأداء والتحديثات الشخصية.',
    sortOrder: 7,
    isPublished: true,
  },
  {
    id: 'faq-8',
    question: 'كيف أشترك وأبدأ الآن؟',
    answer:
      'اختر الباقة المناسبة لك واضغط على زر الاشتراك عبر واتساب أو املأ نموذج الاشتراك في أسفل الصفحة، وسنتواصل معك لتأكيد التفاصيل وإرسال نموذج التقييم الأولي.',
    sortOrder: 8,
    isPublished: true,
  },
];

function seedInitialData(): void {
  const now = new Date().toISOString();

  const existingSite = db.prepare('SELECT id FROM site_settings WHERE id = 1').get();
  if (!existingSite) {
    db.prepare('INSERT INTO site_settings (id, content_json, updated_at) VALUES (1, ?, ?)').run(
      JSON.stringify(DEFAULT_SITE_CONTENT),
      now,
    );
  }

  const existingAbout = db.prepare('SELECT id FROM about_profile WHERE id = 1').get();
  if (!existingAbout) {
    db.prepare('INSERT INTO about_profile (id, profile_json, updated_at) VALUES (1, ?, ?)').run(
      JSON.stringify(DEFAULT_ABOUT_PROFILE),
      now,
    );
  }

  const pkgCount = db.prepare('SELECT COUNT(*) as cnt FROM packages').get() as { cnt: number };
  if (pkgCount.cnt === 0) {
    const insertPkg = db.prepare(`
      INSERT INTO packages (
        id, code, name, duration_days, duration_label, price_egp,
        tagline_ar, is_highlighted, is_active, sort_order, features_json, whatsapp_message_template
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const pkg of DEFAULT_PACKAGES) {
      insertPkg.run(
        pkg.id,
        pkg.code,
        pkg.name,
        pkg.durationDays,
        pkg.durationLabel,
        pkg.priceEgp,
        pkg.taglineAr,
        pkg.isHighlighted ? 1 : 0,
        pkg.isActive ? 1 : 0,
        pkg.sortOrder,
        JSON.stringify(pkg.features),
        pkg.whatsappMessageTemplate,
      );
    }
  }

  const faqCount = db.prepare('SELECT COUNT(*) as cnt FROM faqs').get() as { cnt: number };
  if (faqCount.cnt === 0) {
    const insertFaq = db.prepare(`
      INSERT INTO faqs (id, question, answer, sort_order, is_published)
      VALUES (?, ?, ?, ?, ?)
    `);
    for (const faq of DEFAULT_FAQS) {
      insertFaq.run(faq.id, faq.question, faq.answer, faq.sortOrder, faq.isPublished ? 1 : 0);
    }
  }
}

export function getSiteContent(): SiteContent {
  const row = db.prepare('SELECT content_json FROM site_settings WHERE id = 1').get() as
    | { content_json: string }
    | undefined;
  if (!row) return DEFAULT_SITE_CONTENT;
  const parsed = JSON.parse(row.content_json) as Partial<SiteContent>;
  return {
    ...DEFAULT_SITE_CONTENT,
    ...parsed,
    sectionsEnabled: {
      ...DEFAULT_SITE_CONTENT.sectionsEnabled,
      ...(parsed.sectionsEnabled ?? {}),
    },
  };
}

export function saveSiteContent(content: SiteContent): SiteContent {
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO site_settings (id, content_json, updated_at) VALUES (1, ?, ?)
     ON CONFLICT(id) DO UPDATE SET content_json = excluded.content_json, updated_at = excluded.updated_at`,
  ).run(JSON.stringify(content), now);
  return content;
}

export function getAboutProfile(): AboutProfile {
  const row = db.prepare('SELECT profile_json FROM about_profile WHERE id = 1').get() as
    | { profile_json: string }
    | undefined;
  if (!row) return DEFAULT_ABOUT_PROFILE;
  return { ...DEFAULT_ABOUT_PROFILE, ...(JSON.parse(row.profile_json) as Partial<AboutProfile>) };
}

export function saveAboutProfile(profile: AboutProfile): AboutProfile {
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO about_profile (id, profile_json, updated_at) VALUES (1, ?, ?)
     ON CONFLICT(id) DO UPDATE SET profile_json = excluded.profile_json, updated_at = excluded.updated_at`,
  ).run(JSON.stringify(profile), now);
  return profile;
}

export function listPackages(onlyActive = false): CoachingPackage[] {
  const sql = onlyActive
    ? 'SELECT * FROM packages WHERE is_active = 1 ORDER BY sort_order ASC'
    : 'SELECT * FROM packages ORDER BY sort_order ASC';
  const rows = db.prepare(sql).all() as Array<{
    id: string;
    code: PackageCode;
    name: string;
    duration_days: number;
    duration_label: string;
    price_egp: number;
    tagline_ar: string;
    is_highlighted: number;
    is_active: number;
    sort_order: number;
    features_json: string;
    whatsapp_message_template: string;
  }>;

  return rows.map((row) => ({
    id: row.id,
    code: row.code,
    name: row.name,
    durationDays: row.duration_days,
    durationLabel: row.duration_label,
    priceEgp: row.price_egp,
    taglineAr: row.tagline_ar,
    isHighlighted: Boolean(row.is_highlighted),
    isActive: Boolean(row.is_active),
    sortOrder: row.sort_order,
    features: JSON.parse(row.features_json) as string[],
    whatsappMessageTemplate: row.whatsapp_message_template,
  }));
}

export function updatePackage(
  id: string,
  payload: Omit<CoachingPackage, 'id' | 'code'>,
): CoachingPackage | null {
  const existing = db.prepare('SELECT id, code FROM packages WHERE id = ?').get(id) as
    | { id: string; code: PackageCode }
    | undefined;
  if (!existing) return null;

  db.prepare(`
    UPDATE packages SET
      name = ?, duration_days = ?, duration_label = ?, price_egp = ?,
      tagline_ar = ?, is_highlighted = ?, is_active = ?, sort_order = ?,
      features_json = ?, whatsapp_message_template = ?
    WHERE id = ?
  `).run(
    payload.name,
    payload.durationDays,
    payload.durationLabel,
    payload.priceEgp,
    payload.taglineAr,
    payload.isHighlighted ? 1 : 0,
    payload.isActive ? 1 : 0,
    payload.sortOrder,
    JSON.stringify(payload.features),
    payload.whatsappMessageTemplate,
    id,
  );

  return { id, code: existing.code, ...payload };
}

export function reorderTable(tableName: 'packages' | 'transformations' | 'testimonials' | 'faqs', ids: string[]): void {
  const stmt = db.prepare(`UPDATE ${tableName} SET sort_order = ? WHERE id = ?`);
  const tx = db.transaction((orderedIds: string[]) => {
    orderedIds.forEach((itemId, idx) => {
      stmt.run(idx + 1, itemId);
    });
  });
  tx(ids);
}

export function listTransformations(onlyPublished = false): TransformationItem[] {
  const sql = onlyPublished
    ? 'SELECT * FROM transformations WHERE is_published = 1 ORDER BY sort_order ASC, created_at DESC'
    : 'SELECT * FROM transformations ORDER BY sort_order ASC, created_at DESC';
  const rows = db.prepare(sql).all() as Array<{
    id: string;
    client_name: string;
    before_image_url: string;
    after_image_url: string;
    starting_weight: string;
    final_weight: string;
    duration_label: string;
    main_goal: string;
    story: string;
    testimonial_quote: string;
    sort_order: number;
    is_published: number;
  }>;

  return rows.map((r) => ({
    id: r.id,
    clientName: r.client_name,
    beforeImageUrl: r.before_image_url,
    afterImageUrl: r.after_image_url,
    startingWeight: r.starting_weight,
    finalWeight: r.final_weight,
    durationLabel: r.duration_label,
    mainGoal: r.main_goal,
    story: r.story,
    testimonialQuote: r.testimonial_quote,
    sortOrder: r.sort_order,
    isPublished: Boolean(r.is_published),
  }));
}

export function createTransformation(
  item: Omit<TransformationItem, 'id' | 'sortOrder'>,
): TransformationItem {
  const id = `tr-${crypto.randomUUID()}`;
  const countRow = db.prepare('SELECT COALESCE(MAX(sort_order), 0) as maxOrder FROM transformations').get() as {
    maxOrder: number;
  };
  const sortOrder = countRow.maxOrder + 1;
  db.prepare(`
    INSERT INTO transformations (
      id, client_name, before_image_url, after_image_url, starting_weight, final_weight,
      duration_label, main_goal, story, testimonial_quote, sort_order, is_published, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    item.clientName,
    item.beforeImageUrl,
    item.afterImageUrl,
    item.startingWeight,
    item.finalWeight,
    item.durationLabel,
    item.mainGoal,
    item.story,
    item.testimonialQuote,
    sortOrder,
    item.isPublished ? 1 : 0,
    new Date().toISOString(),
  );
  return { id, sortOrder, ...item };
}

export function updateTransformation(
  id: string,
  item: Omit<TransformationItem, 'id'>,
): TransformationItem | null {
  const existing = db.prepare('SELECT id FROM transformations WHERE id = ?').get(id);
  if (!existing) return null;
  db.prepare(`
    UPDATE transformations SET
      client_name = ?, before_image_url = ?, after_image_url = ?, starting_weight = ?, final_weight = ?,
      duration_label = ?, main_goal = ?, story = ?, testimonial_quote = ?, sort_order = ?, is_published = ?
    WHERE id = ?
  `).run(
    item.clientName,
    item.beforeImageUrl,
    item.afterImageUrl,
    item.startingWeight,
    item.finalWeight,
    item.durationLabel,
    item.mainGoal,
    item.story,
    item.testimonialQuote,
    item.sortOrder,
    item.isPublished ? 1 : 0,
    id,
  );
  return { id, ...item };
}

export function deleteTransformation(id: string): boolean {
  const res = db.prepare('DELETE FROM transformations WHERE id = ?').run(id);
  return res.changes > 0;
}

export function listTestimonials(onlyPublished = false): TestimonialItem[] {
  const sql = onlyPublished
    ? 'SELECT * FROM testimonials WHERE is_published = 1 ORDER BY sort_order ASC, created_at DESC'
    : 'SELECT * FROM testimonials ORDER BY sort_order ASC, created_at DESC';
  const rows = db.prepare(sql).all() as Array<{
    id: string;
    client_name: string;
    client_image_url: string;
    review_text: string;
    rating: number | null;
    sort_order: number;
    is_published: number;
  }>;
  return rows.map((r) => ({
    id: r.id,
    clientName: r.client_name,
    clientImageUrl: r.client_image_url,
    reviewText: r.review_text,
    rating: r.rating,
    sortOrder: r.sort_order,
    isPublished: Boolean(r.is_published),
  }));
}

export function createTestimonial(
  item: Omit<TestimonialItem, 'id' | 'sortOrder'>,
): TestimonialItem {
  const id = `tm-${crypto.randomUUID()}`;
  const countRow = db.prepare('SELECT COALESCE(MAX(sort_order), 0) as maxOrder FROM testimonials').get() as {
    maxOrder: number;
  };
  const sortOrder = countRow.maxOrder + 1;
  db.prepare(`
    INSERT INTO testimonials (id, client_name, client_image_url, review_text, rating, sort_order, is_published, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    item.clientName,
    item.clientImageUrl,
    item.reviewText,
    item.rating,
    sortOrder,
    item.isPublished ? 1 : 0,
    new Date().toISOString(),
  );
  return { id, sortOrder, ...item };
}

export function updateTestimonial(
  id: string,
  item: Omit<TestimonialItem, 'id'>,
): TestimonialItem | null {
  const existing = db.prepare('SELECT id FROM testimonials WHERE id = ?').get(id);
  if (!existing) return null;
  db.prepare(`
    UPDATE testimonials SET
      client_name = ?, client_image_url = ?, review_text = ?, rating = ?, sort_order = ?, is_published = ?
    WHERE id = ?
  `).run(
    item.clientName,
    item.clientImageUrl,
    item.reviewText,
    item.rating,
    item.sortOrder,
    item.isPublished ? 1 : 0,
    id,
  );
  return { id, ...item };
}

export function deleteTestimonial(id: string): boolean {
  const res = db.prepare('DELETE FROM testimonials WHERE id = ?').run(id);
  return res.changes > 0;
}

export function listFaqs(onlyPublished = false): FaqItem[] {
  const sql = onlyPublished
    ? 'SELECT * FROM faqs WHERE is_published = 1 ORDER BY sort_order ASC'
    : 'SELECT * FROM faqs ORDER BY sort_order ASC';
  const rows = db.prepare(sql).all() as Array<{
    id: string;
    question: string;
    answer: string;
    sort_order: number;
    is_published: number;
  }>;
  return rows.map((r) => ({
    id: r.id,
    question: r.question,
    answer: r.answer,
    sortOrder: r.sort_order,
    isPublished: Boolean(r.is_published),
  }));
}

export function createFaq(item: Omit<FaqItem, 'id' | 'sortOrder'>): FaqItem {
  const id = `faq-${crypto.randomUUID()}`;
  const countRow = db.prepare('SELECT COALESCE(MAX(sort_order), 0) as maxOrder FROM faqs').get() as {
    maxOrder: number;
  };
  const sortOrder = countRow.maxOrder + 1;
  db.prepare('INSERT INTO faqs (id, question, answer, sort_order, is_published) VALUES (?, ?, ?, ?, ?)').run(
    id,
    item.question,
    item.answer,
    sortOrder,
    item.isPublished ? 1 : 0,
  );
  return { id, sortOrder, ...item };
}

export function updateFaq(id: string, item: Omit<FaqItem, 'id'>): FaqItem | null {
  const existing = db.prepare('SELECT id FROM faqs WHERE id = ?').get(id);
  if (!existing) return null;
  db.prepare('UPDATE faqs SET question = ?, answer = ?, sort_order = ?, is_published = ? WHERE id = ?').run(
    item.question,
    item.answer,
    item.sortOrder,
    item.isPublished ? 1 : 0,
    id,
  );
  return { id, ...item };
}

export function deleteFaq(id: string): boolean {
  const res = db.prepare('DELETE FROM faqs WHERE id = ?').run(id);
  return res.changes > 0;
}

export function listLeads(): SubscriptionLead[] {
  const rows = db.prepare('SELECT * FROM leads ORDER BY created_at DESC').all() as Array<{
    id: string;
    full_name: string;
    age: number;
    gender: string;
    current_weight_kg: number;
    height_cm: number;
    main_goal: string;
    training_experience: string;
    selected_package: PackageCode;
    whatsapp_number: string;
    notes: string;
    status: LeadStatus;
    created_at: string;
  }>;
  return rows.map((r) => ({
    id: r.id,
    fullName: r.full_name,
    age: r.age,
    gender: r.gender,
    currentWeightKg: r.current_weight_kg,
    heightCm: r.height_cm,
    mainGoal: r.main_goal,
    trainingExperience: r.training_experience,
    selectedPackage: r.selected_package,
    whatsappNumber: r.whatsapp_number,
    notes: r.notes,
    status: r.status,
    createdAt: r.created_at,
  }));
}

export function createLead(
  lead: Omit<SubscriptionLead, 'id' | 'status' | 'createdAt'>,
): SubscriptionLead {
  const id = `lead-${crypto.randomUUID()}`;
  const createdAt = new Date().toISOString();
  const status: LeadStatus = 'new';
  db.prepare(`
    INSERT INTO leads (
      id, full_name, age, gender, current_weight_kg, height_cm,
      main_goal, training_experience, selected_package, whatsapp_number, notes, status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    lead.fullName,
    lead.age,
    lead.gender,
    lead.currentWeightKg,
    lead.heightCm,
    lead.mainGoal,
    lead.trainingExperience,
    lead.selectedPackage,
    lead.whatsappNumber,
    lead.notes,
    status,
    createdAt,
  );
  return { id, status, createdAt, ...lead };
}

export function updateLeadStatus(id: string, status: LeadStatus, notes?: string): SubscriptionLead | null {
  const existing = db.prepare('SELECT * FROM leads WHERE id = ?').get(id) as
    | { notes: string }
    | undefined;
  if (!existing) return null;
  const nextNotes = notes !== undefined ? notes : existing.notes;
  db.prepare('UPDATE leads SET status = ?, notes = ? WHERE id = ?').run(status, nextNotes, id);
  return listLeads().find((l) => l.id === id) ?? null;
}

export function deleteLead(id: string): boolean {
  const res = db.prepare('DELETE FROM leads WHERE id = ?').run(id);
  return res.changes > 0;
}

// Phase 2/3 Future-Ready Client & Plan Records
export function listFutureClients(): FutureClientAccount[] {
  const rows = db.prepare('SELECT * FROM clients ORDER BY created_at DESC').all() as Array<{
    id: string;
    full_name: string;
    email: string;
    whatsapp_number: string;
    height_cm: number | null;
    current_weight_kg: number | null;
    fitness_goal: string;
    active_package_code: PackageCode;
    subscription_start: string;
    subscription_end: string;
    status: 'planned' | 'active' | 'paused' | 'completed';
    created_at: string;
  }>;
  return rows.map((r) => ({
    id: r.id,
    fullName: r.full_name,
    email: r.email,
    whatsappNumber: r.whatsapp_number,
    heightCm: r.height_cm,
    currentWeightKg: r.current_weight_kg,
    fitnessGoal: r.fitness_goal,
    activePackageCode: r.active_package_code,
    subscriptionStart: r.subscription_start,
    subscriptionEnd: r.subscription_end,
    status: r.status,
    createdAt: r.created_at,
  }));
}

export function createFutureClient(
  payload: Omit<FutureClientAccount, 'id' | 'createdAt'>,
): FutureClientAccount {
  const id = `cli-${crypto.randomUUID()}`;
  const createdAt = new Date().toISOString();
  db.prepare(`
    INSERT INTO clients (
      id, full_name, email, whatsapp_number, height_cm, current_weight_kg,
      fitness_goal, active_package_code, subscription_start, subscription_end, status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    payload.fullName,
    payload.email,
    payload.whatsappNumber,
    payload.heightCm,
    payload.currentWeightKg,
    payload.fitnessGoal,
    payload.activePackageCode,
    payload.subscriptionStart,
    payload.subscriptionEnd,
    payload.status,
    createdAt,
  );
  return { id, createdAt, ...payload };
}

export function deleteFutureClient(id: string): boolean {
  const res = db.prepare('DELETE FROM clients WHERE id = ?').run(id);
  return res.changes > 0;
}

export function listFuturePlans(): FuturePlanTemplate[] {
  const workouts = db.prepare('SELECT * FROM workout_plans ORDER BY created_at DESC').all() as Array<{
    id: string;
    client_id: string | null;
    title: string;
    summary: string;
    schedule_json: string;
    created_at: string;
  }>;
  const nutritions = db.prepare('SELECT * FROM nutrition_plans ORDER BY created_at DESC').all() as Array<{
    id: string;
    client_id: string | null;
    title: string;
    summary: string;
    target_calories: number | null;
    protein_grams: number | null;
    carbs_grams: number | null;
    fats_grams: number | null;
    schedule_json: string;
    created_at: string;
  }>;

  const mappedWorkouts: FuturePlanTemplate[] = workouts.map((w) => ({
    id: w.id,
    clientId: w.client_id,
    planType: 'workout',
    title: w.title,
    summary: w.summary,
    targetCalories: null,
    proteinGrams: null,
    carbsGrams: null,
    fatsGrams: null,
    scheduleJson: w.schedule_json,
    createdAt: w.created_at,
  }));

  const mappedNutritions: FuturePlanTemplate[] = nutritions.map((n) => ({
    id: n.id,
    clientId: n.client_id,
    planType: 'nutrition',
    title: n.title,
    summary: n.summary,
    targetCalories: n.target_calories,
    proteinGrams: n.protein_grams,
    carbsGrams: n.carbs_grams,
    fatsGrams: n.fats_grams,
    scheduleJson: n.schedule_json,
    createdAt: n.created_at,
  }));

  return [...mappedWorkouts, ...mappedNutritions].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );
}

export function createFuturePlan(
  payload: Omit<FuturePlanTemplate, 'id' | 'createdAt'>,
): FuturePlanTemplate {
  const id = `pln-${crypto.randomUUID()}`;
  const createdAt = new Date().toISOString();
  if (payload.planType === 'workout') {
    db.prepare(`
      INSERT INTO workout_plans (id, client_id, title, summary, schedule_json, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(id, payload.clientId, payload.title, payload.summary, payload.scheduleJson, createdAt);
  } else {
    db.prepare(`
      INSERT INTO nutrition_plans (
        id, client_id, title, summary, target_calories, protein_grams, carbs_grams, fats_grams, schedule_json, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      payload.clientId,
      payload.title,
      payload.summary,
      payload.targetCalories,
      payload.proteinGrams,
      payload.carbsGrams,
      payload.fatsGrams,
      payload.scheduleJson,
      createdAt,
    );
  }
  return { id, createdAt, ...payload };
}

export function deleteFuturePlan(id: string): boolean {
  const wRes = db.prepare('DELETE FROM workout_plans WHERE id = ?').run(id);
  const nRes = db.prepare('DELETE FROM nutrition_plans WHERE id = ?').run(id);
  return wRes.changes > 0 || nRes.changes > 0;
}
