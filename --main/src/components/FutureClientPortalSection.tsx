import {
  Activity,
  CalendarCheck,
  Dumbbell,
  MessageSquare,
  TrendingUp,
  UserCircle2,
  Utensils,
} from 'lucide-react';

const PORTAL_MODULES = [
  {
    code: 'A',
    title: 'الملف الشخصي والباقة النشطة',
    details: 'بيانات المتدرب، الطول والوزن الحالي، الهدف الرياضي، وتاريخ بداية وانتهاء الاشتراك.',
    icon: UserCircle2,
  },
  {
    code: 'B',
    title: 'جدول التمرين التفاعلي',
    details: 'الجدول الأسبوعي، أسماء التمارين، المجموعات والتكرارات، فترات الراحة، وفيديوهات الشرح.',
    icon: Dumbbell,
  },
  {
    code: 'C',
    title: 'الخطة الغذائية والماكروز',
    details: 'هدف السعرات اليومي، البروتين والكربوهيدرات والدهون، توزيع الوجبات، وتعليمات التغذية.',
    icon: Utensils,
  },
  {
    code: 'D',
    title: 'تتبع التطور والقياسات',
    details: 'سجل تغير الوزن، رسوم بيانية للتقدم، صور قبل وبعد، وقياسات الجسم الدورية.',
    icon: TrendingUp,
  },
  {
    code: 'E',
    title: 'تقارير المتابعة (Check-ins)',
    details: 'نماذج المتابعة الأسبوعية، تحديث الوزن والصور، تقييم الالتزام، وملاحظات المدرب.',
    icon: CalendarCheck,
  },
  {
    code: 'F',
    title: 'التواصل المباشر والإشعارات',
    details: 'رسائل خاصة مع المدرب، طلبات الدعم، وتنبيهات عند تحديث خطتك.',
    icon: MessageSquare,
  },
];

export function FutureClientPortalSection() {
  return (
    <section
      id="client-portal-vision"
      className="border-b border-[#64BFEC]/15 bg-[#0E1C36] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-athletic text-sm font-bold tracking-widest text-[#64BFEC]" dir="ltr">
              PHASE 2 ARCHITECTURE · CLIENT PORTAL
            </p>
            <h2 className="mt-2 text-balance text-2xl font-extrabold text-[#D9F2FF] sm:text-4xl">
              منصة خاصة لمتابعة كل متدرب (قريباً في المرحلة الثانية)
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A6C8DE]">
              بُنيت هذه المنصة بهيكل قاعدة بيانات قابل للتوسع ليتيح لاحقاً لكل مشترك حساباً خاصاً
              لتصفح برنامجه التدريبي، نظامه الغذائي، وتقارير تطوره الأسبوعية في مكان واحد.
            </p>

            {/* Consistent visual direction preview frame (explicitly marked as upcoming Phase 2) */}
            <div className="mt-8 rounded-2xl border border-[#64BFEC]/30 bg-[#142846]/80 p-6">
              <div className="flex items-center justify-between border-b border-[#64BFEC]/15 pb-3 text-xs font-semibold text-[#D9F2FF]">
                <span>معاينة تصميم بوابة المتدربين (المرحلة القادمة)</span>
                <Activity className="h-4 w-4 text-[#64BFEC]" />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl border border-[#64BFEC]/20 bg-[#0E1C36] p-3">
                  <p className="text-[11px] text-[#A6C8DE]">السعرات اليومية</p>
                  <p className="font-mono-tabular mt-1 text-base font-bold text-[#64BFEC]">
                    Macros
                  </p>
                </div>
                <div className="rounded-xl border border-[#64BFEC]/20 bg-[#0E1C36] p-3">
                  <p className="text-[11px] text-[#A6C8DE]">أيام التمرين</p>
                  <p className="font-mono-tabular mt-1 text-base font-bold text-[#D9F2FF]">
                    Split
                  </p>
                </div>
                <div className="rounded-xl border border-[#64BFEC]/20 bg-[#0E1C36] p-3">
                  <p className="text-[11px] text-[#A6C8DE]">المتابعة</p>
                  <p className="font-mono-tabular mt-1 text-base font-bold text-[#D9F2FF]">
                    Check-in
                  </p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#A6C8DE]">
                ملاحظة: بوابة المتدربين قيد التجهيز للمرحلة الثانية؛ الاشتراك والمتابعة حالياً تتم
                عبر خطط مخصصة وتواصل مباشر بعد التسجيل.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {PORTAL_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <article
                  key={mod.code}
                  className="group rounded-2xl border border-[#64BFEC]/20 bg-[#142846]/65 p-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#64BFEC]/30 bg-[#64BFEC]/[0.06] text-[#64BFEC] shadow-[inset_0_0_12px_rgba(100,191,236,0.08)] backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:border-[#64BFEC]/65 group-hover:bg-[#64BFEC]/[0.12] group-hover:text-[#D9F2FF] group-hover:shadow-[0_0_20px_rgba(100,191,236,0.2)] motion-reduce:transition-none motion-reduce:transform-none">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-athletic text-lg font-bold text-[#D9F2FF]">
                      {mod.code}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#D9F2FF]">{mod.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A6C8DE]">{mod.details}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
