# Portfolio — Llorenç Capó Torres

Single-page portfolio built with Next.js (App Router), Tailwind CSS, and Framer Motion.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment

Deployed as a static export to GitHub Pages at `llorenscapotorres.github.io/Portfolio`
via `.github/workflows/deploy.yml` on every push to `main`. In the repo's
**Settings → Pages**, the source must be set to **"GitHub Actions"**.

To build the static export locally (with the same base path used in production):

```bash
NEXT_PUBLIC_BASE_PATH=/Portfolio npm run build
```

The output goes to `out/`.
