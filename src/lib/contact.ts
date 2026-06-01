/** Supplier WhatsApp number in international format without the leading + */
export const SUPPLIER_WHATSAPP_NUMBER = "923045664321";

export const SUPPLIER_WHATSAPP_URL = `https://wa.me/${SUPPLIER_WHATSAPP_NUMBER}`;

/** Maps legacy in-page contact anchors to the supplier WhatsApp chat. */
export function resolveContactHref(href: string): string {
  if (href === "#contact") {
    return SUPPLIER_WHATSAPP_URL;
  }

  return href;
}

export function isExternalHref(href: string): boolean {
  return href.startsWith("http://") || href.startsWith("https://");
}
