# Fahiyan Shah Chand: Portfolio

**Live site: [fahiyans-portfolio.vercel.app](https://fahiyans-portfolio.vercel.app)**

Personal portfolio built with Next.js. A single home page (about, education, skills, activities) plus a `/projects` page with cards for selected GitHub repos.

## Features

- **Home page:** hero with name and photo, Education, Tech Stack, Extracurricular Activities and a lighter "Not Important" section.
- **Projects page (`/projects`):** card grid with a preview image, tech tags, bullet points and links to the live site (when there is one) and the GitHub repo.
- **Dark mode:** toggle in the navbar. It follows the OS setting until you pick one, then remembers your choice, with no flash on load.
- **Sticky navbar:** blurred and translucent, with a hamburger menu on small screens.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router) and React 19, with the React Compiler enabled
- [Tailwind CSS](https://tailwindcss.com) v4
- Fonts via `next/font` (Space Grotesk, League Spartan)
- Plain JavaScript, no database or backend

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Project structure

```
public/                  Images (portrait, project screenshots in public/projects/)
src/
  app/
    layout.js            Root layout: fonts, sticky navbar, theme init script
    page.js              Home page (stacks the sections)
    projects/page.jsx    Projects page
    globals.css          Tailwind import, theme variables, dark-mode variant
  components/            Navbar, MobileMenu, ThemeToggle, Header, Education, Skills,
                         Extracurricular, NotImportant, ProjectCard, navLinks.js
  data/projects.js       All project content
```

## Common edits

**Add or change a project:** edit `src/data/projects.js`. Each entry has a title, tagline, tags, bullet points, an optional `live` URL and a `github` URL. Set `live: null` to hide the Live button.

**Add a project screenshot:** put a 16:9 image (about 1280x720) in `public/projects/` and set `image` on that project, for example `image: "/projects/my-project.png"`. Without one, the card shows a placeholder.

**Add a navbar link:** add it to `src/components/navLinks.js`. Both the desktop bar and the mobile menu read from that file.

**Theme colors:** `--background` and `--foreground` in `src/app/globals.css`. Dark mode works by adding a `dark` class to `<html>`, and `dark:` utilities in Tailwind follow it.

## Deployment

Live at [fahiyans-portfolio.vercel.app](https://fahiyans-portfolio.vercel.app). Deploys on [Vercel](https://vercel.com) with the default Next.js settings. No environment variables are needed. Import the repo, keep the defaults and deploy. The production branch is `main`.
