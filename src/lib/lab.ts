export const LAB = {
  nameEn: "Mukkonam Labs",
  nameTa: "முக்கோணம் லேப்ஸ்",
  head: "R. Yaswin Prasath",
  headQual: "DPT, DMLT",
  hoursEn: "6:30 am–9:00 pm, every day",
  hoursTa: "காலை 6:30–இரவு 9:00, தினமும்",
  addressEn:
    "Balaji Complex, Mukkonam, Udumalaipettai to Pollachi Main Rd, Udumalaipettai, Tamil Nadu 642122",
  addressTa:
    "Balaji Complex, Mukkonam, Udumalaipettai to Pollachi Main Rd, Udumalaipettai, Tamil Nadu 642122",
  mapUrl: "https://share.google/UfnNsKQ3QjT2BQbBu",
  whatsapp: "919842386473",
  phones: ["90259 17423", "98423 86473", "97919 59533"],
};

export const telHref = (p: string) => `tel:+91${p.replace(/\D/g, "")}`;

export type WaEnquiry = {
  name: string;
  phone: string;
  service: string;
  date: string;
  homeCollection: boolean;
  message: string;
};

/** Chat template sent to the lab's WhatsApp when a visitor submits the contact form. */
export function buildWhatsAppMessage(e: WaEnquiry): string {
  const lines = [
    "வணக்கம் Mukkonam Labs 🙏",
    "Test booking / enquiry:",
    "",
    `👤 Name: ${e.name}`,
    `📞 Phone: ${e.phone}`,
  ];
  if (e.service) lines.push(`🧪 Test / Package: ${e.service}`);
  if (e.date) lines.push(`📅 Preferred date: ${e.date}`);
  lines.push(`🏠 Home collection: ${e.homeCollection ? "Yes" : "No"}`);
  if (e.message) lines.push("", `📝 ${e.message}`);
  return lines.join("\n");
}

export function whatsAppUrl(e: WaEnquiry): string {
  return `https://wa.me/${LAB.whatsapp}?text=${encodeURIComponent(buildWhatsAppMessage(e))}`;
}
