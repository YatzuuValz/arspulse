# ArsPulse Website: Design & Build Plan

> Status: **APPROVED, revision 2** (rebuilt after installing and reading the skills, 18 Dec 2026). Building now.
> Inputs: [`../BRAND.md`](../BRAND.md) (brand study), [`SKILLS-RESEARCH.md`](SKILLS-RESEARCH.md) (skills), [`DM-TO-OWNER.md`](DM-TO-OWNER.md) (asset request).
> Date: 18 Dec 2026.

---

## 1. Intent

**What:** a static portfolio / media-kit website for **Arspulse**, an Indonesian entertainment media brand (Games • Movies • Tech • Pop Culture) with the mascot **Jazpy the fox** and the slogan **"Follow the fox, feel the pulse."**

**Who it's for:** brand managers, agencies, game publishers, event organisers and creators who are deciding whether to partner with Arspulse. They'll mostly arrive **from a link in an Instagram/TikTok DM, on a phone, inside the app's in-app browser.**

**Private, not public (decided 18 Dec 2026):** this is a **portfolio shown only to partner candidates**, not a public site. The link is shared by hand (DM / WhatsApp / email). It isn't linked from Arspulse's bios and it isn't findable on Google (see §9 "Privacy & indexing"). The site is a full build (not a pitch demo); the owner is the client's family, and **Yahya maintains it** (the owner sends updates, Yahya edits and deploys).

**Why:** Arspulse has no website, no email and no press. A partner can't evaluate them in one place. The site needs to answer four questions in under 60 seconds:
1. *Who are you?* (brand, voice, mascot)
2. *What do you make?* (Pulse series, best work)
3. *Does it work?* (reach: 530.9K-view TikTok, 62.5K likes, 150+ videos in 5 months, posting daily)
4. *How do I work with you?* (services, contact)

**The bar:** high-end, distinctive, unmistakably *Arspulse*. It must not look AI-generated or template-made. A visitor should feel the brand's energy (gaming, hype, pop culture) **and** trust it enough to send a business email.

### Goals
- G1. A partner understands Arspulse and its value in **< 60 s on a phone**.
- G2. It looks and feels **premium and branded**: navy + Fox Yellow, ALL-CAPS hype headlines, Jazpy everywhere, heartbeat motif.
- G3. **Fast everywhere**, including Instagram/TikTok in-app browsers on mid-range Android over 4G.
- G4. Numbers and featured work live in **one content folder** (`src/content/`), never inside page code. An edit there goes live by pushing to GitHub: Workers Builds rebuilds and deploys automatically. GitHub's web editor works too, so no terminal is needed. *Who does the editing is decision §15.2.*
- G5. Static, **$0 hosting** on Cloudflare, no backend, no database, no logins.
- G6. Bilingual: **Bahasa Indonesia + English.**

### Non-goals
- No CMS, no admin panel, no blog/news feed, no live API pulls from Instagram/TikTok/YouTube (they need tokens and backends, and they break).
- No contact form that needs a server. Contact is email / DM / WhatsApp links.
- No e-commerce or merch.

### Anti-goals (failure even if it "works")
- ❌ It looks like an AI template: Inter font, purple/blue gradient blobs, glassmorphism cards, an icon tile above every heading, emoji bullets, "Elevate your brand" copy, three equal feature cards.
- ❌ It looks like a generic SaaS site that ignores the brand's actual navy/yellow, caps headlines and Jazpy.
- ❌ Heavy and slow: a loading screen that blocks content, 5 MB of JS, scroll-jacking, janky animation on phones.
- ❌ Inaccessible: unreadable contrast, no keyboard support, motion that can't be turned off.
- ❌ Made-up numbers or fake testimonials. Every stat is real, with an "as of" date.

---

## 2. Constraints

| Constraint | Consequence |
|---|---|
| **Static only, deployed on Cloudflare** | Build to plain HTML/CSS/JS files, served by Cloudflare's static hosting. |
| **No backend** | Contact = `mailto:` / IG DM / WhatsApp. Analytics = Cloudflare Web Analytics (cookieless). Enquiry = `mailto:` pre-filled from the format shortlist. |
| **Ponytail skill required** | Native platform first: CSS, SVG, `<dialog>`, View Transitions, scroll-snap, `IntersectionObserver`. A library only when native genuinely can't do it. |
| **Brand assets not delivered yet** | Use the palette sampled in BRAND.md §5. Placeholder logo/mascot (see §12) built so swapping in real files is a 1-file change. |
| **Audience is mobile-first, in-app browsers** | Design and test at 360–430 px first. No features that break in IG/TikTok WebViews (no hover-only info, no reliance on `100vh`; use `svh`/`dvh`). |
| **Content is Indonesian** | Copy lengths and line breaks are designed for Bahasa, which runs ~15–25% longer than English. |
| **Owner is a small creator** | Updating content must not require code knowledge beyond editing a clearly commented data file. |

