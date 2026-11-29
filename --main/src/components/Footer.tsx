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
    <footer className="bg-[#061B32] py-12 text-sm text-[#A8B8C8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-[#39D5F5]/15 pb-8 md:flex-row md:items-center">
          <div>
            <p className="font-athletic text-2xl font-bold tracking-wider text-[#F4F8FC]">
              {siteContent.brandName}
            </p>
            <p className="mt-1 text-xs text-[#A8B8C8]">{siteContent.coachTitle}</p>
          </div>

          <nav aria-label="روابط التذييل" className="flex flex-wrap items-center gap-6">
            <a href="#about" className="hover:text-[#F4F8FC] whitespace-nowrap">
              عن المدرب
            </a>
            <a href="#packages" className="hover:text-[#F4F8FC] whitespace-nowrap">
              الباقات
            </a>
            <a href="#quiz" className="hover:text-[#F4F8FC] whitespace-nowrap">
              اختر باقتك
            </a>
            <a href="#faq" className="hover:text-[#F4F8FC] whitespace-nowrap">
              الأسئلة الشائعة
            </a>
            <a href="#contact" className="hover:text-[#F4F8FC] whitespace-nowrap">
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
                className="font-athletic text-sm font-semibold tracking-wider text-[#8CEBFF] hover:text-[#39D5F5]"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-[#A8B8C8]/80 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {siteContent.brandName}. جميع الحقوق محفوظة.</p>
          <p>Online Personal Training &amp; Nutrition Coaching</p>
        </div>
      </div>
    </footer>
  );
}
