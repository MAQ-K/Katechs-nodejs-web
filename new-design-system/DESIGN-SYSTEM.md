# Katechs design system

_Approved by the owner on 2026-11-22. This is **the** design system: every new page and every
redesign follows it._

**Where it lives**
- Live reference: `http://localhost:3000/lab/design-system/`, the source of truth, with working
  specimens.
- Code: `app/pages/lab/design-system.js`. For now it's lab only, scoped under `.eds`, with the
  prefix `.eds-*`. Step 5 moves it into `app/styles/style.scss` for the real pages.
- Previous system (`.ds-*`, `.ds-new-*`): `/lab/design-system-old/`. It's no longer the target.

**Where it comes from:** the theme of the old email services page (`/services/emails/`, analysed in
`new-design-system/email-theme-analysis.md`), plus the owner's edits:
- a grey ground instead of white
- bold headings with the hierarchy carried by size
- cyan as the primary button
- borderless images
- a mustard accent

Direction: Arabic, RTL. Font: Almarai only.

---

## 1. Principles

1. **No borders.** Separation comes from depth (the raised tile) and from tone (ground vs. band),
   never from lines.
2. **Raised = content and clickables. Pressed = where you type.** Cards are raised tiles; inputs
   are pressed in.
3. **One weight for headings.** Everything is bold (700), and the levels differ by **size**, never
   by weight.
4. **Cyan means action.** The primary button, the active tab, the active page. Navy is ink and
   surfaces, never a button.
5. **Mustard is spice.** It's rare and only for attention (badge, highlight, numbers), never for
   actions.
6. **Images are borderless screens:** no frame, no shadow, low radius, edge to edge.
7. **Calm motion:** one easing curve, everything happens once, nothing loops except the popular
   ring.
8. **No decorative icons.** Only functional marks: ✓ ✗ + (icons are still open, see §12).

---

## 2. Colour

| Token | Value | Use |
|---|---|---|
| `--eds-ground` | `#F2F2F2` | Page background (replaces white) |
| `--eds-band` | `#E9E9E9` | Alternate section background |
| `--eds-surface` | `#FFFFFF` | Every card / tile, modal |
| `--eds-navy` | `#0A1F44` | Popular card surface, tick marks, the selected page in a nav, avatars |
| `--eds-navy-hover` | `#0F2E68` | Navy hover |
| `--eds-header` | `#060C4A` | Navbar |
| `--eds-cyan` | `#1DD3F8` | **Primary action:** buttons, active tab, active page, popular ring, FAQ + |
| `--eds-spice` | `#E0A82E` | **Mustard spice:** popular badge, heading highlight, step numbers, offer tag |
| `--eds-tint` → `--eds-tint-2` | `#EAFCFF` → `#D8F6FC` | Selected selector card (gradient, 160°) |
| `--eds-heading` | `#212121` | Headings, strong text |
| `--eds-body` | `#4D4D4D` | Body text |
| `--eds-disabled` | `#9CA3AF` | Disabled, excluded features, placeholders |
| Error | `#C0392B` | Field errors, error notice |
| Success | `#0A7D3B` | Success notice, "available" tag |

**Contrast rules**
- **On cyan, text is navy** (about 10:1). White on cyan is about 1.8:1 and is not allowed.
- **On mustard, text is navy.**
- On navy, text is white, or white at 70% for secondary text.

---

## 3. Typography

Almarai is the only family. It loads 300 / 400 / 700 / 800: asking for 500 renders 400, and asking
for 600 renders 700.

| Level | Class | Size / line height | Weight |
|---|---|---|---|
| Hero (H1) | `.eds-hero` | 54 / 1.3 (40 under 992px) | 700 |
| Section (H2) | `.eds-h2` | 34 / 1.4 (27 under 992px) | 700 |
| Card (H3) | `.eds-h3` | 20 / 1.5 | 700 |
| Price | `.eds-price` | 32 / 1.2 | 700 |
| Body | `.eds-p` | 16 / 1.8 | 400 |
| Small | `.eds-small` | 14 / 1.7 | 400 |
| Eyebrow (label above a title) | `.eds-eyebrow` | 14 | 700, cyan |
| Stat number | `.eds-stat` | 40 / 1.2 | 700 |
| Step number | `.eds-step-n` | 40 / 1 | 800, mustard |

- **All headings are 700.** Light, two-tone and 800 titles were tried and rejected as "not
  compatible" (2026-11-22).
- **Heading highlight** `.eds-mark`: a mustard band under the key words of a heading.
  ```css
  background: linear-gradient(transparent 62%, rgba(224,168,46,.55) 62%); padding: 0 2px;
  ```

