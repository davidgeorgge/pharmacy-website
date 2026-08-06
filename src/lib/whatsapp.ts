import { CONTACT_DATA } from '../content';

const WHATSAPP_NUMBER = `20${CONTACT_DATA.whatsapp}`;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

export function getGeneralWhatsAppUrl(): string {
  return buildWhatsAppUrl('مرحبًا، أرغب في الاستفسار عن خدمات صيدلية د. مينريت فائق.');
}

export function getServiceWhatsAppUrl(serviceTitle: string, customMsg?: string): string {
  if (customMsg) {
    return buildWhatsAppUrl(customMsg);
  }
  return buildWhatsAppUrl(`مرحبًا، أرغب في الاستفسار عن خدمة: ${serviceTitle}`);
}
