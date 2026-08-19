# AGENTS.md

Context for AI agents (and humans) picking up this codebase later.

## What this project is

A five-page marketing/business website for a fictional custom furniture and cabinetry
shop ("Hearth & Timber Joinery"), built as a template that's meant to be easy to
re-skin: swap the copy, colors, and images, and it becomes a site for a different
service business.

## Architecture

- **Build tool:** Vite, plain JavaScript/JSX — no TypeScript, no bundler config beyond
  the default `@vitejs/plugin-react`.
- **Routing:** React Router v6, all routes declared in `src/App.jsx`. Pages are plain
  components in `src/pages/`; there is no nested routing or code-splitting — the site
  is small enough that a single bundle is fine.
- **Styling:** plain CSS only, no Tailwind, no CSS-in-JS, no CSS modules. Each
  component/page has a co-located `.css` file imported directly into its `.jsx` file
  (e.g. `Navbar.jsx` imports `./Navbar.css`). Global resets, CSS variables (colors,
  spacing, fonts), and shared utility classes (`.container`, `.section`, `.btn`, etc.)
  live in `src/styles/global.css` and are imported once in `main.jsx`.
- **State:** no global state library. The only stateful UI is local `useState` in
  `Navbar` (mobile menu open/close), `Gallery` (lightbox index), and `ContactForm`
  (field values + submit status).
- **Data:** `src/data/content.jsx` centralizes copy that's reused across pages
  (services list, testimonials, gallery captions) so Home's preview sections and the
  full pages stay in sync. Page-specific copy (About's story, Services' process steps)
  lives directly in the page component since nothing else needs it.
- **Images:** all current images are generated placeholder SVGs in `src/assets/`,
  imported like any other module (`import hero from '../assets/hero-workshop.svg'`).
  This keeps the "swap the image" workflow simple — replace the file, keep the import.
- **Forms:** the contact form uses Netlify Forms rather than a custom API route.
  `public/__forms.html` is a hidden static skeleton required so Netlify's build-time
  form scanner can detect a form that's otherwise only ever rendered client-side by
  React. Do not delete it, and if you add/rename a field in `ContactForm.jsx`, mirror
  the change there or submissions will fail Netlify's field validation.

## Conventions

- Components are function components using hooks; no class components.
- Every component's CSS file is named identically to the component
  (`Hero.jsx` / `Hero.css`) and only styles that component's own markup — there's no
  cross-component CSS beyond the shared classes in `global.css`.
- Spacing and color values in new CSS should reference the variables in
  `src/styles/global.css` (`--space-*`, `--color-*`) rather than hardcoded values, so
  the whole site can be restyled from one place.
- Icons are inline SVG React components (see `src/components/icons.jsx`), not an icon
  library — keep new icons in that same file and pattern (`stroke="currentColor"` so
  they inherit color from CSS).
- Client-side routing needs a SPA fallback in production; `public/_redirects` handles
  that (`/* /index.html 200`). Keep it if you add more routes.

## Non-obvious decisions

- `src/data/content.jsx` has a `.jsx` extension (not `.js`) because it returns JSX
  (icon elements) as part of the services data — Vite's default esbuild config only
  transforms JSX syntax in files with a `.jsx`/`.tsx` extension.
- The hero background and gallery images are abstract/geometric SVGs rather than
  photos, since no real product photography exists yet. They're deliberately generic
  enough to swap out without needing to also rework layout or aspect ratios.