---

## 4. Depth: the soft-emboss tile

The signature of the system: **a white tile with no border and a slightly thicker lip along the
bottom**, like a key cap. It has four layers. **Thin since 2026-12-07 (owner):**

```css
0 1px 2px     rgba(15,23,42,.07),     /* contact line under the edge */
0 2px 6px     rgba(15,23,42,.05),     /* short soft spread */
inset 0 -3px 0 rgba(0,0,0,.025),      /* the bottom lip (was 8px) */
inset 0 1.5px 0 rgba(255,255,255,.6)  /* top highlight */
```
The previous, deeper shadow (`0 7.77px 16px … inset 0 -8px 0 …`) is kept as `--eds-raise-old` (and
`-old-hover`, `-old-light`); only the saved old FAQ uses it.

**Strengths** (depth follows importance):

| Token | Use | Value |
|---|---|---|
| `--eds-raise` | **Standard:** cards, plans, feature cards, FAQ rows, forms, CTA | above |
| `--eds-raise-hover` | Standard on hover | `0 1px 2px rgba(15,23,42,.07), 0 8px 18px -8px rgba(15,23,42,.14), inset 0 -3px 0 rgba(0,0,0,.025), inset 0 1.5px 0 rgba(255,255,255,.6)` |
| `--eds-raise-light` | **Light:** pill tabs, tags, page numbers, small controls | `0 1px 2px rgba(15,23,42,.06), 0 1px 4px rgba(15,23,42,.04), inset 0 -2px 0 rgba(0,0,0,.025), inset 0 1px 0 rgba(255,255,255,.55)` |
| _pressed_ | **Inputs** (the inverse of raised) | `inset 0 2px 4px rgba(15,23,42,.08), inset 0 -1px 0 rgba(255,255,255,.7)` |
| _modal_ | Floating dialog | `0 30px 60px -20px rgba(10,31,68,.45), inset 0 -8px 0 rgba(0,0,0,.03)` |

**Hover on a clickable card:** `--eds-raise-hover` plus a **6px lift, once**, never doubled.

**Images get no shadow** (see §6).

---

## 5. Radius

| Token | Value | Use |
|---|---|---|
| `--eds-r-card` | 16px | Every card and tile (no exceptions) |
| `--eds-r-ring` | 18px | Wrapper of the popular plan's rotating ring |
| `--eds-r-well` | 14px | Icon well (if one is ever used) |
| `--eds-r-btn` | 10px | Buttons, inputs |
| `--eds-r-media` | **6px** | **Images**, the borderless screen |
| `--eds-r-pill` | 100px | Tabs, tags, badges, page numbers |
| — | 20px | Modal |
| — | 12px | Notices |

---

## 6. Images: the borderless screen

Like the reference `new-design-system/design system inspirations/inspo1.jpg`: the image reads as
a screen with no bezel.

- **No border, no shadow, radius 6px**, `overflow: hidden`.
- The image fills edge to edge: `width:100%; height:100%; object-fit:cover`.
- The hero media is 4:3. Placeholders until the real visuals arrive: a grey gradient
  `#D9DDE3 → #C4CAD3`.
- Visuals are **edited photos and device mockups** made by the human designer from the Designer
  Brief. No icons standing in for images, and no AI-looking art.

---

## 7. Buttons

**Primary: cyan.** It's used for every main action (plans, forms, search, CTA, modal), including on
the navy popular card.

```css
.eds-btn {
  background: #1DD3F8; color: #0A1F44;          /* navy text, never white */
  border: 0; border-radius: 10px; padding: 16px 30px;
  font: 700 15px/1 "Almarai", sans-serif;
}
.eds-btn:hover   { background: #12C4E8; }         /* + the white diagonal shine sweeps across */
.eds-btn:active  { transform: scale(.97); }
.eds-btn:focus-visible { outline: 2px solid #0A1F44; outline-offset: 3px; }
.eds-btn:disabled { background: #CFD8DC; color: #6B7280; }
```

- **Shine:** a 12px white bar at 55%, rotated 35°, slides across in 0.6s on hover (the old
  `.default-btn` signature).
- **Full width** (`.eds-btn-block`): plan cards and form submit.
- **Secondary = a text link** (`.eds-link`): heading colour, 700, an arrow `←` after the text. On
  navy the link is white.
- **Ghost** (`.eds-btn-ghost`): transparent. Only next to a primary, for example "cancel" in a
  modal.
- **No navy buttons. No outlined buttons. One primary per area.**

---

## 8. Spice: mustard

`#E0A82E` with navy text. **Rare, never for actions.**

