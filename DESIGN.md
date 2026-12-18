---
name: Arspulse Portfolio
description: Private partner portfolio for Arspulse, the Indonesian games, film, tech and pop-culture media brand
colors:
  ink: "#06122b"
  logo-navy: "#042453"
  navy-deep: "#0a1f4a"
  pulse-navy: "#10316c"
  royal: "#1b4487"
  screen-light: "#2a5bb8"
  fox-yellow: "#fdbf30"
  fox-yellow-press: "#e9ab1c"
  ice-white: "#f0f8ff"
  text-soft: "#b8c6e3"
  text-quiet: "#9fb3d9"
typography:
  display:
    fontFamily: "Poppins, Poppins Fallback, system-ui, sans-serif"
    fontSize: "clamp(2.375rem, 1.5rem + 3.4vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Poppins, Poppins Fallback, system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 1.4rem + 3vw, 4rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.01em"
  figure:
    fontFamily: "Poppins, Poppins Fallback, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.2rem + 2.6vw, 3.25rem)"
    fontWeight: 800
    lineHeight: 1
  numeral:
    fontFamily: "Poppins, Poppins Fallback, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem)"
    fontWeight: 800
    lineHeight: 1
  title:
    fontFamily: "Poppins, Poppins Fallback, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.1rem + 0.5vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.2
  lead:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.55
  pill:
    fontFamily: "Poppins, Poppins Fallback, system-ui, sans-serif"
    fontSize: "0.625rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.02em"
rounded:
  control: "8px"
  screen: "10px"
  card: "12px"
  panel: "16px"
  pill: "99px"
spacing:
  pad-x: "clamp(20px, 4vw, 64px)"
  section-y: "clamp(72px, 9vw, 144px)"
  head-gap: "clamp(40px, 5vw, 72px)"
  gap-sm: "8px"
  gap-md: "16px"
  gap-lg: "24px"
  gap-xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.fox-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.fox-yellow-press}"
  button-quiet:
    textColor: "{colors.ice-white}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
    height: "48px"
  screen:
    backgroundColor: "{colors.navy-deep}"
    rounded: "{rounded.screen}"
  series-pill:
    backgroundColor: "rgb(6 18 43 / 0.62)"
    textColor: "{colors.fox-yellow}"
    typography: "{typography.pill}"
    rounded: "{rounded.pill}"
    padding: "4px 8px 3px"
  stage-card:
    rounded: "{rounded.card}"
    width: "250px"
  rail-option:
    textColor: "{colors.text-soft}"
    rounded: "{rounded.pill}"
    padding: "6px 14px 6px 6px"
    height: "48px"
  rail-option-selected:
    backgroundColor: "{colors.fox-yellow}"
    textColor: "{colors.ink}"
  option:
    rounded: "{rounded.card}"
    padding: "10px 12px"
    height: "48px"
  option-selected:
    backgroundColor: "{colors.pulse-navy}"
  part-chip:
    rounded: "{rounded.control}"
    padding: "8px 16px"
    height: "44px"
  part-chip-selected:
    backgroundColor: "rgb(6 18 43 / 0.35)"
    textColor: "{colors.ice-white}"
  panel:
    backgroundColor: "rgb(6 18 43 / 0.45)"
    rounded: "{rounded.panel}"
    padding: "clamp(20px, 3vw, 32px)"
---

# Design System: Arspulse Portfolio

## Overview

**Creative North Star: "The Lit Broadcast"**

The site is Arspulse on air. It opens on a curved wall of screens with every series playing at once. It then takes one post apart to prove the house style, and puts the eleven series on a lit stage. Everything sits inside one world built from the brand's YouTube banner: a blue perspective grid for sky and floor, yellow hexagons on the near planes, and pools of blue light behind the screens. The navy is never flat. Light comes from the screens and from a corner of every section.

The brand's own posts are still the content. Screens and prints show them as published. The page adds a frame of light around each screen (a rim on top, a real shadow underneath), the series pill the posts already carry, and the yellow live figure. Headlines speak in the posts' voice: heavy Poppins caps with one phrase in Fox Yellow. Jazpy, cut out from the brand's own art, stands big in front of the wall, out of focus like a near plane.

