# Red Machineries & Press Tools — Company Website

Modern, mobile-responsive industrial machinery website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Resend**, optimized for **Netlify** free-tier hosting.

## Features
- **4 Core Pages + Dynamic Product Detail Pages:**
  - **Home (`/`):** Sliding hero carousel, "What We Do" tiles, Featured Machines, "Why Choose Red Machineries", Recent Work, Trusted Clients, and "Get a Quote" banner.
  - **Products (`/products` & `/products/[slug]`):** Interactive category filtering (`Special Purpose Machine`, `Press and Die`, `Testing Machine`, `Hydraulic Power Pack`, `Fixture`), multi-photo switcher, confirmed technical specifications table, and "Can't find your machine?" banner.
  - **Services (`/services`):** Six engineering service blocks, 4-step "How We Work" turnkey commissioning process, and industries served.
  - **Contact Us (`/contact` & `/api/contact`):** Validated customer enquiry form with Resend email integration (and safe local test mode when `RESEND_API_KEY` is not set).
- **Easy Monthly Product Updates:** Append new machine entries in `src/data/products.ts` and drop landscape images into `public/images/machines/`.
- **SEO Ready:** Page metadata, OpenGraph tags, `robots.txt`, and dynamic `sitemap.xml`.

## Local Development
```powershell
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables (Optional for Live Email Delivery)
Copy `.env.example` to `.env.local` and add your Resend API key when ready to deliver enquiries to an inbox:
```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
RESEND_API_KEY=
CONTACT_RECEIVER_EMAIL=
```
