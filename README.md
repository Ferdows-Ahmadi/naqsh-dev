# Naqsh Digital Studio

Naqsh.dev presents the Kabul technology studio, its own digital products, client work and engineering services in English, Afghan Dari and Pashto. Naqsh AI Studio has a dedicated page and link; the AI products in development are not presented as services available today.

## Development and build

Use Node.js 22.13 LTS or 24 LTS. Run `npm ci` to install dependencies and `npm run dev` to start development. Run `npm test`, `npm run lint` and `npm run build` before release. Use `npm run preview` to inspect the built site.

## Pages and content

Vite pre-renders main pages in all three locales with canonical URLs, reciprocal hreflang and local content. The build also publishes localized blog posts and policy pages. English is unprefixed, Dari uses `/fa/` and `fa-AF`, Pashto uses `/ps/` and `ps-AF`. Existing case paths, source URLs, Code Rush and the standalone newsroom demo remain available. Legacy route/query links are resolved in the browser. Explicit localized URLs remain reliable entry points for readers, links and crawlers.

The unprefixed home chooses a language on the client. A saved manual choice wins; device language and an Afghan locale region or the Kabul timezone guide the first visit. No request is made to infer IP location and no GPS permission is requested. This avoids VPN exit-location overrides, but a visitor whose device language, region and time zone all mask Afghan context may need the manual selector. With JavaScript disabled, all three static editions are still reachable. The visual theme follows the system until a visitor chooses light or dark manually.

The route list and metadata live in `src/routes.js`. The shared shell and overview are in `src/view.js`, case studies in `src/details.js`, and services, audiences and workflow in `src/practice.js`. The build generates the sitemap and localized pages through `scripts/studio-pages.js`. Blog and policy editions are pre-rendered by `scripts/publishing.js` from existing content and translations. Code Rush and the newsroom demonstration remain separate public projects.

The muted palette and local fonts live in `public/studio/system.css`. The SVG architecture drawing accepts keyboard, pointer and touch input. Its exploded and assembled views use the same geometry. Reduced motion settles the layers immediately. The signal and pointer effects stop outside the viewport and in a hidden tab.

## Project inquiries

The contact page prepares an editable email addressed to `hello@naqsh.dev`. The visitor can open their email application and send it there, or copy the brief into webmail. The direct email and WhatsApp links are available without JavaScript. A service link can preselect the project type with `?service=business-software`, for example.

The form keeps its fields in the current document. Draft preparation and opening an email application cannot confirm receipt. Inbox delivery depends on the visitor sending the message. A future in-page submission flow would need a studio-controlled delivery backend that acknowledges acceptance before displaying a delivery result.

## Optional measurement

The published build has measurement disabled. To enable it, provision a studio-approved HTTPS event collector, then set the public build variable `VITE_NAQSH_MEASUREMENT_URL` to its ingestion URL and rebuild. Use a public write endpoint that requires no client secret. The receiver must accept cross-origin text/plain POST requests containing JSON from the studio domain. Set the receiver's retention and privacy disclosures before enabling it.

The payload includes an event name, public route identifier and language. Page views add a coarse source category such as search, social, direct or referral. The event names are `page_view`, `product_visit`, `inquiry_click`, `contact_channel_click` and `inquiry_email_open`. Service and portfolio visits can be counted from the public routes. The client omits credentials and the referrer header, excludes form values and full URLs, and honors Do Not Track and Global Privacy Control. Confirmed leads and completed sales require separate evidence from the studio's inbox or customer records.

## GitHub Pages

See [deployment and rollback](docs/RELEASE.md). The main site uses GitHub Pages; the AI Studio link is its only connection to the separately hosted service.
