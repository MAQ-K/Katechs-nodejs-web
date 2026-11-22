# Old email page theme: analysis (task T-046)

_2026-11-22, the Manager. **Revised the same day**: the card section was redone from what the
browser actually renders (computed styles + close-up screenshots), not just the email block of
`style.scss`. Two later site-wide blocks change the plan cards, and a library stylesheet changes the
FAQ. Source: `/services/emails/`. Page `app/pages/services/emails/index.js`, components in
`app/components/Emails/`, styles in `app/styles/style.scss` ~6740–7660, plus "PLAN CARD — ONE STYLE"
~17390–17630, plus `react-accessible-accordion/dist/fancy-example.css`._

The page is 5 sections: **Hero → service-type cards → pricing (tabs + plans) → features bento → FAQ**.

---

## 1. Colour (as rendered)

| Role | Value | Where |
|---|---|---|
| Page ground | `#FFFFFF` | every section except features (→ `#F2F2F2`, step 2) |
| Band | `#F7F8FA` | features section (→ `#E9E9E9`) |
| Surface | `#FFFFFF` | every card |
| Navy | `#0A1F44` | popular plan card, **plan buttons**, **plan tick marks** (8% tint) |
| Accent, cyan | `#1DD3F8` | eyebrows, **hero** button, active tab, "popular" badge, "اختر هذه الباقة", FAQ +, rotating ring, feature badges and chart fill |
| Cyan tints | `#EAFCFF → #D8F6FC` / `#BCE8F3`, `#F6FDFF` | selected type card, hero image box, icon wells |
| Navbar | `#060C4A` | header |
| Headings / body / disabled | `#212121` / `#4D4D4D` / `#9CA3AF` | |
| FAQ question bar | `#F4F4F4` | from the accordion library, not the theme |

**Correction:** the plan cards are **navy-led, not cyan**. Their buttons and ticks are navy. Cyan is
only the badge and the ring.

## 2. Typography
Almarai. Step 2 (approved): every heading bold 700, hierarchy by size (hero 54, section 34, card
19–20, body 15–16). The plan title is 20px (site-wide plan block).

## 3. How the cards are made (the core of the theme)

### 3.1 The base card: the soft-emboss tile
- **Surface:** white, **no border**, radius **16px**.
- **Shadow, four layers:**
  ```
  0 7.77px 16px  rgba(15,23,42,.06)   ← 1. soft drop: lifts the card off the ground
  0 3px 3px      rgba(15,23,42,.08)   ← 2. contact shadow: a tight dark line right under the edge
  inset 0 -8px 0 rgba(0,0,0,.03)      ← 3. bottom LIP: an 8px darker band inside the bottom edge
  inset 0 4px 0  rgba(255,255,255,.6) ← 4. top highlight: a 4px white band inside the top edge
  ```
- **What you actually see:** a white tile with a **thicker grey lip along the bottom**, like a key
  cap or a tile with depth. That lip (layer 3) is the signature you can read on screen.
- **Layer 4 is invisible on white cards** (white on white). It only shows on tinted or navy surfaces
  (the hero box, the popular card) and **will show a little on the new `#F2F2F2` ground**.
- **Inside, top to bottom, aligned to the start edge (right in RTL):** icon well → title → text →
  action. A flex column; on plans the button is pushed to the bottom (`margin-top: auto`) so every
  card in a row ends on the same line.
- **Hover:** the drop deepens to `0 18px 30px -12px rgba(15,23,42,.14)`. Plan cards also lift,
  **twice**: CSS −6px plus framer-motion −8px. Type cards don't lift.

### 3.2 The same recipe at four strengths

| Strength | Used on | Drop | Lip / highlight |
|---|---|---|---|
| **Heavy** | Hero image box | `0 24 48 −20 @18%` + `0 8 16 −10 @12%` | −10px / 6px |
| **Standard** | Type cards, plan cards | `0 7.77 16 @6%` + `0 3 3 @8%` | −8px / 4px |
| **Light** | Pill tabs | `0 5 11 @5.5%` + `0 2 2 @9%` | −5px / 2.5px |
| **Flat** | FAQ rows | `0 5 11 @5%` + `0 2 2 @7%` | **none** (no lip) |
| *Off-recipe* | Feature cards | none (hover only) | **1px border** instead |

So it's one idea (raised tile with a lip), with the depth scaled to the element's importance. Except
the features cards, which use a border.

### 3.3 Each card type

**Service-type cards (3, clickable)**
- Standard emboss, **radius 5px** (the only non-16px card), padding 32/28, white.
- **Icon well:** 62px square, radius 8, `#F6FDFF`, holding the brand logo (Microsoft / Google /
  envelope). On white the well is almost invisible.
- **Selected state:** a separate tinted layer (`#EAFCFF → #D8F6FC`) **slides** from card to card
  (framer `layoutId`), clipped by `overflow: hidden`. It sits on top of the inset shadows, so **the
  selected card loses its bottom lip and looks flat**. The well turns white, and "✓ اختر هذه الباقة"
  appears in cyan (55% opacity on hover, 100% when selected).

