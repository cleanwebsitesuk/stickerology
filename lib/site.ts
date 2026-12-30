// Proof of customer satisfaction only. The site does not send people here to buy.
export const EBAY_FEEDBACK_URL =
  "https://www.ebay.co.uk/str/stickerologyuk?_tab=feedback";

export const PHONE = { label: "07908 078852", href: "tel:+447908078852" };

/** Opens a WhatsApp chat with us, with the message already written if given. */
export function whatsappLink(text?: string) {
  const chat = "https://wa.me/447908078852";
  return text ? `${chat}?text=${encodeURIComponent(text)}` : chat;
}
