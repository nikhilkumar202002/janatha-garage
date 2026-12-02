# Janatha Garage website

React 18 + Vite 6 + Tailwind CSS 4.

## Run it

```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build     # production build into dist/
npm run preview   # preview the production build
```

Upload the contents of `dist/` to any static host (cPanel, Netlify, Vercel, S3…).

## Where things are

| What | File |
|---|---|
| All text, services, prices, FAQs, contact details | `src/data.js` |
| Theme colours, breakpoints, scroll reveal, tone blending | `src/index.css` |
| Header, top bar, mobile menu | `src/components/Header.jsx` |
| Hero banner + glass estimate form | `src/components/Hero.jsx` |
| Pinned car diagram (7 services) | `src/components/ServicesCar.jsx` |
| Numbers, featured, about, tapes, advantages, how it works, pricing, repairs, makes, gallery, FAQ | `src/components/Sections.jsx` |
| Booking form + contact cards | `src/components/Booking.jsx` |
| Footer + floating 24h button | `src/components/Footer.jsx` |
| Shared buttons, section wrappers, headings | `src/components/ui.jsx` |
| Icons (SVG sprite) | `src/components/Icons.jsx` |
| Smooth scroll (Lenis) and helpers | `src/scroll.js`, `src/hooks/` |
| Images | `public/img/` |

## Editing the car hotspots

Each service in `SERVICES` (`src/data.js`) has `x`/`y` (hotspot position, % of the car box) and `tx`/`ty` (where its dashed line ends). Adjust those numbers to move them.

## Forms

The estimate and booking forms validate input, then prepare an email to `Janathagarageuae@gmail.com`; they do not send anything on their own. To send requests directly, replace `mailtoLink` in `src/components/RequestReady.jsx` with a call to your backend, a form service, or a WhatsApp link.

## Colour blending

Each `<section>` has `data-tone="light" | "dark" | "red"`. As a section crosses the middle of the screen, `useSiteEffects` sets the same value on `<body>`, and the page colours fade to match (`src/index.css`).
