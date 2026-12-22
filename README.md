# Arspulse portfolio

A private one-page portfolio for Arspulse, built for prospective partners: Bahasa Indonesia at `/`, English at `/en/`. It's a static site (Astro), it has no backend, and it's hidden from search engines.

## Run it

```powershell
npm install
npm run dev        # http://localhost:4321
npm run build      # writes dist/
npm run preview    # serves dist/ at http://localhost:4321
```

## Change things

| What | Where |
|---|---|
| Any text (ID and EN) | `src/content/site.ts` |
| Email address | `contact` in `src/content/site.ts` |
| Formats (page and form use one list) | `content.formats` in `src/content/site.ts` |
| Metrics screenshots | `src/assets/metrics/`, shown by `src/components/Insight.astro` (update the dates and alt text in `site.ts` too) |
| Collaborations | `list` at the top of `src/components/Collabs.astro` |
| Colours, type sizes, spacing | `src/styles/global.css` (`@layer tokens`) |

### Images

Originals go in `assets-src/`. `python -I scripts/prepare-assets.py` writes the photos, background and icon. `python -I scripts/pixel-assets.py` writes the pixel material: Jazpy, the wall, the section edge and the trimmed screenshots. It reads the brand Drive files from `assets-src/drive/`, which Git ignores because of their size. Astro makes the AVIF/WebP sizes at build time. `public/og.jpg` is a 1200×630 screenshot of the opening.

`scripts/trace-logo.py` turns the 900 px logo into the SVG mark (`src/assets/mark.svg`). It needs `potracer`, `numpy` and `Pillow`.

## Deploy to Cloudflare

```powershell
npx wrangler login
$env:SITE_URL = "https://your-final-address"; npm run build
npx wrangler deploy
```

`SITE_URL` is the address the link will be shared at. Link previews in WhatsApp and Instagram DMs need it for the image. Without it the build warns and the preview image points at the build machine.

`wrangler.jsonc` serves `dist/` as static assets. `public/_headers` sets the CSP, `noindex` and caching. Before sending the link to anyone, add Cloudflare Access (Zero Trust → Access → Applications) if you want a login in front of it.

## Before it goes out

- Have the owner confirm the formats list (`content.formats`) and the segments, which are inferred from their content.
- Get real files for past brand work, and Instagram and YouTube analytics. The Drive folders were empty on 22 Dec 2026.
- `/en/` still works but nothing links to it (the owner asked for the button to go).
