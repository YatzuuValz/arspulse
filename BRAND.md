# ArsPulse: Brand Study

> Source of truth for the ArsPulse portfolio website. Researched on **18 Dec 2026** from the public Instagram, YouTube and TikTok pages.
> Screenshots are in [`references/`](references/). Numbers are a snapshot from that date and will change.

---

## 1. What ArsPulse is

| | |
|---|---|
| **Name** | **Arspulse** (written "Arspulse" on every profile; the user calls it "ArsPulse") |
| **Type** | Indonesian **entertainment media / creator brand**, not a company site. A news page plus a content channel. |
| **Tagline (bio)** | *Your daily entertainment update* 🎮🍿🦊 |
| **Slogan** | **"Follow the fox, feel the pulse"** (from the YouTube About section) |
| **Beats** | **Games • Movies • Tech • Pop Culture** |
| **Mascot** | **Jazpy the fox** 🦊 (TikTok bio: *"Guided by Jazpy the fox"*) |
| **Language** | Bahasa Indonesia, casual Jakarta slang (*gue, kalian, nggak, doang, bikin, ngaret, zonk, bucin*) |
| **Country** | Indonesia (YouTube region) |
| **Started** | YouTube channel joined **28 Jul 2026**, so the brand is about 5 months old |
| **Business contact** | "Dm for business inquiries 📩" (Instagram DM). No email or website is listed anywhere. |

---

## 2. Where it exists (platform audit)

