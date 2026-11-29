import type { PackageCode } from '../types/coaching';

export type FitnessGoalAnswer = 'muscle_gain' | 'fat_loss' | 'body_recomposition' | 'strength';
export type ExperienceAnswer = 'beginner' | 'intermediate' | 'advanced';
export type FollowUpAnswer = 'self_guided' | 'weekly' | 'daily';
export type SupportLevelAnswer = 'plan_only' | 'adjustments' | 'form_and_direct';
export type DurationAnswer = 'short_45' | 'medium_90' | 'extended_135';

export interface QuizAnswers {
  goal: FitnessGoalAnswer;
  experience: ExperienceAnswer;
  followUp: FollowUpAnswer;
  supportLevel: SupportLevelAnswer;
  duration: DurationAnswer;
}

export interface RecommendationResult {
  recommendedPackage: PackageCode;
  confidenceLabel: string;
  reasonsAr: string[];
  disclaimerAr: string;
  scores: Record<PackageCode, number>;
}

export function recommendCoachingPackage(answers: QuizAnswers): RecommendationResult {
  const scores: Record<PackageCode, number> = {
    BASIC: 0,
    PRO: 0,
    VIP: 0,
  };

  // Follow-up frequency is the strongest operational differentiator between packages
  if (answers.followUp === 'self_guided') {
    scores.BASIC += 4;
  } else if (answers.followUp === 'weekly') {
    scores.PRO += 4;
  } else if (answers.followUp === 'daily') {
    scores.VIP += 5;
  }

  // Support level alignment
  if (answers.supportLevel === 'plan_only') {
    scores.BASIC += 3;
  } else if (answers.supportLevel === 'adjustments') {
    scores.PRO += 4;
  } else if (answers.supportLevel === 'form_and_direct') {
    scores.VIP += 5;
  }

  // Desired duration alignment
  if (answers.duration === 'short_45') {
    scores.BASIC += 3;
  } else if (answers.duration === 'medium_90') {
    scores.PRO += 3;
  } else if (answers.duration === 'extended_135') {
    scores.VIP += 4;
  }

  // Experience & goal contextual weight
  if (answers.experience === 'beginner') {
    scores.PRO += 1;
    if (answers.supportLevel === 'form_and_direct') {
      scores.VIP += 1;
    }
  } else if (answers.experience === 'intermediate') {
    scores.PRO += 1;
  } else {
    scores.BASIC += 1;
    if (answers.goal === 'strength') {
      scores.VIP += 1;
    }
  }

  if (answers.goal === 'body_recomposition') {
    scores.PRO += 1;
  }

  // Tie-breaker order favors PRO (balanced 90-day program), then VIP if daily/form selected, else BASIC
  let recommendedPackage: PackageCode = 'PRO';
  const maxScore = Math.max(scores.BASIC, scores.PRO, scores.VIP);

  if (scores.VIP === maxScore && (scores.VIP > scores.PRO || answers.followUp === 'daily')) {
    recommendedPackage = 'VIP';
  } else if (scores.PRO === maxScore) {
    recommendedPackage = 'PRO';
  } else if (scores.BASIC === maxScore) {
    recommendedPackage = 'BASIC';
  }

  const reasonsAr: string[] = [];

  if (recommendedPackage === 'BASIC') {
    reasonsAr.push('تناسبك خطة منظمة لمدة 45 يوماً مع برنامج تدريب وتغذية وحساب السعرات والماكروز.');
    if (answers.experience === 'advanced') {
      reasonsAr.push('خبرتك التدريبية تتيح لك تطبيق الخطة باستقلالية دون الحاجة لمتابعة يومية مكثفة.');
    } else {
      reasonsAr.push('تمنحك نقطة بداية واضحة ومحددة المدة لبناء الالتزام وتعلم الأساسيات.');
    }
  } else if (recommendedPackage === 'PRO') {
    reasonsAr.push('مدة 90 يوماً تمنح جسمك وقتاً كافياً لإحداث تغيير ملموس ومستقر في التكوين العضلي والدهون.');
    reasonsAr.push('المتابعة الأسبوعية وتعديلات التمرين والتغذية تضمن استمرار التطور وتفادي ثبات الوزن.');
  } else {
    reasonsAr.push('تجمع بين أطول فترة التزام (135 يوماً) وأعلى مستوى دعم شخصي عبر المتابعة اليومية.');
    reasonsAr.push('مراجعة تكنيك التمرين بالفيديو والتواصل المباشر مع المدرب يقلل الأخطاء ويرفع جودة الأداء.');
  }

  return {
    recommendedPackage,
    confidenceLabel: 'توصية مبدئية بناءً على إجاباتك',
    reasonsAr,
    disclaimerAr:
      'تنبيه مهم: هذه النتيجة مجرد اقتراح مبدئي لتسهيل اختيار الباقة وليست تقييماً طبياً أو تشخيصاً بدنياً متخصصاً. يمكنك استعراض جميع الباقات بحرية.',
    scores,
  };
}
