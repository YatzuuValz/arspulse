---
name: Arspulse Portfolio
description: Private partner portfolio for Arspulse, the Indonesian games, film, tech and pop-culture media brand
colors:
  ink: "#06122b"
  navy-deep: "#0a1f4a"
  pulse-navy: "#10316c"
  royal: "#1b4487"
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
  title:
    fontFamily: "Poppins, Poppins Fallback, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.1rem + 0.5vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  lead:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  control: "8px"
  card: "12px"
  panel: "16px"
spacing:
  pad-x: "clamp(20px, 4vw, 64px)"
  section-y: "clamp(72px, 9vw, 144px)"
  gap-sm: "8px"
  gap-md: "16px"
  gap-lg: "24px"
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
  post-print:
    backgroundColor: "{colors.navy-deep}"
    rounded: "{rounded.card}"
  option:
    rounded: "{rounded.card}"
    padding: "10px 12px"
    height: "48px"
  option-selected:
    backgroundColor: "{colors.pulse-navy}"
  panel:
    backgroundColor: "{colors.navy-deep}"
    rounded: "{rounded.panel}"
---

# Design System: Arspulse Portfolio

## Overview

**Creative North Star: "The Contact Sheet"**

The site is a contact sheet of the brand's own posts. Every surface is a ground for the real 4:5 prints, shown as they were published, with nothing redrawn. The page adds only three things the posts don't carry: the order they are read in, the numbers under them, and one heartbeat line that draws once and ends in the logo fox. The headline voice is the posts' own: heavy geometric caps, one phrase in Fox Yellow.

Navy steps from Ink to Pulse Navy to separate sections. Nothing glows, blurs into gradients or floats on shadows. Depth comes from the prints themselves. Jazpy, the fox mascot, appears only where the brand's own artwork puts him: peeking from an edge.

The North Star name and the colour names are the documenter's proposal from the build. The owner has not confirmed them yet.

