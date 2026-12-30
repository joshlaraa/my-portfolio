# Josh Lara's Portfolio

Hey 👋! My name is Josh Lara. I'm a Software Engineer at Honeywell Aerospace and a Software Engineering graduate of California State University San Marcos.

This repository holds the source for my personal portfolio: **[joshlara.vercel.app](https://joshlara.vercel.app)**

## What's on the Site

- **Profile card**: a short intro with links to my LinkedIn, GitHub, and resume
- **Projects**: screenshots and links for Havana Heating and Air, SKALE, Project Xplain, JL Auto Detail, Google Developer Student Club, and Melo Music Streaming
- **Experience**: work history and campus leadership
- **Tools**: the languages and technologies I use, each linked to its official site
- **Contact**: a form that opens a pre-filled message in your email app

## Features

- Light and dark themes (dark by default)
- Floating dock navigation that highlights the section you're viewing
- Responsive layout, with a sticky profile card on large screens
- Privacy, terms, and 404 pages, loaded only when visited
- Social preview image and metadata for link sharing
- Vercel Analytics

## Tech Stack

- React 19, TypeScript
- Vite, Tailwind CSS v4
- Radix UI, shadcn/ui, Magic UI
- React Router
- Lucide and React Icons
- Vercel (hosting and analytics)

## Getting Started

```bash
npm install
npm run dev        # start the dev server
npm run build      # typecheck + production build
npm run preview    # serve the production build locally
npm run lint       # eslint
npm run typecheck  # tsc only
```

## Project Structure

```
src/
  components/      page sections (hero, work, about, skills, contact)
  components/ui/   reusable UI primitives
  data/            portfolio.ts: projects, experience, leadership, social links
  hooks/           active section and document title
  pages/           home, privacy, terms, 404
public/            static assets, project screenshots, resume
```

## Updating Content

| To change | Edit |
| --- | --- |
| Projects, experience, leadership, social links, email | `src/data/portfolio.ts` |
| Tools grid | `src/components/skills.tsx` |
| Intro headline and strengths | `src/components/hero.tsx` |
| Bio | `src/components/profile-card.tsx` |
| Experience summary | `src/components/about.tsx` |
| Resume | `public/JoshLaraResume.pdf` |

## Deployment

The site is hosted on Vercel. `vercel.json` handles client-side routing, asset caching, and security headers.

Social preview URLs default to `https://joshlara.vercel.app`. Set the `SITE_URL` environment variable to override this for another domain.
