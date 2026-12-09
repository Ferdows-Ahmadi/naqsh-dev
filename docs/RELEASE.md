# Review, release and rollback

The review branch is `codex/astrowind-rebuild`. Its starting point was `aa88a3332254cb24c9bf9c9b611b1827c7ebb27e` on `main`. At the start of review, GitHub Pages served `77fb944edbd13239f881c72181344270f64b252d` from the root of `gh-pages`.

## Review locally

1. Check out the review branch and run `npm ci` with Node.js 24 LTS.
2. Run `npm run check`, `npm run build` and `npm test` in that order. The tests inspect the generated release.
3. Run `npm run preview` and open the printed loopback address. Visit `/?lang=en` and both RTL editions at `/fa/` and `/ps/`, switch themes, open the mobile navigation and inspect the nine entries under Portfolio. On Contact, prepare and edit a draft. Open it in a mail application only if you intend to compose the message.
4. The built files are in `dist/`. Confirm that `CNAME` contains `naqsh.dev`, that the robots file points to `sitemap-index.xml` and that existing incoming links resolve.

## Publish after owner approval

1. Merge the approved source into `main`. Fetch the current Pages branch and record its full commit ID for rollback.
2. Build and test the exact approved commit in a clean checkout. Use a separate checkout of the current `gh-pages` branch for the release.
3. Replace the published files with the complete contents of `dist/`, retaining the checkout’s Git metadata. Include `.nojekyll` so GitHub Pages serves Astro’s underscored assets. Review the staged diff and the custom domain file.
4. Commit the release on top of the current Pages head and push with a normal fast-forward. If the head moved, reconcile the intervening release before publishing.
5. Verify HTTPS, all three languages, CSS, images, contact, redirects and the sitemap on the live domain. Naqsh AI Studio and the portfolio applications have independent release processes.

## Rollback

Revert the release commit on `gh-pages` and push the revert. If a release spans more than one commit, restore the recorded pre-release tree in a new commit on the current Pages history. Verify the restored site and custom domain.
