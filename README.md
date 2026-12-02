# Naqsh Digital Studio

Naqsh.dev presents studio products, client work and engineering services in English and Afghan Dari. The homepage links to the portfolio, five service offerings, audience-specific guides and a project inquiry.

## Development and build

Use Node.js 22.13 LTS or 24 LTS. Run `npm ci` to install dependencies and `npm run dev` to start development. Run `npm test`, `npm run lint` and `npm run build` before release. Use `npm run preview` to inspect the built site.

## Pages and content

Vite builds 20 studio destinations in each language. Each directory contains a complete HTML document with a title, description, canonical URL, language alternates, social preview and structured data. Pages work on direct requests, including installations under a GitHub project subdirectory. Open `/` for English and `/fa/` for Dari. Older hash URLs and the earlier project and language query links resolve to the corresponding document in browsers with JavaScript enabled.

The route list and metadata live in `src/routes.js`. The shared shell and overview are in `src/view.js`, case studies in `src/details.js`, and services, audiences and workflow in `src/practice.js`. The build generates the sitemap and localized pages through `scripts/studio-pages.js`. Existing blog, Code Rush, policy and newsroom demonstration files live under `public/`.

The muted palette and local fonts live in `public/studio/system.css`. The SVG architecture drawing accepts keyboard, pointer and touch input. Its exploded and assembled views use the same geometry. Reduced motion settles the layers immediately. The signal and pointer effects stop outside the viewport and in a hidden tab.

## Project inquiries

The contact page prepares an editable email addressed to `hello@naqsh.dev`. The visitor can open their email application and send it there, or copy the brief into webmail. The direct email and WhatsApp links are available without JavaScript. A service link can preselect the project type with `?service=business-software`, for example.

The form keeps its fields in the current document. Draft preparation and opening an email application cannot confirm receipt. Inbox delivery depends on the visitor sending the message. A future in-page submission flow would need a studio-controlled delivery backend that acknowledges acceptance before displaying a delivery result.

## Optional measurement

The published build has measurement disabled. To enable it, provision a studio-approved HTTPS event collector, then set the public build variable `VITE_NAQSH_MEASUREMENT_URL` to its ingestion URL and rebuild. Use a public write endpoint that requires no client secret. The receiver must accept cross-origin text/plain POST requests containing JSON from the studio domain. Set the receiver's retention and privacy disclosures before enabling it.

The payload includes an event name, public route identifier and language. Page views add a coarse source category such as search, social, direct or referral. The event names are `page_view`, `product_visit`, `inquiry_click`, `contact_channel_click` and `inquiry_email_open`. Service and portfolio visits can be counted from the public routes. The client omits credentials and the referrer header, excludes form values and full URLs, and honors Do Not Track and Global Privacy Control. Confirmed leads and completed sales require separate evidence from the studio's inbox or customer records.

## GitHub Pages

Source lives on `main`. GitHub Pages publishes the root of `gh-pages`. Build from the intended source commit and publish the complete contents of `dist/` on top of the existing Pages history. The build copies `public/CNAME` for the custom domain `naqsh.dev`. The previous blueprint release is recoverable at source commit `4e5d4d0` and Pages commit `d08aa81`.
