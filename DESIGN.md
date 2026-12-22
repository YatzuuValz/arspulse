---
name: Arspulse Portfolio
description: Private partner portfolio for Arspulse, the Indonesian games, film, tech and pop-culture media brand
colors:
  ink: "#06122b"
  navy: "#10316b"
  blue: "#0b409c"
  yellow: "#fdbe34"
  yellow-press: "#e9ab1c"
  white: "#f2f7ff"
  text-soft: "#33456b"
  text-quiet: "#52648c"
typography:
  display: { fontFamily: "Jersey 10", fontSize: "min(clamp(4.25rem, 1.6rem + 9.2vw, 10.5rem), 17svh)", lineHeight: 0.8 }
  headline: { fontFamily: "Jersey 10", fontSize: "clamp(4rem, 2.4rem + 6.6vw, 8.5rem)", lineHeight: 0.8 }
  title: { fontFamily: "Jersey 10", fontSize: "clamp(1.75rem, 1.5rem + 1vw, 2.375rem)", lineHeight: 1 }
  control: { fontFamily: "Jersey 10", fontSize: "1.5rem", lineHeight: 1 }
  body: { fontFamily: "Schibsted Grotesk", fontSize: "1rem", lineHeight: 1.55 }
---

# Design System: Arspulse Portfolio

## Overview

**The idea: the logo's heartbeat line, with Jazpy sitting on it, on a plain ground.**

Bang Agil and raissa's second revision (22 December 2026): only the lettering is pixel. The background follows kenyzachelin.com (plain light ground, one thin line, one character, lots of space); the pixel font follows jalovectadeas.cz. Nothing moves that is not the pulse or Jazpy. The opening has no pictures behind it (Yahya, 22 December 2026) and is only as tall as it needs to be.

It replaces the full pixel version (pixel wall, sprite Jazpy, dithered edges), and before that "The Lit Broadcast".

## Rules

- **Pixels are for type only.** Lines, corners, art, trails and edges are smooth. No sprites, no stepped corners, no `steps()`.
- **Pixel type for headings, labels and buttons; Schibsted Grotesk for reading.** Never set a paragraph in Jersey 10. **The "Pilih formatnya" section is set in Schibsted only**, by the owner's request; its sign-off line keeps the pixel font.
- **Flat grounds from the palette**: white `#f2f7ff` by default (never `#fff`), navy `#10316b` for `.on-dark`. No gradients, grids or glows behind content.
- **Yellow** marks the hook phrase, the chosen thing and the heartbeat on navy, and the main button. On white the accent is blue, because yellow is unreadable there. Use `--accent`, which swaps by ground.
- **A headline is a plain part and one hook** (`<em>`). Sentence case.
- **Corners** are 16px on cards, 12px on buttons and small pictures. No shadows.
- **Numbers and names must be traceable** to a screenshot, a post or a highlight.
- **No inline styles or scripts** (the CSP forbids them). Scripts live in `public/js/` and set values through `element.style`.

## The parts

- **Pulse line** (`[data-pulse]`): a thin line with one heavier heartbeat, which runs to the pointer and grows as it gets closer. The line sags under Jazpy and springs back when he leaves. It opens and closes the page.
- **Edge** (`[data-edge]`): where the ground changes colour, the border carries one heartbeat across the screen as you scroll.
- **Jazpy** (`[data-jazpy]`): the brand's own art, never redrawn. He falls onto the line, hops off when the page scrolls, follows at half size down an empty lane on the right (`--lane`; bottom right on phones), and lands on the last line. His pose follows the section: gamepad, news mic, product boxes, camera, keyboard.
- **Trails** (`.trails`): one canvas between the grounds and the content. The pointer draws a thin heartbeat, Jazpy leaves yellow paw prints (in the page margin on phones), a click leaves a ring.
- **Headings** (`.section .hook`): scrolling runs the heartbeat through the letters, and they settle when the page stops. Near the pointer they lift. Lifted letters swap colour. Screen readers get the whole sentence, not the letters.
- **Segment Jazpys** drop onto their line one after another as they scroll in; the middle insight column drifts at its own speed; Jazpy jumps when a format is picked. Body text, form and buttons never move.
- **Names list** (`Collabs.astro`): the name under the pointer or focus lights up with a yellow dot and shows its picture. On phones every row has its own small picture.
- **Choice** (`Enquiry.astro`): native radios, one choice only, written into the email by `pick.js`.

## Motion

Scrolling is always native. `pulse.js` runs one loop that sleeps when nothing moves. With reduced motion the lines are drawn once, Jazpy stays on the first line, and nothing follows. Scroll-driven CSS is written as longhands inside `@supports (animation-timeline: …)`, because the minifier breaks the shorthand. Keyframe names carry their component's name.
