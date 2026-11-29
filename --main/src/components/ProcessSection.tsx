import { ClipboardCheck, LineChart, RefreshCw, SlidersHorizontal } from 'lucide-react';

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
  return (
    <section id="process" className="border-b border-[#39D5F5]/15 bg-[#061B32] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-athletic text-sm font-bold tracking-widest text-[#39D5F5]">
            COACHING PROCESS
          </p>
          <h2 className="mt-2 text-balance text-2xl font-extrabold text-[#F4F8FC] sm:text-4xl">
            رحلة التدريب خطوة بخطوة
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A8B8C8]">
            منهجية واضحة من اليوم الأول وحتى وصولك لهدفك دون تخمين أو عشوائية.
          </p>
        </div>

        <div className="relative mt-12">
          {/* Desktop connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 inset-x-12 h-px bg-gradient-to-l from-[#39D5F5]/10 via-[#39D5F5]/50 to-[#39D5F5]/10"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.number}
                  className="relative rounded-2xl border border-[#39D5F5]/20 bg-[#092642]/80 p-6 transition-colors hover:border-[#39D5F5]/50"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#39D5F5]/30 bg-[#061B32] text-[#39D5F5]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-athletic text-3xl font-extrabold text-[#39D5F5]/80 tabular-nums">
                      {step.number}
                    </span>
                  </div>

                  <p className="font-athletic mt-5 text-sm font-bold tracking-wider text-[#8CEBFF]" dir="ltr">
                    {step.titleEn}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-[#F4F8FC]">{step.titleAr}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A8B8C8]">{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
