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
| Email / WhatsApp (currently **placeholders**) | `contact` in `src/content/site.ts` |
| Follower counts | `channels` in `src/content/site.ts` |
| Works, views, dates, links | `src/content/works.ts` (update `READ_ON` in `site.ts` together with the numbers) |
| Which posts sit in the opening strip | `strip` at the top of `src/components/Opening.astro` |
| Colours, type sizes, spacing | `src/styles/global.css` (`@layer tokens`) |

### Images

Originals go in `assets-src/`. Then run `python -I scripts/prepare-assets.py`. It writes `src/assets/`, `public/og.jpg` and the icons. Astro makes the AVIF/WebP sizes at build time.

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

- Replace the placeholder email and WhatsApp number in `src/content/site.ts`.
- Have the owner confirm the services list (`partner.services`), which is inferred from their content.
- Refresh the numbers in `works.ts` and `channels`, and update `READ_ON` along with them.
