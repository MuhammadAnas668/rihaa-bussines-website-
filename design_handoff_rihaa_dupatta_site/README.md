# Handoff: Rihaa — Dupatta E-Commerce Website

## Overview

Rihaa is a luxury e-commerce brand selling handwoven dupattas (traditional Indian scarves). This design covers the full public marketing site / storefront homepage — a single long-scroll experience introducing the brand, showcasing collections, telling the craft story, and driving to the shop and Instagram.

The design leans hard on **motion and fluid scroll interactions** to communicate fabric elegance: a silk cursor trail, scroll-jacked horizontal model ribbon, bento-style craft grid with reveal animations, and a 3D-perspective product carousel.

## About the Design Files

The files in this bundle (`Rihaa Dupattas.html`, `styles.css`, `motion.js`, plus the `assets/` folder) are **design references created in HTML**. They are prototypes showing the intended look and behavior, **not production code to copy directly**.

The task for the developer is to **recreate these HTML designs in the target codebase's environment** — using its established framework (React, Next.js, Vue/Nuxt, Svelte, Astro, etc.), component library, styling approach (CSS-in-JS, Tailwind, CSS modules, etc.), and animation library (Framer Motion, GSAP, Motion One, etc.).

If no codebase environment exists yet, recommended stack:
- **Next.js (App Router)** with **React** for SSR + easy image optimization for the many product photos.
- **Tailwind CSS** for design tokens, or **CSS Modules** if a more curated system is preferred.
- **GSAP + ScrollTrigger** for the scroll-jacked horizontal ribbon and reveals. Lenis for smooth scrolling.
- **@react-three/fiber** is NOT needed — the "3D" carousel is pure CSS `transform-style: preserve-3d`.

## Fidelity

**High-fidelity (hifi).** Every value in this document — colors, typography, spacing, animation timings, easing curves — is final and should be implemented pixel-accurate. The developer should not re-interpret the aesthetic; only re-platform the implementation.

## Screens / Views

This is a single-page design. Sections top → bottom:

### 0. Global Chrome (present on all viewport states)

**Fixed navigation bar** (`.nav`)
- **Position:** `fixed; top:0; left:0; right:0; z-index:100`
- **Default state:** transparent background, `padding: 22px 40px`
- **Scrolled state** (`.nav.scrolled`, added when `window.scrollY > 40`):
  - `background: rgba(246,241,232,0.82)`, `backdrop-filter: blur(14px)`
  - `padding: 14px 40px`
  - `border-bottom: 1px solid rgba(31,26,20,0.08)`
  - Transition: `.4s cubic-bezier(.16,1,.3,1)` on all changed props
- **Layout:** `display:flex; justify-content:space-between; align-items:center`
- **Left — Brand mark:** `"Rihaa"` in Cormorant Garamond italic, 28px, weight 500, letter-spacing 0.04em, color `#1F1A14`, followed by a `<sup>` = `"·EST 2019"` in JetBrains Mono 9px, letter-spacing 0.2em, color `#B8935A`.
- **Center — Nav links:** `<ul>` with 40px gap. Items: `Collections`, `Craft`, `Atelier`, `Journal`, `Contact`. Each is `font-size:12px; letter-spacing:0.18em; text-transform:uppercase; font-weight:500; color:#1F1A14`. Underline is a `::after` 1px line, `transform: scaleX(0)` default, `scaleX(1)` on hover, transition `.4s cubic-bezier(.16,1,.3,1)`, origin left.
- **Right — Cart:** Text `"Cart"` + a 20px circular badge (`background: #B8935A; color: #FBF8F1`) with count `"2"` in JetBrains Mono 10px.

**Silk cursor + trail** (`.silk-cursor`, `.silk-trail`) — see Interactions section. Hidden on `max-width: 1024px` where native cursor is restored.

**Fabric wipe curtain** (`.wipe`) — a fixed full-viewport element that animates when scrolling into each section marked `data-wipe`. See Interactions.

---

### 1. Hero (`.hero`, `<header>`)

**Purpose:** First impression. Big brand statement + primary CTA.

**Layout:**
- `min-height: 100vh; padding: 140px 40px 80px`
- CSS grid: `grid-template-columns: 1.1fr 1fr; gap: 80px; align-items:center`
- `position: relative; overflow: hidden`
- On `max-width: 1024px`: collapses to single column, padding `120px 24px 60px`.

**Contents (left column — `.hero__content`):**
1. **Eyebrow** (`.hero__eyebrow`): `"Autumn Edit · MMXXVI"`
   - JetBrains Mono 11px, letter-spacing 0.28em, uppercase, color `#967244`
   - Preceded by 40px × 1px gold line (`::before`).
   - Margin-bottom 40px.
2. **Title** (`.hero__title`): `"Draped in stillness, [em]woven in time.[/em]"`
   - Cormorant Garamond weight 400, `font-size: clamp(56px, 8.5vw, 140px)`, `line-height: 0.95`, `letter-spacing: -0.02em`, color `#1F1A14`.
   - `<em>` block is italic, color `#967244`, displayed as block on its own line.
   - Each word is wrapped in `<span class="word"><span>…</span></span>` for the rise-in animation (see Interactions).
3. **Lede** (`.hero__lede`): 3-sentence paragraph, max-width 460px, 17px/1.65, color `#3A342A`. Fades up 0.9s delay 0.8s.
4. **CTA row** (`.hero__cta-row`): flex, gap 20px.
   - Primary button: `background:#1F1A14; color:#FBF8F1; padding:18px 32px; border-radius:999px; font-size:12px; letter-spacing:0.22em; uppercase; font-weight:600`. Text: `"Explore the Atelier →"`. Hover: `background:#967244; transform:translateY(-2px)`. Arrow inside translates 6px right on hover.
   - Ghost button: same typography, transparent background, no border, text `"Watch the loom ↗"`. Hover color `#967244`.

