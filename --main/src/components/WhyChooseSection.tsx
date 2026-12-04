import {
  Apple,
  BarChart3,
  Brain,
  CheckSquare,
  Sliders,
  UserCheck,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

const REASONS = [
  {
    titleEn: 'Individualized Programming',
    titleAr: 'برمجة تدريبية فردية',
    description:
      'لا توجد قوالب جاهزة مكررة؛ كل تمرين وتكرار وجدول أسبوعي يُصمم وفق مستواك ووقتك.',
    icon: UserCheck,
  },
  {
    titleEn: 'Science-Based Training',
    titleAr: 'تدريب مبني على أسس علمية',
    description:
      'توزيع مدروس للأحمال، الاستشفاء، والوصول التدريجي لزيادة القوة والكتلة العضلية بأمان.',
    icon: Brain,
  },
  {
    titleEn: 'Nutrition Guidance',
    titleAr: 'توجيه غذائي عملي',
    description:
      'حساب السعرات والماكروز بدقة مع وجبات مرنة تناسب ذوقك وطبيعة يومك.',
    icon: Apple,
  },
  {
    titleEn: 'Progress Monitoring',
    titleAr: 'مراقبة دقيقة للتقدم',
    description:
      'تتبع دوري للوزن، القياسات، والأداء في التمرين للتأكد من سيرك في المسار الصحيح.',
    icon: BarChart3,
  },
  {
    titleEn: 'Continuous Adjustments',
    titleAr: 'تعديلات مستمرة حسب الاستجابة',
    description:
      'تحديث خطة التدريب والتغذية عند الحاجة لكسر أي ثبات وتحقيق أفضل استجابة.',
    icon: Sliders,
  },
  {
    titleEn: 'Accountability & Consistency',
    titleAr: 'الالتزام والاستمرارية',
    description:
      'متابعة حقيقية تبقيك ملتزماً في الأيام الصعبة وتحول التمرين إلى أسلوب حياة ثابت.',
    icon: CheckSquare,
  },
];

export function WhyChooseSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="why-choose" className="border-b border-[#64BFEC]/15 bg-[#0E1C36] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-athletic text-sm font-bold tracking-widest text-[#64BFEC]">
            WHY CHOOSE MY COACHING
          </p>
          <h2 className="mt-2 text-balance text-2xl font-extrabold text-[#D9F2FF] sm:text-4xl">
            لماذا تختار التدريب معي؟
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A6C8DE]">
            الفرق بين المحاولات العشوائية والنتائج المستدامة هو النظام، المتابعة، والتصحيح
            المستمر.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <motion.article
                key={reason.titleEn}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.32 }}
                className="glass-card group rounded-2xl border border-[#64BFEC]/20 p-6 transition-colors hover:border-[#64BFEC]/55"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#64BFEC]/30 bg-[#64BFEC]/[0.06] text-[#64BFEC] shadow-[inset_0_0_12px_rgba(100,191,236,0.08)] backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:border-[#64BFEC]/65 group-hover:bg-[#64BFEC]/[0.12] group-hover:text-[#D9F2FF] group-hover:shadow-[0_0_20px_rgba(100,191,236,0.2)] motion-reduce:transition-none motion-reduce:transform-none">
                  <Icon className="h-6 w-6" />
                </div>
                <p className="font-athletic mt-4 text-sm font-bold tracking-wider text-[#D9F2FF]" dir="ltr">
                  {reason.titleEn}
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#D9F2FF]">{reason.titleAr}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A6C8DE]">
                  {reason.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
