import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import type { CoachingPackage, PackageCode, SubscriptionLead } from '../types/coaching';
import { buildPackageWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

interface LeadFormSectionProps {
  packages: CoachingPackage[];
  selectedPackage: PackageCode;
  onChangeSelectedPackage: (code: PackageCode) => void;
  whatsappNumber: string;
  onTrackWhatsAppClick: (code: PackageCode) => void;
}

interface FormState {
  fullName: string;
  age: string;
  gender: string;
  currentWeightKg: string;
  heightCm: string;
  mainGoal: string;
  trainingExperience: string;
  selectedPackage: PackageCode;
  whatsappNumber: string;
  notes: string;
}

export function LeadFormSection({
  packages,
  selectedPackage,
  onChangeSelectedPackage,
  whatsappNumber,
  onTrackWhatsAppClick,
}: LeadFormSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    age: '',
    gender: '',
    currentWeightKg: '',
    heightCm: '',
    mainGoal: 'خسارة الدهون (Fat Loss)',
    trainingExperience: 'مبتدئ (أقل من 6 أشهر)',
    selectedPackage,
    whatsappNumber: '',
    notes: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedResult, setSubmittedResult] = useState<{
    lead: SubscriptionLead;
    whatsappFollowUpUrl: string;
  } | null>(null);

  useEffect(() => {
    setForm((prev) => ({ ...prev, selectedPackage }));
  }, [selectedPackage]);

  function validateClientForm(): string | null {
    if (form.fullName.trim().length < 2) return 'يرجى كتابة الاسم الكامل (حرفين على الأقل).';
    const ageNum = Number(form.age);
    if (!Number.isInteger(ageNum) || ageNum < 14 || ageNum > 90) {
      return 'يرجى إدخال عمر صحيح بين 14 و 90 سنة.';
    }
    const weightNum = Number(form.currentWeightKg);
    if (!Number.isFinite(weightNum) || weightNum < 30 || weightNum > 300) {
      return 'يرجى إدخال الوزن الحالي بالكيلوجرام (بين 30 و 300 كجم).';
    }
    const heightNum = Number(form.heightCm);
    if (!Number.isFinite(heightNum) || heightNum < 110 || heightNum > 250) {
      return 'يرجى إدخال الطول بالسنتيمتر (بين 110 و 250 سم).';
    }
    if (form.whatsappNumber.replace(/\D/g, '').length < 8) {
      return 'يرجى إدخال رقم واتساب صحيح للتواصل معك.';
    }
    return null;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg('');

    const validationError = validateClientForm();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          age: Number(form.age),
          gender: form.gender.trim(),
          currentWeightKg: Number(form.currentWeightKg),
          heightCm: Number(form.heightCm),
          mainGoal: form.mainGoal,
          trainingExperience: form.trainingExperience,
          selectedPackage: form.selectedPackage,
          whatsappNumber: form.whatsappNumber.trim(),
          notes: form.notes.trim(),
        }),
      });

      const data = (await response.json()) as {
        error?: string;
        lead?: SubscriptionLead;
        whatsappFollowUpUrl?: string;
      };

      if (!response.ok || !data.lead) {
        setErrorMsg(data.error || 'تعذر إرسال الطلب، يرجى مراجعة البيانات والمحاولة مرة أخرى.');
        return;
      }

      setSubmittedResult({
        lead: data.lead,
        whatsappFollowUpUrl:
          data.whatsappFollowUpUrl ||
          buildWhatsAppUrl(
            whatsappNumber,
            buildPackageWhatsAppMessage(data.lead.selectedPackage, {
              fullName: data.lead.fullName,
              mainGoal: data.lead.mainGoal,
            }),
          ),
      });
    } catch {
      setErrorMsg('حدث خطأ في الاتصال بالخادم، يرجى المحاولة مرة أخرى.');
    } finally {
      setSubmitting(false);
    }
  }

  const activePkgObj = packages.find((p) => p.code === form.selectedPackage);
  const directWhatsappUrl = buildWhatsAppUrl(
    whatsappNumber,
    buildPackageWhatsAppMessage(activePkgObj ?? form.selectedPackage),
  );

  return (
    <section id="contact" className="border-b border-[#39D5F5]/15 bg-[#061B32] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* WhatsApp Contact & Info Side */}
          <div className="lg:col-span-5">
            <p className="font-athletic text-sm font-bold tracking-widest text-[#39D5F5]" dir="ltr">
              START YOUR COACHING
            </p>
            <h2 className="mt-2 text-balance text-2xl font-extrabold text-[#F4F8FC] sm:text-4xl">
              سجّل طلب الاشتراك أو تواصل عبر واتساب
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#A8B8C8]">
              املأ بياناتك الأساسية لاختيار الباقة المناسبة، وسنتواصل معك عبر الواتساب لمراجعة
              التفاصيل وتأكيد خطوات البدء.
            </p>

            {/* WhatsApp Dedicated Contact Card */}
            <div className="mt-8 rounded-2xl border border-[#39D5F5]/30 bg-[#092642]/85 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#39D5F5]/15 text-[#39D5F5]">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#F4F8FC]">التواصل المباشر عبر واتساب</h3>
                  <p className="text-xs text-[#A8B8C8]">
                    رسالة جاهزة تلقائياً حسب الباقة التي تختارها
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-[#39D5F5]/20 bg-[#061B32] p-4">
                <p className="text-xs text-[#A8B8C8]">الباقة المحددة حالياً</p>
                <p className="font-athletic mt-1 text-xl font-bold text-[#39D5F5]" dir="ltr">
                  {activePkgObj
                    ? `${activePkgObj.name} — ${activePkgObj.durationLabel} — ${activePkgObj.priceEgp} EGP`
                    : form.selectedPackage}
                </p>
              </div>

              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onTrackWhatsAppClick(form.selectedPackage)}
                className="mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#39D5F5] px-5 py-3 text-sm font-bold text-[#061B32] transition-colors hover:bg-[#8CEBFF] cyan-glow-cta"
              >
                <MessageCircle className="h-4 w-4" />
                <span>مراسلة المدرب على واتساب ({form.selectedPackage})</span>
              </a>

              <p className="mt-3 text-xs leading-relaxed text-[#A8B8C8]">
                ملاحظة: فتح محادثة واتساب لا يعني تأكيد الاشتراك أو الدفع تلقائياً؛ يتم تأكيد
                الاشتراك معك بعد مراجعة بياناتك.
              </p>
            </div>
          </div>

          {/* Lead Capture Form Side */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#39D5F5]/25 bg-[#092642]/80 p-6 sm:p-8">
              {submittedResult ? (
                <div data-testid="lead-success-box" className="py-6 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#39D5F5]/15 text-[#39D5F5]">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="mt-4 text-2xl font-extrabold text-[#F4F8FC]">
                    تم استلام طلبك بنجاح!
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#A8B8C8]">
                    شكراً لك {submittedResult.lead.fullName}. تم حفظ بياناتك للباقة{' '}
                    <span className="font-athletic font-bold text-[#39D5F5]">
                      {submittedResult.lead.selectedPackage}
                    </span>
                    . يمكنك الآن متابعة المحادثة عبر واتساب لإتمام خطوات التقييم والبدء.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={submittedResult.whatsappFollowUpUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => onTrackWhatsAppClick(submittedResult.lead.selectedPackage)}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#39D5F5] px-6 py-3 text-sm font-bold text-[#061B32] hover:bg-[#8CEBFF] cyan-glow-cta"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>متابعة الطلب عبر واتساب</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedResult(null);
                        setForm((prev) => ({
                          ...prev,
                          fullName: '',
                          age: '',
                          currentWeightKg: '',
                          heightCm: '',
                          whatsappNumber: '',
                          notes: '',
                        }));
                      }}
                      className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#39D5F5]/30 px-5 py-3 text-sm font-semibold text-[#F4F8FC] hover:border-[#39D5F5] cursor-pointer"
                    >
                      إرسال طلب آخر
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="lead-fullname" className="block text-sm font-semibold text-[#F4F8FC]">
                        الاسم الكامل *
                      </label>
                      <input
                        id="lead-fullname"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="أدخل اسمك الكامل"
                        className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/25 bg-[#061B32] px-4 py-3 text-sm text-[#F4F8FC] placeholder:text-[#A8B8C8]/50 focus:border-[#39D5F5] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="lead-age" className="block text-sm font-semibold text-[#F4F8FC]">
                        العمر *
                      </label>
                      <input
                        id="lead-age"
                        type="number"
                        required
                        min={14}
                        max={90}
                        value={form.age}
                        onChange={(e) => setForm({ ...form, age: e.target.value })}
                        placeholder="مثال: 26"
                        className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/25 bg-[#061B32] px-4 py-3 text-sm text-[#F4F8FC] tabular-nums placeholder:text-[#A8B8C8]/50 focus:border-[#39D5F5] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="lead-gender" className="block text-sm font-semibold text-[#F4F8FC]">
                        النوع (اختياري)
                      </label>
                      <select
                        id="lead-gender"
                        value={form.gender}
                        onChange={(e) => setForm({ ...form, gender: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/25 bg-[#061B32] px-4 py-3 text-sm text-[#F4F8FC] focus:border-[#39D5F5] focus:outline-none"
                      >
                        <option value="">غير محدد</option>
                        <option value="ذكر">ذكر</option>
                        <option value="أنثى">أنثى</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="lead-weight" className="block text-sm font-semibold text-[#F4F8FC]">
                        الوزن الحالي (كجم) *
                      </label>
                      <input
                        id="lead-weight"
                        type="number"
                        required
                        min={30}
                        max={300}
                        step="0.5"
                        value={form.currentWeightKg}
                        onChange={(e) => setForm({ ...form, currentWeightKg: e.target.value })}
                        placeholder="مثال: 82"
                        className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/25 bg-[#061B32] px-4 py-3 text-sm text-[#F4F8FC] tabular-nums placeholder:text-[#A8B8C8]/50 focus:border-[#39D5F5] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="lead-height" className="block text-sm font-semibold text-[#F4F8FC]">
                        الطول (سم) *
                      </label>
                      <input
                        id="lead-height"
                        type="number"
                        required
                        min={110}
                        max={250}
                        value={form.heightCm}
                        onChange={(e) => setForm({ ...form, heightCm: e.target.value })}
                        placeholder="مثال: 178"
                        className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/25 bg-[#061B32] px-4 py-3 text-sm text-[#F4F8FC] tabular-nums placeholder:text-[#A8B8C8]/50 focus:border-[#39D5F5] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="lead-goal" className="block text-sm font-semibold text-[#F4F8FC]">
                        الهدف الرئيسي *
                      </label>
                      <select
                        id="lead-goal"
                        value={form.mainGoal}
                        onChange={(e) => setForm({ ...form, mainGoal: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/25 bg-[#061B32] px-4 py-3 text-sm text-[#F4F8FC] focus:border-[#39D5F5] focus:outline-none"
                      >
                        <option value="خسارة الدهون (Fat Loss)">خسارة الدهون (Fat Loss)</option>
                        <option value="الزيادة العضلية (Muscle Gain)">الزيادة العضلية (Muscle Gain)</option>
                        <option value="إعادة تشكيل الجسم (Body Recomposition)">
                          إعادة تشكيل الجسم (Body Recomposition)
                        </option>
                        <option value="القوة والأداء الرياضي (Strength & Performance)">
                          القوة والأداء الرياضي (Strength & Performance)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="lead-exp" className="block text-sm font-semibold text-[#F4F8FC]">
                        الخبرة التدريبية *
                      </label>
                      <select
                        id="lead-exp"
                        value={form.trainingExperience}
                        onChange={(e) => setForm({ ...form, trainingExperience: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/25 bg-[#061B32] px-4 py-3 text-sm text-[#F4F8FC] focus:border-[#39D5F5] focus:outline-none"
                      >
                        <option value="مبتدئ (أقل من 6 أشهر)">مبتدئ (أقل من 6 أشهر)</option>
                        <option value="متوسط (6 أشهر - سنتان)">متوسط (6 أشهر - سنتان)</option>
                        <option value="متقدم (أكثر من سنتين)">متقدم (أكثر من سنتين)</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="lead-package" className="block text-sm font-semibold text-[#F4F8FC]">
                        الباقة المختارة *
                      </label>
                      <select
                        id="lead-package"
                        value={form.selectedPackage}
                        onChange={(e) => {
                          const code = e.target.value as PackageCode;
                          setForm({ ...form, selectedPackage: code });
                          onChangeSelectedPackage(code);
                        }}
                        className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/25 bg-[#061B32] px-4 py-3 text-sm font-bold text-[#39D5F5] focus:border-[#39D5F5] focus:outline-none"
                      >
                        {packages.map((p) => (
                          <option key={p.id} value={p.code}>
                            {p.name} — {p.durationLabel} — {p.priceEgp} EGP
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="lead-whatsapp" className="block text-sm font-semibold text-[#F4F8FC]">
                        رقم الواتساب *
                      </label>
                      <input
                        id="lead-whatsapp"
                        type="tel"
                        required
                        dir="ltr"
                        value={form.whatsappNumber}
                        onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                        placeholder="010xxxxxxxx"
                        className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/25 bg-[#061B32] px-4 py-3 text-left text-sm text-[#F4F8FC] tabular-nums placeholder:text-[#A8B8C8]/50 focus:border-[#39D5F5] focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="lead-notes" className="block text-sm font-semibold text-[#F4F8FC]">
                        ملاحظات إضافية أو إصابات (اختياري)
                      </label>
                      <textarea
                        id="lead-notes"
                        rows={3}
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        placeholder="اذكر أي تفاصيل حول مكان التمرين، عدد الأيام المتاحة، أو أي إصابات سابقة"
                        className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/25 bg-[#061B32] px-4 py-3 text-sm text-[#F4F8FC] placeholder:text-[#A8B8C8]/50 focus:border-[#39D5F5] focus:outline-none"
                      />
                    </div>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      data-testid="lead-form-error"
                      className="rounded-xl border border-rose-400/40 bg-rose-950/50 px-4 py-3 text-sm font-medium text-rose-200"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#39D5F5] px-6 py-3.5 text-base font-bold text-[#061B32] transition-all hover:bg-[#8CEBFF] disabled:opacity-60 cyan-glow-cta cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>{submitting ? 'جاري إرسال الطلب...' : 'إرسال طلب الاشتراك'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
