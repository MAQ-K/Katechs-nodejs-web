# New email page: design notes

**What this is:** the new email page `/services/emails-new/`, the content team's text and markup,
**exactly**, with the design system on top. View it at `http://localhost:3000/lab/pages/emails-new/`
(dev only).

## How it's built
- `index.js` renders the **original** `ContentPage` with the team's data
  (`data/content-new/emails`) and the original emails theme. Nothing in them is edited.
- `overrides.js` holds the design-system CSS, scoped under `.epo`.
- `../marks.js` is the shared mustard highlight; the key words are listed in `index.js`.

## Changes (same set as the homepage)
1. **Grey / light-grey backgrounds**, alternating:
   - `#F2F2F2`: s0, plans, s4, s6
   - `#E9E9E9`: s1, s3, s5, the quote form

   The hero keeps its photo, and the tab bar is grey-tinted with no border line.
2. **Raised white cards**, no borders. The popular plan keeps a 2px cyan ring, drawn as a shadow. The
   bordered boxes inside the feature cards become grey wells. Form fields are pressed in, with no
   border, and get a navy focus ring.
3. **Cyan buttons with navy text**, and the active tab is cyan. The hero's outline button
   "تحدث معنا على واتساب" stays outlined.
4. **Mustard highlight** under the key words of the 7 section titles.

## Rounds
- **R1, 2026-11-30:** built. Full-page screenshots were compared with the original: same structure,
  the changes only.
- **R2, 2026-11-30:** the page felt full (owner: "try, but no heavy change"). `air.js`: the 3 problems, 4 steps
  and FAQ are open items with thin dividers; no cyan bar or small label above titles (text stays in the
  markup); a little more room under intros. Compare with `/lab/pages/emails-new/?air=0`. Waiting for the owner.
- **R3, 2026-12-06:** the service-page TOP (owner: hero + sub-nav will be the shared top of every service
  page). `top.js`: the hero is shorter (padding 96→64 bottom, 28→16 top, title 46→40px, tighter gaps), and a
  hero link to a section on the page ("اختر خطتك" → `#plans`) now glides there with the sub-nav's eased
  scroll + arrive animation (only if the target section exists). `arrive()` is now exported from
  `components/ContentNew/ContentPage.js` (export only, no behaviour change).
- **R4 "lite", 2026-12-21:** the boss wants a simpler, lighter site, with the email page as the trial. Step 1 is `lite.js`: a white background on the page, every section and the sub-nav. Cards keep their shadow. Compare with `?lite=0`. The same day the owner asked for a review ("something unsettling"). The owner approved review points 1–5 (hairlines, flat 1px borders with no shadows, cyan only on buttons, calmer top, sub-nav cut to 4), they were applied, and then the owner **reverted** them. What stays: white, with #FAF9F6 on some sections (features, plan helper, clients, form).
- **R5 "KaTechs flat theme", 2026-12-21:** the owner put a new theme in `new-new-design/theme/` (`theme.css`, `style-reference.html`) and asked to apply the THEME only, not its page design. `kf.js` (on by default; `?kf=0` = the R4 version):
  - colours and ground: ground #F5F4F2, stone tiles, white plans, FAQ and forms;
  - one navy tile (the problems summary);
  - cyan only on buttons, active tabs, ticks and the badge;
  - no shadows, borders or gradients;
  - Almarai 300 for big headings, key words grey (they replace the mustard marks), tile titles 400 / 22px;
  - corners: 32 hero, 24–28 tiles, 10 buttons, 16 fields;
  - 90px between sections, 16px between tiles;
  - the hero is a stone panel without the photo.
  Not applied: the hills drawings, the theme's new hero and layout. NOTE: light 300 headings replace the 2026-11-22 rule "every heading bold 700".
- **R6, 2026-12-21:** the owner reverted to the old design (overrides + air; R4 `lite.js` and R5 `kf.js` are now off, open them with `?lite=1` / `?kf=1`) and kept 2 things from the theme, in `mix.js` (`?mix=0` = without them):
  1. ground #F5F4F2 on every section, instead of the alternating greys;
  2. the theme borders ("flat, no shadow + big corners"): white cards with no shadow and no outline; corners 24 cards, 28 plans and forms, 10 buttons, 16 fields and wells; the popular plan has no ring (the badge stays).
  The open rows (problems, steps, FAQ from air.js) are unchanged.
- **R7, 2026-12-21:** "reduce the content more". `trim.js` (`?trim=0` shows everything) HIDES, does not delete, these parts:
  - the 3 problems and their summary;
  - the plan helper section;
  - the 4 steps and the video;
  - the clients section (placeholders only);
  - FAQ questions 6 and later;
  - the plans note that points to the plan helper.
  Their tabs are hidden too. `../section-bar.js` now skips tabs whose section is hidden, which changes nothing on other pages. Kept: hero, why, features, plans, FAQ (5), form. Then "change the 1st section and any place have a visual replace it with navy box": `box.js` (`?box=0`) gives the hero a solid navy background with no photo; the why picture is a plain navy box. Owner correction: "visuals = image or video", so the 2 drawn feature visuals were restored. The videos are hidden by trim.js and would be navy if shown.
