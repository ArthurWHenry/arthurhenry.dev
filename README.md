# arthurhenry.dev

Astro portfolio built as a static site and deployed on Cloudflare Pages.

## Development

```sh
npm install
npm run dev
```

Open http://localhost:4321 to preview the site.

## Validation

```sh
npm run check
npm run build
npm run preview
```

## Deployment

Cloudflare Pages builds the site with `npm run build` (`astro build`) and serves the `dist` directory. Astro needs Node 22.23.4 or newer; `.nvmrc` pins the build to Node 22.

In the Cloudflare dashboard, open this Pages project and go to **Settings → Build & deployments → Build configuration**. Set:

| Setting | Value |
| --- | --- |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | Repository root |

These dashboard settings must be updated separately from this repository.

See [Cloudflare's Astro deployment guide](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/).
