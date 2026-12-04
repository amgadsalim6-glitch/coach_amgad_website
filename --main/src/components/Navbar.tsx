import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';

interface NavbarProps {
  brandName: string;
  onStartClick: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'عن المدرب' },
  { href: '#transformations', label: 'التحولات' },
  { href: '#packages', label: 'الباقات' },
  { href: '#quiz', label: 'اختر باقتك' },
  { href: '#faq', label: 'الأسئلة' },
];

export function Navbar({ brandName, onStartClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <header className="sticky top-0 z-40 border-b border-[#64BFEC]/15 bg-[#0E1C36]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-athletic text-2xl font-bold tracking-wider text-[#D9F2FF] whitespace-nowrap shrink-0 transition-colors hover:text-[#64BFEC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#64BFEC]"
        >
          {brandName}
        </a>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A6C8DE]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#D9F2FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#64BFEC] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-[#64BFEC] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onStartClick}
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#64BFEC] px-5 py-2.5 text-sm font-bold text-[#0E1C36] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#D9F2FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9F2FF] cyan-glow-cta cursor-pointer"
          >
            ابدأ الآن
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-[#64BFEC]/25 bg-[#142846] text-[#D9F2FF] hover:border-[#64BFEC]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden border-t border-[#64BFEC]/15 bg-[#0E1C36] px-4 py-5"
          >
            <nav aria-label="قائمة الجوال" className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#D9F2FF] hover:bg-[#142846]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onStartClick();
                }}
                className="mt-2 flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#64BFEC] px-4 py-3 text-base font-bold text-[#0E1C36]"
              >
                ابدأ تحولك الآن
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