**Contents (right column — `.hero__visual`):**
- `aspect-ratio: 3/4; max-height: 82vh; position:relative`
- Frame contains `<img src="assets/hero.jpg">` (elegant woman waving a cream/gold dupatta), `object-fit:cover`.
- **Caption chip** (`.hero__caption`): absolute, bottom `-8px`, right `-12px`, on cream background, `padding: 18px 24px`, 1px `#1F1A14`/0.14 border. Text: `"Nº 001 · Banarasi silk, hand-loomed in Varanasi"` in JetBrains Mono 10px uppercase.

**Background decorative — Devanagari monogram** (`.hero__monogram`):
- Absolute, right `-6vw`, top `12%`
- Text `"रि"` (Devanagari for "Ri")
- Cormorant Garamond italic, `font-size: 32vw`, color `#E9DFCB`, opacity 0.5
- `z-index:0; pointer-events:none`
- Slides upward on scroll (parallax, see Interactions).

**Ticker bar** (`.hero__ticker`):
- Absolute bottom 30px, left/right 40px
- Three text items in flex, space-between:
  - `"Free shipping · India & abroad"`
  - `"Made to order · 14 days"`
  - `"Scroll to unfold ↓"`
- JetBrains Mono 10px, letter-spacing 0.28em, uppercase, color `#7A7367`
- Each preceded by a 6px gold dot (`::before`).

---

### 2. Horizontal Scroll Models Ribbon (`.models`, `#collections`, `data-wipe`)

**Purpose:** Showcase the 6 dupatta collections as a scroll-jacked horizontal ribbon — vertical page scroll translates the row of models sideways.

**Layout:**
- `.models__scroller` is a tall wrapper (height set by JS to `viewportHeight + horizontalTravel`; see Interactions).
- `.models__sticky` inside: `position:sticky; top:0; height:100vh; overflow:hidden; background:#F6F1E8`.
- Left/right edge vignettes (`::before`, `::after`): 14vw wide, `linear-gradient` from `#F6F1E8` at 20% to transparent, z-index 4, pointer-events none. These fade cards visually into the background near screen edges.

**Sticky chrome:**
- **Topbar** (`.models__topbar`): absolute, `top:40px; left:40px; right:40px`, CSS grid 3-column (auto / 1fr / auto), gap 40px, `border-bottom: 1px solid rgba(31,26,20,0.14); padding-bottom:20px; z-index:10`.
  - Left: `"(01) — Collections"` JetBrains Mono 11px uppercase, color `#967244`.
  - Center: `"A row of quiet [em]silhouettes.[/em]"` Cormorant Garamond 400, `font-size: clamp(28px, 3vw, 40px)`, text-align center. Em is italic gold `#967244`.
  - Right: `"Scroll →"` JetBrains Mono 11px uppercase. Arrow animates left↔right (`slide-x` keyframes, 1.6s infinite, translateX 0→8px→0, `cubic-bezier(.65,0,.35,1)`).

**The track** (`.models__track`):
- `position:absolute; top:0; left:0; height:100vh`
- `display:flex; align-items:center; gap:60px; padding:0 40px; padding-left:15vw`
- Translated horizontally by JS: `transform: translate3d(-progress * travel, 0, 0)`

**Each model card** (`.model-card`, 6 total):
- `flex: 0 0 auto; width: 34vw; max-width: 460px; height: 82vh; max-height: 820px`
- `position:relative; display:flex; flex-direction:column; align-items:center; justify-content:flex-end`
- Image is a **cutout-style portrait** placed via `object-fit: contain; object-position: bottom center`, so the model appears to "stand" on the cream background.
- `filter: drop-shadow(0 30px 40px rgba(31,26,20,0.12))` on the img.
- Hover: image `transform: scale(1.02)` over 1.2s.

**Detail box** (`.model-card__detail`) — at the head of each card:
- Absolute, `top:15%; left:-20px; width:220px`, `z-index:3`
- `background: #FBF8F1; border: 1px solid rgba(31,26,20,0.14); padding: 18px 20px`
- `box-shadow: 0 20px 40px -20px rgba(31,26,20,0.15)`
- CSS grid: `grid-template-columns: auto 1fr; grid-template-rows: auto auto; gap: 4px 14px`
- Top-left and bottom-right **gold corner accents** — 20px `border-top/left` and `border-bottom/right` in `#B8935A` via `::before` / `::after`.
- Content:
  - `"Nº 0X"` — JetBrains Mono 10px, letter-spacing 0.22em, color `#967244` (row 1 col 1)
  - Name + Origin block (row 1 col 2):
    - Name: Cormorant Garamond italic 22px, color `#1F1A14`
    - Origin: JetBrains Mono 9px uppercase letter-spacing 0.2em, color `#7A7367`
  - Price row (row 2 spans both cols): `border-top: 1px dashed; padding-top:10px; margin-top:8px; display:flex; justify-content:space-between`
    - Left is a `::before` literal `"PRICE"` — 9px muted
    - Right is the actual price — JetBrains Mono 11px

**Foot label** (`.model-card__foot`):
- Absolute, `bottom:12%; left:0; right:0; padding:12px 0; border-top: 1px solid #1F1A14`
- Flex space-between
- Left: label in Cormorant Garamond italic 28px
- Right: `"↗"` in JetBrains Mono 16px, color `#967244`

**The 6 cards (with exact copy):**

