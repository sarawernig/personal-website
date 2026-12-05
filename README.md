# wernig-lab.com

Personal site built with Astro. Publications refresh automatically from PubMed every Monday.

## Put it on GitHub

1. On GitHub, create a new empty repository (for example `wernig-lab`). Do not add a README.
2. Upload all files from this folder to it, including the hidden `.github` folder. Use "Add file", then "Upload files", or git from the command line.
3. In the repository, open Settings, then Pages. Set Source to "GitHub Actions".
4. The first deploy runs automatically. Check progress under the Actions tab.
5. In Pages settings, enter `www.wernig-lab.com` as the custom domain and turn on "Enforce HTTPS".
6. At your domain provider, point `www` to GitHub Pages with a CNAME record to `<your-github-username>.github.io`.

## Everyday edits

- Text, links and the one-sentence research identity: `src/data/site.js`
- Research page: `src/pages/research.astro`
- CV page: `src/pages/cv.astro`
- PubMed search term: `scripts/fetch-publications.mjs` (the `QUERY` line)

To refresh publications right away, open the Actions tab, choose "Deploy to GitHub Pages", and click "Run workflow".

## Run locally

```
npm install
npm run dev
```
