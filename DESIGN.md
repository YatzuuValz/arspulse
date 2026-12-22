---
name: Arspulse Portfolio
description: Private partner portfolio for Arspulse, the Indonesian games, film, tech and pop-culture media brand
colors:
  ink: "#06122b"
  logo-navy: "#042453"
  navy: "#10316b"
  blue: "#0b409c"
  yellow: "#fdbe34"
  yellow-press: "#e9ab1c"
  white: "#f2f7ff"
  text-soft: "#c3cde2"
  text-quiet: "#a3b4d6"
typography:
  display: { fontFamily: "Jersey 10", fontSize: "min(clamp(4.25rem, 1.6rem + 9.2vw, 10.5rem), 17svh)", lineHeight: 0.8 }
  headline: { fontFamily: "Jersey 10", fontSize: "clamp(4rem, 2.4rem + 6.6vw, 8.5rem)", lineHeight: 0.8 }
  title: { fontFamily: "Jersey 10", fontSize: "clamp(1.75rem, 1.5rem + 1vw, 2.375rem)", lineHeight: 1 }
  control: { fontFamily: "Jersey 10", fontSize: "1.5rem", lineHeight: 1 }
  body: { fontFamily: "Schibsted Grotesk", fontSize: "1rem", lineHeight: 1.55 }
---

# Design System: Arspulse Portfolio

## Overview

**The idea: the logo's heartbeat line, with Jazpy sitting on it, in pixels.**

Bang Agil's revision (December 2026) asked for less on screen, a pixel look, and interaction in the spirit of two references: jalovectadeas.cz (pixel type, stepped corners, broken pixel edges, a character who talks) and kenyzachelin.com (one line, one hanging character, a pixel trail, lots of space). Both are translated into the brand's own things. Nothing moves that is not the pulse, Jazpy, or Arspulse's posts.

It replaces "The Lit Broadcast" (video wall, exploded template, 3D stage), which the owner found too busy.

## Rules

- **One art pixel is 4px** (`--px`). Lines, corners and frames sit on it. No rounded corners, no shadows, no glows.
- **Pixel type for headings, labels and buttons; Schibsted Grotesk for reading.** Never set a paragraph in Jersey 10.
- **White is the palette's `#f2f7ff`**, never `#fff`. It is the text colour on navy and the ground of the one light section.
- **Yellow** marks the hook phrase, the chosen thing, the heartbeat and the main button. On white the hook is blue, because yellow is unreadable there.
- **A headline is a plain part and one hook** (`<em>`). Sentence case.
- **Numbers and names must be traceable** to a screenshot, a post or a highlight.
- **No inline styles or scripts** (the CSP forbids them). Scripts live in `public/js/` and set values through `element.style`.

## The parts

- **Wall** (`Opening.astro`, `pulse.js`): real Arspulse posts and thumbnails in fine pixels, clear enough to recognise and read. At rest it is eight close navies; the pointer brings the real colours back in a trail that fades in four hard steps. A click or tap sends one heartbeat across it, as does the first load. It breaks up into loose cells before it reaches the headline. The headlines in it can be read, so choose posts that suit a brand (`wide` and `tall` in `scripts/pixel-assets.py`).
- **Pulse line** (`[data-pulse]`): drawn on a canvas in 4px cells. The heartbeat runs to the pointer and grows as it gets closer. The line sags under Jazpy and springs back when he leaves. It opens and closes the page.
- **Jazpy** (`[data-jazpy]`): a 56-cell sprite of the brand's own art. He falls onto the line, hops off when the page scrolls, follows at half size down an empty lane on the right (`--lane`; bottom right on phones), and lands on the last line. His pose follows the section: gamepad, news mic, product boxes, camera, keyboard.
- **Headings** (`.section .hook`): scrolling runs the heartbeat through the letters, and they settle when the page stops. Near the pointer they lift. Lifted letters swap colour. Screen readers get the whole sentence, not the letters.
- **Fields** (`.field`): behind each section the pointer leaves blue pixels and Jazpy drops yellow crumbs as he runs. Always behind the content, faint enough to read over.
- **Segment Jazpys** drop onto their line one after another as they scroll in; the middle insight column drifts at its own speed; Jazpy jumps when a format is picked. Body text, form and buttons never move.
- **Pixel frame** (`.pix`): four hard shadows that leave the corners open. Nothing is clipped, so focus rings survive.
- **Pixel edge** (`.section--light`): the light section breaks into single pixels at the top and bottom.
- **Names list** (`Collabs.astro`): the name under the pointer or focus lights up with a yellow square and shows its picture. On phones every row has its own small picture.
- **Choice** (`Enquiry.astro`): native radios, one choice only, written into the email by `pick.js`.
- **World** (`World.astro`): the banner's grid, light and hexagons behind everything, unchanged from the last version.

## Motion

Scrolling is always native. `pulse.js` runs one loop that sleeps when nothing moves. With reduced motion the lines are drawn once, Jazpy stays on the first line, and nothing follows. Scroll-driven CSS is written as longhands inside `@supports (animation-timeline: …)`, because the minifier breaks the shorthand. Keyframe names carry their component's name.
