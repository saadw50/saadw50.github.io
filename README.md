# saadw50.github.io

Academic portfolio of Shad Ebny Wahid, EEE undergraduate at Jamalpur Science and Technology University.

Live at [shadebnywahid.is-a.dev](https://shadebnywahid.is-a.dev/).

Built with [Next.js](https://nextjs.org) (App Router, TypeScript) and exported as a static site: `next build` writes plain HTML, CSS and JS to `out/`, and GitHub Actions publishes that folder to GitHub Pages.

The custom domain is configured in the repository's GitHub Pages settings. DNS points
`shadebnywahid.is-a.dev` to `saadw50.github.io`. The Actions publishing workflow does
not use a `CNAME` file. `SITE_URL` in `lib/site.ts` supplies the canonical URLs,
social metadata, structured data, robots file and sitemap.

## Work on it locally

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000, reloads on save
npm run build      # static export to out/
npm run preview    # serve out/ like GitHub Pages (gzip) at http://localhost:8766
npm run lint
```

## Where things live

| Path | What it holds |
| --- | --- |
| `app/page.tsx` | The page: section order and JSON-LD |
| `app/layout.tsx` | Fonts (self-hosted Google Fonts), title, description, Open Graph |
| `app/globals.css` | All styles: light and dark themes, phone layouts, 2-page print summary |
| `components/` | One component per section, plus the interactive figures |
| `lib/scope-sim.ts` | The simulated sector scan in the hero |
| `lib/beam.ts` | Beam-pattern maths for the Fig. 4 explorer |
| `lib/site.ts` | Name, links, contact details and the "Updated" date |
| `public/` | Photos, CV, favicon files served as-is |
| `scripts/make-images.mjs` | Makes smaller copies of the photos (`npm run images`) |

## Project content

The homepage places the ultrasonic imager and assistive vehicle side by side on desktop,
with one column on smaller screens. The vehicle demonstration includes lane-follow,
stop-sign and obstacle scenes, a pause control and reduced-motion support. It is an
illustration, not a sensor feed.

`data/boards.ts` keeps the completed work and validation status for each PCB design.
StrokeBand is the compact integrated four-layer board; StrokeBand-M is the separate
two-layer module carrier. GaN65W is an unbuilt charger design. The 4S LiFePO4 charger
remains a concept study, with no native schematic, PCB or fabrication release claimed.

The solar-tracker and transformer photos were supplied by Shad Ebny Wahid. PCB images
are design renders or diagrams from his design packages. Displayed vital signs in the
StrokeBand renders are illustrative. The GitHub profile notes are at
https://github.com/saadw50/aboutme.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which lints, builds and publishes `out/`.
One-time setting: GitHub repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.

The same repo also deploys to Vercel with no extra configuration (import the repo at vercel.com/new).
