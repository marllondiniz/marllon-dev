/** Número comercial (DDI 55 + DDD + número, só dígitos). */
export const WHATSAPP_BUSINESS_NUMBER = "5527988792431";

export const WHATSAPP_SITE_INTRO = "Olá, vim pelo site zinid.tech";

export type WhatsAppFormField = {
  label: string;
  value: string;
};

export function buildWhatsAppMessage(fields: WhatsAppFormField[]): string {
  const lines = fields.map(({ label, value }) => {
    const trimmed = value.trim();
    return `${label}: ${trimmed || "—"}`;
  });
  return [WHATSAPP_SITE_INTRO, "", ...lines].join("\n");
}

export function buildWhatsAppUrl(
  fields: WhatsAppFormField[],
  phone: string = WHATSAPP_BUSINESS_NUMBER
): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(buildWhatsAppMessage(fields))}`;
}

/** Mensagem livre (CTAs que não são formulário), mantendo o intro padrão. */
export function buildWhatsAppUrlWithExtraLine(extraLine: string): string {
  const text = [WHATSAPP_SITE_INTRO, extraLine.trim()].filter(Boolean).join("\n\n");
  return `https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function openWhatsAppWithForm(fields: WhatsAppFormField[]): void {
  window.open(buildWhatsAppUrl(fields), "_blank", "noopener,noreferrer");
}