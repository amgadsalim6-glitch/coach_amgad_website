import { ClipboardCheck, LineChart, RefreshCw, SlidersHorizontal } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

const STEPS = [
  {
    number: '01',
    titleEn: 'Initial Assessment',
    titleAr: 'التقييم المبدئي الشامل',
    description:
      'فهم أهدافك، مستوى خبرتك التدريبية، نمط حياتك اليومي، ووضعك البدني الحالي لبناء نقطة انطلاق دقيقة.',
    icon: ClipboardCheck,
  },
  {
    number: '02',
    titleEn: 'Personalized Plan',
    titleAr: 'تصميم الخطة المخصصة',
    description:
      'إعداد برنامج تدريب وتغذية مفصّل بالكامل ليناسب جدولك، أدوات التمرين المتاحة، واحتياجات جسمك من السعرات والماكروز.',
    icon: SlidersHorizontal,
  },
  {
    number: '03',
    titleEn: 'Continuous Follow-up',
    titleAr: 'المتابعة المستمرة',
    description:
      'مراجعة تقارير الالتزام والقياسات الدورية (Check-ins)، متابعة الأداء، وتقديم التوجيه العملي لتجاوز أي عقبات.',
    icon: RefreshCw,
  },
  {
    number: '04',
    titleEn: 'Progress & Adjustments',
    titleAr: 'تتبع التطور والتعديلات',
    description:
      'تحليل النتائج المستمر وتعديل خطة التمرين والتغذية استناداً إلى استجابة جسمك لضمان استمرار التقدم.',
    icon: LineChart,
  },
];

export function ProcessSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="process" className="border-b border-[#64BFEC]/15 bg-[#0E1C36] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-athletic text-sm font-bold tracking-widest text-[#64BFEC]">
            COACHING PROCESS
          </p>
          <h2 className="mt-2 text-balance text-2xl font-extrabold text-[#D9F2FF] sm:text-4xl">
            رحلة التدريب خطوة بخطوة
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A6C8DE]">
            منهجية واضحة من اليوم الأول وحتى وصولك لهدفك دون تخمين أو عشوائية.
          </p>
        </div>

        <div className="relative mt-12">
          {/* Desktop connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 inset-x-12 h-px bg-gradient-to-l from-[#64BFEC]/10 via-[#64BFEC]/50 to-[#64BFEC]/10"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <motion.article
                  key={step.number}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.32, delay: Number(step.number) * 0.025 }}
                  className="glass-card group relative rounded-2xl border border-[#64BFEC]/20 p-6 transition-colors hover:border-[#64BFEC]/50"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#64BFEC]/30 bg-[#64BFEC]/[0.06] text-[#64BFEC] shadow-[inset_0_0_12px_rgba(100,191,236,0.08)] backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:border-[#64BFEC]/65 group-hover:bg-[#64BFEC]/[0.12] group-hover:text-[#D9F2FF] group-hover:shadow-[0_0_20px_rgba(100,191,236,0.2)] motion-reduce:transition-none motion-reduce:transform-none">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-athletic text-3xl font-extrabold text-[#64BFEC]/80 tabular-nums">
                      {step.number}
                    </span>
                  </div>

                  <p className="font-athletic mt-5 text-sm font-bold tracking-wider text-[#D9F2FF]" dir="ltr">
                    {step.titleEn}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-[#D9F2FF]">{step.titleAr}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A6C8DE]">{step.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
