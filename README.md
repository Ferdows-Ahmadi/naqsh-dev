# Naqsh Digital Studio

The bilingual studio homepage presents selected work, interactive project notes, services and project enquiries. English is the default. Open `/?lang=fa` for the Afghan Dari, right-to-left edition.

## Stack

- Vite
- GitHub Pages deployment

## SEO

The site includes:

- Canonical URL for `https://naqsh.dev/`
- Open Graph and Twitter/X card metadata
- JSON-LD for Organization, ProfessionalService, and WebSite
- `robots.txt`
- `sitemap.xml`
- 1200×630 homepage social preview at `public/studio/edition/social.png`

## Local Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the static site:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Deployment

The source lives on `main`. GitHub Pages serves `gh-pages`, including the custom-domain file and static subpages. The homepage uses standard ES modules and can also be built with Vite.

The Vite `base` option is set to `./` so the static assets work both on the default GitHub Pages project URL and on the custom domain.

## Custom Domain

The `public/CNAME` file contains:

```txt
naqsh.dev
```

After DNS is pointed to GitHub Pages, GitHub will serve the site from `https://naqsh.dev/`.

Typical DNS records for an apex domain are GitHub Pages `A` records plus an optional `www` CNAME. Confirm the current values in GitHub's Pages documentation before changing DNS.
