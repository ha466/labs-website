import { describe, expect, it } from "vitest";
import { whatsAppUrl, buildWhatsAppMessage, telHref } from "@/lib/lab";

const e = {
  name: "Ravi",
  phone: "9876543210",
  service: "Mini Health Package",
  date: "",
  homeCollection: true,
  message: "",
};
describe("contact", () => {
  it("sends to the lab's WhatsApp number 98423 86473", () => {
    expect(whatsAppUrl(e).startsWith("https://wa.me/919842386473?text=")).toBe(true);
  });
  it("puts form details into the chat template", () => {
    const m = buildWhatsAppMessage(e);
    expect(m).toContain("Name: Ravi");
    expect(m).toContain("Home collection: Yes");
  });
  it("dials phone numbers", () => expect(telHref("90259 17423")).toBe("tel:+919025917423"));
});
