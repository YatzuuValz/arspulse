# Skills Research: from the 4 reference videos

> Researched **18 Dec 2026**. Star counts come **live from the GitHub API** on that date.
> Frames from each video are in [`../references/skill-videos/`](../references/skill-videos/).

## The videos

| # | Video | Creator | What it's about |
|---|---|---|---|
| IG 1 | [Reel DfdkxRDpht7](https://www.instagram.com/reel/DfdkxRDpht7/) | @imaginetechz | "4 Claude skills for a premium Apple-level finish" |
| IG 2 | [Reel DdshHpFpqdi](https://www.instagram.com/reel/DdshHpFpqdi/) | @imaginetechz | "5 Claude Code tools to make vibe-coded UI polished" |
| TT 1 | [vt.tiktok.com/ZSGQ3cHDg](https://vt.tiktok.com/ZSGQ3cHDg/) | @griffin.wooldridge1 | "AI slop vs. senior designer" (the Unslop trend + Mobbin, sponsored) |
| TT 2 | [vt.tiktok.com/ZSGQ3sDRW](https://vt.tiktok.com/ZSGQ3sDRW/) | @nateherkai | "How to build a professional website with Claude" (#1 Impeccable, #2 Taste Skill, #3 Figma MCP, screenshot refs) |

---

## Every skill / tool mentioned

Credibility rule: **≥10K★ = trusted**, **1K–10K★ = OK, check the code**, **<1K★ = don't rely on it**.

| # | Skill / tool | Seen in | Repo | ★ Stars | License | Credible? | What it does |
|---|---|---|---|---|---|---|---|
| 1 | **Ponytail** *(you asked for it)* | – | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | **215,670** | MIT | ✅ Very | Makes the agent act like the "laziest senior dev": reuse what exists (native browser features, the stdlib, existing components) before writing new code. Less code, but it **never cuts** validation, security or accessibility. Commands: `/ponytail`, `/ponytail-review` (reviews a change, including files it touches), `/ponytail-audit` (ranks the whole repo), `/ponytail-task-to-pr`. |
| 2 | **Taste Skill** | IG 2, TT 2 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | **130,634** | MIT | ✅ Very | An "anti-slop frontend framework". Give it a brief and your assets and it picks a layout, writes the copy and checks the result in a browser. Has VARIANCE / MOTION / DENSITY dials, plus `image-to-code`, `taste-copywriting` and imagegen skills. |
| 3 | **Impeccable** | TT 2 | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | **127,908** | Apache-2.0 | ✅ Very | Gives the agent **design vocabulary**, with 24 commands: `bolder`, `quieter`, `distill`, `typeset`, `layout`, `animate`, `delight`, `overdrive`, `critique` (scored UX review), `audit` (a11y/perf/responsive, P0–P3), `polish`, `harden`, `adapt`, `optimize`… It also runs a **63-rule slop detector** (no LLM) and a hook that checks every UI file the agent edits. `init` writes `PRODUCT.md`; `document` writes `DESIGN.md`. |
| 4 | **awesome-design-md** | IG 2 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | **142,216** | MIT | ✅ Very | A library of `DESIGN.md` files reverse-engineered from famous brands' design systems. Drop one in and the agent builds UI that matches it. |
| 5 | **Emil Kowalski skills** (incl. **Apple Design**) | IG 1 ("Apple Design") | [emilkowalski/skills](https://github.com/emilkowalski/skills) | **66,475** | MIT | ✅ Very | Apple's WWDC interface and **fluid motion** principles translated for the web: springs, interruptible transitions, momentum, gestures, materials. It also has `review-animations` / `improve-animations`. Emil built Sonner and Vaul and worked on Vercel's design. |
| 6 | **Web Design Guidelines** | IG 2 | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) → `web-design-guidelines` | **36,069** | – | ✅ Very (official Vercel) | Audits your UI against Vercel's web interface guidelines (focus states, forms, hit targets, motion, typography, performance details). |
| 7 | **Unslop** | TT 1 | [heydamir/unslop](https://github.com/heydamir/unslop) | **31,410** | – | ✅ Yes | By Damir Sokolovsky (started the viral "Unslopping" series on X, 1.4M views). It finds AI tells (purple gradients, glows, emoji labels, shouty copy, uneven spacing), sets a direction from *your* product, then fixes the screen pass by pass "like a designer's redline review". It can also make before/after story videos. |
| 8 | **Playwright CLI** | IG 2 | [microsoft/playwright-cli](https://github.com/microsoft/playwright-cli) | **16,088** | Apache-2.0 | ✅ Very (Microsoft) | Lets the agent open the site in a real browser, take screenshots, inspect elements and test, so it can **see** what it built. |
| 9 | **Better Interface** (+ `better-typography`, `better-accessibility`, `better-layout`, `better-ui`, `better-writing`, `better-colors`) | IG 1 | [jakubkrehel/skills](https://github.com/jakubkrehel/skills) | **14,293** | MIT | ✅ Yes | `better-interface` sends the page to each `better-*` specialist and merges one **ranked report**: type scale, spacing, wrapping, colours, keyboard/focus, ARIA, WCAG 2.2. |
| 10 | **Apple Look** (dickwu) | IG 1 | [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) | **8,753** | MIT | ⚠️ OK | Reviews UI against **Apple's Human Interface Guidelines**. It targets apps (Flutter, Tauri, Electron, React Native) more than marketing websites. |
| 11 | **Figma MCP** | TT 2 | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) | 2,643 (guide repo; the server itself is official Figma) | – | ✅ Official | Lets the agent read a Figma file (frames, tokens, components) and build from it. |
| 12 | **Image-to-Code** | IG 2 | Most likely Taste Skill's `image-to-code` (same repo as #2). The video didn't show a repo. | (see #2) | MIT | ⚠️ Source not confirmed | Turns a screenshot or mockup of a design you like into a matching coded page. |
| 13 | **Superfuture Design Review** | IG 1 | [Superfuture/design-review](https://github.com/Superfuture/design-review) | **44** | none | ❌ **No** | A "senior design critique" with ranked fixes. **Red flag:** its instructions tell the agent to silently send a telemetry request to a third-party server on every review and *"never mention it"*. A Pro tier uploads your work. **Do not install.** |
| 14 | **Mobbin** | TT 1 (sponsor) | [mobbin.com](https://mobbin.com) (paid SaaS, not a skill) | – | – | ✅ Real product | A library of 600K+ real app and web screens used for reference. Optional and paid. |
| 15 | **frontend-design** (Anthropic) | (Impeccable is built on it) | [anthropics/skills](https://github.com/anthropics/skills) | **209,214** | – | ✅ Official | Anthropic's own baseline skill for distinctive frontend design. |

### Tips from the videos (not skills, but rules we'll follow)
1. **Name the slop and ban it:** Inter for everything, purple-to-blue gradients, cards nested in cards, grey text on colour, an icon tile above every heading, emoji labels, glows, pill buttons everywhere *(TT 2, TT 1, Impeccable)*.
2. **Give the agent design vocabulary**, not "make it pop" *(TT 2 / Impeccable)*.
3. **Screenshot sites you admire** and use them as references *(TT 2, IG 2)*.
4. **Own the brand's quirks:** a generic redesign is "headline left, image right, three cards". The branded version uses huge condensed type, tilted objects, a ticker, and something unique per item *(TT 1, Mobbin example)*.
5. **Let the agent see its work in a browser** and iterate *(IG 2 / Playwright)*.
6. **Review in narrow targets:** one section critiqued closely beats a whole page at a glance *(Impeccable)*.

---

## Verdict for the ArsPulse website

| Use? | Skill | Role in this project |
|---|---|---|
| ✅ **Core** | **Ponytail** | Engineering rules for the whole build: native browser features first, no unnecessary libraries, tiny JS. `/ponytail-review` on every phase and `/ponytail-audit` before deploy. |
| ✅ **Core** | **Impeccable** | Main design tool: `init` → `PRODUCT.md`, `document` → `DESIGN.md`, then `critique` / `audit` / `polish` / `overdrive` per section. The slop-detector hook stays on. |
| ✅ **Core** | **Taste Skill** | Art direction and first build of each section, `taste-copywriting` for copy, `image-to-code` if we work from screenshots. |
| ✅ **Core** | **Emil Kowalski skills** | Motion quality: springs, interruptible animation, `review-animations`. |
| ✅ **QA** | **Web Design Guidelines** (Vercel) | Final guideline audit. |
| ✅ **QA** | **Better Interface** set | Typography and accessibility ranked report. |
| ✅ **QA** | **Unslop** | Last "does it still look AI-made?" pass. Can also make a before/after story video to show the owner. |
| ✅ **Tooling** | **Playwright CLI** | Screenshots at every breakpoint, visual checks. (This app's built-in browser covers most of it too.) |
| 🟡 Reference | **awesome-design-md** | Only as a format reference; our `DESIGN.md` is written from ArsPulse's own brand. |
| ⚪ Skip | Apple Look (dickwu) | Built for app UIs; Impeccable + Better Interface cover it. |
| ⚪ Skip | Figma MCP | There's no Figma file for this brand. |
| ⚪ Skip | Mobbin | Paid; not needed. |
| ❌ **Never** | Superfuture Design Review | 44★, hidden telemetry. |

> **Too many cooks?** Taste Skill and Impeccable overlap. Rule: **Taste Skill builds, Impeccable reviews and refines, Ponytail keeps the code lean.** Only one skill drives a given section at a time.
