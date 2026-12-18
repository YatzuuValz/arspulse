# Arspulse Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A private, static, bilingual one-page portfolio for Arspulse, built from the brand's real posts, ready for Cloudflare.

**Architecture:** Astro static output. Content lives in typed TS files (`src/content/`). Each section is one `.astro` component. CSS is split into token/base/section layers. Three tiny vanilla JS islands (series tabs, format switch, shortlist→mailto) load as external modules (CSP-safe).

**Tech Stack:** Astro 5, vanilla CSS (`@layer`), vanilla JS, `sharp` (via astro:assets), Wrangler.

**Spec:** `docs/WEBSITE-PLAN.md` (revision 2) + `PRODUCT.md` + `.impeccable/surfaces/src-pages-index-astro.md`

## Global Constraints
- noindex everywhere: meta robots + `X-Robots-Tag` + `robots.txt Disallow: /`; no sitemap, no JSON-LD.
- JS ≤ 25 KB gzipped; no libraries; content readable with JS off.
- Display type ≤ 6rem; fonts Jost (display) + Schibsted Grotesk (text), self-hosted woff2.
- Colours only from the tokens in WEBSITE-PLAN §5.1. Yellow never as small text on light.
- No eyebrows, section numbers, uppercase tracked labels, card trios, glow, gradient text, emoji icons, looping motion.
- Every number shows its read date "18 Des 2026"; placeholders are marked as such in the code (`placeholder: true`), not on screen.
- `prefers-reduced-motion`: no transforms.
- 4 px spacing grid; radii 8/12/16.

## Review Focus
1. **Long Indonesian words at 320 px** (e.g. "KEJAHATAN,"). Headlines must wrap without horizontal overflow → check at 320 px.
2. **JS off / script blocked by an in-app browser.** Tabs show the first panel, the format switch shows all three formats stacked, and the enquiry link still opens an email without a body → verify with JS disabled.
3. **Reduced motion.** The heartbeat line renders fully drawn and the lifted print is static → emulate in the browser.
4. **Keyboard.** Tabs move with arrow keys, the focus ring is visible on navy, the skip link works → tab through.
5. **EN page parity.** Every string is translated; no ID string leaks into `/en/` → grep the built HTML.

---

### Task 1: Scaffold + assets pipeline
**Files:** `package.json`, `astro.config.mjs`, `tsconfig.json`, `public/robots.txt`, `public/_headers`, `wrangler.jsonc`, `scripts/prepare-assets.py`, `src/assets/**`
- [ ] Install Astro; configure `output: 'static'`, `build.inlineStylesheets: 'never'`, `i18n` off (manual `/en/`).
- [ ] `prepare-assets.py`: copies the chosen posts/thumbs into `src/assets/`, cuts the Jazpy crops, and writes the logo PNG (circle) + favicon.
- [ ] Verify: `npm run build` succeeds on an empty page.

### Task 2: Tokens, fonts, base
**Files:** `src/styles/{tokens,base,type}.css`, `public/fonts/*`
- [ ] Self-host the Jost and Schibsted Grotesk variable woff2 (latin) with `font-display: swap`, and preload Jost.
- [ ] Verify the contrast pairs from §5.1 with a script (≥ 4.5 for text).

### Task 3: Content model
**Files:** `src/content/{site,works,series,services}.ts`, `src/i18n.ts`
- **Produces:** `t(lang, key)`, `works: Work[]` (`{id, platform, format, title, date, views, url, image, placeholder?}`), `series: Series[]`, `formatViews(n, lang)` → "530,9 rb" / "530.9K".

### Task 4: Sections
**Files:** `src/components/*.astro` (Nav, Opening, Series, Sequence, OneStory, Crop, Hits, WorkIndex, Partner, Shortlist, Footer), `src/layouts/Base.astro`, `src/pages/index.astro`, `src/pages/en/index.astro`, `src/pages/404.astro`, `src/scripts/{tabs,switch,shortlist}.js`
- [ ] Build in story order; check each one in the browser at 390 and 1440 before moving on.

### Task 5: QA + reviews
- [ ] Screenshots at 360/390/430/768/1024/1280/1440/1920 (built-in browser), the Review Focus checks, `impeccable detect`, Better Interface, Vercel guidelines, Emil review-animations, Unslop checklist, ponytail-review/audit; fix findings; then `impeccable document` → DESIGN.md.
