import { createFileRoute } from "@tanstack/react-router";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { LAB, telHref, whatsAppUrl } from "@/lib/lab";
import { useT } from "@/lib/i18n";
import { PACKAGES } from "@/lib/prices";
import { pageHead } from "@/lib/seo";
import { GOOGLE_LISTING } from "@/lib/google-listing";

export const Route = createFileRoute("/contact")({
  validateSearch: z.object({ service: z.string().optional() }),
  head: () =>
    pageHead(
      "Contact Blood Test Lab in Mukkonam, Udumalai | Mukkonam Labs",
      `Visit Mukkonam Labs at ${LAB.addressEn}. Open 6:30 am–9 pm. Call 98423 86473 or book blood tests and home collection on WhatsApp.`,
      "/contact",
    ),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(1).max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{10,15}$/),
  service: z.string().max(120),
  date: z.string().max(20),
  homeCollection: z.boolean(),
  message: z.string().trim().max(500),
});

function Contact() {
  const t = useT();
  const { service: initial } = Route.useSearch();
  const [error, setError] = useState("");
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const res = schema.safeParse({
      name: String(f.get("name") ?? ""),
      phone: String(f.get("phone") ?? ""),
      service: String(f.get("service") ?? ""),
      date: String(f.get("date") ?? ""),
      homeCollection: f.get("home") === "on",
      message: String(f.get("message") ?? ""),
    });
    if (!res.success) {
      setError(
        t(
          "Please enter your name and a valid phone number.",
          "உங்கள் பெயர் மற்றும் சரியான தொலைபேசி எண்ணை உள்ளிடவும்.",
        ),
      );
      return;
    }
    setError("");
    window.open(whatsAppUrl(res.data), "_blank", "noopener");
  };
  const field =
    "mt-1.5 w-full rounded-xl border bg-background px-4 py-3 outline-hidden focus:border-primary";
  return (
    <div className="container-site py-12 md:py-16">
      <h1 className="text-4xl font-extrabold tracking-tight text-primary-deep sm:text-5xl">
        {t("Contact & directions", "தொடர்பு & வழி")}
      </h1>
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-6">
          <div className="rounded-3xl border bg-card p-6">
            <h2 className="text-xl font-bold">{t("Tap to call", "அழைக்க தொடவும்")}</h2>
            <div className="mt-4 grid gap-3">
              {LAB.phones.map((p) => (
                <a
                  key={p}
                  href={telHref(p)}
                  className="flex items-center gap-3 rounded-2xl bg-secondary px-5 py-4 text-lg font-bold text-primary-deep"
                >
                  <Phone className="h-5 w-5 shrink-0 text-primary" /> {p}
                </a>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border bg-card p-6">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <MapPin className="h-5 w-5 text-primary" /> {t(LAB.addressEn, LAB.addressTa)}
            </h2>
            <p lang="en" className="mt-4 font-semibold">
              {GOOGLE_LISTING.category}
            </p>
            <p className="mt-3 font-semibold text-primary-deep">
              {t("Opening hours", "திறந்திருக்கும் நேரம்")}: {t(LAB.hoursEn, LAB.hoursTa)}
            </p>
            <a
              href="https://www.instagram.com/mukkonam_labs/"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block font-semibold text-primary underline underline-offset-4"
            >
              Instagram: {GOOGLE_LISTING.instagram}
            </a>
            <p className="mt-1 text-sm text-muted-foreground">
              {t(
                "Home blood sample collection at your doorstep.",
                "உங்கள் வீட்டிலேயே இரத்த மாதிரி சேகரிப்பு.",
              )}
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              {t(
                "Listing details supplied on December 14, 2026; check Google for updates.",
                "டிசம்பர் 14, 2026 அன்று வழங்கப்பட்ட விவரங்கள்; புதிய தகவல்களுக்கு Google-ல் பார்க்கவும்.",
              )}
            </p>
            <iframe
              title="Map"
              src="https://www.google.com/maps?q=Balaji+Complex+Mukkonam&output=embed"
              loading="lazy"
              className="mt-4 h-64 w-full rounded-2xl border"
            />
            <a
              href={LAB.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex rounded-full bg-primary px-5 py-2.5 font-semibold text-primary-foreground"
            >
              {t("Open directions in Google Maps", "Google Maps-ல் வழி பார்க்க")}
            </a>
          </div>
        </div>
        <form
          onSubmit={onSubmit}
          className="rounded-3xl bg-card p-6 shadow-[var(--shadow-soft)] md:p-8"
        >
          <h2 className="text-2xl font-bold text-primary-deep">
            {t("Book via WhatsApp", "WhatsApp மூலம் பதிவு")}
          </h2>
          <p className="mt-1 text-muted-foreground">
            {t(
              "Fill this in and tap send — WhatsApp opens with your details ready to send to us.",
              "விவரங்களை நிரப்பி அனுப்புங்கள் — உங்கள் விவரங்களுடன் WhatsApp திறக்கும்.",
            )}
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="block">
              {t("Name", "பெயர்")} *<input name="name" required maxLength={80} className={field} />
            </label>
            <label className="block">
              {t("Phone", "தொலைபேசி")} *
              <input name="phone" type="tel" required maxLength={15} className={field} />
            </label>
            <label className="block sm:col-span-2">
              {t("Test / package", "பரிசோதனை / பேக்கேஜ்")}
              <select name="service" defaultValue={initial ?? ""} className={field}>
                <option value="">{t("Not sure yet", "இன்னும் முடிவு செய்யவில்லை")}</option>
                {PACKAGES.map((p) => (
                  <option key={p.id} value={p.nameEn}>
                    {p.nameEn} – ₹{p.price}
                  </option>
                ))}
                <option value="Individual tests">{t("Individual tests", "தனிப் பரிசோதனைகள்")}</option>
              </select>
            </label>
            <label className="block">
              {t("Preferred date", "விரும்பும் தேதி")}
              <input name="date" type="date" className={field} />
            </label>
            <label className="flex items-center gap-3 self-end rounded-xl border px-4 py-3">
              <input name="home" type="checkbox" className="h-5 w-5 accent-primary" />{" "}
              {t("Home collection", "வீட்டில் மாதிரி சேகரிப்பு")}
            </label>
            <label className="block sm:col-span-2">
              {t("Message", "செய்தி")}
              <textarea name="message" rows={4} maxLength={500} className={field} />
            </label>
          </div>
          {error && (
            <p role="alert" className="mt-4 text-destructive">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-lg font-bold text-primary-foreground"
          >
            <MessageCircle className="h-5 w-5" /> {t("Send on WhatsApp", "WhatsApp-ல் அனுப்பு")}
          </button>
        </form>
      </div>
    </div>
  );
}
