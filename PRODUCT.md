# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters, hiring managers, potential clients, and collaborators evaluating Gosego Sebaetse's software work and professional background.

## Product Purpose

A personal portfolio that presents Gosego's background, education, skills, projects, and contact options in one place. Visitors should be able to understand his work and reach out or continue to his project profiles and CV.

## Positioning

Not yet confirmed. Avoid unsupported claims about specialization, experience, or outcomes.

## Operating Context

Visitors arrive to assess software projects and professional fit, then may follow project links, view the CV, or use contact and social links.

## Capabilities and Constraints

- The site is a static-export Next.js application deployed through GitHub Pages.
- It includes public GitHub repositories pinned by Gosego, a downloadable CV, contact methods, and GitHub and LinkedIn links.
- The Projects section displays a static snapshot of public repositories owned and pinned on Gosego's GitHub profile. GitHub Actions refreshes the snapshot during deployment and on a daily schedule; private repositories are excluded.
- Gosego has completed his Honours year; do not describe him as currently pursuing the degree or imply the degree has been formally awarded.
- Preserve factual content and existing links unless the user confirms a change.

## Brand Commitments

- Use the name Gosego Sebaetse and preserve his professional identity.
- The user selected the linked Figma portfolio as the design reference for this redesign.

## Evidence on Hand

- GitHub profile links are in `src/app/components/ProjectsSection.tsx` and `src/app/components/ContactSection.tsx`; pinned repository data is fetched during the GitHub Pages workflow and served as static JSON.
- The current CV is `public/GosegoSebaetseCV_latest.pdf`.
- The portrait asset is `public/portrait.jpeg`.
- The Figma file supplied by the user is titled “Gosego Sebaetse Portfolio”.

## Product Principles

- Make the work and professional background easy to evaluate.
- Keep claims grounded in the supplied CV, projects, and confirmed user information.
- Make contact and project exploration straightforward.
