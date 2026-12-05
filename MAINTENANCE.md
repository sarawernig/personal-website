# Website maintenance notes

Notes for the site owner and for anyone (including an AI assistant) who edits the site later.

## Stack and hosting

- Astro static site, no extra dependencies. Fonts (Manrope) are stored in `public/fonts`, not loaded from Google, for visitor privacy.
- Hosted on GitHub Pages at www.wernig-lab.com. The deploy workflow is `.github/workflows/deploy.yml`.
- Pages setting: Settings, then Pages, Source set to "GitHub Actions". The custom domain is stored in `public/CNAME`.
- The site rebuilds on every push to `main` and every Monday at 05:00 UTC.

## Where to edit

- Name, title, one-sentence research line, intro paragraph, the four discipline tiles, footer links, email: `src/data/site.js`
- Research content (four disciplines, mentorship) lives on the Home page, `src/pages/index.astro`, and reads from `site.js`. `/research` redirects to the home page.
- CV page: `src/pages/cv.astro` (all entries are lists at the top of the file)
- Colors and layout: `src/styles/global.css`
- Page titles, link previews and search-engine metadata: `src/layouts/Base.astro`

## Publications

- The list loads automatically from PubMed during each build, using the search term in `scripts/fetch-publications.mjs` (the `QUERY` line). If a paper is missing, the name spelling in that search term is the first thing to check.
- Accepted papers that are not on PubMed yet go in `src/data/in-press.json`. They show under "In press" and disappear on their own once the same title appears in PubMed. Delete the entry afterwards if it lingers.
- To refresh right away: Actions tab, "Deploy to GitHub Pages", Run workflow.
- If PubMed cannot be reached during a build, the last saved list stays.

## Decisions to keep

- The email appears as plain text with "(at)" and no link, on purpose, to avoid spam.
- The phone number and grant numbers are not on the site.
- No patient numbers or other study details are shown for the MapMet analysis.
- The home page headline "Reading the epigenome of pediatric cancer" was kept on purpose (changed from "childhood cancer" to match the one-sentence statement).
- Fonts: Manrope was chosen. Space Grotesk was the runner-up. Serif pairings (Fraunces, DM Serif Display) were rejected.
- The CV title for the current role is "Computational Scientist | Senior Postdoctoral Researcher".

## Run locally

```
npm install
npm run dev
```
