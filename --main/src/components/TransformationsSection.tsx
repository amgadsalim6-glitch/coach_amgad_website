import { ImagePlus, Quote } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { TransformationItem } from '../types/coaching';
import { BeforeAfterSlider } from './BeforeAfterSlider';

interface TransformationsSectionProps {
  transformations: TransformationItem[];
}

export function TransformationsSection({ transformations }: TransformationsSectionProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="transformations"
      className="border-b border-[#64BFEC]/15 bg-[#0E1C36] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-athletic text-sm font-bold tracking-widest text-[#64BFEC]">
            CLIENT TRANSFORMATIONS
          </p>
          <h2 className="mt-2 text-balance text-2xl font-extrabold text-[#D9F2FF] sm:text-4xl">
            نتائج وتحولات حقيقية
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A6C8DE]">
            تحولات موثقة لمشتركين التزموا بالخطة التدريبية والغذائية. اسحب المؤشر لمقارنة الصور قبل
            وبعد.
          </p>
        </div>

        {transformations.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-[#64BFEC]/30 bg-[#142846]/50 p-10 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#64BFEC]/30 bg-[#64BFEC]/[0.06] text-[#64BFEC] shadow-[inset_0_0_12px_rgba(100,191,236,0.08)] backdrop-blur-sm">
              <ImagePlus className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#D9F2FF]">
              معرض التحولات الحقيقية جاهز للنشر
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#A6C8DE]">
              نلتزم بالشفافية التامة ولا نعرض أي نتائج مفبركة. فور قيام المدرب برفع صور وقصص
              المتدربين الحقيقية من لوحة التحكم، ستظهر هنا مع أداة المقارنة التفاعلية قبل وبعد.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {transformations.map((item) => (
              <motion.article
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35 }}
                className="glass-card group flex flex-col rounded-2xl border border-[#64BFEC]/20 p-5"
              >
                <BeforeAfterSlider
                  beforeUrl={item.beforeImageUrl}
                  afterUrl={item.afterImageUrl}
                  clientName={item.clientName}
                />

                <div className="mt-5 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#D9F2FF]">
                    <span>{item.mainGoal}</span>
                    <span aria-hidden="true" className="text-[#64BFEC]/60">
                      ·
                    </span>
                    <span className="tabular-nums">{item.durationLabel}</span>
                    {(item.startingWeight || item.finalWeight) && (
                      <>
                        <span aria-hidden="true" className="text-[#64BFEC]/60">
                          ·
                        </span>
                        <span dir="ltr" className="tabular-nums text-[#A6C8DE]">
                          {item.startingWeight} → {item.finalWeight}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-2 text-xl font-bold text-[#D9F2FF]">{item.clientName}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A6C8DE]">{item.story}</p>

                  {item.testimonialQuote && (
                    <blockquote className="mt-4 border-t border-[#64BFEC]/15 pt-3 text-xs leading-relaxed text-[#D9F2FF]/90">
                      <span className="mb-1 me-1 inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#64BFEC]/25 bg-[#64BFEC]/[0.06] align-middle text-[#64BFEC] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[#64BFEC]/55 group-hover:shadow-[0_0_16px_rgba(100,191,236,0.18)] motion-reduce:transition-none motion-reduce:transform-none">
                        <Quote className="h-4 w-4" />
                      </span>
                      {item.testimonialQuote}
                    </blockquote>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
