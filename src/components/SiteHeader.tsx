import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { logo } from "@/lib/assets";
import { LAB, telHref } from "@/lib/lab";
import { useLang, useT } from "@/lib/i18n";
import { useArrivalScreen } from "./ArrivalScreen";

export function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex shrink-0 rounded-full border bg-card p-1 text-sm font-semibold"
    >
      {(["ta", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-3 py-1 transition-colors ${lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
        >
          {l === "ta" ? "தமிழ்" : "English"}
        </button>
      ))}
    </div>
  );
}

export function SiteHeader() {
  const t = useT();
  const showArrival = useArrivalScreen();
  const [open, setOpen] = useState(false);
  const links = [
    { to: "/", label: t("Welcome", "வரவேற்பு") },
    { to: "/about", label: t("About", "எங்களைப் பற்றி") },
    { to: "/pricing", label: t("Pricing", "கட்டணங்கள்") },
    { to: "/contact", label: t("Contact", "தொடர்பு") },
  ] as const;
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="container-site flex h-18 items-center justify-between gap-4 py-2">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <img
            src={logo.url}
            alt="Mukkonam Labs logo"
            className="h-12 w-12 shrink-0 rounded-lg bg-card object-contain"
          />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-extrabold tracking-tight text-primary-deep">
              MUKKONAM LABS
            </span>
            <span className="block truncate text-xs text-muted-foreground">
              {t("Diagnostic Laboratory", "இரத்தப் பரிசோதனை நிலையம்")}
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              className="whitespace-nowrap rounded-full px-4 py-2 font-medium text-muted-foreground hover:text-foreground"
              activeProps={{ className: "bg-secondary !text-primary-deep" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={showArrival}
            className="rounded-full border px-3 py-2 text-sm font-semibold"
          >
            {t("Language", "மொழி")}
          </button>
          <a
            href={telHref(LAB.phones[1] ?? "")}
            className="hidden items-center gap-2 rounded-full bg-primary px-4 py-2 font-semibold text-primary-foreground md:inline-flex"
          >
            <Phone className="h-4 w-4" /> {t("Call", "அழைக்க")}
          </a>
          <button
            type="button"
            className="rounded-lg border p-2 lg:hidden"
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t bg-background lg:hidden">
          <nav className="container-site flex flex-col gap-1 py-3" onClick={() => setOpen(false)}>
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="rounded-lg px-3 py-2 font-medium"
                activeOptions={{ exact: true }}
                activeProps={{ className: "bg-secondary text-primary-deep" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  const t = useT();
  return (
    <footer className="mt-20 bg-primary-deep text-primary-foreground">
      <div className="container-site grid gap-8 py-12 md:grid-cols-3">
        <div>
          <p className="text-lg font-extrabold">MUKKONAM LABS</p>
          <p className="mt-2 opacity-80">
            {t("Accurate results, better health.", "உங்கள் ஆரோக்கியம்... எங்கள் பொறுப்பு.")}
          </p>
        </div>
        <div>
          <p className="font-semibold">{t("Call us", "அழைக்கவும்")}</p>
          <ul className="mt-2 space-y-1">
            {LAB.phones.map((p) => (
              <li key={p}>
                <a className="opacity-85 hover:opacity-100" href={telHref(p)}>
                  {p}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold">{t("Visit us", "முகவரி")}</p>
          <p className="mt-2 opacity-85">{t(LAB.addressEn, LAB.addressTa)}</p>
          <a
            href={LAB.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block underline underline-offset-4"
          >
            {t("Get directions", "வழி காட்டி")}
          </a>
        </div>
      </div>
      <p className="container-site border-t border-primary-foreground/15 py-4 text-sm opacity-70">
        © {new Date().getFullYear()} Mukkonam Labs
      </p>
    </footer>
  );
}