**Plan cards.** Restyled site-wide on 2026-09-02 ("PLAN CARD — ONE STYLE", shared with hosting, app,
SEO, marketing and training):
- Standard emboss, radius 16, padding **32/26**.
- **Order:** badge (popular only, cyan pill with navy text, in flow at the start) → icon well (50px,
  radius 14, `#F6FDFF`) → title 20px → price 32px + "/ السنة" → monthly line → **hairline** → ✓/✗ list
  → **full-width navy button** (10px radius, no shine) → small note.
- **Ticks:** 20px circles, navy on an 8% navy tint. Excluded features are grey with ✗.
- **Popular card:** the surface turns **navy `#0A1F44`** with the same 4 shadow layers (the white top
  highlight shows here). Text is white or 70% white, ticks are 16% white, and the **button inverts to
  white with navy text**. It's wrapped in a **2px rotating light ring** (conic gradient cyan → teal →
  white, radius 18px, 7s per turn, 2.2s on hover).

**Pill tabs**
- Light emboss, radius 100px, white, icon + label. The active one gets a **cyan fill that slides**
  between tabs (`layoutId`), with the text turning white.

**Hero image box**
- Heavy emboss, radius 16, a cyan gradient (`#EAFCFF → #BCE8F3`). It holds a floating envelope
  **icon** (no real image) and tilts in 3D with the mouse (±10°).

**Feature cards (bento)**
- **Off-recipe:** white, **1px border** `rgba(15,23,42,.08)`, radius 16, padding 40/32, no shadow at
  rest, a soft shadow on hover. They also **lift −6px (framer)**.
- Inside are more bordered shapes: the stat "pill" (1px border), icon rings (1px border), and the
  mini chart box (`#FAFAFA` + 1px border). **This section is boxes inside boxes.**

**FAQ rows**
- Each row: white, radius 16, flat emboss (no lip), `overflow: hidden`.
- **The question bar is grey `#F4F4F4`** (from the accordion library's CSS, never overridden). So
  rows read as **grey bars**, and only the open answer is white.
- The **whole list has a 1px border** around it (also from the library). A box around the boxes.
- The "+" sits in a 32px cyan-tint circle and rotates to "×" when open. Rows lift −3px on hover.

## 4. Spacing and layout
- Bootstrap container (~1320px), 3 columns, the hero in two halves.
- 160px above the hero, then 60–100px at the bottom of each section. Only the features section has top
  padding (80px).
- Headings are centred (the hero is right-aligned). Sections are as tall as their content.

## 5. Motion
framer-motion with one easing curve, `[0.22, 1, 0.36, 1]`:
- staggered fade-up reveals, once each
- sliding selection (cards and tabs)
- count-up numbers and drawing chart lines
- the floating hero icon and its 3D tilt
- lift on hover

---

## 6. What's good (keep it)
1. **The emboss tile:** depth and a bottom lip instead of borders. It fits "no boxes, no borders".
2. **One recipe at four strengths.** A clear rule for how raised something is.
3. **The plan card is already site-wide.** Six pages share it, so it's the closest thing we have to a
   real component.
4. **The navy popular card** with the inverted button: a strong moment with no extra colour.
5. **Sliding selection** (cards and tabs): the signature interaction.
6. Calm, single-curve motion.

## 7. What breaks or clashes (cards first)

| # | Problem | Fix direction |
|---|---|---|
| 1 | **Feature cards use borders**, with bordered rings and chart boxes inside: boxes in boxes | Move them to the emboss tile; drop the inner borders |
| 2 | **The FAQ list has a library border** around it, and **grey `#F4F4F4` question bars** | Remove the wrapper border; make the bars white tiles (or tune them for `#F2F2F2`) |
| 3 | **The selected type card loses its lip** (the tint layer covers the inset shadow) | Put the tint under the shadow, or re-add the lip on the selected card |
| 4 | **Type cards are 5px**, everything else 16px | 16px |
| 5 | **Plan cards lift twice** (CSS + framer) | One lift |
| 6 | **The top highlight was tuned for white** | Check it on `#F2F2F2` (looked fine in step 2) |
| 7 | **Icon wells (`#F6FDFF`) are invisible on white** and only hold logos or icons | Drop them, or make them real panels |
| 8 | **Two button systems:** cyan + shine (hero), navy flat (plans) | One button (Q2) |
| 9 | Cyan is spread across the page (eyebrows, badge, tabs, ring, FAQ +, charts) | Q1 |
| 10 | Icons everywhere (bullets, wells, ticks, +, rings) | Q3 |
| 11 | No real visuals (the hero is an envelope icon) | Designer Brief |
| 12 | Section heights follow their content | One-screen rule |

## 8. Questions (for step 4)
1. **Cyan:** (a) keep, (b) navy everywhere (the plans already are), or (c) only for small things (the
   badge, the active tab, the ring)?
2. **Button:** the navy flat button from the plans everywhere, the cyan with shine, or the decided navy
   pill with a plain arrow?
3. **Icons:** remove them all, or keep only the functional ones (✓ / ✗, +)?
4. **Shadows:** adopt the emboss tile, with its 4 strengths, as *the* card system?
