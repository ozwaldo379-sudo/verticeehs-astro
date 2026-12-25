export const PRIMARY_WHATSAPP_NUMBER = '5212215260489';
export const PRIMARY_WHATSAPP_BASE = 'https://wa.me/5212215260489';

// Enlace oficial de WhatsApp Business para los botones generales. No admite ?text=;
// los botones que llevan datos (calculadora, semáforo, catálogo, formulario) usan PRIMARY_WHATSAPP_BASE.
export const WHATSAPP_BUSINESS_LINK = 'https://wa.me/message/SSECIHPNUW32M1';

export const PRIMARY_PHONE = {
  display: '+52 221 526 0489',
  tel: 'tel:+522215260489',
  wa: WHATSAPP_BUSINESS_LINK,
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