| # | Detail Name | Origin | Price | Foot label | Image |
|---|-------------|--------|-------|------------|-------|
| 01 | Banarasi | Varanasi · Silk & Zari | ₹ 48,000 | Banarasi | `model-banarasi.jpg` |
| 02 | Phulkari | Punjab · Floss silk | ₹ 32,000 | Phulkari | `model-phulkari.jpg` |
| 03 | Chikankari | Lucknow · Whitework | ₹ 24,600 | Chikankari | `model-chikankari.jpg` |
| 04 | Bandhani | Kutch · Resist-dye | ₹ 18,900 | Bandhani | `model-bandhani.jpg` |
| 05 | Chiffon | Mysuru · Feather-weave | ₹ 11,400 | Chiffon | `model-chiffon.jpg` |
| 06 | Net | Delhi · Gilded lace | ₹ 14,200 | Net | `model-net.jpg` |

**Progress bar** (`.models__progress`):
- Absolute bottom 40px, spans left:40px → right:40px, flex row gap 16px.
- `"01"` (data-current-model, updates as active card changes) — bar (1px, `#1F1A14`/0.14, max 400px, fills `scaleX(0→1)`) — `"06"` (total).

---

### 3. Info / Bento Craft Grid (`.info`, `#craft`, `data-wipe`)

**Purpose:** Editorial breakdown of the craft — fabrics, statistics, price guide, artisan credit. Bento-style asymmetric grid with reveal-on-scroll.

**Layout:**
- `background: #FBF8F1; padding: 140px 40px`
- Section head (see Section Header spec below).
- Grid (`.info__grid`): `display:grid; grid-template-columns: repeat(6, 1fr); grid-auto-rows: 160px; gap: 20px; max-width: 1500px; margin: 0 auto`

**Cards** — 8 total, mix of image cards and text cards:

Each card:
- `position:relative; overflow:hidden; background:#F6F1E8; border-radius:2px; padding:32px`
- `display:flex; flex-direction:column; justify-content:space-between`
- Reveal state: `opacity:0; transform:translateY(40px)`, transitions to `opacity:1; transform:translateY(0)` over 0.9s `cubic-bezier(.16,1,.3,1)` when `.in` class is added by IntersectionObserver (threshold 0.12, rootMargin `0px 0px -60px 0px`).

Image-variant cards (`.info-card--image`):
- `padding:0`
- Absolute-positioned `<img>` filling the card, `object-fit:cover`, hover `transform: scale(1.06)` over 1.4s.
- Overlay `<div class="info-card__overlay">` with `linear-gradient(to top, rgba(31,26,20,0.6) 0%, rgba(31,26,20,0) 55%)`, padding 28px, flex column, `justify-content:flex-end`, text color `#FBF8F1`.

**Grid area assignments** (using span classes):
| Class | grid-column | grid-row |
|-------|-------------|----------|
| `.i1` | span 2 | span 3 |
| `.i2` | span 2 | span 2 |
| `.i3` | span 2 | span 3 |
| `.i4` | span 2 | span 3 |
| `.i5` | span 2 | span 2 |
| `.i6` | span 2 | span 2 |
| `.i7` | span 4 | span 2 |
| `.i8` | span 2 | span 2 |

At `max-width: 1024px`: grid becomes `repeat(4, 1fr)` and all cards `span 2`. At `max-width: 640px`: `1fr` single column.

**The 8 cards (exact content):**

- **i1** (image, Banarasi):
  - Eyebrow: `"Fabric · 01"` (color `#D9C39A` on image cards)
  - Title: `"Banarasi [em]silk[/em]"` (32px Cormorant, em italic gold-soft `#D9C39A`)
  - Body: `"Handwoven on pit-looms in Varanasi. Pure mulberry silk with 24k gold-plated zari, each dupatta takes 21 days on a single loom."`
  - Image: `assets/fabric-banarasi.jpg`

- **i2** (stat):
  - Eyebrow: `"Loom Days"` (Mono 10px letter-spacing 0.24em uppercase, color `#967244`)
  - Big stat: `"21"` in Cormorant Garamond 72px, with `<sup>DAYS</sup>` (Mono 12px, color `#967244`, letter-spacing 0.16em).
  - Footer meta row: `"Per piece"` | `"Nº 001–006"` — Mono 10px uppercase muted `#7A7367`, `border-top: 1px solid #1F1A14/0.14; padding-top: 20px`.

- **i3** (image, Phulkari):
  - Eyebrow: `"Fabric · 02"`
  - Title: `"Phulkari [em]bloom[/em]"`
  - Body: `"Floss silk on khaddar cotton. Motifs carried through five generations of Punjabi women, each stitch counted from the reverse."`
  - Image: `assets/fabric-phulkari.jpg`

- **i4** (image, Chikankari):
  - Eyebrow: `"Fabric · 03"`
  - Title: `"Chikankari [em]whitework[/em]"`
  - Body: `"32 recognised stitches, one careful hand. Lucknow's inheritance of shadow-work and mukaish, done in daylight only."`
  - Image: `assets/fabric-chikankari.jpg`

- **i5** (care text):
  - Eyebrow: `"Care"`
  - Title: `"To keep it [em]living.[/em]"`
  - Body: `"Dry-clean only. Rest folded in muslin between wears. Never spray perfume directly onto the weave. Sunlight — briefly, sparingly. A well-kept Rihaa outlives its first owner."`

- **i6** (artisan text):
  - Eyebrow: `"Signed by"`
  - Title: `"Twenty-seven [em]hands.[/em]"`
  - Body: `"Each piece bears the initials of its weaver, embroiderer & finisher — stitched into the corner. Meet them in the Atelier."`
  - Meta: `"Master weavers · 12"` | `"Since 2019"`

