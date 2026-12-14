import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Search } from "lucide-react";
import { useState } from "react";
import { useT } from "@/lib/i18n";
import { PACKAGES, TESTS } from "@/lib/prices";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/pricing")({
  head: () =>
    pageHead(
      "Blood Test Prices & Health Packages in Udumalai | Mukkonam Labs",
      "Compare blood test prices and health packages from ₹550 at Mukkonam Labs, Mukkonam, Udumalaipettai. View Mini and Regular packages and arrange home sample collection.",
      "/pricing",
    ),
  component: Pricing,
});

function Pricing() {
  const t = useT();
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  return (
    <div className="container-site py-12 md:py-16">
      <h1 className="text-4xl font-extrabold tracking-tight text-primary-deep sm:text-5xl">
        {t("Packages & prices", "பேக்கேஜ் & கட்டணங்கள்")}
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
        {t(
          "Full body health packages and individual tests. Fasting of 10–12 hours is needed for most packages.",
          "முழு உடல் பரிசோதனை பேக்கேஜ்கள் மற்றும் தனிப் பரிசோதனைகள். பெரும்பாலான பேக்கேஜ்களுக்கு 10–12 மணி நேரம் உண்ணாமல் இருக்க வேண்டும்.",
        )}
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {PACKAGES.map((p) => (
          <div
            key={p.id}
            className={`flex flex-col rounded-3xl border p-6 ${p.highlight ? "bg-primary-deep text-primary-foreground" : "bg-card"}`}
          >
            <p className={`text-sm font-semibold ${p.highlight ? "opacity-80" : "text-primary"}`}>
              {p.tests} {t("tests", "பரிசோதனைகள்")}
            </p>
            <h2 className="mt-1 text-xl font-bold">{t(p.nameEn, p.nameTa)}</h2>
            <p className="mt-3 text-4xl font-extrabold">₹{p.price.toLocaleString("en-IN")}</p>
            <ul className="mt-5 flex-1 space-y-2 text-sm">
              {p.groups.map((g) => (
                <li key={g} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              search={{ service: p.nameEn }}
              className={`mt-6 rounded-full px-5 py-2.5 text-center font-semibold ${p.highlight ? "bg-primary-foreground text-primary-deep" : "bg-primary text-primary-foreground"}`}
            >
              {t("Book this", "பதிவு செய்ய")}
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-16 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-3xl font-bold text-primary-deep">
          {t("Individual test prices", "தனிப் பரிசோதனை கட்டணங்கள்")}
        </h2>
        <label className="flex items-center gap-2 rounded-full border bg-card px-4 py-2 sm:w-80">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("Search a test…", "பரிசோதனையைத் தேடுங்கள்…")}
            className="w-full min-w-0 bg-transparent outline-hidden"
          />
        </label>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {TESTS.map((g) => {
          const rows = g.tests.filter(([n]) => !query || n.toLowerCase().includes(query));
          if (!rows.length) return null;
          return (
            <section key={g.en} className="rounded-2xl border bg-card p-5">
              <h3 className="text-lg font-bold text-primary-deep">{t(g.en, g.ta)}</h3>
              <ul className="mt-3 divide-y">
                {rows.map(([n, p]) => (
                  <li key={n} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 py-2">
                    <span className="min-w-0">{n}</span>
                    <span className="font-semibold">₹{p}</span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
