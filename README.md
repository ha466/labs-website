# Mukkonam Labs — website

Marketing site for **Mukkonam Labs**, a diagnostic laboratory in Mukkonam led by
R. Yaswin Prasath DPT, DMLT. Every page is bilingual (Tamil / English) with a
single language switch, and every enquiry leaves the site as a pre-filled
WhatsApp message rather than hitting a backend.

- `/` — arrival greeting, then the homepage
- `/about` — the lab, the machines, the technologist
- `/pricing` — health packages and the full test price list
- `/contact` — form that opens WhatsApp, click-to-call, directions

## Stack

TanStack Start (React 19 + file-based routing, SSR) on Vite, styled with
Tailwind CSS v4 and shadcn/ui components, built into a Nitro server. Nothing is
required at runtime beyond the built server: there is no database, no
authentication and no third-party telemetry.

## Development

Node.js 20+ and npm.

```sh
npm install
npm run dev        # http://localhost:8080
```

| Script            | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Vite dev server with HMR                       |
| `npm run build`   | Production build into `.output/` (Node server) |
| `npm run preview` | Preview the production build                   |
| `npm test`        | Vitest unit tests                              |
| `npm run lint`    | ESLint                                         |

## Deploying

The build targets Nitro, so the same source deploys to any Nitro preset.

**Vercel**

`vercel.json` builds with `NITRO_PRESET=vercel`, which emits Vercel's Build
Output API v3 into `.vercel/output`. Either connect the repository in the Vercel
dashboard, or deploy a local build:

```sh
NITRO_PRESET=vercel npm run build
vercel deploy --prebuilt --prod
```

**Node host** (VPS, Docker, Fly, Render…)

```sh
npm run build
node .output/server/index.mjs        # respects PORT, defaults to 3000
```

## Content

All copy, phone numbers and prices are data, not markup:

- `src/lib/lab.ts` — clinic details, phone numbers, the WhatsApp message template
- `src/lib/prices.ts` — packages and the test price list
- `src/lib/i18n.tsx` — the `t(en, ta)` translation helper
- `src/lib/google-listing.ts` — verbatim Google listing copy and review excerpts

Update those files rather than the components when details change.
