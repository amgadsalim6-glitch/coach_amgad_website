import { Activity, Dumbbell, Flame, Scale, Sparkles, Trophy } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

const COACHING_AUDIENCES = [
  {
    titleEn: 'Muscle Gain',
    titleAr: 'الزيادة العضلية',
    description:
      'برامج تضخيم مدروسة مع توزيع مثالي لحجم التدريب والتدرج في الأوزان وتغذية داعمة للبناء العضلي الصافي.',
    icon: Dumbbell,
  },
  {
    titleEn: 'Fat Loss',
    titleAr: 'خسارة الدهون',
    description:
      'خطة عجز سعرات ذكية تحافظ على الكتلة العضلية ومستوى الطاقة وتضمن نزولاً صحياً ومستداماً في الدهون.',
    icon: Flame,
  },
  {
    titleEn: 'Body Recomposition',
    titleAr: 'إعادة تشكيل الجسم',
    description:
      'تحسين نسبة العضل إلى الدهون في نفس الوقت عبر توازن دقيق بين تمارين المقاومة والماكروز اليومية.',
    icon: Scale,
  },
  {
    titleEn: 'Strength & Performance',
    titleAr: 'القوة والأداء البدني',
    description:
      'تطوير الأرقام القياسية، الكفاءة الحركية، والقدرة على التحمل من خلال برمجة تدريبية متدرجة.',
    icon: Trophy,
  },
  {
    titleEn: 'Fitness Beginners',
    titleAr: 'المبتدئون في اللياقة',
    description:
      'بداية آمنة ومنظمة تعلمك الأساسيات الصحيحة للتمرين والتغذية وتبني عادة رياضية ثابتة دون إرباك.',
    icon: Sparkles,
  },
  {
    titleEn: 'Experienced Gym Athletes',
    titleAr: 'اللاعبون أصحاب الخبرة',
    description:
      'كسر ثبات المستوى عبر برمجة متقدمة، تقنين الإجهاد الأسبوعي، وتحسين نقاط الضعف العضلية.',
    icon: Activity,
  },
];

export function WhoICoachSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="who-i-coach" className="border-b border-[#64BFEC]/15 bg-[#0E1C36] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-athletic text-sm font-bold tracking-widest text-[#64BFEC]">
            WHO I COACH
          </p>
          <h2 className="mt-2 text-balance text-2xl font-extrabold text-[#D9F2FF] sm:text-4xl">
            لمن صُمم هذا التدريب؟
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A6C8DE]">
            أياً كان مستواك الحالي أو هدفك، تُبنى خطتك التدريبية والغذائية بما يتوافق مع جسمك ونمط
            حياتك.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COACHING_AUDIENCES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.titleEn}
                initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="glass-card group rounded-2xl border border-[#64BFEC]/20 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#64BFEC]/60"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#64BFEC]/30 bg-[#64BFEC]/[0.06] text-[#64BFEC] shadow-[inset_0_0_12px_rgba(100,191,236,0.08)] backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:border-[#64BFEC]/65 group-hover:bg-[#64BFEC]/[0.12] group-hover:text-[#D9F2FF] group-hover:shadow-[0_0_20px_rgba(100,191,236,0.2)] motion-reduce:transition-none motion-reduce:transform-none">
                  <Icon className="h-6 w-6" />
                </div>
                <p className="font-athletic mt-5 text-sm font-bold tracking-wider text-[#D9F2FF]" dir="ltr">
                  {item.titleEn}
                </p>
                <h3 className="mt-1 text-xl font-bold text-[#D9F2FF]">{item.titleAr}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A6C8DE]">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