| Where | How |
|---|---|
| Popular plan badge "الأكثر طلبا" | mustard pill, navy text, 11.5px 700 |
| Key words of a heading | `.eds-mark` band (§3) |
| Step numbers | 40px 800 mustard |
| Offer tag ("عرض محدود") | mustard pill |

At most one or two touches per screen.

---

## 9. Components

### 9.1 Section header
An eyebrow (cyan label), the H2 (key words can take `.eds-mark`), and a short paragraph. Centred,
max 640px. Used where full-width content follows.

### 9.2 Hero
- Two columns: **text on the right** (breadcrumb → H1 54px → paragraph → cyan button + text link),
  **image on the left** (borderless screen, 4:3).
- Columns are 1.1fr / 1fr with a 48px gap. They stack under 992px.

### 9.3 Selector cards + pill tabs (signature interaction)
- **Selector cards** (choose a type): a 3-column grid of standard tiles, radius 16, padding 32/28.
  - The selected card gets a **tint layer that slides** from card to card (framer `layoutId`,
    0.45s).
  - The tint sits **under** the shadow (the shadow is drawn on a top `::after` layer), so the
    selected card keeps its lip.
  - "✓ اختر هذه الباقة" in cyan: 55% opacity on hover, 100% when selected.
- **Pill tabs:** light emboss, radius 100, white. The active tab gets a **cyan fill that slides**
  (0.4s), and its text turns white.
- Cards and tabs drive the same selection.

### 9.4 Plan card
- Standard tile, radius 16, padding 32/26 (26/22 on phones). A flex column, so the button sits at
  the bottom and every card in a row ends on one line.
- **Order:** badge (popular only) → H3 20px → price 32px + "/ السنة" → monthly line → **hairline**
  `rgba(15,23,42,.08)` → ✓/✗ list → **cyan full-width button** → small note centred.
- **Ticks:** 20px circles. Included: navy on an 8% navy tint. Excluded: grey on a 5% tint, with
  grey text.
- **Popular:**
  - **navy surface** `#0A1F44`; text white or 70% white; ticks white on 16% white
  - the hairline is 15% white
  - **mustard badge**, **cyan button**
  - a **2px rotating ring** around the card: conic gradient cyan → `#5CE1C9` → white, radius 18,
    7s per turn, 2.2s on hover, stopped for reduced motion
- Hover: lift 6px plus a deeper shadow, once.

### 9.5 Feature cards
Standard tiles, padding 36/30, **no borders inside** (no bordered rings or boxes). Content options:
a big stat (40px), a title and text, or a small line chart (navy line, 6% navy fill) above the
title.

### 9.6 FAQ (main since 2026-12-07: the old app page FAQ)
- Section: the heading (eyebrow, title, optional date) **centred above** the list (`.eds-faq-head`,
  max 640px, 40px below). One column, max 820px, centred. No side title.
- Each row: **white**, radius 16, `overflow:hidden`, a **thin shadow without the lip**
  (0 1px 2px / 0 2px 6px), and it **lifts 3px on hover** (none with reduced motion). Gap 14px. No border
  around the list.
- Question: 700 16px, padding 22/26. The "+" sits in a 32px cyan-tint circle and rotates 45° to ×
  when open.
- The answer opens with a height + fade (0.35s). Answers stay in the HTML when closed.
- **Old FAQ (saved, not used):** title on the side, rows = standard tiles with the lip, no lift.
  Class `.eds-faq.old`; shown as 9b on the lab page.

### 9.7 Form fields
- Label: 700 14px heading colour.
- **Input / select / textarea:**
  - the ground colour `#F2F2F2`, pressed shadow, radius 10, padding 14/16, 15px
  - placeholder in the disabled grey
  - **Focus:** a 2px navy ring.
  - **Error:** a 2px red ring plus a 13px red message under the field.
  - **Disabled:** 55% opacity.
- **Checkbox / radio:** native, 18px, `accent-color: navy`.
- **Toggle:** a 44×24 pressed track with an 18px white knob. On: a navy track, and the knob slides
  in 0.25s.
- **Layout:** a 2-column form (1 under 992px) on a standard tile, with a full-width cyan submit.

### 9.8 Search bar (domain search)
One standard tile: label + input (pressed) + **cyan** button in a row (stacked on phones).

### 9.9 Tags, badges, pagination
- Pills, 12px 700, padding 6/13:
  - navy (white text)
  - cyan (navy text)
  - white light-raised (neutral)
  - green tint (available)
  - red tint (unavailable)
  - mustard (offer)
- Pagination: 40px circles, light-raised; the current page is **cyan with navy text**.