- **i7** (wide price list):
  - Eyebrow: `"Price · A guide"`
  - `<ul class="info-card__price-list">` — Cormorant 20px, line-height 1.8
    - Each `<li>`: `display:flex; justify-content:space-between; border-bottom: 1px dashed; padding: 4px 0`
    - Left label in serif; right price in JetBrains Mono 13px letter-spacing 0.12em, color `#967244`
  - Items:
    - `Chiffon & Net` — `₹ 8,400 — 14,200`
    - `Chikankari & Bandhani` — `₹ 16,800 — 32,000`
    - `Phulkari` — `₹ 22,000 — 48,000`
    - `Banarasi silk` — `₹ 34,000 — 1,20,000`

- **i8** (small image, Net):
  - Eyebrow: `"Fabric · 06"`
  - Title: `"Net [em]& gilt[/em]"`
  - Image: `assets/fabric-net.jpg`

---

### 4. 3D Perspective Carousel (`.carousel`, `#shop`, `data-wipe`)

**Purpose:** The actual shop preview — 6 dupatta product cards arranged in a curved 3D perspective arc, one center-focused.

**Layout:**
- `background: #EFE6D6; padding: 140px 0 160px; overflow: hidden`
- Section head (padding `0 40px`).
- **Stage** (`.carousel__stage`): `position:relative; height:640px; margin-top:80px; perspective:1600px; perspective-origin:50% 50%`.
- **Track** (`.carousel__track`): `position:absolute; inset:0; transform-style:preserve-3d`.

**Each card** (`.carousel-card`, 6 total):
- `position:absolute; left:50%; top:50%; width:340px; height:480px; margin-left:-170px; margin-top:-240px`
- `transform-style:preserve-3d`
- `transition: transform 1s cubic-bezier(.16,1,.3,1), opacity 1s, filter 1s`
- Layout math (in JS `layout()`):
  - `RADIUS = 520` (spacing multiplier)
  - `ANGLE_STEP = 18` (deg between cards)
  - `Z_STEP = 100` (depth per offset)
  - For each card at index `i`, `offset = i - active`
    - `translate3d(offset * (RADIUS * 0.42), 0, -|offset| * Z_STEP) rotateY(-offset * 18deg) scale(active ? 1.05 : 0.92)`
    - `opacity: max(0, 1 - |offset| * 0.28)`
    - `zIndex: 100 - |offset|`
    - `filter: none` (active) or `saturate(0.85) brightness(0.92)` (non-active)

- **Inner** (`.carousel-card__inner`): `border-radius:2px; overflow:hidden; box-shadow: 0 30px 60px -20px rgba(31,26,20,0.3)`
- `<img>` fills, `object-fit:cover`
- **Info overlay** (`.carousel-card__info`): absolute bottom, gradient `linear-gradient(to top, rgba(31,26,20,0.85), transparent 70%)`, padding 24px, color `#FBF8F1`
  - Label: Cormorant italic 26px
  - Price: JetBrains Mono 11px letter-spacing 0.22em, color `#D9C39A`

**The 6 cards:**

| # | Label | Price | Image |
|---|-------|-------|-------|
| 1 | The Kashi | Banarasi · ₹ 48,000 | `model-banarasi.jpg` |
| 2 | The Bagh | Phulkari · ₹ 32,000 | `model-phulkari.jpg` |
| 3 | The Awadh | Chikankari · ₹ 24,600 | `model-chikankari.jpg` |
| 4 | The Kutch | Bandhani · ₹ 18,900 | `model-bandhani.jpg` |
| 5 | The Mysuru | Chiffon · ₹ 11,400 | `model-chiffon.jpg` |
| 6 | The Nazm | Net · ₹ 14,200 | `model-net.jpg` |

**Controls** (`.carousel__controls`, below stage, margin-top 60px, flex center, gap 32px):
- Prev button (`data-carousel-prev`): 56×56px circle, `border: 1px solid #1F1A14; background:transparent; color:#1F1A14; font-size:20px`. Content: `"←"`. Hover: `background:#1F1A14; color:#FBF8F1`, transition 0.4s.
- Counter: `"01 / 06"` in JetBrains Mono 11px letter-spacing 0.24em, color muted; active number `<b>` is `#1F1A14` weight 600.
- Next button: same as prev, content `"→"`.

**Auto-drift:** advance active card by +1 every 5500ms. Pause on `mouseenter` of the stage, resume on `mouseleave`. Also responds to keyboard `ArrowLeft` / `ArrowRight`. Clicking any card sets it as the active center card.

---

### 5. About / Atelier (`.about`, `#about`, `data-wipe`)

**Purpose:** Founder story + stats.

**Layout:**
- `background: #1F1A14; color: #FBF8F1; padding: 160px 40px; position:relative; overflow:hidden`
- Grid: `grid-template-columns: 1fr 1fr; gap: 100px; max-width:1500px; margin:0 auto; align-items:center`. Collapses to single column at 1024px.

**Left column — Image** (`.about__image`):
- `aspect-ratio: 4/3; overflow:hidden`
- `<img src="assets/artisan.jpg">` — hands weaving on a loom, `object-fit:cover`
- Gold gradient overlay via `::after`: `linear-gradient(135deg, rgba(184,147,90,0.15), transparent 50%)`
- Reveal-on-scroll (0 → 1 opacity, translateY 30px → 0, 1s transition).

**Right column — Text:**
- Eyebrow (`.about__eyebrow`): `"The atelier"` — Mono 11px letter-spacing 0.28em uppercase, color `#D9C39A`, prefixed by 40px × 1px gold line.
- Title (`.about__title`): `"We built Rihaa [em]slowly[/em], on purpose."` — Cormorant Garamond 400, `clamp(40px, 4.5vw, 68px)`, `line-height:1.05`, letter-spacing `-0.02em`, em italic `#D9C39A`.
- Body paragraphs (`.about__body`, 16px/1.75, color `rgba(251,248,241,0.75)`, max-width 52ch):
  1. `"Rihaa began in a small courtyard in Old Delhi in 2019, over conversations about what 'luxury' ought to mean. Not louder logos. Not faster factories. Just the quiet dignity of a piece of cloth made by someone who has been making it their whole life."`
  2. `"Today we work with twenty-seven artisans across four states — Varanasi, Lucknow, Bhuj, and a small clutch of villages in Punjab. Every dupatta is made to order, signed by its maker, and delivered folded into hand-block-printed muslin."`
