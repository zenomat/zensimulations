# ZenSimulations

Independent engineering and simulation portfolio by Zeno Mateescu. Static site built with React, TypeScript, Vite and Tailwind CSS, ready for GitHub Pages.

Tagline: *Engineering the Virtual. Understanding the Real.*

The site documents two independent simulators, each as an engineering case study. They are not commercial products. The simulator sources are **not part of this repository** and were only inspected read-only (see `docs/DISCOVERY.md`).

## Local development

```bash
npm install
npm run dev          # http://localhost:5173/zensimulations/
```

## Production build

```bash
npm run build        # type-check, vite build, then scripts/postbuild.mjs
npm run preview      # vite preview (has an SPA fallback)
node scripts/serve-pages.mjs   # http://localhost:4173/zensimulations/ - behaves like GitHub Pages (no fallback, 404.html)
```

`BASE_PATH` sets the sub-path (default `/zensimulations/`). `SITE_ORIGIN` (for example `https://USERNAME.github.io`) is used for canonical, Open Graph and sitemap URLs.

```bash
BASE_PATH=/my-repo/ SITE_ORIGIN=https://USERNAME.github.io npm run build
```

## Routing on GitHub Pages

The app uses `BrowserRouter` with `basename` taken from Vite's `BASE_URL`. GitHub Pages cannot rewrite unknown paths, so `scripts/postbuild.mjs` writes a real `index.html` for every known route (with route-specific title, description and Open Graph tags), a `404.html` that loads the app for anything else, `sitemap.xml` and `.nojekyll`. Opening `/<repo>/projects/hydroelectric-power-plant-simulator/` directly therefore works. **When you add a route, add it to the `routes` list in `scripts/postbuild.mjs`.**

## Publishing to GitHub Pages

The site is fully static. `npm run build` writes everything to `dist/`; no Node.js server, database or backend is needed at runtime, and the page makes no requests to other origins (fonts are self-hosted). Nothing is deployed until you push.

### One-time setup

1. **Create the repository** on GitHub named exactly `zensimulations` (public, empty: no README, licence or .gitignore). The site address will be `https://<your-user>.github.io/zensimulations/`. The Vite base path `/zensimulations/` (in `vite.config.ts`) and the workflow both assume this name. If you pick another name, change the default in `vite.config.ts`, `scripts/postbuild.mjs` and `scripts/serve-pages.mjs`, or rely on the workflow, which passes the repository name automatically.
2. **Enable GitHub Pages with Actions:** repository **Settings, Pages, Build and deployment, Source: GitHub Actions**. Do this before the first push, otherwise the deploy job fails with a "Pages not enabled" error (re-run it afterwards).
3. **Check workflow permissions:** Settings, Actions, General, Workflow permissions can stay at the default. The workflow declares what it needs itself (`contents: read`, `pages: write`, `id-token: write`).

### First publish (run these in this folder, after you have approved the build)

```bash
git init -b main
git add .
git status            # review: no node_modules, dist, .env or assets/screenshots/atc-original/atc-radio.png
git commit -m "Initial ZenSimulations site"
git remote add origin https://github.com/<your-user>/zensimulations.git
git push -u origin main
```

The push starts **Actions, Deploy to GitHub Pages**: install (`npm ci`), build with `BASE_PATH=/zensimulations/`, upload `dist`, deploy with the official actions (`configure-pages`, `upload-pages-artifact`, `deploy-pages`). When the run is green, open the URL shown in the job summary. Every later push to `main` redeploys; the workflow can also be started manually from the Actions tab.

### Check the live site

Open the home page, then paste these addresses directly into a new tab (they must not 404): `/zensimulations/projects/`, `/zensimulations/projects/hydroelectric-power-plant-simulator/`, `/zensimulations/projects/air-traffic-control-simulator/`, `/zensimulations/engineering/`, `/zensimulations/about/`. Open a gallery image and use the arrow keys.

### Verify locally before pushing

```bash
npm ci
npm run build
npm run preview                       # http://localhost:4173/zensimulations/
node scripts/serve-pages.mjs          # stricter: no SPA fallback, like GitHub Pages
cd tools/capture && npm install && node verify-prod.mjs   # needs Chrome; checks every image, link, route and gallery item
```