- **R7c, 2026-12-21:** backgrounds: "don't make all sections the same, no white". Sections alternate #F5F4F2 and #ECEBE8 (features and FAQ are stone; `mix.js`). A light hero was built by mistake and reverted: the owner's "hero looks bad" meant the first section AFTER the sub-nav (why).
- **R7d, 2026-12-21:** the why section (first after the sub-nav), owner picked "compact side by side" (`trim.js`): the section fits its content (420px on desktop instead of a full screen, 80px padding), the navy box is as tall as the text, and the text is centred vertically.
- **Modern version, 2026-12-21:** "create a version with the new design we made, the modern one". `/lab/pages/emails-modern/` (`design-pages/emails-modern/`) is the same page and text with `kf.js` (the KaTechs flat theme) + `trim.js` + `box.js`, not the old design + `mix.js`. This page takes a `preset` prop for it. Under the flat theme the hero stays the theme's stone panel, not navy. The current version stays at `/lab/pages/emails-new/`.
- **R8, 2026-12-21 (owner notes):** of R4–R7 only the borders and background are good (`mix.js`); the rest is bad. `r8.js` (`?r8=0`):
  1. Breadcrumb band: the trail (plain links, no pill) above the title, on the right, not centred; the sub-text, buttons and ticks are hidden here; a little shorter; the bottom line kept.
  2. The sub-nav is a floating white pill, not a full bar.
  3. No form on service pages (a payment system comes later): the form is hidden; the order section is a navy CTA (title, ticks, urgency line, plus copies of the hero's 2 buttons; the "send your data" lead is hidden).
  Still open: a creative first section (after the sub-nav) for each page; an analysis of the most important section on each service page.
- **R9, 2026-12-21:** creative first section, owner picked "type your company name" (`name-hero.js`, `?r9=0`): a navy card where the visitor types the company name and sees info@ / sales@ / support@<name>.com live (tested: "Nile Foods" → nilefoods.com). The hero's buttons and ticks are copied under the why text. **New UI text for approval:** "اكتب اسم شركتك" and the default "yourcompany". Also: corners 12px everywhere (owner), buttons 10px. Analysis of the page's most important section: `ANALYSIS.md` (Plans; proposal to move it up).
- **R9b, 2026-12-21:** "remove cta": the order section (form and CTA) is hidden, and so is its tab "اطلب الخدمة". The page ends with the FAQ.
- **R9c, 2026-12-21:** room for the floating sub-nav: every section below it has 96px top padding (was 24–36px on features, plans and FAQ; `r8.js` + `trim.js`). Checked by clicking each tab: the first line is 93px below the pill, and nothing overflows.
- **R10, 2026-12-21:** breadcrumb band: the photo is back under the navy shade (`box.js` no longer replaces it), the sub-text is back under the title, and the content is further right, on the logo's edge (wrap 1290px). Tab jumps: sections landed at 172px, which left a strip of the previous section above them; they now land right under the navbar (`--wsv-nav-h: 109px` on desktop, `r8.js`). Active tab: hidden sections no longer count (`components/ContentNew/ContentPage.js`, one line), so the hidden "اطلب الخدمة" no longer stays lit. Checked by clicking each tab.
- **R11, 2026-12-21:** the breadcrumb band "looks so bad"; the owner picked "text card over photo" from 3 options (`r8.js`): the full photo under a light shade (30–50%), and a solid navy card on the right (600px, 12px corners) with the trail (current page cyan), the title (34px) and the sub-text. The card sits on the bottom line. No tag, buttons or ticks.
- **R12, 2026-12-21:** "no i dont want a box": the R11 card is removed. The text sits straight on the photo; the shade is dark navy on the right behind the text and fades to almost clear on the left (side fade), and is even on phones so the text stays readable. Line at the bottom kept.
- **R12b, 2026-12-21:** "now fade make it full": the shade covers the full width (navy 94% on the right to 86% on the left).
- **R12c, 2026-12-21:** "the content not aligned good": the band text is now flush with the logo's right edge (container 1290px); the block is 860px wide, so the title fits on one line (it used to leave "شركتك" alone), and the sub-text is at most 640px; 64px above the content and 64px above the bottom line.

## Responsive pass — 2026-12-07 (planner T-065…T-068)
Checked by `app/scripts/responsive-check.mjs` (360/390/768/1024: sideways overflow, text < 14px, taps < 44px, stretched images) + screenshots. No sideways overflow at any size.
- Fixed (`./responsive.js`): S2 problems on phone/tablet = one column, number beside title, no card padding (was 84px empty gaps, 2+1 on tablet); S2 laptop picture bigger on phone.
- Sub-nav pills 44px on touch (`./overrides.js`).
- Left as is: S3 feature cards mix start/centre alignment on phone (bento from desktop).
