import {
  Apple,
  BarChart3,
  Brain,
  CheckSquare,
  Sliders,
  UserCheck,
} from 'lucide-react';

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
  return (
    <section id="why-choose" className="border-b border-[#39D5F5]/15 bg-[#061B32] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-athletic text-sm font-bold tracking-widest text-[#39D5F5]">
            WHY CHOOSE MY COACHING
          </p>
          <h2 className="mt-2 text-balance text-2xl font-extrabold text-[#F4F8FC] sm:text-4xl">
            لماذا تختار التدريب معي؟
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A8B8C8]">
            الفرق بين المحاولات العشوائية والنتائج المستدامة هو النظام، المتابعة، والتصحيح
            المستمر.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <article
                key={reason.titleEn}
                className="rounded-2xl border border-[#39D5F5]/20 bg-[#092642]/70 p-6 transition-colors hover:border-[#39D5F5]/55"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#39D5F5]/25 bg-[#061B32] text-[#39D5F5]">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="font-athletic mt-4 text-sm font-bold tracking-wider text-[#8CEBFF]" dir="ltr">
                  {reason.titleEn}
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#F4F8FC]">{reason.titleAr}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A8B8C8]">
                  {reason.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
