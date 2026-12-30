# Portfolio — Llorenç Capó Torres

Single-page portfolio built with Next.js (App Router) and Tailwind CSS.

## Adding content

All the text lives in `src/content/`. To add something, append an object to the
matching file; no component needs to change.

| To add | Edit |
| --- | --- |
| A job or a project at work | `experience.ts` |
| A personal project | `projects.ts` |
| A C, assembly or HDL repo | `lowlevel.ts` |
| An AI engineering capability | `capabilities.ts` |
| A layer of the "Why?" ladder | `hero.ts` |
| Skills, courses, languages | `skills.ts` |

`src/lib/alu.ts` is a gate-level port of the 8-bit ALU in
[KapOS](https://github.com/llorenscapotorres/KapOS).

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
