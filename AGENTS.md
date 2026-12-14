# Mukkonam Labs website — working notes

## Project rules

- Bilingual text uses `useT()` from src/lib/i18n.tsx: `t(en, ta)`; language saved in localStorage. Why: one switch for whole site.
- Page width uses the `container-site` utility in src/styles.css. Why: consistent, wide-but-tidy margins.
- Contact form opens wa.me with a template from `whatsAppUrl` in src/lib/lab.ts (no backend). Why: owner wants enquiries straight in WhatsApp.
- Prices live in src/lib/prices.ts.
- Time greetings use the pure helper in src/lib/greeting.ts; browser-local time is read after mount and on window focus. Why: avoid server/client mismatches without continuously rotating content.
- ArrivalScreen wraps the shared site within LangProvider; preload assets while visitors choose a language, then enter explicitly without a loading lock. Why: allow slow networks and assistive technology without automatic dismissal.
- Owner-supplied Google listing copy and review excerpts live in src/lib/google-listing.ts and remain verbatim with a source link and snapshot date. Why: preserve attribution without implying live verification or inventing individual ratings.
- Every content route uses pageHead with its own path for canonical and og:url; local business JSON-LD stays on the homepage and excludes self-serving review ratings. Why: accurate local discovery without misleading rich-result claims.
