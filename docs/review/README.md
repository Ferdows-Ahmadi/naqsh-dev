# AstroWind rebuild review

The eight studio pages are available in English at the site root, in Dari under `/fa/`, and in Pashto under `/ps/`, using the same AstroWind layout.

## Screenshots

| View | English | Dari | Pashto |
| --- | --- | --- | --- |
| Desktop, light | [1440 px](en-1440-light.webp) | [1440 px](fa-1440-light.webp) | [1440 px](ps-1440-light.webp) |
| Desktop, dark | [1440 px](en-1440-dark.webp) | [1440 px](fa-1440-dark.webp) | [1440 px](ps-1440-dark.webp) |
| Mobile, light | [390 px](en-390-light.webp) | [390 px](fa-390-light.webp) | [390 px](ps-390-light.webp) |
| Mobile, dark | [390 px](en-390-dark.webp) | [390 px](fa-390-dark.webp) | [390 px](ps-390-dark.webp) |
| Portfolio, full page | [Desktop](en-1440-light-portfolio.webp) | [Desktop](fa-1440-light-portfolio.webp) | [Desktop](ps-1440-light-portfolio.webp) |
| Tablet | — | [Light](fa-820-light.webp) · [Dark](fa-820-dark.webp) | — |

## Portfolio evidence

| Project | Classification and evidence | Published image |
| --- | --- | --- | --- |
| Futsal | Studio product in Naqsh’s project register. The application README documents the Dari venue directory, reservations and venue administration. [Repository](https://github.com/Ferdows-Ahmadi/futsal-platform) | [Public booking directory](https://futsal.naqsh.dev/) |
| GOLD | Client project in the studio register. Public site lists the organization’s programs and opportunities. [Institutional website](https://www.gold.ngo/) | Existing Naqsh capture of GOLD’s projects page. The live homepage was also inspected. |
| Darmalton | Studio product in the register. The repository default branch was verified as `codex/milestone-1`. Its README documents the web, mobile and pharmacy order flow. [Repository](https://github.com/Ferdows-Ahmadi/Darmalton) | [Public storefront](https://darmalton.com/) |
| School Management System | Selected work. EduTrack’s dashboard source contains student, teacher, class, attendance and fee sections. [Dashboard source](https://github.com/Ferdows-Ahmadi/School-Management-System/blob/main/frontend/dashbord/dashbord.html) | Browser capture of the original dashboard overview and summary cards. The crop excludes individual attendance and activity records. |
| TickJot | Studio product in the register. Its public site describes trade logging and performance review. | [Public product site](https://tickjot.com/) |
| Bazar | Selected work. The owner-supplied dashboard shows sales, inventory, accounts and financial summaries. | Approved reconstruction, identified as a representative interface image in the portfolio. |
| ZhandarkDaily | Client project in the register. The live newsroom offers language editions, topic navigation and search. [Newsroom](https://www.zhandarkdaily.com/) | Existing Naqsh front-page capture. The live page was reachable, but some lead images loaded incompletely during recapture. |
| Kabul Times News | Selected work. The publication offers topic sections, search and two language editions. | [Public news website](https://kabultimesnews.com/) |
| Akhtari Family Daycare | Selected work. Repository pages include family records, schedules and monthly reports. [Repository](https://github.com/Ferdows-Ahmadi/daycare-pwa) | [Public sign-in page](https://daycare-pwa.vercel.app/login). No family or child records were opened. |

All nine requested projects have images. The school and daycare repositories had no root README. Their actual application pages supplied the evidence.

## People and products

The studio’s historical project source names Ahmad Ferdows Ahmadi and Ahmad Rishad Haidari as co-founders. Ahmad Ferdows Ahmadi’s archived studio profile supplies his professional role and links to his authentic portrait. Ahmad Rishad Haidari’s portrait is cropped from the photograph supplied by the site owner. [Founders](https://github.com/Ferdows-Ahmadi/naqsh-dev/blob/3c4464c/src/content.js) · [Archived profile](https://github.com/Ferdows-Ahmadi/naqsh-dev/blob/7e1513c/public/Ferdows-Ahmadi/index.html)

Naqsh AI Studio appears separately under Products as research and development. The public workspace labels its AI and payments as simulated, and the repository describes prepared responses. The site links to the workspace. [Public workspace](https://ai.naqsh.dev/) · [Repository](https://github.com/Ferdows-Ahmadi/naqsh-ai)

## Visual reference

The implementation uses the upstream AstroWind source, including the original hero illustration, header, hero layout and CSS theme values. The desktop homepage was compared visually against the published reference. [AstroWind reference](https://astrowind.vercel.app/)

## Initial bilingual verification

The production build generated all 16 English and Dari routes. All 19 release tests passed, including internal link and image destinations, section anchors, language metadata, the nine portfolio entries, contact channels and publishing files. Astro diagnostics, ESLint and Prettier passed.

Browser review used Microsoft Edge at widths of 320, 390, 820 and 1440 pixels. The 64 page and viewport combinations passed the horizontal overflow check, with no browser console errors or unhandled page errors. The mobile language control retained the current page and saved the selected language. The theme control persisted its selection. In both languages the inquiry flow prepared, edited and copied a draft with the correct recipient. Inbox delivery was outside the local test.

## Final trilingual verification

The release contains 24 studio pages. All 28 regression tests passed. Browser checks at 320, 390, 820 and 1440 pixels covered 96 page and viewport combinations, including contact draft preparation, editing, copying, mobile navigation, saved language and theme controls. The dark wordmark retains the original alpha channel and pink accent.

### Editorial cover (December 30, 2026)

`public/images/blog/custom-app-planning-editorial.jpg` is an original AI-generated conceptual illustration for Naqsh Insights, created with the built-in image generation tool and optimized to 1200×630 JPEG. The notebook, workflow sketch and laptop calendar are illustrative, not a photograph of Naqsh's premises or a customer's work. No third-party stock asset, screenshot, logo, or paid license is used. The previous SVG and PNG cover URLs remain available for prior shared links.
