# Ukpaka Abraham, portfolio

The source of my personal portfolio: a fast, static site that presents five projects through real screenshots and short, plain case studies.

**[View the site](https://portfolio-pink-chi-70.vercel.app)**

![The home page: a short introduction above a strip of project screenshots](docs/home.png)

## Contents

- [Projects](#projects)
- [Design](#design)
- [Built with](#built-with)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Updating the content](#updating-the-content)
- [Deployment](#deployment)
- [Credits](#credits)
- [Contact](#contact)

## Projects

| Project | What it is | Status | Links |
| --- | --- | --- | --- |
| **AI Image Gallery** | A photo library that writes its own captions | Live | [Site](https://ai-image-gallery-sable.vercel.app), [code](https://github.com/Upaks/AI-Image-Gallery) |
| **HireOS** | One record for every hire, from request to offer | Live | [Site](https://app.jospakaventures.org), [code](https://github.com/Upaks/talent-desk-ops) |
| **Horizon** | A vehicle dash you can read in a glance | Live | [Site](https://horizon-1ea7.onrender.com), [code](https://github.com/Upaks/Horizon) |
| **Solar System** | Every planet where it is today, in 3D | Live | [Site](https://solar-system-ybld.onrender.com) |
| **Game World** | A 3D place to walk through | In development | |

## Design

- **The work comes first.** One text size and a few greys keep the page quiet, so the screenshots bring the colour.
- **Honest captions.** Every picture on a project page says what it shows, including sample data and unfinished work.
- **Limits are part of the story.** Each project page explains how the project works and what it does not do.
- **Light and dark.** The site follows the visitor's system setting, and respects reduced motion.
- **Accessible.** Links and controls work by keyboard, and the layout adapts from small phones to wide screens.

| Project page | On a phone |
| --- | --- |
| <img src="docs/project-page.png" alt="The HireOS project page" width="560"> | <img src="docs/home-phone.png" alt="The home page on a phone" width="200"> |

## Built with

- [Astro](https://astro.build) for static pages
- [TypeScript](https://www.typescriptlang.org) for the project data, checked on every build
- Plain CSS, with no framework
- [Instrument Sans](https://github.com/Instrument/instrument-sans), served with the site
- AVIF and WebP images in several sizes, made at build time

The only browser script runs the project arrows and the button that copies the email address.

## Getting started

You need [Node.js](https://nodejs.org) 22.23.4 or newer.

```sh
git clone https://github.com/Upaks/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Then open http://localhost:4321.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts a local server that updates as you edit |
| `npm run build` | Checks the types, then builds the site into `dist/` |
| `npm run preview` | Serves the finished build locally |
| `npm run screens` | Crops the screenshots in `screens/` for the site |

## Project structure

```text
├── docs/               Pictures used in this README
├── public/             Files served as they are: icon and résumé
├── screens/            Original screenshots
├── scripts/            Screenshot cropping
└── src/
    ├── assets/         Cropped screenshots, made by npm run screens
    ├── components/     Picture and project switcher
    ├── data/           Site details and project content
    ├── layouts/        Shared page shell
    ├── pages/          Home page and project pages
    └── styles/         Colours, type and shared styles
```

## Updating the content

| To change | Edit |
| --- | --- |
| Name, email and profile links | `src/data/site.ts` |
| Projects, captions and live links | `src/data/projects.ts` |
| Introduction, experience and education | `src/pages/index.astro` |
| A screenshot | Replace it in `screens/`, run `npm run screens`, then update its caption |
| The résumé | Replace `public/resume.pdf` |

A project shows a "Visit site" button only when its `live` address is set. Search engines are asked not to list the site until `launched` is `true` in `src/data/site.ts`.

## Deployment

The site is hosted on [Vercel](https://vercel.com). A push to `main` updates the live site, and a push to any other branch creates a preview. The settings are in `vercel.json`.

## Credits

- Planet maps in the Solar System pictures are by [Solar System Scope](https://www.solarsystemscope.com/textures/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), resized.
- The layout takes inspiration from [Adrian Abelarde's portfolio](https://adrianabelarde.com).

## Contact

[Email](mailto:upaksabraham24@gmail.com), [GitHub](https://github.com/Upaks) or [X](https://twitter.com/upaks24)
