import { MessageSquareQuote, Star } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import type { TestimonialItem } from '../types/coaching';
import { sanitizeSafeUrl } from '../utils/whatsapp';

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="testimonials"
      className="border-b border-[#64BFEC]/15 bg-[#0E1C36] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-athletic text-sm font-bold tracking-widest text-[#64BFEC]">
            CLIENT TESTIMONIALS
          </p>
          <h2 className="mt-2 text-balance text-2xl font-extrabold text-[#D9F2FF] sm:text-4xl">
            آراء وتجارب المتدربين
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A6C8DE]">
            تجارب حقيقية لمتدربين خاضوا رحلة الالتزام والمتابعة معنا.
          </p>
        </div>

        {testimonials.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-[#64BFEC]/30 bg-[#142846]/50 p-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#64BFEC]/25 bg-[#0E1C36] text-[#64BFEC]">
              <MessageSquareQuote className="h-7 w-7" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#D9F2FF]">
              آراء المتدربين الحقيقية ستُعرض هنا
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#A6C8DE]">
              لا نعرض أي تقييمات وهمية. يمكنك إضافة تقييمات عملائك الحقيقية وصورهم من لوحة تحكم
              المدرب لتظهر في هذا القسم مباشرة.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item) => {
              const imgUrl = sanitizeSafeUrl(item.clientImageUrl);
              const showImg = Boolean(imgUrl) && !imgErrors[item.id];
              return (
                <motion.article
                  key={item.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.32 }}
                  className="glass-card flex flex-col justify-between rounded-2xl border border-[#64BFEC]/20 p-6"
                >
                  <div>
                    {item.rating !== null && item.rating >= 1 && (
                      <div
                        className="mb-3 flex items-center gap-1"
                        aria-label={`تقييم ${item.rating} من 5`}
                      >
                        {Array.from({ length: item.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-4 w-4 fill-[#64BFEC] text-[#64BFEC]"
                          />
                        ))}
                      </div>
                    )}
                    <p className="text-sm leading-relaxed text-[#D9F2FF]">{item.reviewText}</p>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-[#64BFEC]/15 pt-4">
                    {showImg ? (
                      <img
                        src={imgUrl}
                        alt={item.clientName}
                        referrerPolicy="no-referrer"
                        onError={() => setImgErrors((p) => ({ ...p, [item.id]: true }))}
                        className="h-10 w-10 rounded-full border border-[#64BFEC]/40 object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#64BFEC]/30 bg-[#0E1C36] text-sm font-bold text-[#64BFEC]">
                        {item.clientName.slice(0, 1)}
                      </div>
                    )}
                    <span className="text-sm font-bold text-[#D9F2FF]">{item.clientName}</span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
