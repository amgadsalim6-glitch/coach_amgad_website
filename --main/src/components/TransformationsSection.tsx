import { ImagePlus, Quote } from 'lucide-react';
import type { TransformationItem } from '../types/coaching';
import { BeforeAfterSlider } from './BeforeAfterSlider';

interface TransformationsSectionProps {
  transformations: TransformationItem[];
}

export function TransformationsSection({ transformations }: TransformationsSectionProps) {
  return (
    <section
      id="transformations"
      className="border-b border-[#39D5F5]/15 bg-[#061B32] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-athletic text-sm font-bold tracking-widest text-[#39D5F5]">
            CLIENT TRANSFORMATIONS
          </p>
          <h2 className="mt-2 text-balance text-2xl font-extrabold text-[#F4F8FC] sm:text-4xl">
            نتائج وتحولات حقيقية
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A8B8C8]">
            تحولات موثقة لمشتركين التزموا بالخطة التدريبية والغذائية. اسحب المؤشر لمقارنة الصور قبل
            وبعد.
          </p>
        </div>

        {transformations.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-[#39D5F5]/30 bg-[#092642]/50 p-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#39D5F5]/25 bg-[#061B32] text-[#39D5F5]">
              <ImagePlus className="h-7 w-7" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#F4F8FC]">
              معرض التحولات الحقيقية جاهز للنشر
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#A8B8C8]">
              نلتزم بالشفافية التامة ولا نعرض أي نتائج مفبركة. فور قيام المدرب برفع صور وقصص
              المتدربين الحقيقية من لوحة التحكم، ستظهر هنا مع أداة المقارنة التفاعلية قبل وبعد.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {transformations.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#39D5F5]/20 bg-[#092642]/80 p-5"
              >
                <BeforeAfterSlider
                  beforeUrl={item.beforeImageUrl}
                  afterUrl={item.afterImageUrl}
                  clientName={item.clientName}
                />

                <div className="mt-5 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#8CEBFF]">
                    <span>{item.mainGoal}</span>
                    <span aria-hidden="true" className="text-[#39D5F5]/60">
                      ·
                    </span>
                    <span className="tabular-nums">{item.durationLabel}</span>
                    {(item.startingWeight || item.finalWeight) && (
                      <>
                        <span aria-hidden="true" className="text-[#39D5F5]/60">
                          ·
                        </span>
                        <span dir="ltr" className="tabular-nums text-[#A8B8C8]">
                          {item.startingWeight} → {item.finalWeight}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-2 text-xl font-bold text-[#F4F8FC]">{item.clientName}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A8B8C8]">{item.story}</p>

                  {item.testimonialQuote && (
                    <blockquote className="mt-4 border-t border-[#39D5F5]/15 pt-3 text-xs leading-relaxed text-[#F4F8FC]/90">
                      <Quote className="mb-1 inline-block h-3.5 w-3.5 text-[#39D5F5]" />{' '}
                      {item.testimonialQuote}
                    </blockquote>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
