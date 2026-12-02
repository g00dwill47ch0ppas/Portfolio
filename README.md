# Gosego Sebaetse — Portfolio

A personal portfolio built with Next.js and exported as a static site for GitHub Pages:

https://g00dwill47ch0ppas.github.io/Portfolio/

## Local development

```bash
npm ci
npm run dev
```

## Build and deploy

```bash
npm run build
```

The GitHub Actions workflow publishes the generated `out/` directory to GitHub Pages whenever changes are pushed to `main`.

## Starred repositories

The Projects section loads public repositories starred by `g00dwill47ch0ppas` from GitHub when a visitor opens the page. New stars and unstars appear on the next visit, or after using the section's Refresh button. Private repositories are not exposed. The list uses GitHub's unauthenticated public API, which has a per-IP rate limit; the page provides an error and retry state if that limit is reached.