---

## 3. Approaches considered

| | A. **Astro (static) + vanilla CSS** ✅ *recommended* | B. Hand-written HTML/CSS/JS, no build step | C. Next.js / React static export + Framer Motion |
|---|---|---|---|
| How | Astro components → static HTML. Zero JS by default; small vanilla scripts only where needed. Built-in image optimisation (AVIF/WebP, sizes), i18n routing. | One `index.html` + CSS + JS files, images optimised by hand. | React app exported to static files. |
| Pros | Reusable sections and components, one data file feeds both languages, automatic responsive images, ships almost no JS. Deploys to Cloudflare as a folder. | Absolute minimum tooling. Very Ponytail. | Huge ecosystem, Framer Motion is great for motion. |
| Cons | One build step (`npm run build`). | Two languages means duplicated HTML. Manual image pipeline. Harder for the owner to update. Easy to make mistakes. | Ships a React runtime (~45 KB+) for a site that has almost no state. Hurts in-app browser performance. Against Ponytail. |
| Verdict | **Best balance of polish, speed, maintainability and Ponytail's "use what exists".** | Good for a one-pager, but bilingual + data-driven makes it worse. | Overkill. |

**Motion library decision (Ponytail rule):** start **native-only** (CSS keyframes, CSS scroll-driven animations with `@supports` fallback, Web Animations API, View Transitions, SVG `stroke-dashoffset`). Revision 2: **no motion library at all.** The one authored moment is SVG + CSS; nothing is dragged. No GSAP, no Lenis, no scroll-jacking.

---

## 4. Creative direction (revision 2: rebuilt after reading the installed skills)

> Revision 2, 18 Dec 2026. Rewritten after installing and reading Ponytail, Taste Skill, Impeccable, Emil Kowalski's motion skills, Better Interface, Vercel Web Design Guidelines, Unslop and Playwright CLI. What changed from revision 1 and why is in §4.5.

### 4.1 Direction (Unslop's five lines)
- **Product:** Arspulse is an Indonesian entertainment media brand that posts games, movies, tech and pop-culture news and clips every day. This site shows partner candidates the work and how to work together.
- **Character:** loud on the hook, exact on the facts, a little cheeky.
- **World:** their own Instagram post template, i.e. an evening broadcast desk. A photo fades into Pulse Navy, the hook words are Fox Yellow, and a yellow bookmark tab hangs from the top edge.
- **Moments:** (1) the opening contact strip of real posts, with the 530.9K-view post lifted out of the row; (2) the post-anatomy crop where the visitor finds Jazpy inside a real post.
- **Signature:** Jazpy peeking in from an edge, placed only where it matches how he appears in their real posts. One detail, used consistently.

### 4.2 Structure: Taste Skill's "proofs" opening + index story
`style.mjs portfolio … --media work` dealt **proofs** ("contact strip with one large print") with the **index** subskill. Its sequence, mapped to Arspulse:

