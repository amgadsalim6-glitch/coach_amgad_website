import { Check, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { CoachingPackage, PackageCode } from '../types/coaching';
import { buildPackageWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

interface PackagesSectionProps {
  bannerTagline: string;
  packages: CoachingPackage[];
  whatsappNumber: string;
  selectedPackage: PackageCode;
  onSelectPackageForForm: (code: PackageCode) => void;
  onTrackWhatsAppClick: (code: PackageCode) => void;
}

export function PackagesSection({
  bannerTagline,
  packages,
  whatsappNumber,
  selectedPackage,
  onSelectPackageForForm,
  onTrackWhatsAppClick,
}: PackagesSectionProps) {
  const reducedMotion = useReducedMotion();
  const taglineParts = bannerTagline
    .split('•')
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <section
      id="packages"
      className="relative overflow-hidden border-b border-[#64BFEC]/15 bg-[#0E1C36] py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[440px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#64BFEC]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div
            className="font-athletic inline-flex flex-wrap items-center justify-center gap-2 text-lg font-bold tracking-widest text-[#D9F2FF] sm:text-2xl"
            dir="ltr"
          >
            {taglineParts.map((part, idx) => (
              <span key={part + idx} className="inline-flex items-center gap-2">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#64BFEC]">
                    •
                  </span>
                )}
                <span>{part}</span>
              </span>
            ))}
          </div>
          <h2 className="mt-3 text-balance text-2xl font-extrabold text-[#D9F2FF] sm:text-4xl">
            باقات الأونلاين كوتشينج
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#A6C8DE] sm:text-base">
            اختر الباقة التي تناسب مدة التزامك ومستوى المتابعة المطلوب، وابدأ خطتك المخصصة مباشرة.
          </p>
        </div>

        {/* 3-Card Layout matching reference image: BASIC | PRO (Highlighted Cyan) | VIP */}
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3 lg:items-center lg:gap-5">
          {packages.map((pkg, idx) => {
            const isPro = pkg.isHighlighted;
            const waMsg = buildPackageWhatsAppMessage(pkg);
            const waUrl = buildWhatsAppUrl(whatsappNumber, waMsg);
            const isSelectedInForm = selectedPackage === pkg.code;

            return (
              <motion.article
                key={pkg.id}
                data-testid={`package-card-${pkg.code}`}
                initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className={
                  isPro
                    ? 'relative flex flex-col justify-between rounded-2xl bg-gradient-to-b from-[#8CEBFF] via-[#62E1FA] to-[#39D5F5] p-7 text-[#061B32] shadow-2xl cyan-glow-card transition-transform duration-200 hover:-translate-y-1 lg:py-10'
                    : 'relative flex flex-col justify-between rounded-2xl border border-[#39D5F5]/40 bg-[#092642]/95 p-7 text-[#F4F8FC] transition-all duration-200 hover:-translate-y-1 hover:border-[#39D5F5]'
                }
              >
                <div>
                  {/* Package Name, Duration & Price matching reference typography */}
                  <div dir="ltr" className="text-left">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3
                        className={`font-athletic text-4xl font-extrabold tracking-wide sm:text-5xl ${
                          isPro ? 'text-[#0E1C36]' : 'text-[#D9F2FF]'
                        }`}
                      >
                        {pkg.name}
                      </h3>
                      {isPro && (
                        <span className="font-athletic text-xs font-bold tracking-widest text-[#0E1C36]/80">
                          MOST POPULAR
                        </span>
                      )}
                    </div>

                    <p
                      className={`font-athletic mt-1 text-xl font-bold tracking-wider tabular-nums ${
                        isPro ? 'text-[#0E1C36]/90' : 'text-[#D9F2FF]'
                      }`}
                    >
                      {pkg.durationLabel}
                    </p>

                    <div className="mt-2 flex items-baseline gap-1.5">
                      <span
                        className={`font-athletic text-4xl font-extrabold tabular-nums sm:text-5xl ${
                          isPro ? 'text-[#0E1C36]' : 'text-[#64BFEC]'
                        }`}
                      >
                        {pkg.priceEgp}
                      </span>
                      <span
                        className={`font-athletic text-xl font-bold ${
                          isPro ? 'text-[#0E1C36]' : 'text-[#D9F2FF]'
                        }`}
                      >
                        EGP
                      </span>
                    </div>
                  </div>

                  <p
                    dir="rtl"
                    className={`mt-3 text-right text-xs leading-relaxed ${
                      isPro ? 'font-semibold text-[#0E1C36]/85' : 'text-[#A6C8DE]'
                    }`}
                  >
                    {pkg.taglineAr}
                  </p>

                  {/* Hairline Divider matching reference */}
                  <div
                    className={`my-5 h-px w-full ${
                      isPro ? 'bg-[#0E1C36]/25' : 'bg-[#64BFEC]/25'
                    }`}
                  />

                  {/* Checklist */}
                  <ul className="space-y-3 text-sm sm:text-base" dir="ltr">
                    {pkg.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-left">
                        <Check
                          className={`mt-0.5 h-5 w-5 shrink-0 stroke-[2.5] ${
                            isPro ? 'text-[#0E1C36]' : 'text-[#64BFEC]'
                          }`}
                        />
                        <span
                          className={`font-semibold leading-snug ${
                            isPro ? 'text-[#0E1C36]' : 'text-[#D9F2FF]'
                          }`}
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Package CTAs */}
                <div className="mt-8 space-y-2.5">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onTrackWhatsAppClick(pkg.code)}
                    className={
                      isPro
                        ? 'flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#061B32] px-5 py-3 text-sm font-bold text-[#F4F8FC] whitespace-nowrap transition-colors hover:bg-[#092642] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#061B32]'
                        : 'flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#39D5F5] px-5 py-3 text-sm font-bold text-[#061B32] whitespace-nowrap transition-colors hover:bg-[#8CEBFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8CEBFF]'
                    }
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>اشترك في {pkg.name} عبر واتساب</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectPackageForForm(pkg.code)}
                    className={
                      isPro
                        ? `flex min-h-[44px] w-full items-center justify-center rounded-xl border px-4 py-2.5 text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                            isSelectedInForm
                              ? 'border-[#0E1C36] bg-[#0E1C36]/15 text-[#0E1C36]'
                              : 'border-[#0E1C36]/35 text-[#0E1C36] hover:bg-[#0E1C36]/10'
                          }`
                        : `flex min-h-[44px] w-full items-center justify-center rounded-xl border px-4 py-2.5 text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                            isSelectedInForm
                              ? 'border-[#64BFEC] bg-[#64BFEC]/15 text-[#D9F2FF]'
                              : 'border-[#64BFEC]/30 text-[#A6C8DE] hover:border-[#64BFEC] hover:text-[#D9F2FF]'
                          }`
                    }
                  >
                    {isSelectedInForm
                      ? `تم اختيار ${pkg.name} في نموذج الاشتراك`
                      : `سجّل بياناتك لباقة ${pkg.name}`}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
