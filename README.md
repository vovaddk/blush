# Blush

A landing page for Blush, a fictional design studio that builds brands and products with an architect's sense of structure.

![Desktop preview](docs/preview.png)

<img src="docs/preview-mobile.png" alt="Mobile preview" width="300">

**Live demo:** https://vovaddk.github.io/blush/

## Stack

- [Astro 7](https://astro.build) (static output), TypeScript in strict mode
- Scoped component CSS with design tokens as custom properties, no CSS framework
- Bodoni Moda (display) and Instrument Sans (text), self-hosted through Fontsource
- `astro:assets` `<Picture>` for responsive AVIF/WebP images with JPEG fallback
- ESLint (typescript-eslint, eslint-plugin-astro), Prettier, `astro check`
- Playwright + axe-core smoke and accessibility tests
- GitHub Actions for CI and GitHub Pages deployment (actions pinned to commit SHAs)

## Features

- **Hero** with a full-bleed architectural photo and a single load sequence: the headline lines rise out of a mask while the photo settles.
- **Showreel dialog:** the play button opens a native `<dialog>` that cycles through the studio's project photos, with previous, next, pause and close controls. It does not autoplay when reduced motion is requested.
- **Newsletter form** with client-side validation, an `aria-live` status message and a success state. Nothing is sent anywhere.
- **Mobile menu:** disclosure button with `aria-expanded`, closes on Escape or link click.
- **Accessibility:** landmarks, skip link, ordered headings, labelled controls, visible focus, `prefers-reduced-motion` support.
- **SEO:** title, description, canonical, Open Graph and Twitter cards, `ProfessionalService` JSON-LD, sitemap and `robots.txt`.

## Project structure

```text
src/
  assets/        architecture photos, optimised at build time
  components/    one component per section (Hero, Stats, Showreel, Features,
                 Quote, Services, Footer)
  data/          social icons
  layouts/       BaseLayout with meta tags and fonts
  pages/         index.astro
  styles/        global tokens and base styles
tests/e2e/       Playwright smoke and axe tests
```

## Scripts

| Command           | What it does                            |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Start the dev server                    |
| `npm run build`   | Build the static site into `dist/`      |
| `npm run preview` | Serve the built site                    |
| `npm run lint`    | ESLint and Prettier check               |
| `npm run check`   | Astro and TypeScript diagnostics        |
| `npm test`        | Playwright tests against the built site |

Playwright runs against `npm run preview` on port 5213 and uses the installed Chrome locally (bundled Chromium in CI).

## Notes

- The site is served from `/blush/`, so every internal URL goes through `import.meta.env.BASE_URL`.
- The original design used "Company" as the logo and Lorem ipsum for all copy. The studio name, body copy, feature titles, quote, service descriptions and showreel captions are written for this demo. The stats, section structure, address line and photos are from the original layout.
