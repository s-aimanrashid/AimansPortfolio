# Syeda Aiman Rashid — Portfolio

My personal portfolio, built with React and Vite and deployed to GitHub Pages.

## Run locally

```bash
npm install
npm run dev
```

## Edit content

All text (experience, projects, skills, education) is in `src/data.js`.
Each section is its own component in `src/components/`.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions** once.
