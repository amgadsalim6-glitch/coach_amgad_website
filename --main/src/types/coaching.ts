export type PackageCode = 'BASIC' | 'PRO' | 'VIP';

export interface CoachingPackage {
  id: string;
  code: PackageCode;
  name: string;
  durationDays: number;
  durationLabel: string;
  priceEgp: number;
  taglineAr: string;
  isHighlighted: boolean;
  isActive: boolean;
  sortOrder: number;
  features: string[];
  whatsappMessageTemplate: string;
}

export interface SiteContent {
  brandName: string;
  coachTitle: string;
  heroHeadlineEn: string;
  heroHeadlineAr: string;
  heroSubtextEn: string;
  heroSubtextAr: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroImageUrl: string;
  packagesBannerTagline: string;
  whatsappNumber: string;
  socialInstagram: string;
  socialTiktok: string;
  socialYoutube: string;
  socialFacebook: string;
  seoTitle: string;
  seoDescription: string;
  sectionsEnabled: {
    about: boolean;
    whoICoach: boolean;
    transformations: boolean;
    process: boolean;
    packages: boolean;
    whyChoose: boolean;
    quiz: boolean;
    testimonials: boolean;
    futurePortal: boolean;
    faq: boolean;
    contact: boolean;
  };
}

export interface AboutProfile {
  fullName: string;
  professionalTitle: string;
  photoUrls: string[];
  biography: string;
  professionalBackground: string;
  coachingExperience: string;
  certifications: string[];
  trainingPhilosophy: string;
  personalAchievements: string[];
}

export interface TransformationItem {
  id: string;
  clientName: string;
  beforeImageUrl: string;
  afterImageUrl: string;
  startingWeight: string;
  finalWeight: string;
  durationLabel: string;
  mainGoal: string;
  story: string;
  testimonialQuote: string;
  sortOrder: number;
  isPublished: boolean;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  clientImageUrl: string;
  reviewText: string;
  rating: number | null;
  sortOrder: number;
  isPublished: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  sortOrder: number;
  isPublished: boolean;
}

export type LeadStatus = 'new' | 'contacted' | 'converted' | 'archived';

export interface SubscriptionLead {
  id: string;
  fullName: string;
  age: number;
  gender: string;
  currentWeightKg: number;
  heightCm: number;
  mainGoal: string;
  trainingExperience: string;
  selectedPackage: PackageCode;
  whatsappNumber: string;
  notes: string;
  status: LeadStatus;
  createdAt: string;
}

// Phase 2 & 3 Future-Ready Domain Models (Database-Backed Schema Ready)
export interface FutureClientAccount {
  id: string;
  fullName: string;
  email: string;
  whatsappNumber: string;
  heightCm: number | null;
  currentWeightKg: number | null;
  fitnessGoal: string;
  activePackageCode: PackageCode;
  subscriptionStart: string;
  subscriptionEnd: string;
  status: 'planned' | 'active' | 'paused' | 'completed';
  createdAt: string;
}

export interface FuturePlanTemplate {
  id: string;
  clientId: string | null;
  planType: 'workout' | 'nutrition';
  title: string;
  summary: string;
  targetCalories: number | null;
  proteinGrams: number | null;
  carbsGrams: number | null;
  fatsGrams: number | null;
  scheduleJson: string;
  createdAt: string;
}

export interface PublicBootstrapData {
  siteContent: SiteContent;
  aboutProfile: AboutProfile;
  packages: CoachingPackage[];
  transformations: TransformationItem[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
}
