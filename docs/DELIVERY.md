# Delivery summary

## Built

React 19, TypeScript, Vite, Tailwind CSS 4, Lucide, self-hosted Onest variable font. Fully static, no backend, no runtime dependency on the simulator, no localhost references in the build.

Pages: Home, Projects, Hydroelectric Power Plant Simulator (case study with 10 sections, 3 SVG diagrams, 29-image gallery with fullscreen zoom viewer), Air Traffic Control Simulator (case study, 11 sections, 2 SVG diagrams, 16-image gallery), Engineering, About, 404.

## Verified in this environment

- `npm run build` passes (type-check, build, postbuild).
- Served under `/zensimulations/` by a GitHub-Pages-like server: every route returns 200 when opened directly, unknown paths return 404.html and render the not-found page.
- Playwright run at 1440, 820 and 390 px wide, light and dark: no console errors, no failed requests, no broken images, no horizontal overflow.
- Gallery filter, lightbox (arrows, zoom, Escape, focus return), theme toggle persistence and mobile menu exercised.
- Hallmark `sloplint` on the stylesheets: 0 FAIL, 0 REFLEX, 0 WARN. Its render tier could not run (no puppeteer), so layout was checked with Playwright instead.

## Not done

- No Lighthouse run (the Lighthouse tool is not installed here). Expect good scores: small JS bundle (about 107 kB gzip), lazy images with explicit dimensions, self-hosted font. Run Lighthouse on the deployed site.
- No push to any remote. Nothing is published.
- Not tested on real Safari or Firefox.

## Known limitations

- Contact details and CV are empty, so the contact blocks are hidden.
- No failure-stage screenshots for the transformer scenario; it is described from documentation and test calibration.
- No Ignition project verified; the site says "documented" only.
- ATC near-miss screenshot comes from a scripted run where two arrivals were left uncleared; the caption says so. No screenshot of the layout editor or voice recognition in use.
- ATC statements about voice recognition, advanced communications, traffic import and the layout editor come from the project documentation, not from exercising those features.
- Dates in the roadmap are intentionally absent.
- ATC screenshots contain OpenStreetMap map data (attribution is shown). Radio frequencies are blurred in the radio panel capture.

## Recommended for the next release

1. Capture session with the simulation running: transformer fan-bank failure sequence, connected solar plant, trends, synchronisation in progress.
2. A screen recording or short loop of the 3D twin.
3. Add the LinkedIn, GitHub, email and CV values in `src/data/profile.ts`.
4. Document the ATC simulator the same way once its facts are verified.
5. Confirm publication rights for rendered images, then publish the repository.
