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
      className="border-b border-[#39D5F5]/15 bg-[#061B32] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-athletic text-sm font-bold tracking-widest text-[#39D5F5]" dir="ltr">
              PHASE 2 ARCHITECTURE · CLIENT PORTAL
            </p>
            <h2 className="mt-2 text-balance text-2xl font-extrabold text-[#F4F8FC] sm:text-4xl">
              منصة خاصة لمتابعة كل متدرب (قريباً في المرحلة الثانية)
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A8B8C8]">
              بُنيت هذه المنصة بهيكل قاعدة بيانات قابل للتوسع ليتيح لاحقاً لكل مشترك حساباً خاصاً
              لتصفح برنامجه التدريبي، نظامه الغذائي، وتقارير تطوره الأسبوعية في مكان واحد.
            </p>

            {/* Consistent visual direction preview frame (explicitly marked as upcoming Phase 2) */}
            <div className="mt-8 rounded-2xl border border-[#39D5F5]/30 bg-[#092642]/80 p-6">
              <div className="flex items-center justify-between border-b border-[#39D5F5]/15 pb-3 text-xs font-semibold text-[#8CEBFF]">
                <span>معاينة تصميم بوابة المتدربين (المرحلة القادمة)</span>
                <Activity className="h-4 w-4 text-[#39D5F5]" />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl border border-[#39D5F5]/20 bg-[#061B32] p-3">
                  <p className="text-[11px] text-[#A8B8C8]">السعرات اليومية</p>
                  <p className="font-mono-tabular mt-1 text-base font-bold text-[#39D5F5]">
                    Macros
                  </p>
                </div>
                <div className="rounded-xl border border-[#39D5F5]/20 bg-[#061B32] p-3">
                  <p className="text-[11px] text-[#A8B8C8]">أيام التمرين</p>
                  <p className="font-mono-tabular mt-1 text-base font-bold text-[#F4F8FC]">
                    Split
                  </p>
                </div>
                <div className="rounded-xl border border-[#39D5F5]/20 bg-[#061B32] p-3">
                  <p className="text-[11px] text-[#A8B8C8]">المتابعة</p>
                  <p className="font-mono-tabular mt-1 text-base font-bold text-[#8CEBFF]">
                    Check-in
                  </p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#A8B8C8]">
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
                  className="rounded-2xl border border-[#39D5F5]/20 bg-[#092642]/65 p-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#39D5F5]/25 bg-[#061B32] text-[#39D5F5]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-athletic text-lg font-bold text-[#8CEBFF]">
                      {mod.code}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#F4F8FC]">{mod.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A8B8C8]">{mod.details}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