### 9.10 Steps
Tiles in 4 columns (2 under 992px), padding 28/24: **mustard number** `01`… → H3 → small text. No
icons.

### 9.11 Stats row
One standard tile, 4 columns, centred: number (40px 700) + small label.

### 9.12 Testimonial, image, logo strip
- **Testimonial:** a standard tile with the quote at 18px heading colour, then a 44px navy circle
  with the initial + name (700) + role (small).
- **Image** next to it: a borderless screen.
- **Logo strip:** client logos in greyscale, evenly spaced, no boxes.

### 9.13 Notices
Radius 12, padding 16/20, no icons; a bold word comes first.
- Info: white, light-raised.
- Success: green tint at 9%, dark-green text.
- Error: red tint at 9%, dark-red text.

### 9.14 Comparison table
- Inside a standard tile.
- **No lines:** odd rows on the ground grey, with rounded row ends.
- The first column is bold and start-aligned.
- The popular plan's column has a **navy header** and navy bold values.

### 9.15 Modal + tooltip
- **Modal:** white, radius 20, padding 32, max 380px, modal shadow, over a 35% navy scrim. A cyan
  primary + a ghost "cancel".
- **Tooltip:** a navy chip, white 13px text, radius 8, with a small arrow.

### 9.16 CTA
- **A white standard tile, not a navy band** (the navy slab was rejected).
- Two columns: eyebrow → H2 with `.eds-mark` → paragraph → **cyan button** + text link on the
  right; a borderless image on the left.
- Padding 40 (28 on phones); it stacks under 992px.

---

## 10. Motion

framer-motion; translate any GSAP references to it.

| What | Value |
|---|---|
| Easing (everything) | `[0.22, 1, 0.36, 1]` / `cubic-bezier(.22,1,.36,1)` |
| Tap | scale 0.96–0.98, 0.25s |
| Sliding selection (cards / tabs) | `layoutId`, 0.4–0.45s |
| Scroll reveal | fade + rise 20–26px, 0.5–0.55s, stagger 0.08–0.1s, **once** |
| Hover | deeper shadow + 6px lift, 0.35s, once |
| Numbers / charts | count up and draw in, only when scrolled into view |
| Popular ring | 7s per turn (2.2s on hover), the only loop |
| Reduced motion | ring stopped, transitions off |

---

## 11. Layout

- Container about 1320px; grid gap 24–30px; 3 or 2 columns (4 for steps and stats); stacks under
  992px.
- **Section titles are centred** over full-width content. **The hero is right-aligned**, with the
  media on the left.
- Sections alternate **ground `#F2F2F2` / band `#E9E9E9`**.
- Desktop rule (standing): **each section fills exactly one screen below the sticky bars.** It
  hasn't been applied to the specimens yet.
- RTL: start = right. Arrows in links point left (`←`), the reading direction.

---

## 12. Decision log and open items

| Date | Decision |
|---|---|
| 2026-11-19 | An update of the current system, not a rebrand. Ground `#F2F2F2`. White panels OK. Borderless. |
| 2026-11-22 | Base = the old email page theme. |
| 2026-11-22 | Typography: every heading 700, hierarchy by size (light / two-tone rejected). |
| 2026-11-22 | Card fixes: one radius (16), the selected card keeps its lip, a single lift, feature cards and FAQ without borders. |
| 2026-11-22 | **Cyan is the primary button** (navy text). No navy buttons. |
| 2026-11-22 | **Images = borderless screen**, 6px, no border, no shadow (inspo1). |
| 2026-11-22 | **Mustard spice `#E0A82E`**: badge, marks, step numbers. |
| 2026-11-22 | CTA rebuilt as a white tile. |
| 2026-12-07 | **Card shadows thin** (owner): `--eds-raise` = `0 1px 2px rgba(15,23,42,.07), 0 2px 6px rgba(15,23,42,.05), inset 0 -3px 0 rgba(0,0,0,.025), inset 0 1.5px 0 rgba(255,255,255,.6)`; hover and light thinned the same way (1px contact + short spread, 3px lip). Old values kept as `--eds-raise-old*`. |
| 2026-12-07 | **FAQ = the old app page FAQ** (centred heading, soft rows that lift). The side-title FAQ is saved as "old FAQ". |
| 2026-11-22 | **Approved as THE design system.** |

**Open**
- **Icons:** only ✓ ✗ + for now. Remove even those?
- **Shadows:** the emboss tile is in use; confirm it formally.
- **One-screen sections:** apply when building pages.
- **Step 5:** move `.eds-*` from the lab into `style.scss` and roll it onto the pages.
