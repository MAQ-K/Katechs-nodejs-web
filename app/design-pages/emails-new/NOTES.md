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

## Responsive pass — 2026-12-07 (planner T-065…T-068)
Checked by `app/scripts/responsive-check.mjs` (360/390/768/1024: sideways overflow, text < 14px, taps < 44px, stretched images) + screenshots. No sideways overflow at any size.
- Fixed (`./responsive.js`): S2 problems on phone/tablet = one column, number beside title, no card padding (was 84px empty gaps, 2+1 on tablet); S2 laptop picture bigger on phone.
- Sub-nav pills 44px on touch (`./overrides.js`).
- Left as is: S3 feature cards mix start/centre alignment on phone (bento from desktop).
