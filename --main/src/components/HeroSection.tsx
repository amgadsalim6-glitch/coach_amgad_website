import { ArrowLeft, Dumbbell, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import type { SiteContent } from '../types/coaching';
import { sanitizeSafeUrl } from '../utils/whatsapp';

interface HeroSectionProps {
  siteContent: SiteContent;
  coachFullName: string;
  onStartTransformation: () => void;
  onExplorePackages: () => void;
}

export function HeroSection({
  siteContent,
  coachFullName,
  onStartTransformation,
  onExplorePackages,
}: HeroSectionProps) {
  const reducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);
  const heroImg = sanitizeSafeUrl(siteContent.heroImageUrl);
  const hasPhoto = Boolean(heroImg) && !imgError;

  const displayCoachName = coachFullName.trim() || siteContent.brandName;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#39D5F5]/15 bg-[#061B32] bg-athletic-grid"
    >
      {/* Subtle cyan ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 start-1/3 h-96 w-96 rounded-full bg-[#39D5F5]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 end-0 h-80 w-80 rounded-full bg-[#8CEBFF]/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Copy Column */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-[#8CEBFF]">
              <span>{displayCoachName}</span>
              <span aria-hidden="true" className="text-[#39D5F5]/60">
                ·
              </span>
              <span className="text-[#A8B8C8]">{siteContent.coachTitle}</span>
            </div>

            <h1 className="mt-4 max-w-2xl text-balance text-3xl font-extrabold leading-[1.2] tracking-tight text-[#F4F8FC] sm:text-5xl lg:text-[3.35rem]">
              {siteContent.heroHeadlineAr}
            </h1>

            <p className="font-athletic mt-3 text-lg font-bold tracking-wider text-[#39D5F5] sm:text-2xl" dir="ltr">
              {siteContent.heroHeadlineEn}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A8B8C8] sm:text-lg">
              {siteContent.heroSubtextAr}
            </p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A8B8C8]/80" dir="ltr">
              {siteContent.heroSubtextEn}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartTransformation}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#39D5F5] px-7 py-3.5 text-base font-bold text-[#061B32] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#8CEBFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8CEBFF] cyan-glow-cta cursor-pointer"
              >
                <span>{siteContent.heroPrimaryCta}</span>
                <ArrowLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onExplorePackages}
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#39D5F5]/40 bg-[#092642]/70 px-7 py-3.5 text-base font-semibold text-[#F4F8FC] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#39D5F5] hover:bg-[#092642] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39D5F5] cursor-pointer"
              >
                {siteContent.heroSecondaryCta}
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#39D5F5]/15 pt-6 text-sm text-[#A8B8C8]">
              <span>Muscle Gain</span>
              <span aria-hidden="true" className="text-[#39D5F5]">
                •
              </span>
              <span>Fat Loss</span>
              <span aria-hidden="true" className="text-[#39D5F5]">
                •
              </span>
              <span>Body Recomposition</span>
              <span aria-hidden="true" className="text-[#39D5F5]">
                •
              </span>
              <span>Online Coaching</span>
            </div>
          </motion.div>

          {/* Visual Focal Column */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[360px] overflow-hidden rounded-2xl border border-[#39D5F5]/30 bg-gradient-to-b from-[#092642] to-[#061B32] shadow-2xl">
              {hasPhoto ? (
                <>
                  <img
                    src={heroImg}
                    alt={`${displayCoachName} - صورة المدرب الشخصي`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full min-h-[360px] object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061B32]/85 via-[#061B32]/15 to-transparent"
                  />
                </>
              ) : (
                <div className="flex h-full min-h-[380px] flex-col justify-between bg-[radial-gradient(circle_at_top_left,rgba(57,213,245,0.18),transparent_55%)] p-6 sm:p-8">
                  <div className="flex items-center justify-between text-xs font-semibold tracking-widest text-[#8CEBFF]">
                    <span>PERSONAL COACHING IDENTITY</span>
                    <Dumbbell className="h-5 w-5 text-[#39D5F5]" />
                  </div>

                  <div className="my-6 space-y-4">
                    <div className="rounded-xl border border-[#39D5F5]/25 bg-[#061B32]/85 p-5">
                      <p className="font-athletic text-xs font-bold tracking-widest text-[#39D5F5]" dir="ltr">
                        STRUCTURED TRANSFORMATION SYSTEM
                      </p>
                      <p className="mt-2 text-lg font-extrabold leading-snug text-[#F4F8FC]">
                        تدريب مصمم لمستواك، وتغذية محسوبة لأهدافك
                      </p>
                      <div className="mt-4 grid grid-cols-3 gap-2.5 text-center" dir="ltr">
                        <div className="rounded-lg border border-[#39D5F5]/20 bg-[#092642] px-2 py-2.5">
                          <p className="font-athletic text-sm font-bold text-[#39D5F5]">BASIC</p>
                          <p className="font-athletic text-[11px] text-[#A8B8C8]">45 DAYS</p>
                        </div>
                        <div className="rounded-lg border border-[#8CEBFF] bg-[#39D5F5]/15 px-2 py-2.5">
                          <p className="font-athletic text-sm font-bold text-[#8CEBFF]">PRO</p>
                          <p className="font-athletic text-[11px] text-[#F4F8FC]">90 DAYS</p>
                        </div>
                        <div className="rounded-lg border border-[#39D5F5]/20 bg-[#092642] px-2 py-2.5">
                          <p className="font-athletic text-sm font-bold text-[#39D5F5]">VIP</p>
                          <p className="font-athletic text-[11px] text-[#A8B8C8]">135 DAYS</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-[#39D5F5]/15 pt-4 text-xs text-[#A8B8C8]">
                    <span className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-[#39D5F5]" />
                      <span>يمكنك رفع صورتك الشخصية في الواجهة الرئيسية من لوحة التحكم</span>
                    </span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
