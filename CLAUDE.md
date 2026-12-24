# CareX — Landing site (repo 1 of 4)

Public marketing site. Apps live elsewhere: `../carex-customer-app`, `../carex-provider-app`, `../carex-backend`. Master plan: `docs/PLAN.md`. Approved UI design: Claude artifact "CareX — Landing + Customer + Provider App UI Design".

## Stack
React 19 + TypeScript, Vite 8, React Router 7, plain CSS (`src/styles.css`, obsidian dark tokens: bg `#060b14`, surface `#0b1526`, primary `#0ea5e9`, Inter/Manrope). Deploy on Vercel (`vercel.json` SPA rewrite).

## Layout
`src/main.tsx` routes (`/`, `/provider-policy`) · `src/pages/{Home,Policy}.tsx` · `src/components.tsx` (Nav, Footer, Phone) · `src/config.ts` (CTA URLs from `VITE_CUSTOMER_APP_URL` / `VITE_PROVIDER_APP_URL`) · `public/screens/*.png` (app screenshots shown in "See the apps").

## Rules
- Landing only: no auth, no booking logic. CTAs link out to the apps.
- Provider policy page is linked from provider onboarding; keep route `/provider-policy`. Text is a draft: needs legal review.
- Screenshots are of the mock apps (390×844 @2x). Retake when app UI changes (run both apps in dev, capture each route with seeded localStorage).
- Keep accessible: real links/buttons, alt text on images, 44px targets, reduced-motion respected.
- SEO: currently client-rendered SPA. Add prerender/SSG if SEO becomes critical.

## Commands
`npm install` · `npm run dev` (port 5170) · `npm run build`

## Status
Landing + policy page done. Legacy static demo (admin, dashboards, find-care, about) was removed; git history has it.