| Platform | Handle | Status | Snapshot (18 Dec 2026) |
|---|---|---|---|
| **Instagram** | [@arspulse_id](https://www.instagram.com/arspulse_id/) | ✅ Main hub | 994 followers · 25 following |
| **TikTok** | [@arspulse_id](https://www.tiktok.com/@arspulse_id) | ✅ Active, best reach | 221 followers · **62.5K likes**. Top videos: **530.9K** and **193K** views |
| **YouTube** | [@arspulse_id](https://www.youtube.com/@arspulse_id) | ✅ Active | 27 subscribers · **153 videos** · 14,235 total views |
| **Discord** | "Arspulse Indonesia" | ⚠️ Exists (its icon and name are in every post footer), but **no public invite link was found** | – |
| **X / Twitter** | `@arspulse_id`, `@arspulse` | ❌ Not found (both return "This account doesn't exist") | – |
| **Threads** | `@arspulse_id` | ❓ Couldn't check: Threads requires a login | – |
| **Facebook** | `/arspulse_id` | ❌ Not found / not public | – |
| **Web search** | "Arspulse" | ❌ No website, press or articles indexed | – |

⚠️ **TikTok `@arspulse` (no `_id`) is NOT them.** It's an unrelated Russian-language account with 92.9K followers. Never link to it.

**The handle is `arspulse_id` on every platform.** The post footer only shows TikTok, Instagram and YouTube icons plus the Discord name, which suggests those four are the official channels.

---

## 3. Logo

Files: `references/instagram/03-logo-full.jpg`, `02-logo-profile-ring.png`

- **Mark:** a **white ECG / heartbeat line** (the "pulse") that runs from the left, spikes up and down, then flattens into a **white fox silhouette** sitting on the line. The fox faces right, with pointed ears, a sleek head and a curled tail sweeping right. The line is the ground the fox rests on.
- **Meaning:** *pulse* (heartbeat = what's trending now) + *fox* (Jazpy, clever and quick). It matches the slogan "Follow the fox, feel the pulse."
- **Container:** a square or circle filled with a **deep blue gradient**, brighter royal blue at the top-left / bottom-left fading to dark navy at the right.
- **Colour:** single colour, white (#ECF2F9-ish) on blue. No wordmark: the name "Arspulse" never appears inside the logo.
- **Small-size use:** in posts the logo sits in a small **navy circle at the bottom of a yellow "bookmark" tab** that hangs from the top-left edge (see §6).
- ⚠️ The only source is a 150×150 profile picture. **Ask the owner for the original vector (SVG/AI) logo** before building.

---

## 4. Mascot: Jazpy the fox 🦊

File: `references/instagram/04-highlights-mascot-icons.png`

- A **chibi / kawaii cartoon fox**: orange-yellow fur, white muzzle and chest, big shiny eyes, pink blush cheeks, white-tipped bushy tail, thick dark outline (sticker style).
- He's in **almost every post**: peeking from behind a character, sitting on a bridge, popping in from the edge. He is the brand's signature "easter egg".
- **Poses used as category icons** (Instagram Highlights):
  | Highlight | Jazpy pose |
  |---|---|
  | Pulse Game | holding a game controller |
  | Pulse Meme | clown wig and red nose |
  | Pulse News | holding a microphone (reporter) |
  | Pulse Tech | gaming headset at a keyboard |
  | Pulse Stream | at a streaming desk with monitors |
  | Pulse Sale | (no fox; red "FREE" starburst badge) |
- Fans recognise him: one TikTok is about finding a fox in the game *Petit Planet* that looks like Jazpy.
- 👉 Jazpy is the brand's strongest asset and should be the **personality of the website** (hero, loaders, empty states, section dividers, 404 page).

---

## 5. Colour palette

Hex values were **sampled from the full-size 1440×1800 post** and the logo, then rounded.

| Role | Hex | Where it's used |
|---|---|---|
| **Pulse Navy** (primary background) | `#10316C` (range `#0E3369`–`#103070`) | Bottom panel of every post, thumbnails |
| **Deep Navy** (dark gradient end) | `#042453` / `#052868` | Logo gradient (right side), shadows |
| **Royal Blue** (light gradient end) | `#05367A` / `#042F74` | Logo gradient (left side) |
| **Fox Yellow** (accent) | `#FDBF30` (≈ `#FFC030`) | Headline key words, bookmark tab, label pill outline, Discord/footer text |
| **Ice White** (text) | `#F0F8FF` | Main headline text, logo mark |
| Jazpy Orange | ~`#F5A623` *(estimated)* | Mascot fur only |
| Alert Red | ~`#E02424` *(estimated)* | "FREE" badge, Rotten Tomatoes icons |

**How the colours work together:**
- Navy is the canvas and yellow is the highlight. It's **two colours plus white**: very disciplined.
- Yellow marks the **most clickable words** in a headline, and the rest stays white.
- The photo at the top **fades into navy** with a smooth vertical gradient (photo → transparent → solid navy).
- It's a dark theme by default, and it matches the Instagram/YouTube dark UIs it's viewed in.

---

## 6. Post template anatomy (house style)

Files: `references/instagram/08-post-template-full.jpg`, `09-post-headline-and-footer.png`, `10-post-logo-tab.png`

Format: **4:5 portrait (1440×1800)** for feed posts and carousels, **9:16** for Reels/TikTok.

```
┌──────────────────────────────┐
│▐█▌ ← yellow bookmark tab      │  top-left, hangs from the top edge,
│▐◉▌   with the navy logo circle │  rounded bottom
│                               │
│   KEY ART / MOVIE STILL /     │  top ~55–60%: full-bleed image
│   GAME SCREENSHOT     🦊      │  + Jazpy sticker placed into the scene
│                               │
│░░░░░░ gradient fade ░░░░░░░░░│
│ (PULSE NEWS)  ← pill label    │  small caps, yellow outline, navy fill
│ KREATOR YOUR NAME             │  ← YELLOW words (the hook)
│ COMEBACK, FILM BARU           │  ← WHITE words
│ WINDOW BETWEEN US             │  ALL CAPS, heavy, 4 lines max,
│ TAYANG 2027!                  │  ends with "!"
│ ♪◎▶ arspulse_id | 🎮 Arspulse Indonesia │  ← tiny footer: TikTok/IG/YT icons
│                               │     + handle, divider, Discord + server
│     (solid navy)              │
└──────────────────────────────┘
```

Rules seen across posts:
1. **Category pill** above the headline: `PULSE NEWS`, `PULSE CLIP`, `PULSE TIPS`, `PULSE REVIEW` …
2. **Headline:** ALL CAPS, ultra-bold, left-aligned, tight leading. Usually the **first phrase is yellow**, the rest white (sometimes a yellow phrase in the middle).
3. **Footer:** social icons + `arspulse_id` | Discord icon + `Arspulse Indonesia`, always yellow/white and very small.
4. **Jazpy** appears in the image area, interacting with the scene.
5. **Logo tab** sits top-left. Reels that are raw gameplay clips sometimes skip the template.
6. **Data posts** (e.g. Avengers Rotten Tomatoes scores) use giant white numbers with a yellow `%` and stacked horizontal bands.
7. **Reaction / stream clips (9:16):** navy top band, **circular face-cam** with a yellow ring, a yellow divider line, gameplay below, and caption text at the bottom.

YouTube thumbnails use the same system: navy bottom, white + yellow ALL CAPS text, the yellow logo tab and Jazpy peeking in.

---

## 7. Typography

- **Headlines:** a heavy **geometric sans in ALL CAPS** (Black/ExtraBold weight). It looks like **Poppins Black / ExtraBold or Montserrat Black**. ⚠️ *Not confirmed: ask the owner which font they use in Canva/Photoshop.*
- **Labels / pill:** same family, small caps, wide tracking.
- **Captions (social copy):** written as ALL CAPS hook + emoji on the first line, then sentence case.
- **Web suggestion (to confirm later):** a heavy geometric sans for display text and a clean sans (e.g. Inter / Plus Jakarta Sans) for body text.

---

## 8. Voice & tone

- **Hype-y, friendly, gossipy, Indonesian-casual.** It sounds like a gamer friend telling you the news.
- Hooks use **shock or excitement words:** *HANCUR!, AWAS!, AKHIRNYA, DITUNGGU SEJAK 2012, NGARET SEJAK 2020, COMEBACK*.
- Every caption **ends with a question to the audience:** *"Film Shinkai mana yang paling bikin kalian nangis? Komen di bawah 👇"*, *"makin realistis, atau malah bikin ribet?"*
- Emoji at the end of the headline line: 🌕🎬 🚨📱 💀🍅 🚀🎮.
- **Caption structure:** HOOK IN CAPS + emoji → 2–3 short fact sentences → CTA question → hashtags.
- **Hashtag pattern:** `#Arspulse #Pulse<Category> #<Topic> #<Topic>` (e.g. `#Arspulse #PulseNews #GTA6 #GamingIndonesia`).
- Personal / let's-play content uses first person (*"gue"*, *"aku"*) and emotional titles (*"Severian beneran mainin hati gue…"*).

---

## 9. Content pillars (the "Pulse" series)

Everything is branded **Pulse + [category]**:

| Series | What it is | Example |
|---|---|---|
| **Pulse News** | Breaking entertainment / gaming news cards | "AWAS! GTA 6 punya 35 jenis kejahatan" |
| **Pulse Clip** | Short gameplay moments from their own streams | "Dipanggil bos buat misi, ternyata cuma disuruh cuci kapal doang!" |
| **Pulse Tips** | Game tips / gacha moments | "Gacha rambut putih buat ending" |
| **Pulse Review** | Product / gear reviews | Tenjin AO Kunai deskmat review |
| **Pulse Weekly** | Weekly news roundup video | "VALORANT bakal dibatasi? GTA 6 siap 60 FPS?" |
| **Pulse Game** | Gaming content (Highlight) | – |
| **Pulse Meme** | Memes (Highlight) | – |
| **Pulse Sale** | Game deals / freebies (Highlight) | – |
| **Pulse Tech** | Tech news (Highlight) | Apple's 4 AI devices in 2027 |
| **Pulse Stream** | Live streams (Highlight / YouTube Live) | – |

**Long-form YouTube series:**
- **GTA 6 Indonesia #1–#5** (40–56 min let's-play episodes)
- **PETIT PLANET – First Impression** (1h41m)
- Genshin Impact, Zenless Zone Zero, Wuthering Waves gacha videos
- Opinion / essay videos (*"Avengers: Doomsday vs Endgame – Kenapa Hype Marvel Nggak Kayak Dulu?"*, 4.2K views)
- One Piece card-game box openings (*"Brewek One Piece OP-17"*, 1.3K views)

**Topics covered:** GTA 6, Marvel/MCU, anime (Demon Slayer, Makoto Shinkai), Nintendo (Metroid), Star Citizen / Squadron 42, gacha games (Genshin, ZZZ, Wuthering Waves, Petit Planet), Tekken, Valorant, Apple, K-pop crossovers (BTS ARMY).

---

## 10. People & collaborators

- **Minjas**: the on-camera host/streamer, named in captions (*"Minjas nemu karakter rubah…"*, *"Minjas nekat gacha…"*). ⚠️ Confirm with the owner how they want the host(s) credited.
- **YouTube collabs:** **Juggy** (Tekken 6, GTA 6 GOTY video), **Falkro** (One Piece OP-17).
- **Instagram collab:** **raissa** (@raraiss_), [shared Reel, 16 Dec 2026](https://www.instagram.com/raraiss_/reel/DhBDg3ExsqU/). ⚠️ Her bio says "co-founder @arspulse_id": ask the owner whether she belongs under collaborations.

## 11. Partners / brand work ("ft" highlights)

The Instagram Highlights prefixed **"ft"** look like **featured events or partnerships**, which is good portfolio material:

| Highlight | Likely meaning *(to confirm)* |
|---|---|
| **ft 6AM China** | Event coverage / collab with "6AM" (China edition) |
| **ft ICP** | **Indonesia Card Party** (logo shows playing cards; fits the One Piece TCG content) |
| **ft 6am Japan** | Same "6AM" partner, Japan edition |
| **ft OCX** | Brand "OCX" (blue wordmark logo) |

⚠️ **Ask the owner** what each partnership was (paid campaign? event coverage?) and whether they can be shown as client logos.

---

## 12. Proof points / numbers for the site

| Metric | Value |
|---|---|
| Top TikTok | **530.9K views** (Joe Taslim rumoured for Mister Negative in Spider-Man 5) |
| 2nd TikTok | **193K views** (Indonesian netizens criticise the Avengers trailer) |
| TikTok total likes | **62.5K** |
| YouTube videos published | **153** in ~5 months |
| YouTube total views | **14,235** |
| Best YouTube video | 4.2K views (Doomsday vs Endgame essay) |
| Instagram followers | 994 |
| Posting rhythm | Several posts **per day** (3+ posts on 16–17 Dec) |

> Tip for the site: lead with **reach and output** (530K-view TikTok, 150+ videos, posting every day), not follower counts, which are still small.

---

## 13. What goes on the website (content plan, no design yet)

A **media-kit style portfolio**: who ArsPulse is, what they make, proof that it works, and how to work with them.

1. **Navigation**: logo mark + "Arspulse", links (About · Content · Series · Partners · Contact), social icons.
2. **Hero**: logo / Jazpy, slogan **"Follow the fox, feel the pulse"**, sub-line "Your daily entertainment update: Games • Movies • Tech • Pop Culture", CTAs: *Work with us* / *Watch on YouTube*. Optional heartbeat-line animation running into the fox.
3. **About**: an Indonesian entertainment media brand, its mission, Bahasa Indonesia casual voice, started in 2026.
4. **Meet Jazpy**: the mascot, his poses, "Guided by Jazpy the fox".
5. **Content pillars / Pulse series**: cards for News, Clip, Tips, Review, Weekly, Game, Meme, Sale, Tech, Stream (each with its Jazpy icon).
6. **Featured work**: best posts and videos (530.9K TikTok, 193K TikTok, Doomsday vs Endgame, GTA 6 Indonesia series, Petit Planet first impression), as a grid of post cards in the house template.
7. **Numbers / reach**: stat counters from §12.
8. **Platforms**: Instagram, TikTok, YouTube, Discord (Arspulse Indonesia) with handles and follow buttons.
9. **Partners & collaborations**: 6AM (China/Japan), ICP / Indonesia Card Party, OCX; creators Juggy, Falkro, raissa.
10. **Services / Work with us** *(confirm offering)*: sponsored posts, game/product reviews, event coverage, stream collabs, giveaways ("Pulse Sale").
11. **Team / host**: Minjas and whoever runs ArsPulse *(confirm)*.
12. **Contact**: "DM for business inquiries" + business email (**needs one**) + media-kit download (optional).
13. **Footer**: logo, slogan, socials, © Arspulse.

**Language:** probably **Bahasa Indonesia first** (the audience), with an optional English toggle for brand partners. *Confirm.*

---

## 14. Open questions for the owner

1. Original **logo files** (SVG/PNG, high-res) and the **Jazpy mascot** artwork set.
2. Exact **font name(s)** used in posts.
3. Is there a **Discord invite link**? A **Threads** account? Any plans for X?
4. A **business email** to show on the site.
5. Details of the **"ft" partnerships** (6AM China/Japan, ICP, OCX): can they be shown as clients?
6. Who's on the **team** (Minjas = host?) and how should people be credited?
7. **Language** of the site: Indonesian, English, or both?
8. **Goal of the site**: get sponsors (media kit) or grow the audience (content hub)?
9. Custom **domain** (e.g. arspulse.id)?

---

## 15. Reference files

```
references/
├── instagram/
│   ├── 01-profile-header.jpg          profile, bio, highlights, first posts
│   ├── 02-logo-profile-ring.png       logo inside IG story ring
│   ├── 03-logo-full.jpg               logo enlarged (best logo reference)
│   ├── 04-highlights-mascot-icons.png Jazpy poses for each Pulse category
│   ├── 05-feed-grid-1.jpg             Pulse News template ×3
│   ├── 06-feed-grid-2.jpg             Pulse Clip + data post (Avengers scores)
│   ├── 07-feed-grid-3.jpg             stream clips, Pulse Tips, face-cam template
│   ├── 08-post-template-full.jpg      one full 4:5 post (master template)
│   ├── 09-post-headline-and-footer.png headline colours + footer close-up
│   └── 10-post-logo-tab.png           yellow bookmark tab + logo
├── youtube/
│   ├── 01-channel-header.jpg          channel header + thumbnail
│   └── 02-thumbnail-style.jpg         thumbnail style (white/yellow caps)
└── tiktok/
    └── 01-profile-and-grid.jpg        TikTok profile, pinned 530.9K / 193K videos
```

---

## Update 18 Dec 2026 (found while building the site)

- **Earlier name:** the 193K TikTok (22 Jul 2026) has the footer `@gamepulse_id | Game Pulse Indonesia`. The brand was called **Game Pulse** before it became Arspulse.
- **Another series:** **Pulse Cinema** (on the 530.9K Joe Taslim carousel). That makes 11 series in total: News, Cinema, Clip, Tips, Review, Weekly, Game, Meme, Sale, Tech, Stream.
- **Output:** on 17 Dec 2026 the TikTok account posted 6 times, at 10.02, 12.02, 15.05, 18.05, 20.02 and 22.08 WIB (dates decoded from the TikTok post IDs).
- **YouTube banner** (2560×1440, `assets-src/brand/youtube-banner-full.jpg`): a blue perspective grid, yellow hexagons, six Jazpy poses, and the line "GAMES - MOVIES - TECH - POP CULTURE".
- **TikTok bio:** "Your daily entertainment update 🎮 🍿 / Games • Movies • Tech • Pop Culture / Guided by Jazpy the fox 🦊".
- **Jazpy** is in 8 of the 9 posts used on the site. The best source is the 2160 px TikTok original (cut-out: `src/assets/jazpy/jazpy-clapper.png`).
- **Exact YouTube dates:** GTA 6 Indonesia #1 19 Nov, #2 22 Nov, #3 28 Nov, #4 29 Nov, #5 5 Dec 2026 (3 h 50 min in total).
