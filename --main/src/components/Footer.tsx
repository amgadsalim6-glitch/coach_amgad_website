import type { SiteContent } from '../types/coaching';
import { sanitizeSafeUrl } from '../utils/whatsapp';

interface FooterProps {
  siteContent: SiteContent;
}

export function Footer({ siteContent }: FooterProps) {
  const socialLinks = [
    { label: 'Instagram', url: sanitizeSafeUrl(siteContent.socialInstagram) },
    { label: 'TikTok', url: sanitizeSafeUrl(siteContent.socialTiktok) },
    { label: 'YouTube', url: sanitizeSafeUrl(siteContent.socialYoutube) },
    { label: 'Facebook', url: sanitizeSafeUrl(siteContent.socialFacebook) },
  ].filter((item) => Boolean(item.url));

  return (
    <footer className="bg-[#0E1C36] py-12 text-sm text-[#A6C8DE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-[#64BFEC]/15 pb-8 md:flex-row md:items-center">
          <div>
            <p className="font-athletic text-2xl font-bold tracking-wider text-[#D9F2FF]">
              {siteContent.brandName}
            </p>
            <p className="mt-1 text-xs text-[#A6C8DE]">{siteContent.coachTitle}</p>
          </div>

          <nav aria-label="روابط التذييل" className="flex flex-wrap items-center gap-6">
            <a href="#about" className="hover:text-[#D9F2FF] whitespace-nowrap">
              عن المدرب
            </a>
            <a href="#packages" className="hover:text-[#D9F2FF] whitespace-nowrap">
              الباقات
            </a>
            <a href="#quiz" className="hover:text-[#D9F2FF] whitespace-nowrap">
              اختر باقتك
            </a>
            <a href="#faq" className="hover:text-[#D9F2FF] whitespace-nowrap">
              الأسئلة الشائعة
            </a>
            <a href="#contact" className="hover:text-[#D9F2FF] whitespace-nowrap">
              الاشتراك
            </a>
          </nav>

          <div className="flex flex-wrap items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-athletic text-sm font-semibold tracking-wider text-[#D9F2FF] hover:text-[#64BFEC]"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-[#A6C8DE]/80 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {siteContent.brandName}. جميع الحقوق محفوظة.</p>
          <p>Online Personal Training &amp; Nutrition Coaching</p>
        </div>
      </div>
    </footer>
  );
}