- Signature (`.about__sign`): `"— Ananya & Zoya, founders"` — Cormorant italic 28px, color `#D9C39A`.

**Stats row** (`.about__stats`, margin-top 60px, padding-top 40px, `border-top: 1px solid rgba(251,248,241,0.15)`):
- Grid: `repeat(3, 1fr); gap:30px`
- Each `.about__stat` = column, `flex-direction:column; gap:6px`
  - Number: Cormorant 48px, color `#D9C39A`
  - Label: Mono 10px letter-spacing 0.22em uppercase, color `rgba(251,248,241,0.55)`
- Values:
  - `27` — `Artisans`
  - `04` — `Craft regions`
  - `1,240` — `Pieces to date`

---

### 6. Testimonials (`.testimonials`, `data-wipe`)

**Purpose:** Social proof, quiet quotes.

**Layout:**
- `background: #F6F1E8; padding: 140px 40px`
- Section head.
- Grid (`.testimonials__grid`): `repeat(3, 1fr); gap:40px; max-width:1500px; margin: 60px auto 0`. Single column at 1024px.

**Each testimonial** (`.testimonial`):
- `padding:40px; background:#FBF8F1; border: 1px solid rgba(31,26,20,0.08)`
- Reveal-on-scroll (opacity + translateY, 0.9s).
- **Quote mark** (`.testimonial__mark`): `"` (opening curly quote) in Cormorant italic 80px, line-height 0.5, color `#B8935A`, height 40px.
- **Quote** (`.testimonial__quote`): Cormorant 22px/1.45, color `#1F1A14`, margin `24px 0 40px`. Em spans are italic gold `#967244`.
- **By-line** (`.testimonial__by`): flex row gap 12px, `padding-top: 20px; border-top: 1px solid rgba(31,26,20,0.14)`.
  - Avatar: 40px circle, `background: #E9DFCB`, contains initial in Cormorant italic, color `#967244`.
  - Meta: column, name (13px weight 600) + location (Mono 10px letter-spacing 0.2em uppercase, color `#7A7367`).

**The 3 quotes:**

1. **Anjali M. · Mumbai · IN** (avatar `A`):
   `"The Banarasi arrived folded like a [em]letter[/em]. I opened it slowly. My grandmother's handloom returned to me in a stranger's hands."`
2. **Zara K. · London · UK** (avatar `Z`):
   `"I wore the Chikankari to my sister's mehendi and to a Tuesday afternoon; both times it made [em]perfect sense[/em]. Nothing else in my wardrobe does that."`
3. **Priya V. · Toronto · CA** (avatar `P`):
   `"You feel the [em]slowness[/em] the moment you touch it. It is not a purchase. It is an inheritance being started."`

---

### 7. Instagram / Lookbook Grid (`.instagram`, `#journal`, `data-wipe`)

**Purpose:** Instagram/UGC feed feel — 8 square tiles.

**Layout:**
- `background: #FBF8F1; padding: 140px 40px`
- Section head.
- Grid (`.instagram__grid`): `repeat(4, 1fr); grid-auto-rows: 1fr; gap: 12px; max-width:1500px; margin: 60px auto 0`. `repeat(2, 1fr)` at 1024px, single column at 640px.

**Each tile** (`.instagram__tile`, `<a>`):
- `aspect-ratio: 1/1; overflow:hidden; position:relative`
- `<img>` fills, `object-fit:cover; filter:saturate(0.9)`.
- Hover: img `transform: scale(1.08); filter:saturate(1.1)` over 1.2s; tile `::after` overlays `rgba(31,26,20,0.15)`.
- **Badge** (`.instagram__badge`): absolute top-right, `top:12px; right:12px`. Mono 9px letter-spacing 0.24em uppercase, color `#FBF8F1`. Hidden by default (opacity 0, translateY -6px); on tile hover, fades in and slides down.

**Tile order & content (looping through generated images — reuse assets):**
| # | Image | Badge |
|---|-------|-------|
| 1 | `model-banarasi.jpg` | `Nº 01` |
| 2 | `fabric-phulkari.jpg` | `Nº 02` |
| 3 | `model-chikankari.jpg` | `Nº 03` |
| 4 | `fabric-bandhani.jpg` | `Nº 04` |
| 5 | `model-chiffon.jpg` | `Nº 05` |
| 6 | `fabric-net.jpg` | `Nº 06` |
| 7 | `model-bandhani.jpg` | `Nº 07` |
| 8 | `artisan.jpg` | `Nº 08` |

**Handle line** (`.instagram__handle`, margin-top 60px, text-align center): `"Follow the loom → [a]@rihaa.atelier[/a]"` — Cormorant italic 24px, color `#967244`; link border-bottom 1px `#B8935A`.

---

### 8. Footer (`.footer`, `#contact`)

**Layout:**
- `background: #1F1A14; color: #FBF8F1; padding: 100px 40px 40px`
- **Grid** (`.footer__grid`): 4 columns `2fr 1fr 1fr 1fr`, gap 60px, max-width 1500px, `padding-bottom: 80px; border-bottom: 1px solid rgba(251,248,241,0.14)`. Collapses to 1fr 1fr at 1024px, single column at 640px.

