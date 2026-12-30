export const PHONE = { label: "07908 078852", href: "tel:+447908078852" };

/** Opens a WhatsApp chat with us, with the message already written if given. */
export function whatsappLink(text?: string) {
  const chat = "https://wa.me/447908078852";
  return text ? `${chat}?text=${encodeURIComponent(text)}` : chat;
}
