import { EMAIL, WHATSAPP } from "@/lib/site";

/** Link that starts a message to us, already filled in where possible. */
export function messageLink(text: string) {
  const body = encodeURIComponent(text);
  if (WHATSAPP) return `https://wa.me/${WHATSAPP}?text=${body}`;
  if (EMAIL) return `mailto:${EMAIL}?subject=Sign%20enquiry&body=${body}`;
  return "#contact";
}
