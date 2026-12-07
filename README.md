# MedSensei Website

A React-based website for MedSensei, providing free medical school application guidance and MCAT preparation support.

## Color Scheme

This website uses a standardized color palette defined as CSS variables in [src/index.css](src/index.css).

### Primary Colors

| Variable | Hex Code | Usage |
|----------|----------|-------|
| `--color-primary-blue` | `#2563eb` | Main brand color, navbar, buttons, links, accents |
| `--color-primary-dark` | `#1d4ed8` | Button gradients, hover states, emphasis |
| `--color-primary-light` | `#93c5fd` | Hover effects, light accents |
| `--color-accent-yellow` | `#fbbf24` | Call-to-action buttons, highlights |

### Text Colors

| Variable | Hex Code | Usage |
|----------|----------|-------|
| `--color-text-primary` | `#1f2937` | Body text, primary content |
| `--color-text-heading` | `#111827` | Headings, emphasis text |
| `--color-text-secondary` | `#374151` | Secondary text, descriptions |
| `--color-text-muted` | `#4b5563` | Subtle text, captions |

### Background Colors

| Variable | Hex Code | Usage |
|----------|----------|-------|
| `--color-bg-page` | `#f8fafc` | Main page background |
| `--color-bg-section` | `#f1f5f9` | Section backgrounds (testimonials) |
| `--color-bg-card` | `#ffffff` | Card backgrounds |
| `--color-bg-footer` | `#e5e7eb` | Footer background |

### Border Colors

| Variable | Hex Code | Usage |
|----------|----------|-------|
| `--color-border-light` | `#e0e7ff` | Testimonial card borders |

## Using the Color Palette

To use these colors in your CSS, reference the CSS variables:

```css
.my-element {
  color: var(--color-primary-blue);
  background-color: var(--color-bg-card);
}
```

## CSS Architecture

The website uses a consolidated CSS structure with:

- **Shared Card Styles**: `.card` and `.resource-card` share base styling with hover effects
- **Team Cards**: Use `.team-card-link` with independent styling and explicit grid breakpoints
- **Shared Button Styles**: `.cta-button`, `.donate-button`, and `.signup-button` share base styling
- **Shared Image Styles**: `.team-photo` and `.testimonial-avatar` share circular styling
- **CSS Variables**: All colors use CSS custom properties for easy theming
- **Responsive Units**: Uses `rem` instead of `px` for better scaling and accessibility (1rem = 16px by default)
- **Mobile-First Design**: Most grids use `minmax(min(100%, Xrem), 1fr)` for responsive behavior; team grid uses explicit breakpoints

## Tech Stack

- **React** with React Router for navigation
- **Vite** for build tooling
- **Pure CSS** with organized sections
- **Self-hosted fonts**: Inter (body) and Plus Jakarta Sans (headings) served from `public/fonts/`, no outside requests

## Development

```bash
npm install
npm run dev
```

## Deployment

The site is served by GitHub Pages from the `gh-pages` branch at medsensei.co.

Pushing to `main` deploys on its own: `.github/workflows/deploy.yml` installs, builds, runs the checks, and publishes `dist` to `gh-pages` with the CNAME kept. The Actions tab shows each run. It can also be started by hand from the Actions tab (Run workflow).

To deploy from your own computer instead:

```bash
npm run deploy
```

`npm run deploy` builds first, writes one HTML page per route plus `sitemap.xml` and structured data (`scripts/static-routes.mjs`), and runs `npm run check`. If the check fails the deploy stops.

## Checks

```bash
npm run build
npm run check
```

`scripts/check.mjs` confirms that every image referenced in the code exists in `public/`, every internal link has a route, every team and testimonial photo exists, every sign-up link is a Google Form, `robots.txt` does not block the site, and the built output has a page per route.

## Updating content

Everything editable lives in a few files. No React knowledge is needed for most changes.

| What | Where | Notes |
|------|-------|-------|
| Team members and roles | `src/data/team.js` (`TEAM`) | Add a photo to `public/team/` as a `.webp` (square, 480px is plenty) and set `img: "/team/name.webp"`. `lead: true` puts a person in the lead row. |
| Testimonials | `src/data/team.js` (`TESTIMONIALS`) | Name, line under the name, quote, optional photo. |
| FAQ | `src/pages/FAQ.jsx` | One `{ question, answer }` per entry. |
| Articles | `src/pages/Resources.jsx` (the list) and `src/pages/Article.jsx` (the content, keyed by slug) | Add to both. Lines starting with `- ` become bullets. Then add the slug and title to `ROUTES` in `scripts/static-routes.mjs` so it gets its own page and sitemap entry. |
| Sign-up forms | `src/config.js` (`SIGNUP_OPTIONS`) | Google Form `viewform` links. The page embeds them and offers an open-in-new-tab link. |
| Contact email and legal name | `src/config.js` (`ORG`) | Used in the footer and the error page. |
| Page titles and descriptions | `scripts/static-routes.mjs` and `TITLES` in `src/App.jsx` | Keep the two in step. |
| Social share image | `public/og-card.png` (1200x630) | Referenced from `index.html`. |
| Colors | `src/index.css` variables | See Color Scheme above. |

To make an image small: `sips -Z 480 photo.jpg --out photo.jpg` then `cwebp -q 85 photo.jpg -o public/team/name.webp`.

