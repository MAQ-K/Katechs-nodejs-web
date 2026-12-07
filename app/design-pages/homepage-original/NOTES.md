# Homepage (original + changes): design notes

**What this is:** the original homepage `/hp-new/`, exactly, plus only the owner's changes
(2026-11-30). View it at `http://localhost:3000/lab/pages/homepage-original/` (dev only).

## How it's built
- `index.js` is a copy of `app/pages/hp-new.js`. It renders the **same original components**
  (`components/HpNew/*`, `Common/Partner`, `TrustedCustomers`, `FaqHorizontal`, `Layouts/Footer`), so
  everything not listed below is identical by construction: copy, video, 3D phones, tabs, marquee,
  scroll behaviour and section nav.
- The changes are a layer on top, with no original component edited:
  - `overrides.js`: CSS scoped under `.hpo`
  - `marks.js`: wraps each title's key words in `<mark class="hpo-mark">` after render
- `app/pages/_app.js` lets `/lab/pages/homepage-original` own its scroll, like `/hp-new`.

## The changes (owner's list)
1. **Grey / light-grey section backgrounds.** The light sections alternate `#F2F2F2` / `#E9E9E9`:
   - web services `#F2F2F2`
   - plans `#E9E9E9`
   - email `#F2F2F2`
   - why us `#E9E9E9`
   - partners + testimonials `#F2F2F2`
   - FAQ `#E9E9E9`

   The dark sections stay as they were: hero, app development, stores, marketing.
2. **Raised white cards.** The design system's soft-emboss tile (white, no border, radius 16) on:
   - the web-services brief and projects cards
   - the plan cards (the popular plan keeps a 2px cyan ring, drawn as a shadow)
   - the marketing Google card
   - the testimonial cards
   - the FAQ rows
3. **Cyan buttons.** Every white or navy button and active tab is now cyan with navy text:
   - the plan "اطلب عرض سعر" and "المزيد" buttons
   - "اطلب تطبيقك الآن"
   - "تعرّف علينا أكثر"
   - the active email tab
   - the floating section-nav pill

   The buttons that were already cyan are unchanged.
4. **Mustard highlight** under the key words of the section titles: web services, app, email,
   stores, marketing, why us, testimonials, FAQ. Two titles are skipped on purpose because their text
   changes with a tab: the plans heading and the email tab's heading.
5. **Plans as their own section** (`#plans`), right after web services. Before, it was the bottom of
   the web-services band.

## Rounds
- **R1, 2026-11-30:** built. Full-page screenshots were compared with `/hp-new/`: same structure, the
  changes only.
- **R2, 2026-11-30, page walk-through, web services:**
  - The talk (brief card) and the projects strip **no longer have a white card**; they sit on the grey
    (`overrides.js`).
  - **The project name shows on hover**: a navy fade from the bottom with the name in white. This
    needed markup the original doesn't have, so the strip is a fork, `sections/ProjectsMarquee.js`,
    identical to `HpNew/ProjectsMarquee` apart from the name. The original component is untouched.