**Key Characteristics:**
- Real posts at 4:5 with 12px corners are the hero, every time
- Stepped navy grounds (#06122B → #0A1F4A → #10316C), flat
- Fox Yellow only on hook phrases, the primary action and the selection
- Poppins 800 caps headlines with one yellow hook; Schibsted Grotesk for reading
- One authored motion moment; everything else is state change

## Colors

A drenched navy world with a single warm accent, sampled from the brand's posts and logo.

### Primary
- **Fox Yellow** (#FDBF30): hook phrases inside headlines, the primary button, the text selection and the focus ring. Pressed and hover state is Fox Yellow Press (#E9AB1C).

### Neutral
- **Ink** (#06122B): page ground, opening and the nav.
- **Navy Deep** (#0A1F4A): alternate section ground, panels, the print backing.
- **Pulse Navy** (#10316C): third section ground and selected options.
- **Royal** (#1B4487): scrollbar thumb only.
- **Ice White** (#F0F8FF): headlines and primary text.
- **Text Soft** (#B8C6E3): section intros and secondary text.
- **Text Quiet** (#9FB3D9): meta lines (dates, platforms, views).
- **Lines** (Ice White at 10% and 18%): hairlines, card borders, quiet button borders. Hover tint is Ice White at 6%.

### Named Rules
**The One Accent Rule.** Fox Yellow marks the hook phrase, the primary action, the selection and focus. It never fills a section and never becomes a second gradient.

**The Stepped Ground Rule.** Sections change ground by stepping along the navy ramp, never by gradients, glows or images behind text.

## Typography

**Display Font:** Poppins 700/800, self-hosted latin subset, with an Arial Black metric fallback. It is the face of the brand's own post headlines.
**Body Font:** Schibsted Grotesk (variable), self-hosted latin subset, with an Arial metric fallback.

### Hierarchy
- **Display** (800, clamp(2.375rem → 4.5rem), 1.04, -0.01em, uppercase): the page H1 only. Capped at 11.5vw on phones. On desktop, clamp(3rem, 1rem + 3.2vw, 4.25rem).
- **Headline** (800, clamp(2.125rem → 4rem), 1.04, -0.01em, uppercase): every section H2 and the sign-off line, capped at 10vw so the longest word fits 320px.
- **Title** (700, clamp(1.25rem → 1.5rem), 1.2): service names, option labels, numbers in the hits list.
- **Lead** (400, 1.125rem, 1.55, max 52ch): section intros, in Text Soft.
- **Body** (400, 1rem, 1.55): running text and the work index.
- **Label** (400, 0.875rem): meta lines in Text Quiet.

### Named Rules
**The Hook Rule.** A headline is two parts: a white setup and a yellow hook (`<em>`), exactly like the posts. Never two hooks; never a hook in body text.

**The Lining Figures Rule.** Numbers use lining figures, not tabular. Tabular figures put a gap around the comma in "530,9 rb" in these faces.

## Layout

The container is up to 1440px wide with side padding clamp(20px, 4vw, 64px). Sections pad clamp(72px, 9vw, 144px) top and bottom. Spacing sits on a 4px grid (8, 12, 16, 20, 24, 40, 48 px).

From 960px, a section head is a 7/5 grid: headline left, intro right, bottoms aligned. The opening is one screen at 1024px and up. The lifted print's width is (100svh − nav − 340px) × 0.8, capped at 30% of the row. Breakpoints in use are 640, 760, 880, 960, 1024, 1100 and 1280px. The GTA row scrolls sideways with scroll-snap below 1100px. The three-platform story shows side by side from 960px.

## Elevation & Depth

The page is flat with tonal layering. There are no drop shadows. The one shadow-like device is a 1px hairline ring around prints and frames (`box-shadow: 0 0 0 1px var(--line)`), which goes to `--line-strong` on hover. The nav is a translucent Ink bar with a backdrop blur, and turns solid when reduced transparency is set.

## Shapes

Three radii: controls 8px (buttons, checkboxes, template-part pills), cards and prints 12px (matching the posts' own corners), panels 16px (zoom frame, story frames, the enquiry panel). Borders are 1px hairlines in the line colours. The logo mark sits in a circle in the nav and favicon. The heartbeat line is a 15px-tall rule traced from the logo.

## Components

**Post print.** The brand's artwork at 4:5, 12px corners, hairline ring, Navy Deep backing while it loads. It is always a link to the original post. Hover brightens non-lifted prints by 6%.

**Buttons.** Primary: Fox Yellow on Ink text, 48px tall, 8px corners. Hover goes to Fox Yellow Press. Quiet: Ice White text with an 18% line border; hover adds the 6% tint. Both scale to 0.97 on press over 100ms. Hover styles only apply on devices that can hover.

**Option (radio tile).** A native radio covering a 48px tile. The selected state is Pulse Navy with a Fox Yellow border. Focus shows a 2px yellow ring offset 3px. It is used for the platform switch on phones and the template-part pills.

**Checkbox row.** A custom 20px box with an SVG tick that fades in and grows from 0.9. It is used in the format shortlist.

**Work index.** A real `<table>`, newest first. Below 760px each row becomes a grid of title, then platform · date with views on the right, then the series.

**Signature: heartbeat line.** A full-width rule that draws in from the left once (900ms), spikes into the logo's pulse and ends in the logo fox. It appears only in the opening.

## Do's and Don'ts

### Do:
- **Do** show the brand's posts as published, at 4:5 with 12px corners, linked to the original.
- **Do** write every headline as white setup + one yellow hook in Poppins 800 caps.
- **Do** step section grounds along Ink #06122B, Navy Deep #0A1F4A and Pulse Navy #10316C.
- **Do** keep motion to the one opening moment, gated by `prefers-reduced-motion: no-preference`. Use 400ms enters with `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Do** keep every claim traceable to a post, a public count or a dated fact.

### Don't:
- **Don't** add gradients, glows, glass cards or drop shadows. Depth comes from the prints.
- **Don't** use Fox Yellow for fills, backgrounds or more than one phrase per headline.
- **Don't** redraw, crop over or overlay the brand's artwork, including length or view badges on thumbnails.
- **Don't** add inline scripts or styles. The CSP has no 'unsafe-inline'.
- **Don't** add looping, scroll-triggered or hover-lift motion.