**Column 1 — Brand block:**
- Wordmark: `"Rihaa"` in Cormorant italic 56px, color `#D9C39A`, with `<sup>` `"·EST 2019"` in Mono 10px letter-spacing 0.24em color `#B8935A`.
- Tagline: `"Handwoven dupattas, made slowly in India for a life worn slowly. Each piece is signed by its maker."` — 14px/1.7, `rgba(251,248,241,0.65)`, max 40ch.
- Contact line: `"hello@rihaa.atelier"` — Cormorant 18px, `#FBF8F1`.
- Contact sub: `"Studio · Mehrauli, New Delhi 110030"` — Mono 10px letter-spacing 0.22em uppercase, `rgba(251,248,241,0.5)`.

**Column 2 — Shop:** title `"Shop"` (Mono 10px letter-spacing 0.28em uppercase, color `#D9C39A`), then `<ul>` (list-style none, 12px margin per li):
- `Banarasi`, `Phulkari`, `Chikankari`, `Bandhani`, `Chiffon & Net`, `Bridal Trousseau`

**Column 3 — Brand:** title `"Brand"`, items:
- `The Atelier`, `Meet the artisans`, `Craft journal`, `Press & features`, `Stockists`

**Column 4 — Links:** title `"Links"`, items:
- `Care & keeping`, `Shipping`, `Returns`, `Made-to-measure`, `Trade & wholesale`, `Contact`

All link text: 14px, `rgba(251,248,241,0.75)`, hover `#D9C39A`.

**Giant wordmark** (`.footer__wordmark`): `"Rihaa"` in Cormorant italic, `font-size: 28vw`, `line-height: 0.85`, color `rgba(184,147,90,0.06)`, text-align center, margin-top 80px, user-select none, overflow hidden.

**Bottom bar** (`.footer__bottom`, `padding-top: 40px`, flex space-between): Mono 10px letter-spacing 0.24em uppercase, `rgba(251,248,241,0.5)`.
- Left: `"© MMXXVI Rihaa Atelier · All rights reserved"`
- Right: socials — flex gap 20px — `Instagram`, `Pinterest`, `Journal`. Hover color `#D9C39A`.

---

### Shared Section Header (`.section__head`)

Used in Info, Carousel, Testimonials, Instagram (Models has its own inline topbar).

- `display:grid; grid-template-columns: auto 1fr auto; gap:40px; align-items:end`
- `margin-bottom:80px; padding-bottom:24px; border-bottom: 1px solid rgba(31,26,20,0.14)`
- **Number** (`.section__num`): Mono 11px letter-spacing 0.24em uppercase, color `#967244`. Format: `"(0X) — Section Name"`.
- **Title** (`.section__title`): Cormorant 400, `clamp(40px, 5.5vw, 84px)`, line-height 1, letter-spacing -0.02em. Em italic gold.
- **Meta** (`.section__meta`): Mono 10px letter-spacing 0.24em uppercase, muted `#7A7367`, text-align right. Usually 2-line.

Reveal utility: `.reveal` starts `opacity:0; transform:translateY(30px)`, transitions to `opacity:1; transform:translateY(0)` over 1s `cubic-bezier(.16,1,.3,1)` when `.in` is added. Optional delay classes `.delay-1` (100ms), `.delay-2` (200ms), `.delay-3` (300ms).

---

## Interactions & Behavior

### Silk cursor (`motion.js`)
- Custom cursor (`.silk-cursor`): 14×14px circle, `border: 1px solid #1F1A14`, `mix-blend-mode: difference`. On hover of `a, button, [role="button"], .carousel-card, .model-card, .instagram__tile, .info-card--image`, grows to 44×44px with `background: rgba(184,147,90,0.08)`.
- Silk trail (`.silk-trail` SVG): a `<path>` following the last 14 cursor positions with lag, rendered as a Catmull-Rom-smoothed Bezier curve, stroked with a horizontal gradient (`#B8935A` 0→0.8→0), `stroke-width: 1.4`, `opacity: 0.55`.
- Both hidden at `max-width: 1024px`; native cursor restored.
- Requires `requestAnimationFrame` loop; smoothing factor 0.22 (lerp toward mouse position each frame).

### Nav scroll transition
- On `window.scroll`, toggle `.scrolled` when `scrollY > 40`.

### Scroll reveals
- IntersectionObserver on `.reveal`, `.info-card`, `.testimonial` — threshold 0.12, rootMargin `0px 0px -60px 0px`. On intersection, add `.in`, unobserve.
- Safety fallback: after 2500ms, force `.in` on any not-yet-revealed elements (guards against non-scrolling capture tools; can be removed in production).

### Horizontal scroll models (scroll-jack)
- On page load and resize, compute `travel = track.scrollWidth - window.innerWidth + 40` and set `scroller.height = window.innerHeight + travel`.
- On page scroll, compute `progress = clamp(-scroller.getBoundingClientRect().top / (scroller.offsetHeight - window.innerHeight), 0, 1)`.
- Apply `track.style.transform = translate3d(-progress * travel, 0, 0)`.
- Update progress fill (`scaleX(progress)`) and active index label.
- **Per-card edge fade + lift:**
  - Compute each card's screen-x center; if inside central band (`18%–82%` of viewport width), opacity = 1; otherwise linear fade to 0 at screen edge.
  - Apply eased opacity (`t < 0.5 ? 2t² : 1 - (-2t+2)²/2`).
  - Card `transform: translateY((1-eased) * 40px)` — cards lift/settle as they enter.
  - Detail box additionally fades in only past `eased > 0.4` (further translated -30px x, +10px y at hidden state).

### 3D carousel
- State: `active` index. `layout()` positions all cards each time active changes.
- `go(dir)`: `active = (active + dir + N) % N`; call layout.
- Prev/Next buttons call `go(-1)` / `go(1)`. Click on any card sets it active. Keyboard `←`/`→` also.
- Auto-drift `setInterval(go, 1, 5500ms)`; cleared on stage `mouseenter`; restored on `mouseleave`.

