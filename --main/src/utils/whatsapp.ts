import type { CoachingPackage, PackageCode } from '../types/coaching';

export const DEFAULT_WHATSAPP_MESSAGES: Record<PackageCode, string> = {
  BASIC:
    "Hello Coach! I'm interested in the BASIC 45-day online coaching package. I'd like to know how to get started.",
  PRO:
    "Hello Coach! I'm interested in the PRO 90-day online coaching package. I'd like to start my transformation.",
  VIP:
    "Hello Coach! I'm interested in the VIP 135-day online coaching package. I'd like to know more about the VIP coaching experience.",
};

export function normalizeWhatsAppDigits(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (!digits) return '';
  // Normalize common Egyptian local numbers (e.g. 010xxxxxxxx -> 2010xxxxxxxx)
  if (digits.startsWith('01') && digits.length === 11) {
    return `2${digits}`;
  }
  return digits;
}

export function buildPackageWhatsAppMessage(
  pkgOrCode: CoachingPackage | PackageCode,
  leadContext?: { fullName?: string; mainGoal?: string },
): string {
  const code = typeof pkgOrCode === 'string' ? pkgOrCode : pkgOrCode.code;
  const customTemplate =
    typeof pkgOrCode === 'string' ? '' : pkgOrCode.whatsappMessageTemplate?.trim();

  const baseMessage = customTemplate || DEFAULT_WHATSAPP_MESSAGES[code] || DEFAULT_WHATSAPP_MESSAGES.PRO;

  if (leadContext?.fullName) {
    const goalPart = leadContext.mainGoal ? ` | Goal: ${leadContext.mainGoal}` : '';
    return `${baseMessage}\n\nName: ${leadContext.fullName}${goalPart}`;
  }

  return baseMessage;
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const normalized = normalizeWhatsAppDigits(phone);
  const encodedText = encodeURIComponent(message);
  if (!normalized) {
    return `https://wa.me/?text=${encodedText}`;
  }
  return `https://wa.me/${normalized}?text=${encodedText}`;
}

export function sanitizeSafeUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/uploads/') || trimmed.startsWith('/assets/') || trimmed.startsWith('#')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}
