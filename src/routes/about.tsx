import { createFileRoute } from "@tanstack/react-router";
import { Activity, Droplets, FlaskConical, Microscope } from "lucide-react";
import { doctor, machines } from "@/lib/assets";
import { useT } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Our Diagnostic Lab in Udumalai | Mukkonam Labs",
      "Meet R. Yaswin Prasath DPT, DMLT at Mukkonam Labs, serving Udumalaipettai and Pollachi with fully automated blood testing, a 3-part analyzer and dedicated CRP equipment.",
      "/about",
    ),
  component: About,
});

function About() {
  const t = useT();
  const equipment = [
    {
      icon: Droplets,
      en: "Fully automated 3-part haematology analyzer",
      ta: "முழு தானியங்கி 3-பார்ட் இரத்த அணு பகுப்பாய்வி",
      den: "Complete Blood Count (CBC) and full haematology profiling.",
      dta: "முழு இரத்த அணு எண்ணிக்கை (CBC) பரிசோதனைகள்.",
    },
    {
      icon: Activity,
      en: "Special protein analyzer (CRP)",
      ta: "சிறப்பு புரத பகுப்பாய்வி (CRP)",
      den: "Our own dedicated analyzer for CRP and special proteins.",
      dta: "CRP மற்றும் சிறப்பு புரதங்களுக்கான எங்கள் சொந்த இயந்திரம்.",
    },
    {
      icon: FlaskConical,
      en: "Biochemistry & immunoassay analyzers",
      ta: "உயிர் வேதியியல் & இம்யூனோ பகுப்பாய்விகள்",
      den: "Sugar, liver, kidney, lipids, thyroid, hormones and cardiac markers.",
      dta: "சர்க்கரை, கல்லீரல், சிறுநீரகம், கொழுப்பு, தைராய்டு, ஹார்மோன் பரிசோதனைகள்.",
    },
    {
      icon: Microscope,
      en: "Microscopy, coagulation & sample care",
      ta: "நுண்ணோக்கி, உறைதல் & மாதிரி பராமரிப்பு",
      den: "Microscope, PT/INR coagulation, centrifuge, tube mixer and barcode tracking.",
      dta: "நுண்ணோக்கி, PT/INR, சென்ட்ரிஃபியூஜ், பார்கோடு மாதிரி கண்காணிப்பு.",
    },
  ];
  return (
    <div className="container-site py-12 md:py-16">
      <h1 className="text-4xl font-extrabold tracking-tight text-primary-deep sm:text-5xl">
        {t("About our lab", "எங்கள் ஆய்வகம் பற்றி")}
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
        {t(
          "Every machine in our lab is a fully automated analyzer, so every report is fast, consistent and accurate.",
          "எங்கள் ஆய்வகத்தில் உள்ள ஒவ்வொரு இயந்திரமும் முழு தானியங்கி பகுப்பாய்வி — அதனால் ஒவ்வொரு முடிவும் விரைவாகவும் துல்லியமாகவும் கிடைக்கும்.",
        )}
      </p>

      <section className="mt-12 grid items-center gap-10 rounded-3xl bg-card p-6 shadow-[var(--shadow-soft)] md:grid-cols-[minmax(0,320px)_1fr] md:p-10">
        <img
          src={doctor.url}
          alt="R. Yaswin Prasath"
          loading="lazy"
          width={1440}
          height={1920}
          className="aspect-[3/4] w-full rounded-2xl object-cover"
        />
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            {t("Led by", "தலைமை")}
          </p>
          <h2 className="mt-2 text-3xl font-bold text-primary-deep">R. Yaswin Prasath</h2>
          <p className="mt-1 font-semibold text-muted-foreground">DPT, DMLT</p>
          <p className="mt-5 text-lg">
            {t(
              "Our lab is led by R. Yaswin Prasath, a qualified medical laboratory technologist who personally oversees testing quality and patient care.",
              "எங்கள் ஆய்வகம் R. யஸ்வின் பிரசாத் DPT, DMLT அவர்களின் தலைமையில் இயங்குகிறது. பரிசோதனைத் தரம் மற்றும் நோயாளி பராமரிப்பை அவரே நேரடியாக கவனிக்கிறார்.",
            )}
          </p>
        </div>
      </section>

      <h2 className="mt-16 text-3xl font-bold text-primary-deep">
        {t("Our equipment", "எங்கள் இயந்திரங்கள்")}
      </h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {equipment.map((e) => (
          <div key={e.en} className="rounded-2xl border bg-card p-6">
            <e.icon className="h-8 w-8 text-accent" />
            <h3 className="mt-3 text-xl font-bold">{t(e.en, e.ta)}</h3>
            <p className="mt-2 text-muted-foreground">{t(e.den, e.dta)}</p>
          </div>
        ))}
      </div>
      <img
        src={machines.url}
        alt={t("List of laboratory machines", "ஆய்வக இயந்திரங்களின் பட்டியல்")}
        loading="lazy"
        width={1200}
        height={1600}
        className="mx-auto mt-10 w-full max-w-3xl rounded-2xl border"
      />
    </div>
  );
}