Motion is cinematic and authored. The screens power on from the centre outward once. The heartbeat line draws into the fox. The world's planes move at different speeds as you scroll, Jazpy follows the pointer, and the exploded post reassembles on a scroll timeline. Each of these is an addition: with reduced motion or without scroll timelines, the page is complete and still.

This replaces v1, "The Contact Sheet", a flat system the user rejected as generic. The North Star name and the colour names are the documenter's proposal from the build. The owner has not confirmed them.

**Key Characteristics:**
- Pulse Navy lit from within: translucent section grounds over a fixed multiplane world, each with its own pool of blue light
- Real posts on screens with a rim light and a dark drop shadow; the one live screen gets a 2px Fox Yellow ring
- Fox Yellow only on hook words, the primary action, the live or selected thing and the 530.9K figure
- Poppins 800 caps headlines with one yellow hook; Schibsted Grotesk for reading
- Depth from planes and perspective: a curved wall, an exploded post, a 3D ring, scroll parallax
- Jazpy big, in the foreground, from the brand's own art

## Colors

A drenched navy world lit by blue light from within, with one warm accent sampled from the posts and logo.

### Primary
- **Fox Yellow** (#FDBF30): hook phrases, the primary button, the live screen's ring and figure, the selected series and ticked checkbox, the focus ring and text selection. Yellow fills hover to Fox Yellow Press (#E9AB1C).

### Secondary
- **Screen Light** (#2A5BB8, the `--glow` token): the colour of light in this world. It appears only as soft radial pools: behind the video wall (32%), in one corner of every section ground (22–26%; the Pulse Navy ground uses a brighter #3C78FF at 24%), and in the world's drifting glow (50% fading to Royal). It is never a fill and never a text colour.

### Neutral
- **Ink** (#06122B): the page behind everything, the footer, text on yellow, and the tint of all glass (the nav at 82%, pills at 62–70%, the enquiry panel at 45%).
- **Logo Navy** (#042453): the darkest section ground (`.section--ink`, at 86%). It is the dark end of the logo's gradient.
- **Navy Deep** (#0A1F4A): the middle section ground (`.section--deep`, at 76%), the backing of screens while images load, the series-rail dots.
- **Pulse Navy** (#10316C): the lightest section ground (`.section--navy`, at 74%) and the selected platform tile.
- **Royal** (#1B4487): the start of the stage cards' gradient and the scrollbar thumb of the episode row.
- **Ice White** (#F0F8FF): headlines and primary text. At low alpha it is also the rim light and the hairlines.
- **Text Soft** (#B8C6E3): section intros, the opening's context line, unselected rail options.
- **Text Quiet** (#9FB3D9): meta lines (dates, platforms, units).
- **Lines** (Ice White at 10% and 18%): hairlines, table rules, quiet borders. The hover tint is Ice White at 6%.

Warm light is used only as light: Fox Yellow at 8–10% in the world's lower-left glow and the Pulse Navy ground's far corner, and a pale gold (rgb(255 232 170) to rgb(255 240 200)) for the stage spotlight and its floor.

### Named Rules
**The Reserved Yellow Rule.** Fox Yellow means "this one": the hook phrase, the primary action, the live or selected thing, and the 530.9K figure. Its only other uses are devices the brand itself draws: the series pill's outline, the bookmark tab, and the banner's hexagons at 16% opacity or less. It never fills a section.

**The Lit From Within Rule.** Every section ground is translucent navy over the fixed world, with a radial pool of Screen Light from one corner. Neighbouring sections never share a ground. A flat, opaque, single-colour ground is the rejected v1.

## Typography

**Display Font:** Poppins 700/800, self-hosted latin subset, with a metric-matched Arial Black fallback. It is the face of the brand's own post headlines (the owner has not yet confirmed the font they use).
**Body Font:** Schibsted Grotesk (variable, 400–900), self-hosted latin subset, with a metric-matched Arial fallback.

### Hierarchy
- **Display** (800, clamp(2.375rem, 1.5rem + 3.4vw, 4.5rem) capped at 11vw, 1.04, -0.01em, caps): the opening H1 only. From 1100px it is clamp(3rem, 0.6rem + 3.4vw, 4.5rem).
- **Headline** (800, clamp(2.125rem, 1.4rem + 3vw, 4rem) capped at 10vw, 1.04, -0.01em, caps): every section H2, and the sign-off line at 0.98 line height. The 10vw cap keeps the longest word inside 320px.
- **Figure** (800, clamp(2rem, 1.2rem + 2.6vw, 3.25rem), 1): the live screen's count-up number, in Fox Yellow.
- **Numeral** (800, clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem), 1): view counts in the hits list, episode numbers, and the selected series name (caps, 1.1).
- **Title** (700, clamp(1.25rem, 1.1rem + 0.5vw, 1.5rem), 1.2): service names. Contact links use the same size in Schibsted 600.
- **Lead** (400, 1.125rem, 1.55, 40–52ch): section intros and the opening's context line, in Text Soft.
- **Body** (400, 1rem, 1.55): running text. The work index sets it at 0.9375rem.
- **Label** (400, 0.875rem): meta lines and units, in Text Quiet.
- **Pill** (800 Poppins, 0.625rem, 1, 0.02em, caps): the series pills on screens and stage cards.

Controls set their labels in Poppins 700 (platform tiles at 1rem, the series rail at 0.9375rem) or Schibsted 500–600 (buttons, part chips, nav links).

### Named Rules
**The Hook Rule.** A headline is two parts: a white setup and a yellow hook (`<em>`), exactly like the posts. Never two hooks; never a hook in body text.

**The Lining Figures Rule.** Numbers use lining figures, not tabular. Tabular figures put a gap around the comma in "530,9 rb" in these faces.

## Layout

The container is up to 1440px wide with side padding clamp(20px, 4vw, 64px). Sections pad clamp(72px, 9vw, 144px) top and bottom. Spacing sits mostly on a 4px grid (8, 12, 16, 20, 24, 28, 32, 40, 48, 64px). Tight inner gaps use 4, 6, 10 and 14px.

**Section head.** `.head` stacks the headline and one short intro (20px apart, clamp(40px, 5vw, 72px) above the content). From 960px it becomes a 7/5 grid with the bottoms aligned and a 48px gap. `.head--center` centres both, for a section that is one list (the hits).

**Opening.** One screen tall (100svh minus the 60px nav), with its content pinned to the bottom. On phones the wall is two columns: the live screen full width at 4:3, then two small screens at 16:10. From 640px it is three columns (1 : 1.7 : 1) with the side columns turned 12° toward you. From 1100px it is five columns (1 : 1 : 1.75 : 1 : 1), the outer pair turned 22° and pushed back 40px, the inner pair turned 10°, at a height of clamp(360px, 50svh, 580px). From 1100px the heartbeat line and the title row leave clamp(220px, 27vw, 420px) free on the right for Jazpy, so he never covers the fox.

**Other sections.** The template is copy 5 / stage 6 from 960px, with the copy sticky. Its stage is sticky inside a 160svh scroll track (180svh from 960px). The series stage puts a 240px rail beside the theatre from 960px. Its ring holds 150px cards on a 250px radius, and 250px cards on a 430px radius from 960px. The crop section is 5/7. The story shows its three platforms side by side at 1 : 1 : 2 from 960px. The GTA row scrolls sideways with scroll-snap below 1100px and becomes five columns above. Each hit is one row from 860px. Services are two columns from 760px and three from 1180px. The enquiry is 6/5 from 960px.

**World moments.** `.section--floor` lets the banner's grid floor rise behind the bottom of a section (55% opacity, up to 560px tall, masked in from the top). `.section--sky` hangs the grid sky from the top (up to 480px, masked out downward). Each appears once on the page.

Breakpoints in use: 640, 760, 860, 880 (nav links appear), 900 (footer), 960, 1100 and 1180px. The nav drops its wordmark below 380px (420px in English).

## Elevation & Depth

The world is deep and lit. Depth comes from three things: planes that move at different speeds, real perspective (the curved wall, the exploded post, the ring of series), and a frame of light on every screen.

The world itself is a fixed layer behind every section (`World.astro`): the grid sky at the top (50% opacity) and the grid floor at the bottom (42%), each masked into the dark; a large blue glow at the top right and a faint warm one at the bottom left; and three outlined yellow hexagons at 8–16%. Sections lie over it as tinted glass.

**Shadow Vocabulary**
- **Bezel** (`--bezel`: `inset 0 1px 0 rgb(240 248 255 / 0.22), 0 0 0 1px rgb(240 248 255 / 0.12), 0 18px 36px -14px rgb(0 0 0 / 0.7)`): every wall screen and stage card.
- **Live bezel** (`--bezel-live`: `inset 0 1px 0 rgb(255 255 255 / 0.35), 0 0 0 2px #fdbf30, 0 28px 56px -18px rgb(0 0 0 / 0.8)`): the one live screen, the selected stage card, the top hit's thumbnail.
- **Screen hover** (`inset 0 1px 0 rgb(255 255 255 / 0.35), 0 0 0 1px rgb(240 248 255 / 0.4), 0 26px 48px -16px rgb(0 0 0 / 0.8)`, with scale 1.03): wall screens, on devices that can hover.
- **Glass sheet** (an inset rim at 35%, a ring at 30% and `0 28px 44px -20px` black at 65%, over Royal at 22%, all scaled by how far apart the sheets are): the exploded template's five layers. When the post is whole, all of it is gone.
- **Hairline** (`0 0 0 1px` Ice White at 10%, or 18% on stronger frames): prints and thumbnails outside the screen world (episode thumbnails, story frames, the crop zoom, partner logos).
- **Foreground drop** (`blur(1.2px) drop-shadow(0 30px 40px rgb(0 0 0 / 0.55))`): Jazpy in front of the wall. On phones it is `drop-shadow(0 16px 24px rgb(0 0 0 / 0.55))` without the blur.
- **Text on photo** (`0 2px 14px rgb(0 0 0 / 0.65)`): the live figure only.

**Glass.** Translucent Ink over the world: the nav (82%, `saturate(140%) blur(14px)`, solid Ink under `prefers-reduced-transparency: reduce`), the pills (62–70%), the enquiry panel (45% with an 18% hairline). Only the nav blurs what is behind it.

### Motion
Three curves: ease out (`cubic-bezier(0.16, 1, 0.3, 1)`) for enters, swaps and pans; draw (`cubic-bezier(0.45, 0, 0.2, 1)`) for the heartbeat line; cinematic (`cubic-bezier(0.22, 1, 0.36, 1)`) for Jazpy's entrance and the ring turning. Durations: 100ms press, 150ms hover, 240ms swap, 400ms enter, 700ms cinematic. Screens power on over 900ms with a 700ms white flash, staggered 120ms + 160ms per column from the centre + 90ms per row. The heartbeat draws over 1100ms. Numbers count up over 1400ms (cubic ease-out) once 60% of them is in view. The world's light drifts over 38s and 46s, back and forth; these are the only loops.

### Named Rules
**The Rim Light Rule.** A raised thing gets a 1px rim of light on its top edge and a dark shadow offset downward with negative spread. Never a zero-offset coloured glow: coloured light belongs to the grounds, as pools, not around objects. The only coloured ring is the 2px yellow of the live state, and it has no blur.

**The Multiplane Rule.** The farther the plane, the less it moves. The grid sky and floor move 6–8svh over the whole page; the hexagons travel 60–140svh and turn as they go. Jazpy moves up to 22px with the pointer while the wall moves 8px. Near things are bigger, softer and faster.

**The Visible Default Rule.** Every keyframe animation sits inside `@media (prefers-reduced-motion: no-preference)`, and every scroll-driven one also inside `@supports (animation-timeline: …)`. The resting state is the finished page: screens on, line drawn, the post readable while taken apart, the number at its final value.

## Shapes

Five radii: controls 8px (buttons, part chips, nav links, the small crop frame, hit thumbnails), wall screens 10px, cards and prints 12px (stage cards, episode thumbnails, platform tiles; the posts' own corners), panels 16px (the crop zoom, story frames, the enquiry panel), and pills 99px (series pills, the series rail). The contract asked for 12px screens; the build uses 10px on the smaller wall screens. Checkboxes are 6px, and the focus ring has 4px corners.

Circles carry the brand's round things: the logo mark in the nav (32px) and footer (28px), the Jazpy pose avatars in the series rail (36px), partner logos (72px), and the yellow number discs on the template's layers (28px).

Borders are 1px hairlines in the line colours. A selected control takes a 1–1.5px Fox Yellow border; the crop outline is 2px yellow with 4px corners.

Four forms come from the brand's own artwork, and none is redrawn freehand. The heartbeat line is traced from the logo: a 15px rule (in the logo's units) runs flat from the left, spikes into the pulse, and ends in the fox. The hexagon (a 1.6px yellow stroke, no fill) comes from the banner. The bookmark tab (rounded bottom corners only, the mark in Pulse Navy) and the outlined pill come from the posts.

## Components

**Buttons.** One loud, one quiet. Primary: Fox Yellow with Ink text, 48px tall, 8px corners, Schibsted 600. Hover goes to Fox Yellow Press. Quiet: Ice White text with an 18% line border; hover adds the 6% tint and a 30% border. Both scale to 0.97 on press over 100ms. Hover styles apply only on devices that can hover. The nav's compact primary is 40px tall with 8px 16px padding.

**Hook headline.** `.hook`: Poppins 800 caps, Ice White, with one `<em>` hook in Fox Yellow (no italics).

**Section head.** `.head`: the hook headline and one Lead paragraph in Text Soft, side by side from 960px. `.head--center` centres them.

**More link.** `.more`: a text link to the original post or platform, in Text Soft, turning Ice White on hover while a trailing arrow moves 4px forward. Draw the arrow as an inline SVG; the build's Unicode arrow is not part of the system.

**Screen.** A real post or YouTube thumbnail on a Navy Deep backing, 10px corners, with the bezel. It is always a link to the original. The image is placed so the post's own headline shows (anchored at 82–85% down). Hover lifts it to scale 1.03 with the screen-hover shadow.
- **Series pill:** top right of the screen (bottom left on stage cards), Pill type in Fox Yellow, a 1.5px yellow outline, Ink at 62% behind it. It names the series, as the posts' own pill does.
- **Live screen:** the 530.9K post. It gets the live bezel, keeps only the post's photo (masked to transparent between 42% and 64%), and sets the Figure in yellow on the clean navy below, with its unit in Ice White.

**Signature: the video wall.** The opening (`VideoWall.astro`). Five columns of screens curve toward you in 3D, with the live screen in the centre column and a vertical pool of Screen Light behind them. The screens power on once from the centre outward, each with a white flash. Jazpy stands huge at the bottom right, cut by the frame, and the wall and Jazpy follow a fine pointer at different depths (transition 600ms). As the section scrolls away, the wall recedes (to 94% scale, 35% opacity) and Jazpy lifts away faster.

**Signature: the heartbeat line.** The logo mark with its flat line extended far to the left, in Ice White, `aria-hidden`. In the opening it draws in from the left once (1100ms, starting at 500ms). At the sign-off it returns and draws as it scrolls into view, ending in the fox beside Jazpy.

**Signature: the exploded template.** The 530.9K post taken apart into its five layers (photo, navy fade, type, bookmark tab, Jazpy). Each is a sheet of glass navy, tilted (rotateX -52°, rotateZ -30°) and spread along Z by 40% of the post's width per step. A yellow number disc on each sheet matches the numbered list beside it. A scroll timeline drives `--t` from 0 to 1 across the sticky track. The sheets close into one flat post, the rims and shadows fade out, Jazpy shrinks into place, and the caption with the view count brightens at the end. Without a scroll timeline the post stays apart, all five layers readable.

**Signature: the series stage.** Eleven series on a 3D ring under a spotlight. Picking a series in the rail (native radios with `:has()`, arrow keys included) turns the ring by 360°/11 steps over 700ms until that card faces you. Unselected cards are dimmed (brightness 0.5, saturation 0.8). The selected one is full brightness with the live bezel. A pale gold conic spotlight (blended with `screen`) lands on it, over a warm elliptical floor pool. Below, the series name (Numeral caps, yellow), its note and an example link cross-fade in over 240ms. On phones the rail is a sideways-scrolling row of pills with Jazpy pose avatars. From 960px it is a vertical list. The selected option is a yellow fill with Ink text. Without `:has()` the first series shows.

**Crop zoom.** Five part chips (8px corners, 44px tall, an 8px dot) move a zoomed copy of a post onto one template part (400ms transform) and outline that part in yellow on the whole post beside it. A selected chip has a yellow border, a yellow dot and Ink at 35% behind it.

**Option tile.** A native radio covering a 48px tile with 12px corners and a 10% line border, in Poppins 700. Selected: Pulse Navy with a Fox Yellow border. Focus: a 2px yellow ring offset 3px. It is the platform switch in the story on phones; from 960px all three platforms show and the tiles hide.

**Checkbox row.** A 44px row with a 22px box (6px corners, a 1.5px Text Quiet border). Ticked, the box fills Fox Yellow and an SVG tick in Ink pops in (0.6 to 1.15 to 1 over 320ms). Used in the enquiry shortlist, inside the glass panel.

**Lists.** The hits list is a ruled list (18% rule on top, 10% between rows): thumbnail, view count in Numeral, title in Text Soft, meta. The top hit's number is Fox Yellow at Headline size and its thumbnail has the live bezel. The work index is a real `<table>`, newest first. Below 760px each row becomes a grid of title, then platform, date and series with the views on the right. Episodes are 16:9 thumbnails with 12px corners and a hairline, the number in Numeral, and the title underlined on hover.

**Navigation.** A sticky 60px glass bar of Ink at 82% with a backdrop blur and a 10% bottom hairline. On the left, the logo mark in a 32px circle (gradient #04275F to #053878) beside the "Arspulse" wordmark in Poppins 700, then section links in Text Soft (44px targets, 6% hover tint). On the right, the language switch and the compact primary button.

**Jazpy.** Always the brand's own art: the clapperboard cut-out and the highlight poses. He is never drawn by hand and never shrunk to an icon. He stands in front of the wall, sits inside the post as its fifth layer, appears as round pose avatars in the series rail, and closes the page beside the heartbeat line.

## Do's and Don'ts

### Do:
- **Do** show the brand's posts as published, as links to the originals, with 12px corners on prints and 10px on wall screens.
- **Do** write every headline as a white setup plus one yellow `<em>` hook, in Poppins 800 caps.
- **Do** lay every section on a translucent ground (`.section--ink`, `--deep` or `--navy`) over the fixed world, with neighbours on different grounds.
- **Do** give every screen the bezel (`--bezel`), and only the one live or selected screen the live bezel (`--bezel-live`).
- **Do** gate every keyframe animation with `prefers-reduced-motion: no-preference`, and every scroll-driven one also with `@supports (animation-timeline: …)`, so the page is complete without either.
- **Do** write scroll-driven animations as longhands (`animation-name`, `animation-timing-function`, `animation-fill-mode`, `animation-timeline`, `animation-range`). The minifier folds a timeline into the `animation` shorthand and breaks it.
- **Do** prefix keyframe names with the component (`vw-`, `tpl-`, `world-`, `eq-`).
- **Do** build choices from native radios and checkboxes styled with `:has()`, with an `@supports not selector(:has(*))` fallback that shows the first option.
- **Do** keep every claim traceable to a post, a public count or a dated fact.

### Don't:
- **Don't** use zero-offset coloured glows (`box-shadow: 0 0 24px #fdbf30` and the like). Depth comes from a rim light and a dark drop shadow.
- **Don't** use Fox Yellow for fills, section grounds, or more than one phrase per headline.
- **Don't** return to flat, opaque, single-colour grounds or a follower-counter media kit. That is the rejected v1.
- **Don't** put length or view badges on thumbnails. The only overlays on a post are its series pill and, on the live screen, its figure.
- **Don't** add inline `<script>` blocks or `style` attributes. The CSP has no 'unsafe-inline'; scripts are external files, and they set runtime values only through the CSSOM (`element.style`).
- **Don't** add new looping motion. The world's slow light drift is the only loop.
