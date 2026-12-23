# Lawrence Li — Portfolio

Source for [lawrenceli.dev](https://lawrenceli.dev/), a single-page site with an introduction, background, projects and a contact form.

[![Deploy](https://github.com/lawrenceli7/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/lawrenceli7/portfolio/actions/workflows/deploy.yml)

## Features

- Light and dark themes that follow the system setting and remember an explicit choice
- A Three.js hero scene, loaded separately and paused when off screen
- Reduced-motion support
- Contact form delivered through [EmailJS](https://www.emailjs.com/)

## Stack

React, TypeScript, Vite, Tailwind CSS, Framer Motion, Three.js and Vitest.

## Getting started

Requires Node 22.12 or newer. The version used in CI is in [`.nvmrc`](.nvmrc).

```bash
npm ci
```

```bash
npm run dev
```

## Scripts

| Command              | What it does                         |
| -------------------- | ------------------------------------ |
| `npm run dev`        | Start the development server         |
| `npm run build`      | Build the site into `dist/`          |
| `npm run preview`    | Serve the built site                 |
| `npm test`           | Run the tests once                   |
| `npm run test:watch` | Rerun tests as files change          |
| `npm run lint`       | Lint with ESLint                     |
| `npm run typecheck`  | Check types without emitting files   |

## Project layout

```
src/
  pages/       Page sections: Home, About, Project, Contact
  layout/      Navigation and footer
  components/  Cards, timeline items and the 3D scene
  data/        Projects, skills, experience and education
  hooks/       Theme, visibility and media-query hooks
  test/        Vitest and Testing Library tests
```

## Updating content

Text for projects, skills, experience and education lives in `src/data/`.

To add a project, put a WebP screenshot (about 1200px wide) in `src/assets/` and add an entry to `src/data/projects.ts`. If there is no live demo, set `production` to the same URL as `link` and the demo icon is hidden. Each technology in `stack` needs an icon in `src/data/projectIcons.ts`; the tests fail if one is missing.

## Deployment

Every pull request is audited, linted, type-checked, tested and built. A push to `main` does the same, then publishes `dist/` to GitHub Pages through the `gh-pages` branch. The custom domain is set in `public/CNAME`.

The EmailJS service, template and public key are in `src/pages/Contact.tsx`. The public key is meant to be visible in the browser.
