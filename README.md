# Hearth & Timber Joinery — Business Website

A responsive marketing site for a custom furniture and cabinetry workshop, built with
React, Vite, React Router, and plain CSS (no Tailwind, no CSS-in-JS, no TypeScript).

## Tech stack

- **React 18** + **Vite** for the build/dev tooling
- **React Router v6** for client-side navigation between pages
- **Plain CSS** with CSS custom properties (variables) for theming — one stylesheet
  per component, plus a global stylesheet for resets and shared utilities
- **Netlify Forms** for the contact form (no custom backend required)

## Running locally

```bash
npm install
npm run dev
```

The dev server prints a local URL (typically `http://localhost:5173`).

```bash
npm run build     # production build to dist/
npm run preview   # preview the production build locally
```

## Project structure

```
index.html                 Vite entry HTML
public/
  __forms.html              Static skeleton so Netlify can detect the contact form
  _redirects                SPA fallback so client-side routes work on refresh
src/
  main.jsx                 App entry point (mounts <App /> inside BrowserRouter)
  App.jsx                  Route definitions, Navbar/Footer shell
  assets/                  Placeholder SVG images — swap these for real photos
  components/               Reusable UI: Navbar, Footer, Hero, ServiceCard,
                            TestimonialCard, ContactForm, Gallery, icons
  data/content.jsx          Shared copy (services, testimonials, gallery items)
  pages/                    One file per route: Home, About, Services, Gallery, Contact
  styles/                   global.css (variables/reset) + one CSS file per page
```

## Where to edit things

- **Colors, spacing, fonts:** `src/styles/global.css` — everything is driven by the
  `:root` CSS variables at the top of the file (`--color-primary`, `--color-secondary`,
  `--color-accent`, the `--space-*` scale, `--font-display` / `--font-body`). Change a
  variable once and it updates everywhere it's used.
- **Text copy:** each page's content lives directly in its `.jsx` file under
  `src/pages/`, except services/testimonials/gallery captions, which live in
  `src/data/content.jsx` so Home and their dedicated pages can share the same data.
- **Images:** everything in `src/assets/` is a placeholder SVG. Drop real photos (JPG/
  PNG/WebP) into `src/assets/`, then update the `import` statements in
  `src/data/content.jsx`, `src/components/Hero.jsx`, and `src/pages/About.jsx` to point
  at the new files.
- **Navigation links / footer info:** `src/components/Navbar.jsx` and
  `src/components/Footer.jsx`.
- **Contact form fields / success message:** `src/components/ContactForm.jsx`. The form
  submits to Netlify Forms — see the note below if you plan to wire it up differently.
- **Map embed:** `src/pages/Contact.jsx` has a placeholder map block (`contact-page__map`).
  Replace it with a real `<iframe>` pointing at a Google Maps embed URL when you have one.

## About the contact form

The form posts to [Netlify Forms](https://docs.netlify.com/forms/setup/), Netlify's
built-in form-handling service — no server code required. `public/__forms.html` is a
hidden, non-rendered page that lets Netlify detect the form's fields at build time (this
is required for any form rendered client-side by React). Submissions appear in the
Netlify dashboard under **Forms**, and can be forwarded to email or a webhook from there.

If you'd rather post to a custom API or serverless function instead, replace the
`fetch('/__forms.html', ...)` call in `src/components/ContactForm.jsx` with your own
endpoint.

## Responsive breakpoints

Layouts collapse at three widths, defined per-component in each `.css` file:

- **900px** — tablet: 3-column grids become 2-column, side-by-side sections stack
- **640–700px** — large phone: further grid collapsing, hero height adjustments
- **560px** — small phone: all grids go single-column, forms stack fields vertically

## Accessibility notes

- All interactive elements (nav links, buttons, gallery lightbox) have visible focus
  states and `aria-label`s where the visual label alone isn't descriptive enough.
- The gallery lightbox supports keyboard navigation (Escape to close, arrow keys to
  move between photos).
- `prefers-reduced-motion` is respected globally — animations and smooth scrolling are
  disabled for users who have that OS setting turned on.
