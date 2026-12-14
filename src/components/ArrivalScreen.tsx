import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Languages } from "lucide-react";
import { doctor, logo, machines } from "@/lib/assets";
import { useT } from "@/lib/i18n";
import { LangToggle } from "./SiteHeader";
import { TimeGreeting } from "./TimeGreeting";

const ArrivalContext = createContext<() => void>(() => {});
export function useArrivalScreen() {
  return useContext(ArrivalContext);
}

export function ArrivalScreen({ children }: { children: ReactNode }) {
  const t = useT();
  const [open, setOpen] = useState(true);
  const [ready, setReady] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const content = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let active = true;
    const images = [logo.url, machines.url, doctor.url].map(
      (url) =>
        new Promise<void>((resolve) => {
          const image = new Image();
          image.onload = image.onerror = () => resolve();
          image.src = url;
          if (image.complete) resolve();
        }),
    );
    Promise.allSettled([...images, document.fonts?.ready ?? Promise.resolve()]).then(() => {
      if (active) setReady(true);
    });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    if (open) heading.current?.focus();
    else content.current?.focus();
  }, [open]);
  return (
    <ArrivalContext.Provider value={() => setOpen(true)}>
      {open && (
        <section
          aria-label="Welcome to Mukkonam Labs"
          className="grid min-h-dvh place-items-center px-4 py-10"
          style={{ backgroundImage: "var(--gradient-hero)" }}
        >
          <div className="w-full max-w-xl rounded-3xl border bg-card p-6 text-center shadow-[var(--shadow-soft)] sm:p-10">
            <img
              src={logo.url}
              alt="Mukkonam Labs"
              width={256}
              height={256}
              fetchPriority="high"
              className="mx-auto h-36 w-36 object-contain"
            />
            <div className="mt-6">
              <TimeGreeting />
            </div>
            <h1
              ref={heading}
              tabIndex={-1}
              className="mt-5 text-3xl font-extrabold text-primary-deep outline-hidden sm:text-4xl"
            >
              {t("Welcome to Mukkonam Labs", "முக்கோணம் லேப்ஸ் உங்களை வரவேற்கிறது")}
            </h1>
            <p className="mt-4 text-muted-foreground">
              {t(
                "Your health, our responsibility. Choose your language while we prepare your visit.",
                "உங்கள் ஆரோக்கியம், எங்கள் பொறுப்பு. தளம் தயாராகும் நேரத்தில் உங்கள் மொழியைத் தேர்ந்தெடுங்கள்.",
              )}
            </p>
            <div className="mt-7 flex items-center justify-center gap-2 font-semibold">
              <Languages aria-hidden="true" className="h-5 w-5 text-primary" />
              <span>தமிழ் / English</span>
            </div>
            <div className="mt-3 flex justify-center">
              <LangToggle />
            </div>
            <p role="status" className="mt-5 text-sm text-muted-foreground">
              {ready
                ? t("Ready to explore", "தளம் தயாராக உள்ளது")
                : t(
                    "Preparing images and fonts… You can enter at any time.",
                    "படங்களும் எழுத்துருக்களும் தயாராகின்றன… எப்போது வேண்டுமானாலும் உள்ளே செல்லலாம்.",
                  )}
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground"
            >
              {t("Enter website", "தளத்திற்குள் செல்ல")}
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </button>
            <p className="mt-4 text-xs text-muted-foreground">
              {t("Your language choice will be remembered.", "உங்கள் மொழித் தேர்வு நினைவில் இருக்கும்.")}
            </p>
          </div>
        </section>
      )}
      <div ref={content} tabIndex={-1} hidden={open} className="outline-hidden">
        {children}
      </div>
    </ArrivalContext.Provider>
  );
}
