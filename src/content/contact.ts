export const CONTACT = {
  phone: "+201061286191",
  phoneDisplay: "+20 106 128 6191",
  whatsapp: "201061286191",
  email: "info@nassaradvisory.com",
} as const;

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${CONTACT.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
