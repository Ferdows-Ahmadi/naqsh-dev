# Naqsh Digital Studio

Naqsh.dev is a bilingual engineering drawing of the studio and its work. The home sheet contains a selectable four-layer product diagram, a three-project schedule and links to five capabilities. The Work index includes all seven portfolio entries.

## Development

Use Node.js 22.13 LTS or 24 LTS and run `npm ci`. Start the local server with `npm run dev`. Use `npm test`, `npm run lint` and `npm run build` to verify the source. Run `npm run preview` to inspect the production build.

## Drawing and interaction

Vite prerenders the English home sheet from the same template the browser uses for navigation. `src/view.js` composes the sheet, `src/drafting.js` draws the frame, symbols and mountains, and `src/architecture.js` projects four SVG plates from shared coordinates. The architecture drawing supports pointer, touch and keyboard selection. CSS traces real paths and offsets the layers during assembly. Reduced motion shows the assembled drawing immediately. The signal animation pauses outside the viewport.

Open `/?lang=fa` for Afghan Dari. Routes such as `/#work/futsal`, `/#services/ai` and `/?lang=fa#contact` can be shared directly. Earlier project query links remain supported. Product URLs and contact channels are maintained in `src/content.js`.

## GitHub Pages

The source branch is `main`. GitHub Pages serves the root of `gh-pages`. Publish the complete contents of a verified `dist/` build to that branch, retaining its history. Vite uses `base: './'` and copies `public/`, including `CNAME`, the blog, policy pages and standalone projects. The custom domain is `naqsh.dev`.
