import { useEffect, useState } from "react";
import { Sun } from "lucide-react";
import { greetingForHour } from "@/lib/greeting";
import { useT } from "@/lib/i18n";

export function TimeGreeting() {
  const t = useT();
  const [greeting, setGreeting] = useState({ en: "Welcome", ta: "வணக்கம்" });
  useEffect(() => {
    const update = () => setGreeting(greetingForHour(new Date().getHours()));
    update();
    window.addEventListener("focus", update);
    return () => window.removeEventListener("focus", update);
  }, []);
  return (
    <p
      data-testid="time-greeting"
      className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground"
    >
      <Sun aria-hidden="true" className="h-4 w-4 shrink-0" />
      {t(greeting.en, greeting.ta)}
    </p>
  );
}