### Hero parallax
- On scroll (only while `scrollY < window.innerHeight`), hero image `transform: scale(1.04) translateY(scrollY * 0.12)`; monogram `translateY(scrollY * -0.15)`.

### Section fabric wipe transitions
- Wipe element (`.wipe`): fixed full-viewport, gradient gold background with `mix-blend-mode: overlay` decorative overlay (`radial-gradient` highlights + diagonal `repeating-linear-gradient` stripe pattern to imply silk weave).
- Second IntersectionObserver on `[data-wipe]` sections (threshold 0.05). On enter, run Web Animations API keyframes on `.wipe`:
  - `{ transform: 'translateY(100%)', opacity: 0.9 }` → `{ transform: 'translateY(0%)', opacity: 0.9, offset: 0.5 }` → `{ transform: 'translateY(-100%)', opacity: 0.9 }`
  - Duration 1400ms, `cubic-bezier(.65,0,.35,1)`.
  - Reset to `translateY(100%); opacity: 0` on finish. Guarded by a `wiping` boolean so overlapping observations don't stack.

### Hero title word rise-in
- Each word wrapped `<span class="word"><span>WORD</span></span>`. Outer `.word` has `overflow:hidden; display:inline-block; vertical-align:bottom`. Inner span starts `translateY(105%)`, animates to `translateY(0)` via `@keyframes hero-rise` over 1.1s `cubic-bezier(.16,1,.3,1)`. Staggered animation-delays: 0.1s, 0.22s, 0.38s, 0.5s across the 4 words.

### Reduced motion
- If `prefers-reduced-motion: reduce`, silk cursor, hero parallax, and fabric wipes are skipped. Reveal-on-scroll still runs (they are quiet fades).

### Responsive breakpoints
- `1024px`: nav links hidden (add a mobile menu if needed — the design has none), grids collapse, cursor system disabled.
- `640px`: further single-column collapse for info grid and instagram grid.

---

## State Management

Minimal — this is a marketing page. Only real state:

- **Carousel active index** — integer 0..N-1. Advances via prev/next/click/auto/keyboard. Layout is a pure function of active index + card count + geometry constants.
- **Cursor position** — smoothed via lerp toward raw mouse. Trail array of 14 recent positions.
- **Scroll-jack progress** — derived per-frame from window scroll position; not stored.
- **Reveal `.in` classes** — additive, one-way, driven by IntersectionObserver.

No data fetching. In a real implementation:
- Product data (name, price, image, origin, story) should come from a CMS / product API — likely 6 collection records feeding both the horizontal ribbon and the 3D carousel.
- Instagram tiles should ideally pull from the Instagram Graph API or a scheduled scrape.
- Cart badge count should read from the cart store.
- Nav links should route to real category pages.

---

## Design Tokens

**Colors** (CSS custom properties in `styles.css`):

| Token | Value | Usage |
|-------|-------|-------|
| `--cream` | `#F6F1E8` | Primary page background |
| `--cream-warm` | `#EFE6D6` | Carousel section background |
| `--ivory` | `#FBF8F1` | Info bento background, testimonial cards, footer text |
| `--paper` | `#E9DFCB` | Monogram fill, testimonial avatar background |
| `--ink` | `#1F1A14` | Body text, primary button, about section background |
| `--ink-soft` | `#3A342A` | Secondary body text |
| `--muted` | `#7A7367` | Small metadata text |
| `--gold` | `#B8935A` | Accent, quote mark, cart badge |
| `--gold-deep` | `#967244` | Eyebrows, italic accent text, hover states |
| `--gold-soft` | `#D9C39A` | Accent on dark backgrounds (about, footer) |
| `--line` | `rgba(31,26,20,0.14)` | Dividers, borders |
| `--line-soft` | `rgba(31,26,20,0.08)` | Very subtle borders |

**Typography:**

| Family | CSS var | Loaded from | Weights |
|--------|---------|-------------|---------|
| Cormorant Garamond | `--serif` | Google Fonts | 300, 400, 500 (regular + italic) |
| Manrope | `--sans` | Google Fonts | 300, 400, 500, 600, 700 |
| JetBrains Mono | `--mono` | Google Fonts | 400, 500 |

Font pairing rules of thumb:
- **Cormorant** for headlines, italic accents, quotes, big brand marks, product labels
- **Manrope** for body text, buttons, most UI
- **JetBrains Mono** for micro-copy: eyebrows, price digits, metadata, tickers — always uppercase with wide letter-spacing (0.18em–0.28em)

**Spacing scale** — no formal scale; commonly used values:
- Section padding: `140px 40px` (or `160px 40px` for About)
- Grid gaps: `12px` (Instagram), `20px` (Info bento), `40px` (Testimonials), `60px` (Footer, Models track), `100px` (About)
- Card padding: `24px`, `28px`, `32px`, `40px`
- Small element padding: `4–20px`

**Border radius:**
- Cards / images: `2px` (barely-there, editorial feel)
- Pill buttons: `999px`
- Cart badge, carousel controls, avatars: `50%`

**Shadows:**
- Model cards: `drop-shadow(0 30px 40px rgba(31,26,20,0.12))` on the img
- Detail box: `0 20px 40px -20px rgba(31,26,20,0.15)`
- Carousel cards: `0 30px 60px -20px rgba(31,26,20,0.3)`

**Easing curves:**
- `--ease-out`: `cubic-bezier(.16, 1, .3, 1)` — most reveals, transitions
- `--ease-in-out`: `cubic-bezier(.65, 0, .35, 1)` — arrow bounce, wipe

