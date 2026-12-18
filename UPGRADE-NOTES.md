# MrigaAayu Vets website refresh

## What changed

- Reworked the homepage into a clearer veterinary home-visit landing page for Mumbai.
- Added a custom-generated hero photograph and an optimized WebP version (about 152 KB).
- Replaced the small header logo display with a cropped emblem mark for better legibility.
- Refreshed the brand palette to navy, warm coral/orange, cream and white.
- Improved homepage layout and responsive behavior for mobile, tablet and desktop.
- Added home-visit booking calls to action, service cards, team profiles, a three-step booking explanation, Mumbai coverage copy and an FAQ section.
- Added FAQ structured data on the homepage.
- Added route-aware page titles, meta descriptions, canonical URLs, robots directives, Open Graph and Twitter metadata for public pages, service pages and blog pages.
- Added an Organization JSON-LD baseline without fabricated address, business hours or customer review data.
- Rebuilt the XML sitemap and simplified robots.txt.
- Updated PWA theme colors and app name to match the brand.
- Replaced broken gallery fallback image paths and refreshed several service/blog image references.
- Removed unsupported 24/7 and fabricated popularity claims from key public-facing copy.

## Before publishing

Please verify the current phone number, email address, exact home-visit service areas, appointment availability, pricing, doctor qualifications and emergency coverage. The site should only advertise services and hours that the business can reliably provide. The SEO canonical domain is currently set to `https://www.mrigaayuvets.com/`; confirm that this is the preferred live domain and redirects correctly.

## Build and deploy

From the project root:

```bash
npm ci
npm run build
```

Then test the production build and deploy it using the existing Vercel configuration. After deployment, submit `/sitemap.xml` in Google Search Console and inspect the homepage and important service URLs.

## Homepage visual refinement (December 2026)
- Refined homepage heading weights, paragraph contrast, line-height and spacing for easier reading without the overly heavy look.
- Added two content-rich homepage sections: real-life care photography and a practical appointment preparation guide.
- Reused and optimized the clinic's existing local photography from `public/images` into responsive WebP assets under `public/images/home/`; no external image hotlinks are required for these new sections.
- Replaced homepage service-card thumbnails with relevant existing clinic photos where available.
- Standardized hover interactions across homepage service, doctor, process, FAQ and photo cards with a gentle lift/zoom, brighter image treatment and deeper shadow; reduced-motion preferences are respected.
