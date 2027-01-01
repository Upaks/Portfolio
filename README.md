# Portfolio

Ukpaka Abraham's portfolio. Static pages built with [Astro](https://astro.build).

    npm install
    npm run dev       # http://localhost:4321
    npm run build     # type-check, then build to dist/

## Change the usual things

- **Name, email and profiles:** `src/data/site.ts`
- **Projects, captions and links:** `src/data/projects.ts`. A project gets a "Visit site" link only when `live` holds an address.
- **Experience and education:** `src/pages/index.astro`
- **Screenshots:** replace the file in `screens/`, run `npm run screens`, then update its caption.
- **Launch:** set `launched` to `true` in `src/data/site.ts` so that search engines may list the site.

Planet maps in the Solar System pictures are by [Solar System Scope](https://www.solarsystemscope.com/textures/) (CC BY 4.0).
