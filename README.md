# Psia Moda

Static React single-page site for the Psia Moda grooming salon, built with Vite and deployed on Vercel.

## Requirements

- Node.js 26 (see `.nvmrc`)
- npm

If you use nvm:

```bash
nvm use
npm ci
```

## Development

```bash
npm run dev
```

Open the URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production build also prerenders each route and generates `sitemap.xml` and `404.html` in `dist/`.

## Updating prices

Prices are kept in one file: [`src/data/prices.js`](src/data/prices.js).

Each price group contains a heading, examples, and the services with their prices in PLN:

```js
{
  id: "small",
  title: "Małe psy",
  examples: "np. York, Maltańczyk",
  items: [
    { name: "Pakiet Pupila", price: 120 },
  ],
}
```

Change the `price` values and commit the change. Vercel redeploys the site automatically when changes are pushed to the connected branch.

## SEO and business details

Business contact details, the production URL, page titles and descriptions, and structured data are defined in [`src/data/seo.js`](src/data/seo.js). The email address displayed on the site, linked in `mailto:` links, used by the contact form, and included in structured data all come from this file.

The build prerenders `/`, `/about`, `/gallery`, `/prices`, and `/contact` as separate HTML pages with their own metadata. `public/robots.txt` and the generated `dist/sitemap.xml` both use `https://www.psifryzjerwrzesnia.com`.

## Deployment

The repository includes `vercel.json`, which configures the Vite framework, clean route rewrites, canonical `.html` redirects, and 404 handling for unknown paths.

- Build command: `npm run build`
- Output directory: `dist`
- Node.js: `26.x`, pinned through the `engines.node` field in `package.json`
