# Sarosh Moger — Portfolio

Professional portfolio of **Sarosh Korga Moger**, SDE-1 in cloud automation and
validation (previously OLA Krutrim Cloud), Bengaluru, India.

Live site (from `main`): https://saroshmoger.github.io/

## Branches

- `main` — the currently hosted site. Pushing to `main` deploys to GitHub Pages
  via `.github/workflows/deploy.yml`.
- `portfolio-v2-professional` — a redesigned, recruiter-focused version kept
  separate for review. It does **not** change the live site.

GitHub Pages serves one site per repository, so a branch cannot have its own
Pages URL in this repo. To preview the redesign before merging, run it
locally (below). A public preview URL would need a separate preview
repository/host.

If the redesign is approved, merge `portfolio-v2-professional` into `main`;
the existing deploy workflow then publishes it. If not, delete the branch —
`main` and the live site are untouched either way.

## Run locally

```bash
npm ci
npm run dev     # local preview
npm run build   # production build into dist/
```

## Stack

React 18, TypeScript, Vite and Tailwind CSS. Content lives in
`src/data/portfolioData.ts`; the page layout is `src/App.tsx`.