- **R3, 2026-11-30, app development:**
  - **The white blur at the top and bottom is removed**: the `fade` prop is no longer passed to
    `AppServices`.
  - **The phones no longer touch.** They were 158px wide but only about 150px apart on the ring. Each
    phone is now `translateZ(165px) scale(.78)`, which leaves a clear gap inside the same footprint
    (an `nth-child` override in `overrides.js`).
  - **The 3 boxes on the left (owner's pick, "raised tiles, keep icons"):**
    - solid dark tile, no border, no glass blur
    - the icon in plain cyan, with the purple gradient gone
    - a soft 4px lift on hover
  - Fixes:
    - the mustard mark is applied once per phrase, so it no longer lands on the first feature tile
      that repeats "على iOS وأندرويد"
    - the ghost button "تحدث معنا أولاً" keeps its original outline, so there's one cyan button
- **R4, 2026-11-30, app development:**
  - **Taller:** the section fills one screen below the sticky bars (`100dvh − 148px`), content centred.
  - **Option 1, "floating dark panel" (trial on this section only):** the section is a rounded (24px)
    dark panel with a 24px grey margin all around and a soft shadow, max 1600px wide, so there's no
    hard full-width light→dark cut.
  - The margin is split: the top half matches the plans grey above (`#E9E9E9`) and the bottom half the
    email grey below (`#F2F2F2`). The switch hides behind the panel; only a faint line shows in the
    24px side gutters.
  - If the owner likes it, apply the same to stores and marketing.
- **R5, 2026-11-30, app development:** the owner rejected option 1 and asked to **try option 3, soft
  curved edges**.
  - The panel was removed; the section is full width again.
  - The top and bottom edges now bow in a gentle elliptical arc (`border-radius: 50% / 72px`, 32px
    on phones) instead of a straight cut.
  - The greys behind the curves match the neighbours: plans `#E9E9E9` above, email `#F2F2F2` below.
  - "Too curved" → arc lowered from 72px to **28px** (14px on phones).
  - "No, just corner curved" → no arc: plain **rounded corners, 40px** (24px on phones), full width.
  - Owner: "smaller curve, a simple light border, a bit taller" → corners **24px** (16px phones), a **1px light border** `rgba(255,255,255,.16)`, and **80px taller** (`100dvh − 68px`).
- **R6, 2026-11-30, app development + section nav:**
  - **Moving neon border:** a light cyan-to-white neon travels around the border, one lap every 6 s.
    It's a rotating conic gradient masked to a 1.5px ring, with a blurred copy for the glow, and it
    stops for reduced motion. It's on top of the 1px light border.
  - **Section-tab jump:** pressing a pill now lands the section right under the floating tab bar, so
    its first pixel and rounded corners are in view. Before, it left a grey strip above. This changes
    `scrollTo` in `index.js` (offset = menu + 8 + capsule height, instead of the in-flow slot + gap)
    and applies to every pill. Measured: the section top lands about 19px under the tab bar.
- **R7, 2026-11-30, app development layout:**
  - On desktop it's a 2-column grid: the **talk on the right**, the **3 cards in a horizontal row
    under the talk** (each card stacks the icon over the text), and the **phones on the left, bigger**
    (`translateZ(225px) scale(1.05)`, stage `min(680px, 82vh)`), with clear gaps still between them.
  - The **neon is faster** (one lap every 2.2 s) with a longer lit arc, so it reads as a living border.
- **R8, 2026-11-30, app development:** the **phones are grab-and-spin with the mouse** without the
  screenshots moving. The orbit's own drag was already there, but pressing on a phone grabbed the
  `<img>` and the browser dragged it as a picture. Fix: the screen images ignore pointer events and
  can't be dragged; grab / grabbing cursor. Tested with a simulated drag: the press lands on the phone
  (not the image) and the ring rotates.
- **R9, 2026-11-30, app development:**
  - **3D phones:** each phone is now a 3D object instead of a flat card. `phones3d.js` adds 12 titanium
    slices 1px apart behind the screen (the rim and thickness you see as the phone turns) and a back
    panel (dark glass with a camera bump) that faces away. The front screen hides its back. The
    original orbit component is untouched; the layers are added after render.
  - **Section a bit shorter:** 50px less (now one screen + 30px), and the phone stage `min(640px, 78vh)`.
- **R10, 2026-11-30, stores / marketing / why us:**
  - **Stores title more visible:** the label "متجر إلكتروني مخصص" sits above a bigger title
    (`clamp(32px, 4.6vh, 48px)`).
  - **The complete package card shows one image:** only the first of its two images, filling the slot.
  - **The SEO quote is redesigned:** "مهمتنا نوصّلك لصدارة جوجل…" lost its slab (grey box and cyan side
    bar). It's now a clean white statement at 17–21px, led by a large mustard quotation mark.
  - **Why us:** the box on the left is now an image: a real client project per reason, switching with
    the active step (Afaq, Voir Boutique, Doffo, Tabqat). It's done with CSS `:has()` on the active
    dot; the box's icon, title and text are hidden.
  - The owner's message ended with "add to it a…", which was cut off. Asked.
- **R11, 2026-11-30, why us:** the section is now a fork, `sections/WhyChooseUs.js` (the original is
  untouched).
  - **Less scroll effort:** the pinned length is 100vh + 40vh per extra point (220vh, 1980px), down
    from 400vh (3600px), so each point takes about a third of a screen of scrolling.
  - **Pressable points:** each reason is a button (with Enter/Space). Clicking glides the page to that
    point through the page's own `scrollToY`, and the active point and image switch.
  - **Skip button:** "تخطَّ القسم ↓", a text link next to "تعرّف علينا أكثر". It glides to the next
    section. This label is new UI text, not content-team copy.
  - Tested in a headless browser: clicking point 3 makes it active; skip lands the next section under
    the tab bar.
- **R12, 2026-11-30:**
  - **Why us, more scroll effort:** `STEP_VH` 40 → **70** (pinned 310vh; the original was 400vh).
  - **The skip button is just a down arrow (↓)**, in a light round raised button. Its screen-reader
    label is still "تخطَّ القسم".
  - **The tab bar lists every services section:** "المتاجر" was added between email and marketing,
    in page order. The local `sectionNav` in `index.js` builds on the original data.
  - **The jump re-aims once after the glide:** far sections landed ~100px short while lazy content
    settled. Stores now lands 9px under the tab bar.
  - **Stores:** more space under the title before the cards (`clamp(28px, 4vh, 44px)`).

## Status (owner, 2026-11-30): good result, homepage design accepted
Keep in mind for later:
- **The SEO / marketing section's style may change.**
- **The text will change for sure** (new content).
- **New visuals are coming for almost the whole page** (from the human designer, via the Designer
  Brief).
- **Responsive still to do:** tablet and phone layouts were not reviewed in R1–R12 (desktop only). Planner T-058.
- **R13, 2026-11-30, responsive pass 1 (owner's notes):**
  - The phone view (390px) was checked section by section. There's no sideways overflow.
  - **Section tabs too long:** on ≤991px the pills are compact (13px, 7/12px padding), the bar fits the
    screen width and scrolls, and the active pill auto-centres in it (an effect in `index.js`).
  - **App development phones too big:** on ≤991px they're `translateZ(150px) scale(.66)`, the stage is
    `min(440px, 58vh)`, the section has no forced height, and the padding is 32px.
  - **WhatsApp button:** on phones it's lifted to 96px from the bottom, so it no longer covers the
    search button.
  - Still open for a full responsive pass:
    - a tablet (768px) review
    - the plans' vertical "المزيد" side tab on phones
    - general spacing and rhythm on phones
- **R14, 2026-11-30, section tabs on phones (owner's pick, "one pill + list"):** on ≤767px the tab bar
  is replaced by `sections/MobileSectionNav.js`.
  - It's one white raised pill showing the current section with a cyan ▾. Tapping opens a list of all
    6 sections, with the current one in cyan.
  - Choosing a section closes the list and glides there. The list also closes on a tap outside or
    Escape.
  - The pill floats under the menu like the bar did, driven by the same scroll-spy. The jump offset
    measures whichever nav is visible.
  - Tablet and desktop keep the compact bar.
  - Tested at 390px: choosing "المتاجر" lands the section right under the pill, and the label updates.
  - **Reverted the same day (owner: "bad").** The pill and list were removed; phones are back to the compact scrolling bar from R13. The section-tabs-on-phones problem is still open.
- **R15, 2026-11-30, phones:**
  - **The plan tabs sit on one line** (no wrap, 10/14px padding, 14px text).
  - **WhatsApp is back in the bottom corner** (16px from the bottom right). The R13 lift to 96px is
    undone.
- **R16, 2026-12-07 (owner: "I don't like التسويق الرقمي والسيو — redesign it on the dark navy and finish the page"):**
  - **Marketing / SEO redesigned** (owner picked "one story, one big visual"): fork `sections/Marketing.js`
    (the shared `components/HpNew/Marketing.js` is untouched). Flat navy `#0a1f44` with faint grid lines, no
    photo, no fake rank card. Same copy word for word on the right; on the left a drawn Google results page
    where "your" result climbs 4th → 1st as you scroll through the section (reduced motion: shown at 1st).
    Fills one screen below the sticky bars on desktop; stacked on ≤991px.
  - **Thin shadows** (design system update): `RAISE` / `RAISE_HOVER` in `overrides.js`, plus the original
    components' own thick shadows (custom-project form, plan "المزيد", why-us skip + highlight, mail tabs).
    Images (mail figure, why-us box) lost their drop shadow (images = borderless screen).
  - **Finished the 3 bottom sections** (they only had backgrounds + white cards before): section titles =
    cyan eyebrow + bold 34px title; tech logos grey until hover; testimonials as quote tiles (mustard stars
    and quote mark, navy initials, the row fades at the edges, lift on hover); FAQ = the main FAQ look (rows
    lift, round chevron, body-grey answers).
  - Checked at 1440 and 390; no sideways scroll.
- **R17, 2026-12-07 (owner: R16's SEO section "really bad", use #030916 + another idea):** owner picked
  "3 steps as big numbers" from 3 concepts. `sections/Marketing.js` rewritten: background `#030916`; title +
  text with the button at the far end; the 3 points as 3 columns with huge outlined mustard numbers 01 02 03
  under a thin line that fills from the right and lights each dot as you scroll; the quote at the bottom.
  Title key words in mustard text (no highlight block on the dark). Phones: vertical line, stacked steps.
  Checked at 1440 and 390.
- **R18, 2026-12-07 (owner: "add anything that makes you think it's SEO services"):** a Google results card
  next to the title (search bar with magnifier + blinking caret, "your" result at #1 in cyan); a drawing per
  step that lights when the scroll line reaches it — keywords (magnifier slides over keyword chips),
  technical SEO (speed gauge, needle swings to fast), reports (bars + a rising mustard line). No words, no
  numbers. Spacing tightened: the section is exactly one screen below the sticky bars (782px at 1440×900,
  962px at 1920×1080). Phones checked at 390.

## Responsive pass — 2026-12-08 (planner T-058)
Checked at 360/390/768/1024 (no sideways overflow) and 1440.
- Below 992px the top tabs are replaced by the shared bottom bar `../section-bar.js` (owner's idea): previous ·
  current section (tap = full list) · next.
- `overrides.js`: menu button without box, 44px taps, bigger small text, store drawings moved under the card text,
  domain search clear of the WhatsApp button with the full placeholder.
- `components/AppDev/AppOrbit.js`: the phone ring now slides on after a swipe (also on the live app page).
- Left as is: footer links 27px / social icons 30px (live-site Layouts), slide dots 26px wide, small labels at 1024.
