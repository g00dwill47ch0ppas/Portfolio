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

The GitHub Actions workflow publishes the generated `out/` directory to GitHub Pages on pushes to `main`, once a day, or when manually run from the Actions tab.

## Pinned projects

The Projects section shows public repositories owned by `g00dwill47ch0ppas` and pinned on the GitHub profile. The GitHub Pages workflow reads the profile pins with its short-lived `GITHUB_TOKEN`, writes a public JSON snapshot for the static site, and deploys it. The token is used only during the build and is never sent to visitors.

GitHub Pages is static, so pin and unpin changes appear after the next portfolio deployment. The workflow syncs pins once a day, whenever `main` is updated, and when manually run from the Actions tab. Only public repositories owned by the profile are included.
