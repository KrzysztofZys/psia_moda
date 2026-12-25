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

The production output is written to `dist/`.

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

## Deployment

The repository includes `vercel.json`, which configures the Vite framework and rewrites client-side routes to `/index.html` so links such as `/prices` work when opened directly.

- Build command: `npm run build`
- Output directory: `dist`
- Node.js: `26.x`, pinned through the `engines.node` field in `package.json`
