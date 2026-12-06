export const PRIMARY_WHATSAPP_NUMBER = '5212213050039';
export const PRIMARY_WHATSAPP_BASE = 'https://wa.me/5212213050039';

export const PRIMARY_PHONE = {
  display: '+52 221 305 0039',
  tel: 'tel:+522213050039',
  wa: PRIMARY_WHATSAPP_BASE,
} as const;

export const ADDITIONAL_PHONES = [
  { display: '+52 222 459 6850', tel: 'tel:+522224596850' },
  { display: '+52 222 931 4656', tel: 'tel:+522229314656' },
] as const;

export const CORPORATE_EMAILS = [
  'ventas@verticeehs.com',
  'oswaldo.galan@verticeehs.com',
  'emanuel.torres@verticeehs.com',
] as const;

export function buildPrimaryWhatsAppUrl(text: string): string {
  return `${PRIMARY_WHATSAPP_BASE}?text=${encodeURIComponent(text)}`;
}