| # | Taste part | Arspulse section | What it proves |
|---|---|---|---|
| 1 | **Opening (proofs)** | A contact strip of 6 real posts, with the 530.9K-view Joe Taslim post lifted. Title, one paragraph, primary action *Ajak kerja sama* | What they make, at what level, and what to do next, in 3 seconds |
| 2 | **Selection** | **Pulse series:** tabs for News · Clip · Tips · Review · Weekly · Game · Meme · Sale · Tech · Stream, each with Jazpy's pose for it and real examples | What the works have in common: a format system, not random posts |
| 3 | **Sequence** | **GTA 6 Indonesia #1–#5:** one complete YouTube run, in order, each episode named | They sustain long-form series |
| 4 | **Choice** | **One story, three formats:** Avengers: Doomsday as an Instagram post, a TikTok and a YouTube essay, switchable at one scale | They cover one story natively on each platform |
| 5 | **Crop** | **Find Jazpy:** a detail crop of a real post, located on the full post. Explains the template parts: bookmark tab, Jazpy, yellow hook | The mascot is a recognisable asset partners can use |
| 6 | **New context** | **The hits:** 530.9K and 193K TikToks, and the 4.2K / 2.2K / 1.3K YouTube videos at a larger scale, with numbers attached and "data per 18 Des 2026" | Reach, honestly, at the work level |
| 7 | **Index** | **Semua karya (all work):** a list by title: date · platform · format · views, linking out | Direct access by name, and it replaces the ticker idea |
| 8 | **Role** | **Kerja sama:** what Arspulse makes for partners (sponsored posts/Reels/TikTok, reviews, event coverage, stream collabs, giveaways, Jazpy integration), plus partner and collab credits (6AM, ICP, OCX, Juggy, Falkro, raissa) | Scope of what can be commissioned |
| 9 | **Shortlist** | **Pilih format:** the visitor ticks the formats they want, and the enquiry email is **pre-filled** with them (`mailto:` body, no backend) | A working first step instead of a decorative link |
| 10 | **Enquiry** | Email + WhatsApp (placeholders until the owner sends real ones), platform handles with follower counts kept small, and the slogan *Follow the fox, feel the pulse* as the sign-off | A real close |

Footer: quiet. Logo, socials, Discord, © 2026, ID|EN. No giant repeated wordmark.

### 4.3 Motion: one authored moment (Emil + Impeccable)
- **The authored moment, in the opening, once:** the heartbeat line draws left to right under the title (SVG `stroke-dashoffset`, ~900 ms, ease-out) and ends where the **logo fox** scales and fades in (lead = title, support = strip, decoration = line). Title lines rise 12 px in 120 ms steps; the title is **visible from the first frame** (LCP-safe, never `opacity: 0`). The lifted post settles with one 400 ms ease-out lift.
- **Everything else is quiet:** press `scale(.97)` 100 ms · hover colour/surface 150 ms · tab switch crossfade with the View Transitions API (~200 ms; instant fallback) · dialog fade + 8 px rise 200 ms · Jazpy peek-in when his section enters, once.
- **No** loops, marquee, parallax, scroll-jacking, pinned horizontal scroll, bouncy hover or `transition: all`. No spring library: nothing on this site is dragged, so CSS is the smallest tool that works (Ponytail).
- **Reduced motion:** no transforms; everything renders in its final state.
- One easing family: `--ease-out: cubic-bezier(.16,1,.3,1)`; durations 100 / 150 / 200 / 400 / 900 ms.

### 4.4 Rules adopted from the skills
- **The brief and brand win** (Impeccable): ALL-CAPS heavy display headlines with a yellow hook phrase stay, because they're Arspulse's real identity. Unslop's "sentence case / 400–600 weights / no exclamation marks" applies to **interface chrome** (nav, buttons, labels, captions). Real post titles are quoted content and keep their own punctuation.
- **Banned** (Impeccable craft floor + Taste + Unslop): an eyebrow/kicker above a heading · section numbers 01/02 · uppercase tracked mono labels · card trios · badges · glow · gradient text · emoji as icons · grain/noise · glass as decoration · the hero-metric block (big number + small label) · looping motion · auto-scrolling ticker · repeated giant brand name · pills everywhere · one-sided accent borders · invented claims or numbers.
- **The "PULSE NEWS" pill** appears only *inside* post cards as a category tag, never above a section heading.
- **Numbers are attached to the work they belong to**, each with its date; there's no free-floating stat wall.
- **Copy** (Taste Copywriting): name the subject, add one fact the picture can't tell, at most one paragraph per section, buttons of 2–4 words naming action + object. The slogan isn't the H1 (Taste: "cut slogans" in the opening); it signs off the page.
- **Platform first** (Ponytail): `<dialog>` for the menu, native tabs semantics, `scroll-snap` for phone strips, `mailto:` for enquiry, `<details>` where something folds.

