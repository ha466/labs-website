import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Clock,
  Droplets,
  Home,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { doctor, logo, machines } from "@/lib/assets";
import { LAB } from "@/lib/lab";
import { useT } from "@/lib/i18n";
import { localBusinessSchema, pageHead } from "@/lib/seo";
import { GoogleReviews } from "@/components/GoogleReviews";

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead(
      "Blood Test Lab in Udumalai & Mukkonam | Mukkonam Labs",
      "Mukkonam Labs in Mukkonam serves Udumalaipettai (Udumalai) and Pollachi with blood tests, CRP testing, health packages from ₹550 and home sample collection. 6:30 am–9 pm.",
      "/",
    ),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(localBusinessSchema) }],
  }),
  component: Index,
});

function Index() {
  const t = useT();
  const perks = [
    { icon: Sparkles, en: "Fully automated analyzers", ta: "முழு தானியங்கி இயந்திரங்கள்" },
    { icon: Clock, en: "Fast, same-day reports", ta: "விரைவான முடிவுகள்" },
    { icon: ShieldCheck, en: "Accurate & reliable", ta: "துல்லியமான, நம்பகமான முடிவுகள்" },
    { icon: Home, en: "Home sample collection", ta: "வீட்டிலேயே மாதிரி சேகரிப்பு" },
  ];
  return (
    <>
      <section
        className="relative overflow-hidden"
        style={{ backgroundImage: "var(--gradient-hero)" }}
      >
        <div className="container-site grid items-center gap-10 py-10 md:py-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <p className="mt-5 text-sm font-bold tracking-wide text-primary">
              {t("WELCOME TO MUKKONAM LABS", "முக்கோணம் லேப்ஸ் உங்களை வரவேற்கிறது")}
            </p>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-primary-deep sm:text-5xl lg:text-6xl">
              {t("Your health, our responsibility.", "உங்கள் ஆரோக்கியம், எங்கள் பொறுப்பு.")}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              {t(
                "Welcome to Mukkonam Labs — a modern diagnostic laboratory with fully automated analyzers, led by R. Yaswin Prasath DPT, DMLT. Accurate results, better health.",
                "முக்கோணம் லேப்ஸ்-க்கு உங்களை அன்புடன் வரவேற்கிறோம். R. யஸ்வின் பிரசாத் DPT, DMLT அவர்களின் தலைமையில், முழு தானியங்கி இயந்திரங்களுடன் துல்லியமான பரிசோதனை முடிவுகள்.",
              )}
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 font-semibold text-primary-deep">
              <Clock aria-hidden="true" className="h-5 w-5 shrink-0" />
              {t("Opening hours", "திறந்திருக்கும் நேரம்")}: {t(LAB.hoursEn, LAB.hoursTa)}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-[var(--shadow-soft)]"
              >
                {t("See packages & prices", "பேக்கேஜ் & கட்டணங்கள்")} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border bg-card px-6 py-3 font-semibold"
              >
                <MessageCircle className="h-4 w-4 text-whatsapp" />{" "}
                {t("Book on WhatsApp", "WhatsApp-ல் பதிவு செய்ய")}
              </Link>
            </div>
          </div>
          <div className="mx-auto w-full max-w-lg overflow-hidden rounded-3xl border bg-card shadow-[var(--shadow-soft)]">
            <div className="p-6 sm:p-8">
              <img
                src={logo.url}
                alt="Mukkonam Labs"
                width={256}
                height={256}
                className="mx-auto aspect-square w-full max-w-64 object-contain"
                fetchPriority="high"
              />
              <p className="mt-4 flex items-center justify-center gap-2 text-center font-semibold text-primary-deep">
                <MapPin aria-hidden="true" className="h-4 w-4 shrink-0" />
                {t(LAB.addressEn, LAB.addressTa)}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="container-site mt-16 grid gap-8 md:grid-cols-2">
        <div className="rounded-3xl border bg-card p-6 sm:p-8">
          <h2 className="text-3xl font-bold text-primary-deep">
            {t("What we do", "நாங்கள் என்ன செய்கிறோம்")}
          </h2>
          <p className="mt-4 text-muted-foreground">
            {t(
              "We provide blood and urine testing, individual diagnostic tests and health-check packages to help you and your doctor understand your health.",
              "உங்கள் ஆரோக்கியத்தை நீங்களும் உங்கள் மருத்துவரும் அறிந்து கொள்ள இரத்தம், சிறுநீர் மற்றும் தனிப்பட்ட பரிசோதனைகளையும் உடல்நலப் பேக்கேஜ்களையும் வழங்குகிறோம்.",
            )}
          </p>
          <ul className="mt-5 space-y-3">
            {[
              t("Blood counts and CRP testing", "இரத்த அணு எண்ணிக்கை மற்றும் CRP பரிசோதனை"),
              t(
                "Sugar, kidney, liver, lipid and thyroid profiles",
                "சர்க்கரை, சிறுநீரகம், கல்லீரல், கொழுப்பு மற்றும் தைராய்டு பரிசோதனைகள்",
              ),
              t(
                "Health packages and home sample collection",
                "உடல்நலப் பேக்கேஜ்கள் மற்றும் வீட்டிலேயே மாதிரி சேகரிப்பு",
              ),
            ].map((service) => (
              <li key={service} className="flex gap-3">
                <ShieldCheck aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-primary" />
                {service}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-primary-deep p-6 text-primary-foreground sm:p-8">
          <h2 className="text-3xl font-bold">{t("Our goal", "எங்கள் நோக்கம்")}</h2>
          <p className="mt-4 text-lg">
            {t(
              "To support better health through dependable testing, clear information and caring service for our Mukkonam community.",
              "நம்பகமான பரிசோதனைகள், தெளிவான தகவல்கள் மற்றும் அக்கறையான சேவை மூலம் முக்கோணம் மக்களின் ஆரோக்கியத்திற்கு உதவுவதே எங்கள் நோக்கம்.",
            )}
          </p>
          <p className="mt-5 opacity-85">
            {t(
              "We aim to make choosing a test, checking its price and arranging a visit simple. Your doctor can help interpret results and guide the next steps.",
              "பரிசோதனையைத் தேர்வு செய்வது, கட்டணத்தை அறிவது மற்றும் வருகையைப் பதிவு செய்வதை எளிதாக்க விரும்புகிறோம். முடிவுகளைப் புரிந்து கொள்ளவும் அடுத்த நடவடிக்கைகளை அறியவும் உங்கள் மருத்துவரை அணுகுங்கள்.",
            )}
          </p>
        </div>
      </section>
      <section className="container-site mt-16 grid items-start gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-primary-deep">
            {t("Inside our laboratory", "எங்கள் ஆய்வகத்தில்")}
          </h2>
          <p className="mt-4 text-muted-foreground">
            {t(
              "See the laboratory equipment used for sample preparation and diagnostic testing.",
              "மாதிரி தயாரிப்பு மற்றும் பரிசோதனைகளுக்குப் பயன்படுத்தப்படும் எங்கள் ஆய்வக இயந்திரங்களைக் காணுங்கள்.",
            )}
          </p>
          <img
            src={machines.url}
            alt={t("List of laboratory machines", "ஆய்வக இயந்திரங்களின் பட்டியல்")}
            width={1200}
            height={1600}
            loading="lazy"
            className="mt-6 w-full rounded-2xl border"
          />
        </div>
        <div className="rounded-3xl border bg-card p-6 sm:p-8">
          <img
            src={doctor.url}
            alt="R. Yaswin Prasath"
            width={1440}
            height={1920}
            loading="lazy"
            className="mx-auto aspect-[3/4] w-full max-w-64 rounded-2xl object-cover"
          />
          <p className="mt-6 text-sm font-bold text-primary">
            {t("OUR LABORATORY HEAD", "எங்கள் ஆய்வகத் தலைவர்")}
          </p>
          <h2 className="mt-2 text-2xl font-bold text-primary-deep">R. Yaswin Prasath</h2>
          <p className="mt-2 font-semibold">DPT, DMLT</p>
          <p className="mt-4 text-muted-foreground">
            {t(
              "Our laboratory is led by R. Yaswin Prasath. Contact our team for help choosing a package, preparing for a test or arranging sample collection.",
              "R. யஸ்வின் பிரசாத் அவர்களின் தலைமையில் எங்கள் ஆய்வகம் இயங்குகிறது. பேக்கேஜ் தேர்வு, பரிசோதனைக்கான தயாரிப்பு மற்றும் மாதிரி சேகரிப்பு தொடர்பான உதவிக்கு எங்களைத் தொடர்பு கொள்ளுங்கள்.",
            )}
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-primary"
          >
            {t("Contact our team", "எங்களைத் தொடர்பு கொள்ள")}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>
      <section className="container-site mt-16" aria-labelledby="systems-title">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-sm font-bold text-primary">
              {t("THE SYSTEMS BEHIND YOUR TESTS", "உங்கள் பரிசோதனைக்கான தொழில்நுட்பம்")}
            </p>
            <h2 id="systems-title" className="mt-2 text-3xl font-extrabold text-primary-deep">
              {t("Modern testing. Personal care.", "நவீன பரிசோதனை. அக்கறையான சேவை.")}
            </h2>
            <p className="mt-3 text-muted-foreground">
              {t(
                "Fully automated analyzers, led by R. Yaswin Prasath DPT, DMLT — with dedicated equipment for blood counts and CRP testing.",
                "R. யஸ்வின் பிரசாத் DPT, DMLT அவர்களின் தலைமையில், இரத்த அணு எண்ணிக்கை மற்றும் CRP பரிசோதனைகளுக்கான முழு தானியங்கி இயந்திரங்கள்.",
              )}
            </p>
          </div>
          <Link to="/about" className="inline-flex items-center gap-2 font-semibold text-primary">
            {t("Explore our laboratory", "எங்கள் ஆய்வகத்தை அறிய")}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Sparkles,
              en: "Fully automated analyzers",
              ta: "முழு தானியங்கி பகுப்பாய்விகள்",
              den: "Automated testing systems support consistent sample analysis across our laboratory.",
              dta: "தானியங்கி பரிசோதனை இயந்திரங்கள் மாதிரிகளை சீரான முறையில் பகுப்பாய்வு செய்ய உதவுகின்றன.",
            },
            {
              icon: Droplets,
              en: "3-part haematology analyzer",
              ta: "3-பார்ட் இரத்த அணு பகுப்பாய்வி",
              den: "Blood-count testing measures red cells, white cells and platelets. A 3-part analyzer groups white blood cells into three categories.",
              dta: "இரத்த அணு பரிசோதனையில் சிவப்பணுக்கள், வெள்ளையணுக்கள் மற்றும் தட்டணுக்கள் அளவிடப்படுகின்றன. 3-பார்ட் இயந்திரம் வெள்ளையணுக்களை மூன்று பிரிவுகளாக வகைப்படுத்துகிறது.",
            },
            {
              icon: Activity,
              en: "Dedicated CRP analyzer",
              ta: "பிரத்தியேக CRP பகுப்பாய்வி",
              den: "Our own special protein analyzer measures C-reactive protein (CRP), a marker that helps doctors assess inflammation.",
              dta: "எங்கள் சொந்த சிறப்பு புரத பகுப்பாய்வி C-ரியாக்டிவ் புரதத்தை (CRP) அளவிடுகிறது. இது உடலில் அழற்சியை மதிப்பிட மருத்துவர்களுக்கு உதவுகிறது.",
            },
          ].map((system) => (
            <article key={system.en} className="rounded-2xl border bg-card p-6">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-secondary text-primary">
                <system.icon aria-hidden="true" className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-xl font-bold text-primary-deep">
                {t(system.en, system.ta)}
              </h3>
              <p className="mt-3 text-muted-foreground">{t(system.den, system.dta)}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="container-site mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {perks.map((p) => (
          <div key={p.en} className="flex items-center gap-4 rounded-2xl border bg-card p-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
              <p.icon className="h-6 w-6" />
            </span>
            <span className="min-w-0 font-semibold">{t(p.en, p.ta)}</span>
          </div>
        ))}
      </section>
      <section className="container-site mt-16 grid gap-6 md:grid-cols-2">
        {[
          { en: "Mini Health Package", ta: "மினி ஹெல்த் பேக்கேஜ்", n: 61, p: 550 },
          { en: "Regular Health Package", ta: "ரெகுலர் ஹெல்த் பேக்கேஜ்", n: 87, p: 1750 },
        ].map((k) => (
          <Link
            key={k.en}
            to="/pricing"
            className="group flex items-center justify-between gap-4 rounded-3xl bg-primary-deep p-7 text-primary-foreground"
          >
            <span className="min-w-0">
              <span className="block text-sm opacity-75">
                {t("Special offer", "சிறப்பு சலுகை")} · {k.n} {t("tests", "பரிசோதனைகள்")}
              </span>
              <span className="mt-1 block text-2xl font-bold">{t(k.en, k.ta)}</span>
            </span>
            <span className="shrink-0 text-3xl font-extrabold">₹{k.p}</span>
          </Link>
        ))}
      </section>
      <GoogleReviews />
      <section className="container-site mt-16">
        <div className="rounded-3xl border bg-card p-6 sm:p-8">
          <h2 className="text-3xl font-bold text-primary-deep">
            {t(
              "Your local blood test lab in Mukkonam & Udumalai",
              "முக்கோணம் மற்றும் உடுமலையில் உங்கள் இரத்தப் பரிசோதனை ஆய்வகம்",
            )}
          </h2>
          <p className="mt-4 max-w-4xl text-muted-foreground">
            {t(
              "Looking for a high-quality lab service near you in Udumalai (Udumalaipettai), Mukkonam or the Pollachi area? Mukkonam Labs provides blood testing, health packages and home blood sample collection from Balaji Complex on the Udumalaipettai to Pollachi Main Road.",
              "உடுமலை (உடுமலைப்பேட்டை), முக்கோணம் அல்லது பொள்ளாச்சி பகுதியில் தரமான ஆய்வக சேவையைத் தேடுகிறீர்களா? உடுமலைப்பேட்டை–பொள்ளாச்சி பிரதான சாலையில் பாலாஜி காம்ப்ளெக்ஸில் உள்ள முக்கோணம் லேப்ஸ் இரத்தப் பரிசோதனைகள், உடல்நலப் பேக்கேஜ்கள் மற்றும் வீட்டிலேயே இரத்த மாதிரி சேகரிப்பை வழங்குகிறது.",
            )}
          </p>
          <p className="mt-4 max-w-4xl text-muted-foreground">
            {t(
              "When choosing the best lab for your needs, compare the tests available, prices, equipment and patient feedback. Explore our test list and Google reviews, or call us to discuss your requirements.",
              "உங்கள் தேவைக்கு ஏற்ற சிறந்த ஆய்வகத்தைத் தேர்வு செய்ய பரிசோதனைகள், கட்டணங்கள், இயந்திரங்கள் மற்றும் வாடிக்கையாளர் கருத்துகளை ஒப்பிடுங்கள். எங்கள் பரிசோதனைப் பட்டியலையும் Google கருத்துகளையும் பாருங்கள் அல்லது உங்கள் தேவையைப் பற்றி பேச எங்களை அழையுங்கள்.",
            )}
          </p>
          <a
            href={LAB.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-primary"
          >
            <MapPin aria-hidden="true" className="h-5 w-5" />
            {t("Find our laboratory on Google Maps", "Google Maps-ல் எங்கள் ஆய்வகத்தைக் காண")}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </section>
    </>
  );
}
