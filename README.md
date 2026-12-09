# Naqsh Digital Studio

The official studio website uses the MIT-licensed AstroWind template. Eight static pages are available in English, Afghan Dari and Pashto. The Dari and Pashto editions use right-to-left layout and the repository’s Vazirmatn font. The homepage retains AstroWind’s astronaut illustration, Inter typography, hero, navigation, feature sections, buttons and theme controls.

## Local review

Use Node.js 24 LTS. From the repository root, run:

```sh
npm ci
npm run check
npm run build
npm test
npm run preview
```

Open the URL printed by Astro. Start at `/`, `/fa/` or `/ps/`. The production preview includes the contact flow, compatibility redirects, blog, policies and all three studio editions. For live editing run `npm run dev`.

## Editing

- Studio copy, navigation and project classifications live in `src/studio/`. Each project has its own localized description and alternative text.
- Store authentic project captures in `src/assets/images/work/`. Astro generates responsive WebP variants during the build.
- The active routes use the original widgets in `src/components/widgets/`. Theme tokens are in `src/components/CustomStyles.astro`.
- The inquiry form prepares an editable email to `hello@naqsh.dev`. Visitors can copy it or open their own mail application to send it. Email, WhatsApp and existing social links remain available directly.
- Optional measurement is disabled by default. A studio-controlled HTTPS collector can be configured at build time with `PUBLIC_NAQSH_MEASUREMENT_URL`. It receives public route and event categories and honors browser privacy preferences.
- Pashto shares the same AstroWind pages at `/ps/`. Publishing scripts retain existing blog and policy editions and route older work URLs in all three languages to their current destinations.

The rebuild uses upstream commit `14e1a691f80548dcc36370847b1a02c0d0b12821`. The template license is in [LICENSE.md](LICENSE.md). [Official AstroWind source](https://github.com/onwidget/astrowind)

See the [asset register and screenshots](docs/review/README.md) and [release instructions](docs/RELEASE.md).
