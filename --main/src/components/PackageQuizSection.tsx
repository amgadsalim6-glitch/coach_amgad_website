import { AlertCircle, ArrowLeft, Check, MessageCircle, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import type { CoachingPackage, PackageCode } from '../types/coaching';
import {
  type DurationAnswer,
  type ExperienceAnswer,
  type FitnessGoalAnswer,
  type FollowUpAnswer,
  type QuizAnswers,
  type SupportLevelAnswer,
  recommendCoachingPackage,
} from '../utils/recommendation';
import { buildPackageWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

interface PackageQuizSectionProps {
  packages: CoachingPackage[];
  whatsappNumber: string;
  onExplorePackages: () => void;
  onSelectRecommendedForForm: (code: PackageCode) => void;
  onTrackWhatsAppClick: (code: PackageCode) => void;
}

const QUESTIONS: Array<{
  key: keyof QuizAnswers;
  titleAr: string;
  options: Array<{ value: string; labelAr: string; hintAr: string }>;
}> = [
  {
    key: 'goal',
    titleAr: '1. ما هو هدفك الرئيسي حالياً؟',
    options: [
      { value: 'muscle_gain', labelAr: 'زيادة الكتلة العضلية (Muscle Gain)', hintAr: 'تضخيم وبناء عضلي صافي' },
      { value: 'fat_loss', labelAr: 'خسارة الدهون (Fat Loss)', hintAr: 'تنشيف مع الحفاظ على العضل' },
      { value: 'body_recomposition', labelAr: 'إعادة تشكيل الجسم (Body Recomposition)', hintAr: 'تحسين شكل الجسم وتوازن العضلات والدهون' },
      { value: 'strength', labelAr: 'القوة والأداء الرياضي (Strength)', hintAr: 'رفع الأوزان وتطوير الأداء البدني' },
    ],
  },
  {
    key: 'experience',
    titleAr: '2. ما هو مستواك وخبرتك في التمرين؟',
    options: [
      { value: 'beginner', labelAr: 'مبتدئ (أقل من 6 أشهر)', hintAr: 'أحتاج تأسيس صحيح وتوجيه واضح' },
      { value: 'intermediate', labelAr: 'متوسط (6 أشهر إلى سنتين)', hintAr: 'أعرف الأساسيات وأبحث عن تطور منظم' },
      { value: 'advanced', labelAr: 'متقدم (أكثر من سنتين)', hintAr: 'لدي خبرة وأحتاج برمجة دقيقة' },
    ],
  },
  {
    key: 'followUp',
    titleAr: '3. ما معدل المتابعة المفضل لديك؟',
    options: [
      { value: 'self_guided', labelAr: 'خطة واضحة أطبقها بنفسي', hintAr: 'تناسب أصحاب الانضباط الذاتي' },
      { value: 'weekly', labelAr: 'متابعة أسبوعية وتقييم دوري', hintAr: 'مراجعة أسبوعية للوزن والتطور' },
      { value: 'daily', labelAr: 'متابعة يومية مستمرة', hintAr: 'تواصل ومتابعة يومية مع المدرب' },
    ],
  },
  {
    key: 'supportLevel',
    titleAr: '4. ما مستوى الدعم الذي تحتاجه؟',
    options: [
      { value: 'plan_only', labelAr: 'برنامج تدريب وتغذية وحساب ماكروز', hintAr: 'الأساسيات الكاملة للانطلاق' },
      { value: 'adjustments', labelAr: 'تعديلات دورية للتمرين والتغذية حسب التطور', hintAr: 'تحديث مستمر للخطة' },
      { value: 'form_and_direct', labelAr: 'مراجعة تكنيك التمرين + تواصل مباشر مع المدرب', hintAr: 'أعلى مستوى من التوجيه الشخصي' },
    ],
  },
  {
    key: 'duration',
    titleAr: '5. ما المدة التي تفضل الالتزام بها كبداية؟',
    options: [
      { value: 'short_45', labelAr: '45 يوماً (بداية سريعة)', hintAr: 'فترة تأسيس أولية' },
      { value: 'medium_90', labelAr: '90 يوماً (3 أشهر)', hintAr: 'المدة المثالية لتغيير واضح' },
      { value: 'extended_135', labelAr: '135 يوماً (4.5 أشهر)', hintAr: 'تغيير شامل ومتابعة ممتدة' },
    ],
  },
];

export function PackageQuizSection({
  packages,
  whatsappNumber,
  onExplorePackages,
  onSelectRecommendedForForm,
  onTrackWhatsAppClick,
}: PackageQuizSectionProps) {
  const reducedMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});
  const [completed, setCompleted] = useState(false);

  const currentQuestion = QUESTIONS[step];

  function handleOptionSelect(value: string) {
    const nextAnswers: Partial<QuizAnswers> = {
      ...answers,
      [currentQuestion.key]: value as
        | FitnessGoalAnswer
        | ExperienceAnswer
        | FollowUpAnswer
        | SupportLevelAnswer
        | DurationAnswer,
    };
    setAnswers(nextAnswers);

    if (step < QUESTIONS.length - 1) {
      setStep((s) => s + 1);
    } else {
      setCompleted(true);
    }
  }

  function handleReset() {
    setAnswers({});
    setStep(0);
    setCompleted(false);
  }

  const recommendation = completed
    ? recommendCoachingPackage(answers as QuizAnswers)
    : null;
  const recommendedPkg = recommendation
    ? packages.find((p) => p.code === recommendation.recommendedPackage) ?? packages[1] ?? packages[0]
    : null;

  return (
    <section id="quiz" className="border-b border-[#39D5F5]/15 bg-[#061B32] py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="font-athletic text-sm font-bold tracking-widest text-[#39D5F5]" dir="ltr">
            FIND YOUR PERFECT COACHING PLAN
          </p>
          <h2 className="mt-2 text-balance text-2xl font-extrabold text-[#F4F8FC] sm:text-4xl">
            اكتشف الباقة الأنسب لهدفك
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#A8B8C8] sm:text-base">
            أجب على 5 أسئلة سريعة للحصول على اقتراح مبدئي للباقة التي تناسب احتياجك.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-[#39D5F5]/30 bg-[#092642]/85 p-6 sm:p-10">
          {!completed ? (
            <div>
              {/* Progress Bar */}
              <div className="flex items-center justify-between text-xs font-semibold text-[#A8B8C8]">
                <span className="tabular-nums">
                  السؤال {step + 1} من {QUESTIONS.length}
                </span>
                <span className="tabular-nums text-[#39D5F5]">
                  {Math.round(((step + 1) / QUESTIONS.length) * 100)}%
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#061B32]">
                <div
                  className="h-full bg-[#39D5F5] transition-all duration-200"
                  style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestion.key}
                  initial={reducedMotion ? undefined : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, x: 12 }}
                  transition={{ duration: 0.2 }}
                  className="mt-7"
                >
                  <h3 className="text-xl font-bold text-[#F4F8FC] sm:text-2xl">
                    {currentQuestion.titleAr}
                  </h3>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {currentQuestion.options.map((opt) => {
                      const isSelected = answers[currentQuestion.key] === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleOptionSelect(opt.value)}
                          className={`flex min-h-[76px] flex-col items-start justify-center rounded-xl border p-4 text-right transition-all cursor-pointer ${
                            isSelected
                              ? 'border-[#39D5F5] bg-[#39D5F5]/15 text-[#F4F8FC]'
                              : 'border-[#39D5F5]/20 bg-[#061B32]/75 text-[#F4F8FC] hover:border-[#39D5F5]/60 hover:bg-[#061B32]'
                          }`}
                        >
                          <span className="text-sm font-bold sm:text-base">{opt.labelAr}</span>
                          <span className="mt-1 text-xs text-[#A8B8C8]">{opt.hintAr}</span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>

              {step > 0 && (
                <div className="mt-6 flex justify-start">
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.max(0, s - 1))}
                    className="text-sm font-semibold text-[#A8B8C8] hover:text-[#F4F8FC] cursor-pointer"
                  >
                    الرجوع للسؤال السابق
                  </button>
                </div>
              )}
            </div>
          ) : (
            recommendation &&
            recommendedPkg && (
              <motion.div
                data-testid="quiz-recommendation-result"
                initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#39D5F5]/20 pb-5">
                  <div>
                    <p className="text-xs font-bold text-[#8CEBFF]">
                      {recommendation.confidenceLabel}
                    </p>
                    <h3 className="mt-1 text-2xl font-extrabold text-[#F4F8FC] sm:text-3xl">
                      الباقة المقترحة:{' '}
                      <span className="font-athletic text-[#39D5F5]" dir="ltr">
                        {recommendedPkg.name}
                      </span>
                    </h3>
                  </div>

                  <div className="text-left" dir="ltr">
                    <p className="font-athletic text-sm font-bold text-[#8CEBFF] tabular-nums">
                      {recommendedPkg.durationLabel}
                    </p>
                    <p className="font-athletic text-3xl font-extrabold text-[#39D5F5] tabular-nums">
                      {recommendedPkg.priceEgp} EGP
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div>
                    <h4 className="text-sm font-bold text-[#F4F8FC]">لماذا قد تناسبك هذه الباقة؟</h4>
                    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A8B8C8]">
                      {recommendation.reasonsAr.map((r, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#39D5F5]" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-[#F4F8FC]">المميزات المشمولة:</h4>
                    <ul className="mt-3 space-y-2 text-sm text-[#F4F8FC]" dir="ltr">
                      {recommendedPkg.features.map((feat, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <Check className="h-4 w-4 shrink-0 text-[#39D5F5]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#39D5F5]/20 bg-[#061B32]/80 p-4 text-xs leading-relaxed text-[#A8B8C8]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8CEBFF]" />
                  <span>{recommendation.disclaimerAr}</span>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      whatsappNumber,
                      buildPackageWhatsAppMessage(recommendedPkg),
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onTrackWhatsAppClick(recommendedPkg.code)}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#39D5F5] px-6 py-3 text-sm font-bold text-[#061B32] whitespace-nowrap transition-colors hover:bg-[#8CEBFF] cyan-glow-cta"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>اشترك في {recommendedPkg.name} عبر واتساب</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectRecommendedForForm(recommendedPkg.code)}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#39D5F5]/40 bg-[#061B32] px-5 py-3 text-sm font-semibold text-[#F4F8FC] whitespace-nowrap hover:border-[#39D5F5] cursor-pointer"
                  >
                    <span>تأكيد الباقة في نموذج التسجيل</span>
                    <ArrowLeft className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={onExplorePackages}
                    className="inline-flex min-h-[44px] items-center justify-center px-4 py-2 text-sm font-semibold text-[#8CEBFF] hover:underline cursor-pointer"
                  >
                    مقارنة جميع الباقات
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#A8B8C8] hover:text-[#F4F8FC] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>إعادة الاختبار</span>
                  </button>
                </div>
              </motion.div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
