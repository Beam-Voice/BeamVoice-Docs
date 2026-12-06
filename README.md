# BeamVoice Docs

Source of [docs.beamvoice.net](https://docs.beamvoice.net), built with [Starlight](https://starlight.astro.build).

## Run locally

```
npm install
npm run dev
```

Then open http://localhost:4321. `npm run build` builds the site into `dist/`, `npm run preview` serves that build (the search only works there).

## Pages

- English pages are in `src/content/docs/`, French ones in `src/content/docs/fr/`, at the same path.
- A page missing in French shows the English one with a notice.
- The sidebar is in `astro.config.mjs`.
- The dark theme uses the classic logo, the light theme the outlined one: the header ones are in `src/assets/`, the home page ones, the favicon and the touch icon in `public/`.

## Deploy

Every push to `main` builds the site and publishes it on GitHub Pages (`.github/workflows/deploy.yml`).

One-time setup:

1. Settings > Pages > Source: GitHub Actions.
2. Cloudflare DNS: `CNAME docs` to `beam-voice.github.io`, proxy off.
3. Settings > Pages > Custom domain: `docs.beamvoice.net`, then Enforce HTTPS.