**Animation durations:**
- Micro-interactions (hover): `0.3–0.4s`
- Card reveals: `0.9–1s`
- Hero elements: `0.9–1.6s` with staggered delays
- Image parallax hovers: `1.2–1.4s`
- Carousel snap: `1s`
- Fabric wipe: `1.4s`

---

## Assets

All images are AI-generated (via Gemini nano-banana image model) — style is muted-warm luxury editorial fashion photography. **Replace with real brand photography before shipping.** For each, aspect ratio and content described so the developer can source matching real photos.

**Hero:**
- `hero.jpg` (3:4, ~99 KB) — Woman standing gracefully, gently waving a long flowing cream-and-gold Banarasi silk dupatta caught mid-motion. Cream backdrop, soft warm cinematic light. Full body composition.

**Model portraits** (all 3:4, cutout-style — model against cream seamless backdrop, three-quarter body, front-facing, dupatta draped over shoulder):
- `model-banarasi.jpg` — cream Banarasi silk with gold zari
- `model-phulkari.jpg` — Phulkari embroidered dupatta, muted rose/ochre/sage floral thread
- `model-chikankari.jpg` — delicate white-on-white Chikankari embroidered dupatta
- `model-bandhani.jpg` — muted terracotta and cream tie-dye Bandhani
- `model-chiffon.jpg` — sheer pale sage green chiffon
- `model-net.jpg` — blush pink net with fine gold thread and small sequins

**Fabric close-ups** (all 3:4, macro texture shots on cream background):
- `fabric-banarasi.jpg` — cream silk with gold zari brocade
- `fabric-phulkari.jpg` — colorful floss silk embroidery
- `fabric-chikankari.jpg` — white-on-white embroidery relief
- `fabric-bandhani.jpg` — dotted tie-dye pattern
- `fabric-chiffon.jpg` — sheer sage chiffon backlit
- `fabric-net.jpg` — blush net with gold thread and sequins

**Craft / about:**
- `artisan.jpg` (4:3) — Indian artisan's aged hands weaving zari on a wooden handloom. Warm natural light.

**Typography note:** the hero decorative monogram `"रि"` is Devanagari text (Unicode) — no image asset, comes from the Cormorant Garamond fallback / system Devanagari font. For pixel-perfect fidelity across browsers, consider embedding a font that supports Devanagari (e.g. Noto Serif Devanagari) — currently system fallback is fine because it's a background decorative element at very low opacity.

**Icons:** No icon library used. All "icons" are unicode glyphs: `→` `←` `↗` `↘` `↓` — safe as text; can be swapped for SVG (Lucide, Phosphor, etc.) in production if a specific icon system is preferred.

---

## Files

Bundled in this handoff folder:

| File | Purpose |
|------|---------|
| `Rihaa Dupattas.html` | Full markup, all sections. ~24 KB. |
| `styles.css` | All styling, tokens, layout, animations. ~29 KB. |
| `motion.js` | Silk cursor, scroll reveals, horizontal scroll-jack, 3D carousel, hero parallax, fabric wipes. ~11 KB. |
| `assets/` | All 14 images referenced by the design. |

**External dependencies** loaded via CDN in the HTML:
- Google Fonts: `Cormorant Garamond`, `Manrope`, `JetBrains Mono` — preconnected + loaded via `<link>` in `<head>`.

No JS framework, no build step, no CSS preprocessor — vanilla HTML/CSS/JS by design (as a reference prototype). The developer's job is to translate this into the target framework's idioms.

---

## Implementation notes for the developer

- **Scroll-jack ribbon:** Rather than the hand-rolled `scroll` listener in `motion.js`, prefer **GSAP ScrollTrigger** with `pin: true` and a `scrub` tween that translates the horizontal track. It handles resize, refresh, and edge cases (nested scroll containers, iframe embedding) much more robustly. The per-card edge fade can be a second ScrollTrigger per card, or computed in the ribbon's `onUpdate` callback.
- **3D carousel:** The math in `layout()` is intentionally simple — swap for **Embla Carousel** or **Swiper (coverflow effect)** if you prefer a battle-tested library. The custom implementation is fine to keep if you want to avoid the dependency; it's only ~40 lines.
- **Silk cursor:** In React, this is best implemented as a top-level `<SilkCursor />` component that uses `useRef` for the DOM node and manages its own `requestAnimationFrame` loop in a `useEffect`. Disable on touch devices (`(pointer: coarse)` media query).
- **Reveals:** Use **Framer Motion**'s `whileInView` prop or **Motion One** — cleaner than IntersectionObserver + class-toggling in a component tree.
- **Images:** Use `next/image` (Next.js) or equivalent for automatic srcset, lazy loading, and blur-up placeholders. All product photos are large (100–200 KB each); important to ship AVIF/WebP.
- **Fonts:** Use `next/font/google` or equivalent to self-host and preload Google Fonts to avoid CLS on the hero title.
- **Accessibility gaps to close in production:**
  - Custom cursor hides the native cursor — ensure keyboard focus indicators are extra-prominent, and that all buttons have visible `:focus-visible` styles (currently missing).
  - Horizontal scroll-jack breaks native scroll behavior for assistive tech and keyboard users. Provide an alternate keyboard nav (arrow keys already work in the carousel — extend to the ribbon), and consider a `prefers-reduced-motion` fallback that switches the ribbon to a horizontal scroll `overflow-x: auto` container.
  - All decorative SVGs and the monogram already have `aria-hidden="true"`. Cart badge should have an aria-live announcement when items change.
  - Currency symbols and the Devanagari character should be tested with screen readers; consider `aria-label` fallbacks on the monogram.
- **CMS mapping:** the 6 collections are strongly repeated (models section, info bento, 3D carousel, tag lookups). Model these as a single `collections` table with fields `{ number, name, origin, price, priceLabel, storyShort, modelImage, fabricImage, productName }` and feed all three sections from it.
