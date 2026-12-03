# Janatha Garage website

React 18 + Vite 6 + Tailwind CSS 4.

## Run it

```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build          # live build (site at the domain root) into dist/
npm run build:staging  # staging build for https://domaindude.in/janathagarrage/ into dist/
npm run preview        # preview the production build
```

## Deploy (Hostinger)

1. Run `npm run build:staging` (staging folder) or `npm run build` (live, domain root).
2. Upload **everything inside `dist/`**, including the hidden `.htaccess`, to the matching folder in Hostinger File Manager: `public_html/janathagarrage/` for staging, or `public_html/` for live.

The deploy folder is set by `BASE_PATH` (see `vite.config.js`). Every internal link and image path goes through `withBase()` from `src/data.js`, so the same code works in either folder. When adding an image or link, write `withBase('/img/photo.jpg')`, not `'/img/photo.jpg'`.

## Pages

The URLs match the current live site, so existing Google results and bookmarks keep working.

| URL | HTML file | Page component |
|---|---|---|
| `/` | `index.html` | `src/pages/HomePage.jsx` |
| `/about-us/` | `about-us/index.html` | `src/pages/AboutPage.jsx` |
| `/services/` | `services/index.html` | `src/pages/ServicesPage.jsx` |
| `/car-services/<service>/` (7 pages) | `car-services/*/index.html` | `src/pages/ServicePage.jsx` |
| `/gallery/` | `gallery/index.html` | `src/pages/GalleryPage.jsx` |
| `/blog/` | `blog/index.html` | `src/pages/BlogPage.jsx` |
| `/contacts/` | `contacts/index.html` | `src/pages/ContactsPage.jsx` |
| unknown URLs | `404.html` | `src/pages/NotFoundPage.jsx` |

Every HTML file loads `src/main.jsx`; its `<div id="root" data-page="...">` picks the page (service pages also set `data-service`). Each HTML file has its own `<title>` and description for SEO.

`vite.config.js` finds every `index.html` automatically, so adding a page is: make a folder with an `index.html` (copy one), set `data-page`, and add the component to `PAGES` in `src/main.jsx`.

To add a **service**: add an entry to `SERVICES` in `src/data.js`, then copy one of the `car-services/*/index.html` folders and change its `data-service` and title.

**Blog:** add articles to `POSTS` in `src/data.js`. Until then the Blog page shows a "coming soon" panel with the FAQs.

**404 / .htaccess:** the build writes `dist/.htaccess` from `htaccess.template` (HTTPS redirect, trailing slashes, `404.html`, caching, compression). Edit the template, not the copy in `dist/`. Netlify and Vercel pick up `404.html` automatically.

**Booking links:** Home, Contacts and service pages have their own booking form (`#book`). Other pages link to `/contacts/#book`; adding `?service=battery` preselects a service.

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
| Page frame shared by all pages | `src/components/Layout.jsx` |
| Inner page banner | `src/components/PageBanner.jsx` |
| Service card grid / Visit us panel | `src/components/ServiceCards.jsx`, `src/components/VisitUs.jsx` |
| Page paths, social links, blog posts | `src/data.js` (`PATHS`, `CONTACT.social`, `POSTS`) |
| Icons (SVG sprite) | `src/components/Icons.jsx` |
| Smooth scroll (Lenis) and helpers | `src/scroll.js`, `src/hooks/` |
| Images | `public/img/` |

## Editing the car hotspots

Each service in `SERVICES` (`src/data.js`) has `x`/`y` (hotspot position, % of the car box) and `tx`/`ty` (where its dashed line ends). Adjust those numbers to move them.

## Forms

The estimate and booking forms validate input, then prepare an email to `Janathagarageuae@gmail.com`; they do not send anything on their own. To send requests directly, replace `mailtoLink` in `src/components/RequestReady.jsx` with a call to your backend, a form service, or a WhatsApp link.

## Colour blending

Each `<section>` has `data-tone="light" | "dark" | "red"`. As a section crosses the middle of the screen, `useSiteEffects` sets the same value on `<body>`, and the page colours fade to match (`src/index.css`).