On Windows Git Bash, environment variables that start with a slash are rewritten into Windows paths. When you set `BASE_PATH` by hand, use PowerShell (`$env:BASE_PATH='/zensimulations/'`) or prefix the command with `MSYS_NO_PATHCONV=1`. This does not affect GitHub's Linux runners.

### Troubleshooting

| Symptom | Cause and fix |
|---|---|
| Blank page, assets 404 | Repository name differs from the base path. Check the `BASE_PATH` the workflow prints, or rename the repository. |
| Deploy job: "Pages not enabled" or HttpError 404 | Settings, Pages, Source must be GitHub Actions. Re-run the failed job. |
| Direct link to a project page gives GitHub's own 404 | The route is missing from `routes` in `scripts/postbuild.mjs`. |
| Link previews show no image | `og:image` needs an absolute URL, which the workflow sets from `SITE_ORIGIN`. Local builds without it use relative URLs. |

### Custom domain later

Set `BASE_PATH: /` in the workflow, add a `public/CNAME` file containing the domain, set the domain under Settings, Pages, and create the DNS records GitHub lists. Optionally enforce HTTPS there.

## Content and data

| What | Where |
|---|---|
| Contact links, CV | `src/data/profile.ts` (empty values are hidden everywhere) |
| Projects registry | `src/data/projects.ts` |
| Hydropower screenshots, captions, alt text | `src/data/hydropower.ts` |
| ATC screenshots, captions, alt text | `src/data/atc.ts` |
| Shared screenshot registry | `src/data/media.ts` |
| Case studies | `src/pages/Hydropower.tsx`, `src/pages/Atc.tsx` |
| Diagrams (SVG React components) | `src/components/diagrams/` |
| Design tokens and the Hallmark stamp | `src/styles/tokens.css`, `src/styles/index.css` |

The CV: place the PDF in `public/` and set `cv: \`${import.meta.env.BASE_URL}your-file.pdf\`` in `profile.ts`.

## Screenshot asset management

- Originals (1920x1080 PNG, captured from the running simulators) live in `assets/screenshots/original/` (hydropower) and `atc-original/` and are not deployed.
- `npm run images` runs `scripts/optimize-images.mjs`: it converts the curated list to WebP in `public/images/hydropower/` and 640 px thumbnails in `public/images/hydropower/thumbnails/`.
- To add a screenshot: put the PNG in the right `original` folder, add it to `MAP` (or `ATC_MAP`) in the script, run `npm run images`, then add an entry (title, caption, alt text, category, theme) to `src/data/hydropower.ts` or `src/data/atc.ts`. It then appears in that project's gallery and fullscreen viewer.
- `tools/capture/` holds the Playwright scripts used for capturing (`capture.mjs` for hydropower, `atc-run*.mjs` for the ATC simulator) and for site QA. They are development tools only and need the simulators running locally.
- Check every capture for confidential content before publishing. See `docs/SCREENSHOT_INVENTORY.md`.

## Adding a project

1. Add an entry to `src/data/projects.ts`.
2. For a placeholder page, set `detail: 'placeholder'`. It renders automatically (`ProjectPlaceholder.tsx`) and is listed on Projects. Home shows the first two entries; adjust `Home.tsx` if you add more.
3. For a full case study, create `src/pages/<Name>.tsx` (copy the structure of `Hydropower.tsx`), register it in `caseStudies` in `src/pages/ProjectPage.tsx`, add images under `public/images/<folder>/`, and add the route to `scripts/postbuild.mjs`.

## Accessibility and quality

Skip link, labelled navigation, focus-visible styles, reduced-motion support, dialog semantics and focus return in the image viewer, keyboard navigation (arrows, plus, minus, 0, Escape), light and dark themes following the system preference with a persistent override. All images carry alt text.

## Documents

- `docs/DISCOVERY.md`: verified functionality, technologies, open questions.
- `docs/SCREENSHOT_INVENTORY.md`: what was captured and what was not.
- `docs/DELIVERY.md`: implementation summary and known limitations.
