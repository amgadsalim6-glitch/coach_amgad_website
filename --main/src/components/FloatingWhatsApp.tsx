import { MessageCircle } from 'lucide-react';
import type { CoachingPackage, PackageCode } from '../types/coaching';
import { buildPackageWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

interface FloatingWhatsAppProps {
  whatsappNumber: string;
  selectedPackage: PackageCode;
  packages: CoachingPackage[];
  onTrackWhatsAppClick: (code: PackageCode) => void;
}

export function FloatingWhatsApp({
  whatsappNumber,
  selectedPackage,
  packages,
  onTrackWhatsAppClick,
}: FloatingWhatsAppProps) {
  const pkg = packages.find((p) => p.code === selectedPackage);
  const url = buildWhatsAppUrl(
    whatsappNumber,
    buildPackageWhatsAppMessage(pkg ?? selectedPackage),
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`تواصل عبر واتساب بخصوص باقة ${selectedPackage}`}
      onClick={() => onTrackWhatsAppClick(selectedPackage)}
      className="fixed bottom-5 end-5 z-30 inline-flex h-12 items-center gap-2 rounded-full border border-[#D9F2FF]/50 bg-[#64BFEC] px-4 text-sm font-bold text-[#0E1C36] shadow-xl transition-transform hover:scale-105 hover:bg-[#D9F2FF] cyan-glow-cta"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">واتساب ({selectedPackage})</span>
    </a>
  );
}