### 4.5 What changed from revision 1, and why
| Revision 1 | Revision 2 | Skill that drove it |
|---|---|---|
| Hero = slogan + ECG + stats strip | Contact strip of real posts + plain title naming the subject | Taste ("proofs"; cut slogans), Impeccable (no hero-metric), Unslop (hero shows something true) |
| Auto-scrolling headline ticker | Static **Index** of all work by title | Unslop (no looping motion), Taste (direct access by title) |
| "CH 01…" mono channel labels | Plain tabs with Jazpy poses | Taste & Impeccable (no 01/02, no uppercase mono labels) |
| Pinned horizontal Feed with tilting cards | Taste's Sequence / Choice / Crop parts, native scroll | Ponytail (platform first), Unslop (no hover scale/tilt), Taste (keep native scroll) |
| ECG "Pulse Chart" of all views | **The hits** at the work level | Honesty: most posts get 20–300 views, so a full chart would undersell them; Unslop and Taste (never misrepresent) |
| Beating footer wordmark, film grain | Quiet footer, no texture | Unslop (no loops, no grain trend), Taste (no repeated giant name) |
| Plus Jakarta Sans + Archivo + JetBrains Mono | **Poppins** (display) + **Schibsted Grotesk** (text) | Impeccable lists Plus Jakarta Sans as an overused default; Jost (Taste's deal) was swapped for Poppins after the finish review: the H1 must match the post headlines in the same viewport; no mono costume |
| Mailto contact only | **Shortlist → pre-filled email** | Impeccable Persuade: the action must work in place |

---

## 5. Design system (Impeccable `document` writes DESIGN.md from the build at finish)

### 5.1 Colour: strategy "Drenched" (navy *is* the surface), dark by scene
Scene: *a brand manager opens the link from an Instagram DM on their phone in the evening, between dark Instagram/TikTok screens.* That makes it dark.

| Token | Hex | Use |
|---|---|---|
| `--ink` | `#06122B` | page base, footer |
| `--navy-900` | `#0A1F4A` | alternate section ground |
| `--navy` (Pulse Navy) | `#10316C` | raised surfaces, post panels |
| `--royal` | `#05367A` | hover surface step |
| `--yellow` (Fox Yellow) | `#FDBF30` | hook words, primary button (ink text 11.2:1), selection, focus ring |
| `--text` | `#F0F8FF` | primary text |
| `--text-2` | `#B8C6E3` | secondary text (9.35:1 on navy-900) |
| `--text-3` | `#9FB3D9` | muted text (5.91:1 on navy) |
| `--line` | `rgb(240 248 255 / .08)` | hairlines |

Depth comes from surface steps + hairlines, not shadows (Unslop, dark theme). The only gradient is the brand's own photo→navy fade inside post imagery. Selection, caret, scrollbar and focus ring are themed (Impeccable craft floor).

### 5.2 Type
| Role | Face | Why |
|---|---|---|
| **Display** | **Poppins** 700/800 (self-hosted, latin), 800 caps for headings | The face of the brand's own post headlines (BRAND.md §7). Replaced Jost after the finish review found two different heavy-caps faces in one viewport. OFL |
| **Text / UI** | **Schibsted Grotesk** (variable, self-hosted) | A grotesk made for a news publisher, which fits a news media brand. Not on the overused list. OFL |

- Two families only (no mono). Display ≤ 6rem (craft floor). Caps tracking `-0.01em`, line-height 0.95. Body 1rem–1.125rem, leading 1.55, measure ≤ 65ch, `text-wrap: pretty`; headings `text-wrap: balance`.
- `font-variant-numeric: tabular-nums` on every number. One number format: `530,9 rb` in ID and `530.9K` in EN, from one formatter.
- Swap the display face in one token if the owner sends their brand font.

### 5.3 Space, shape, layout
4 px grid (Unslop). Spacing tokens 4/8/12/16/24/32/48/64/96/128. Radii: controls 8, cards 12, panels 16 (nested rule: inner = outer − padding, never < 4). Content max 1440 px, side padding `clamp(20px, 4vw, 64px)`. More space above a heading than below it. Brand shapes: the yellow **bookmark tab** (top-left of post cards and the opening), and the **4:5 post card**.

### 5.4 Components
`SiteNav` (+ `<dialog>` menu) · `LangSwitch` · `Logo` · `PostCard` (4:5, category tag, platform, numbers, date) · `VideoCard` (YouTube facade: click loads `youtube-nocookie` iframe) · `HookHeading` (caps, yellow hook span) · `HeartbeatLine` (SVG, opening only) · `JazpyPeek` · `SeriesTabs` · `FormatSwitch` · `CropLocator` · `WorkIndex` · `FormatShortlist` (checkboxes → `mailto:`) · `Footer`. Every interactive part has hover / focus-visible / active / disabled states.

---

## 6. Information architecture

### 6.1 Pages
`/` Bahasa Indonesia (default) · `/en/` English · `/404`. All `noindex` (private portfolio).

### 6.2 First viewport (the contract)
```
┌───────────────────────────────────────────────────────────┐
│ [logo] Arspulse        Karya  Seri  Kerja sama   ID|EN  [Ajak kerja sama] │
│                                                           │
│  ▐▌ ┌──┐ ┌──┐ ┌────────┐ ┌──┐ ┌──┐                        │  ← contact strip, bases aligned
│     │  │ │  │ │ 530.9K │ │  │ │  │                        │    the lifted post is 3× wide
│     └──┘ └──┘ └────────┘ └──┘ └──┘                        │
│  ───/\/\──────────────────🦊(logo fox)                    │  ← heartbeat draws once
│  BERITA GAME, FILM &        Arspulse adalah media    [Ajak kerja sama]│
│  POP CULTURE, SETIAP HARI.  hiburan Indonesia…       Lihat karya ↓    │
└───────────────────────────────────────────────────────────┘
```
Phone: the lifted post is large on the left with the other posts as a thin column on the right (Taste's mobile proofs layout), then the title, the paragraph and the action.

Memory test: *"An Indonesian gaming/movie news brand with a fox mascot. They showed their actual posts, one had half a million views, and the yellow button emails them."*

---

## 7. Content & copy

- **Voice:** the same as their captions (hype, friendly, casual Jakarta Indonesian) but **business-ready**: fewer slang words in the Work-with-us section, more energy in the hero/channels.
- **Headline formula:** CAPS, short, yellow hook phrase first, ends with "!" or "." (mirrors their posts).
- **All copy is drafted by us** (Taste `taste-copywriting` + Impeccable `clarify`), then **approved by the owner** before launch. No lorem ipsum, ever; drafts use real facts from BRAND.md.
- **English version:** a real translation that keeps the energy, not machine-literal.
- **Numbers:** only from the owner or public profiles, each with an "as of" date.

### Content model (one folder the owner can edit)
```
src/content/
  site.ts        # slogan, bio, contact email, socials, discord invite, stats "asOf" date
  stats.ts       # every number shown + source + date
  works.ts       # featured posts/videos: platform, url, title_id, title_en, views, likes, date, image, featured:boolean
  series.ts      # Pulse channels: id, name, jazpy pose, desc_id/en, hashtag, example work ids
  partners.ts    # partners & collabs: name, logo, what we did, show:boolean
  services.ts    # work-with-us rows
  team.ts        # optional
  i18n/id.ts, i18n/en.ts   # UI strings
```
Each file has comments in Bahasa explaining what to change.

---

## 8. Media strategy

| Media | Approach |
|---|---|
| Post images | Owner's originals (1440×1800) → Astro `<Image>` → AVIF/WebP, responsive `srcset`, lazy below the fold, fixed aspect ratio (no layout shift). |
| YouTube | **Click-to-play facade:** a self-hosted poster + play button; the `youtube-nocookie.com` iframe loads only on click. ~0 KB until clicked. Written by hand (~30 lines, Ponytail), no library. |
| TikTok | Poster card → **opens the video on TikTok** (link-out). No TikTok `embed.js`: it pulls scripts from several TikTok domains, weakens the CSP, and is slow in in-app browsers. Ponytail call: the link is the native solution. |
| Instagram | Poster card → opens the post on Instagram (embeds are heavy and unreliable). |
| Short loops | Optional 3–5 s muted MP4/WebM (< 600 KB each) for The Feed hover/in-view, **only from clips the owner sends**. We won't rip them from TikTok/YouTube. Every section is designed to look complete with posters alone; loops would be a bonus. Shown as `poster` only on Save-Data or reduced motion. |
| Logo | SVG (inline in the nav for instant paint; the ECG path is reused by `EcgLine`). |
| Jazpy | Transparent WebP/AVIF per pose (SVG if the owner has vectors). |
| Favicons | From the logo mark: `favicon.svg`, 32 px ICO, 180 px Apple touch, 512 px maskable. |
| OG images | Designed in the **post template style** (navy panel, yellow hook headline, bookmark tab): 1200×630, one per language. |

---

## 9. Engineering (Ponytail rules applied)

- **Stack:** Astro (latest stable), TypeScript for data files, **vanilla CSS** (custom properties + `@layer reset, tokens, base, components, sections, utilities`), tiny vanilla JS islands.
- **No:** Tailwind, React, jQuery, smooth-scroll libs, icon fonts, UI kits, carousel libs, analytics with cookies.
- **Native features used:** CSS scroll-snap (carousels), scroll-driven animations (`animation-timeline: view()`) behind `@supports`, `IntersectionObserver` fallback, `<dialog>` (menu, video, Jazpy reward), `popover` where it fits, the View Transitions API for the channel switch (progressive), SVG `stroke-dashoffset` for the ECG draw, `prefers-reduced-motion`, `prefers-contrast`, `Save-Data`. `content-visibility: auto` is used **only** on plain below-fold sections, always with `contain-intrinsic-size: auto <estimate>`, and **never** on the Feed (pinned), the Pulse Chart (scroll-driven) or any anchor target the nav jumps to. Every section also gets a `scroll-margin-top` equal to the nav height, so anchor jumps land correctly.
- **JS budget:** ≤ 25 KB gzipped total (no libraries). Zero JS needed to read any content.
- **Repo:** `git init`; conventional commits; `.editorconfig`; Prettier; `astro check` in CI.

### Performance budget (hard limits, checked before every deploy)
| Metric | Target (mobile, 4G, mid-range Android) |
|---|---|
| LCP | **< 2.0 s** |
| CLS | **< 0.02** |
| INP | **< 150 ms** |
| Total page weight (first load) | **< 900 KB** (excluding user-triggered video) |
| JS | **< 25 KB gz** (core) |
| Lighthouse (Perf / A11y / Best Practices) | **≥ 95 / 100 / 100** (SEO score ignored: `noindex` is intentional) |

### Accessibility (WCAG 2.2 AA minimum)
Semantic landmarks, one `h1`, logical headings · `lang="id"` / `lang="en"` + `hreflang` · every image has meaningful `alt` (decorative Jazpys `alt=""`) · all interactions work by keyboard (series tabs = proper tablist with arrow keys, format switch = radio group, phone strips scroll natively) · visible yellow focus rings · hit targets ≥ 44 px · motion off with reduced-motion · captions/labels for videos · the colour pairs measured in §5.1.

### Privacy & indexing (private portfolio)
- **Kept off search engines:** `<meta name="robots" content="noindex, nofollow">` on every page + an `X-Robots-Tag: noindex, nofollow` header in `_headers` + `robots.txt` → `Disallow: /`. **No** sitemap, **no** JSON-LD, **no** Search Console submission.
- **Unlisted link:** the URL is shared by hand only. Short links like `/kit` are still useful for DMs.
- **Optional lock (default: off):** if a page ever needs real protection (e.g. rates), Cloudflare Access (free) can put an email one-time-code login in front of the site with zero code. It's off by default because every login screen loses partners in an in-app browser.
- **Still done well, because the link gets shared in DMs:** per-language `<title>`/description and **OG/Twitter cards with the branded image**, so the link preview in WhatsApp/IG DM looks premium. `hreflang` between ID/EN.

### Browser / device support
Chrome, Edge, Safari, Firefox (last 2), iOS Safari 16+, Android Chrome, **Instagram, TikTok and WhatsApp in-app browsers** (explicitly tested). Progressive enhancement: older browsers get the static version, never a broken one.

---

## 10. Deployment (Cloudflare)

- **Hosting:** Cloudflare **Workers static assets** (Cloudflare's current recommendation for new static sites). The `wrangler.jsonc` `assets.directory` points at `./dist`; `not_found_handling: "404-page"`. *(Cloudflare Pages works too; same files.)*
- **Flow:** `npm run build` → `npx wrangler deploy`. Later: connect the GitHub repo to **Workers Builds** for auto-deploy on push + **preview URLs** per branch, so the owner can review a preview link before production.
- **`_headers`:** long-cache (`immutable`, 1 year) for hashed `/_astro/*` assets and fonts; short cache for HTML; security headers: `X-Content-Type-Options`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, HSTS.
- **CSP (made to actually work with Astro):** Astro inlines small scripts and styles by default, which a `'self'`-only policy would block. So: `build.inlineStylesheets: 'never'`, all scripts external modules (no inline `<script>`), and any unavoidable inline snippet allowed by **hash**, never `'unsafe-inline'`. Policy: `default-src 'self'; img-src 'self' data: i.ytimg.com; frame-src https://www.youtube-nocookie.com; script-src 'self' https://static.cloudflareinsights.com; connect-src 'self' https://cloudflareinsights.com; style-src 'self'; font-src 'self'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'`. Verified in the browser console on the preview URL (zero CSP violations) before launch.
- **`_redirects`:** `/id/* → /`, plus any short links (`/discord`, `/yt`, `/tiktok`, `/ig`, `/kit`), which are handy to put in their bios.
- **Domain:** a custom domain (e.g. `arspulse.id` / `arspulse.com`) on Cloudflare DNS, `www → apex` redirect. Until then: the `*.workers.dev` URL.
- **Analytics:** Cloudflare Web Analytics (free, cookieless, no consent banner). On `workers.dev` it's **not auto-injected**, so we add the manual beacon `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"…"}'>` (allowed in the CSP above).
- **Business email without a mail server:** if the owner has no business email, **Cloudflare Email Routing** (free) on the custom domain forwards `halo@<domain>` / `business@<domain>` to their existing Gmail. Replies can be sent "as" that address from Gmail. No backend.

---

## 11. Skills workflow

| Phase | Skill(s) | Command / use |
|---|---|---|
| Setup | **Ponytail** | Installed first; governs all code. |
| Product context | **Impeccable** | `/impeccable init` → `PRODUCT.md` (from BRAND.md + this plan) |
| Design system | **Impeccable** | `/impeccable document` → `DESIGN.md` (tokens from §5) |
| Structure | **Taste Skill** | `style.mjs portfolio … --media work` → dealt **proofs + index** (done, §4.2); `taste-copywriting` rules for all copy; `look.mjs` browser check at finish |
| Direction contract | **Impeccable** | `surface-brief write` with THESIS / OWN-WORLD / STORY / FIRST VIEWPORT / FORM / FINISH; `craft-floor.md` read before every UI edit; `first-viewport` capture; `detect` after each batch |
| Steer each section | **Impeccable** | `bolder` / `quieter` / `typeset` / `layout` / `animate` / `delight` / `overdrive` on that one section |
| Motion | **Emil Kowalski skills** | `apple-design` principles while building; `review-animations` after |
| Code review | **Ponytail** | `/ponytail-review` after each section; `/ponytail-audit` before launch |
| Visual check | **Playwright CLI** + built-in browser | Screenshots at 360 / 390 / 768 / 1024 / 1440 / 1920 |
| Design QA | **Impeccable** `critique` + `audit` · **Better Interface** · **Vercel Web Design Guidelines** | Ranked reports; fix P0–P1 before launch |
| Final anti-slop pass | **Unslop** | `/unslop` on the full page; optional before/after story video for the owner |
| Never | Superfuture Design Review | Hidden telemetry (see SKILLS-RESEARCH.md) |

Rule: **one skill drives a section at a time.** Taste builds → Impeccable refines → Emil checks motion → Ponytail checks code.

---

## 12. Placeholder policy (until the owner's assets arrive)

| Asset | Placeholder | Swap |
|---|---|---|
| Logo | Hand-traced SVG from the 150 px profile picture, clearly marked `PLACEHOLDER` in the filename | Replace `src/assets/brand/logo.svg` |
| Jazpy poses | Cleaned-up crops from the highlight icons (low-res) **or** a simple silhouette | Replace files in `src/assets/jazpy/` |
| Post images & thumbnails | Public post images from their IG/YouTube, for **local development only** *(needs your OK: see §15)* | Owner's originals |
| Font | Poppins / Schibsted Grotesk | Owner's brand font, if any |
| Stats | Public numbers from 18 Dec 2026 (BRAND.md §12) | Owner's insights |
| Partners / team | Hidden (`show:false`) until permission | Flip the flag |

**Nothing marked placeholder goes to the public production URL** without your OK. Preview URLs are fine.

---

## 13. Build phases & "done when"

| Phase | Work | Done when |
|---|---|---|
| **P0 Setup** | `git init`; install skills (Ponytail, Impeccable, Taste, Emil, jakubkrehel, Vercel guidelines, Unslop, Playwright CLI); scaffold Astro; `wrangler` config; fonts; folder structure; data files with real content | `npm run dev` shows a blank branded page; first `wrangler deploy` to a preview URL works |
| **P1 Foundations** | `PRODUCT.md`, `DESIGN.md`, CSS tokens/layers, grid, type scale, base components (Nav, PillLabel, HeadlineCaps, BookmarkTab, EcgLine, PostCard, VideoCard) | Component sheet page reviewed: states, contrast, focus |
| **P2 Opening** ⭐ | Build the first viewport (contact strip + heartbeat moment) at full quality on mobile + desktop | Impeccable `first-viewport` capture passes; memory test in §6.2 holds |
| **P3 Sections** | 03 About → 04 Channels → 05 Feed → 06 Pulse → 07 Jazpy → 08 Platforms → 09 Partners → 10 Work with us → 11 Team → 12 Footer. Each: Taste build → Impeccable critique → fix → Emil motion review → `/ponytail-review` → screenshots | Each section passes its review with no P0/P1 issues |
| **P4 Crop + Shortlist + 404** | Find-Jazpy crop locator, format shortlist → pre-filled email, 404 page | Works with keyboard; `mailto:` body correct in ID and EN |
| **P5 English** | `/en/` routes, translated copy, `hreflang`, language switch that keeps the scroll section | Both languages complete, no untranslated strings |
| **P6 Sharing & polish** | Meta, noindex, OG images, favicons, `_headers`, `_redirects`; `/impeccable polish` + `harden` | Validators pass; share preview looks right in WhatsApp/IG/X |
| **P7 QA** | §14 checklist; Lighthouse; axe; Better Interface; Vercel guidelines; Impeccable audit; Unslop; `/ponytail-audit` | All budgets met; every check green or consciously waived |
| **P8 Launch** | Production deploy, custom domain, analytics on | Live URL opened from a real IG DM on a real phone looks perfect |
| **P9 Asset swap** | Replace placeholders with the owner's files; re-run P7 checks | Zero placeholders left |

---

## 14. QA checklist (before launch)

- [ ] 360, 390, 430, 768, 1024, 1280, 1440, 1920 px: no overflow, no awkward breaks, no orphan words in headlines
- [ ] Real devices: an Android mid-range phone + an iPhone; **opened from Instagram DM, TikTok DM and WhatsApp in-app browsers**
- [ ] Chrome, Safari, Firefox, Edge desktop
- [ ] Keyboard-only run-through; screen reader spot check (TalkBack / VoiceOver)
- [ ] `prefers-reduced-motion` and Save-Data modes
- [ ] Lighthouse mobile ≥ 95/100/100 (Perf/A11y/BP); noindex verified on every page; CLS < 0.02; LCP < 2.0 s
- [ ] All links: socials, email, Discord, every featured post/video
- [ ] Both languages: copy approved, numbers match the data file, "as of" dates shown
- [ ] OG previews in WhatsApp, Instagram DM, X, Discord
- [ ] 404 page, `_redirects` short links
- [ ] Impeccable detector: 0 slop findings; Unslop pass clean; `/ponytail-audit` no must-fix
- [ ] No placeholder assets on production

---

## 15. Decisions I need from you

Most important first. Items 1–3 came out of an independent builder review and change how much gets built and when.

1. ~~Pitch or commission?~~ **Decided:** private portfolio for partner candidates, full build, not public (§1, §9).
2. ~~Who maintains it?~~ **Decided:** Yahya, for now. The content files stay simple; GitHub auto-deploy is optional, and `npx wrangler deploy` from the laptop is enough.
3. **Jazpy artwork:** if the owner only has the low-res poses from the posts, may I **draw new Jazpy art** (vector, in his exact style) for the hero, the 7 hidden Jazpys and the 404 page? Or should those moments be redesigned to need less mascot art? Five signature moments depend on this.
4. **Stack:** Astro + vanilla CSS (my pick), plain HTML, or Next.js? → *I recommend Astro.*
5. **Default language:** Bahasa Indonesia default with an English toggle (my pick), or English default?
6. **Temporary images:** may I download Arspulse's **public** post images and YouTube thumbnails as **local placeholders** for building (not published until the owner approves)? Without them, the Feed and Channels can only show grey boxes until the owner replies.
7. **Domain & Cloudflare account:** yours, the owner's, or create a new one to transfer later?
8. **Follower counts:** show them (they're modest: 994 IG / 221 TikTok / 27 YT), or lead only with views/likes/output (my pick) and keep followers small in the Platforms tiles?
9. ~~"Find Jazpy" easter egg~~ **Revision 2:** became the Crop section (Jazpy found inside a real post). A hide-and-seek counter would add chrome the skills reject.
10. **Media kit page/PDF (phase 2):** wanted?
