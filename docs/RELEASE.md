# Release and rollback

## Design and architecture

Retain the statically generated Vite architecture: the existing GitHub Pages pipeline already permits fast first paint, deep links and preservation of the seven case studies. No account, new provider, runtime framework or browser-side translation service is required. Site navigation and copy work without JavaScript; JavaScript adds controls and preference detection. Project interactions show real screenshots/interface states, not invented usage or client statistics. Naqsh AI Studio has an editorial introduction, a link to its independently operated domain, and visibly separate service and development statuses.

Design research: [Linear](https://linear.app/) makes dense product information legible through measure and hierarchy; [Vercel](https://vercel.com/for/design-engineering) sets engineering detail alongside the visual experience; [Stripe](https://stripe.com/) separates commercial capabilities into understandable paths; [Apple](https://www.apple.com/iphone/) uses large type and imagery to keep one message in focus. The Naqsh interpretation uses its official wordmark, crimson/navy, generous margins, its existing interactive architecture diagram, and an archive of actual work, not those companies’ assets, type, or compositions.

## Release boundary

- Verified production source before redesign: `b84ac7a80054ce1cfb1d1594df89338d4e34ba0c`.
- Verified pre-redesign deployment: `519b8ebb5c339f2752c668abcff1bb8045ffa4c1` on `gh-pages`.
- Repository: `Ferdows-Ahmadi/naqsh-dev`. The source branch is `main`; GitHub Pages publishes the root of `gh-pages`. Both histories are retained. The Pages backup is `backup/pages-before-technology-studio-2026-12-07`, rooted at the verified prior deployment.
- Preserve `CNAME` (`naqsh.dev`). No DNS, Hostinger, or AI Studio changes are required. Never publish this build into AI Studio’s repository, containers, database, or proxy.

## Build and publish

1. Use Node.js 22.13+ or 24. Build with `npm ci && npm test && npm run lint && npm run build`.
2. Check the intended source and current Pages parent; create a backup ref for the deployed Pages commit before publishing. Inspect `dist/CNAME`, `dist/sitemap.xml`, and all three editions. A preview can be served with `npm run preview`.
3. Commit the source to `main`. Place the contents of `dist/` on the Pages branch as a new fast-forward commit based on the verified Pages parent. Keep a lease against the expected branch tip; never overwrite an intervening deployment.
4. Wait for the GitHub Pages release. Verify HTTPS, the homepage/downloaded assets, language editions, AI division link, a case study, contact and policy routes, and sitemap on the canonical domain. No test inquiry should be sent to a real mailbox.

## Roll back

1. Recheck the live branch tip. For a single failing deployment commit, revert it on `gh-pages` and push the revert without rewriting history. If necessary, make a new child commit from the current Pages head with the exact tree of the verified pre-redesign Pages commit above, preserving `CNAME`.
2. Verify that the old homepage, static bundles and top-level routes are live again. Leave `main` intact until a source fix is reviewed; the live rollback and a source rollback are separate decisions.

## Remaining constraints

- The contact form composes and previews a local email draft. It does not transmit field content from the website, hold credentials, or claim that any message was sent. The visitor sends it through their email app or uses the direct contact links.
- Location is inferred only from browser locale/device time zone. It is not reliable physical geolocation. The manual selection is persistent, and the site sends no ID, time zone or precise location to a geolocation provider.
- Blog and policy copy is multilingual; external products and the two separately preserved demos retain their own language feature sets. A policy translation is not a legal review.
- Search markup can be validated immediately, but indexing and ranking are up to the search engines.
