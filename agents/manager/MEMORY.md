# Manager memory

## Where we left off
_Updated 2026-12-22_
- **2026-12-21/22: simpler site (boss: "site is full").** All 10 service pages have the simpler design
  (`app/design-pages/simple.js` shared; email + app have their own layers), cuts per `app/design-pages/CONTENT-CUTS.md`.
  Custom website cuts still waiting for the owner. Images list: `visuals/<page>/IMAGES.md` (root folder, one per service page; files get delivered there).
- **NO FORMS on service pages, ever (owner 2026-12-22):** orders will connect to a whole system later. Order /
  quote / plan buttons open WhatsApp until then. T-070 intake forms dropped (code left unused in `design-pages/intake/`).
- **Functional requirements (planner plan "FR", paused 2026-12-08: owner "we will talk about them later").**
  Order now: pricing by country → English.
  1. **Pricing by country (T-071, todo):** Egypt ج.م, KSA ر.س, Syria SYP, everyone else USD; separate price lists; a
     visitor sees only their country's prices (no switcher). **Build with demo prices; the owner sends the real list
     later.** Not behind Cloudflare (checked 2026-12-08: knoztech nameservers, LiteSpeed) → server-side GeoIP.
  2. **English (T-072, todo):** all pages + language button; proposal `/en/` URLs + hreflang, after Arabic is final.
- **Visuals plan screen:** `/lab/visuals/` (T-073, review), built from `docs/visuals/NEEDED.md`; keep that file true.
  Owner rejected the stats / "who acts" version: they want plainly each page and what it needs.
- **2026-12-08: homepage responsive + owner's responsive notes done, in review (T-058, T-065…T-067).** Below 992px
  every design page's section tabs = bottom previous/next bar (`app/design-pages/section-bar.js`, owner's idea).
  Waiting: phone check; pick an idea for text-heavy tiles (T-069); Emails/Hosting headings in the note were empty.
- **2026-12-07 responsive pass 1 (T-065…T-068, review):** SEO, email, the other 8 service pages, 4 sub pages. Tool:
  `app/scripts/responsive-check.mjs` (run with `node --experimental-websocket`, Node 20). Per-page fixes live in
  `<page>/responsive.js` (seo, emails-new) or the shared kit styles. **Open for the owner:** shared navbar is cramped
  at 768–1199 (2-line menu), footer links 27px tall, WhatsApp/back-to-top buttons cover text on phones (all
  Layouts = live site); long plan stacks on phone (carousel?); privacy contents box on phone.
- **Owner note (2026-12-07): each service page needs a breadcrumb image** (T-063, list in `docs/visuals/NEEDED.md`).
- **2026-12-07: about-us, contact, privacy-policy, jobs built (R1, in review, T-062)** at `/lab/pages/<key>/`, shared
  shell `app/design-pages/company/`. Waiting on the owner: review, privacy-policy approval, open points in NOTES.md.
- **Urgent: the contact form's reCAPTCHA key fails ("Invalid key type"), today's page too** (T-064).
- **2026-12-07 review round 2:** hosting and app fixes done, in review. **Marketing note still open:** it arrived cut
  off ("make the visual in the left in the 1st section hav…") — get the rest from the owner.
- **2026-12-07: app, marketing, hosting pages built (R1, in review, T-061)** at `/lab/pages/app-development/`,
  `/lab/pages/digital-marketing/`, `/lab/pages/hosting/`. Content was written by the Manager from the keyword sheets
  (`content/App-Services/`, `content/Digital-Marketing-Services/`, `content/Hosting-Services/`, each with SEO-NOTES.md
  of facts to confirm). Single text source `new-design-system/wireframes/_gen/data.js` → `gen.js` (content +
  wireframes) and `gen-design.js` (design-page data.js/head.js). Shared parts in `app/design-pages/svc-kit/`.
  Waiting for the owner to review all three.
- **2026-12-07 design system:** main FAQ = the old app page's FAQ (centred head, one column of white rows that lift);
  the previous one kept as "old FAQ" (`.eds-faq.old`). Card shadows are thinner (`--eds-raise*`; old values kept as
  `--eds-raise-old*`).
- **2026-12-07 homepage R16 (in review):** marketing/SEO section: R16 navy drawn-results idea rejected ("really bad"); R17 = #030916 +
  "3 steps as big numbers", thin shadows, bottom sections (logos, testimonials, FAQ) finished.
- **One currency rule applies to every service page** (owner reminded 2026-12-07): the ج.م/ر.س switch was removed
  from emails-new (hidden in overrides) and the hub (data + the "Gulf prices" FAQ question).
- **REMIND THE OWNER AT THE START OF THE NEXT SESSION (owner asked, 2026-12-05):** use the **wireframe
  method** (see "How we work") for the other pages, and tell them we already did the SEO page with it.
- **2026-12-05: SEO page R1 + R2 done with the wireframe method (owner: "good result").** Content =
  quote V2. Wireframes `new-design-system/wireframes/seo/`; page `app/design-pages/seo/`, view
  `/lab/pages/seo/`. Next: finish the other pages' designs with the same method (email T-050, web
  services T-052), and continue the SEO page (open items in its NOTES.md: hero visual, missing case /
  testimonial / screenshot material, form endpoint, phones review).
- **2026-11-30 later: testing the visual process.** New email page, section 1: Quill's request is approved
  (`docs/content-review/requests/emails-new.md`). Now discussing the video with the Video Producer
  (`docs/video/EML-V01/brief.md`, DRAFT). Waiting for the owner on: style, silent, production route,
  references; what happens to mail when an employee leaves. It is a TEST: no planner task for the video.
  The email page `air.js` lighter layer (`?air=0` compares) is not yet confirmed by the owner.
  `docs/content-review/visuals/` = old rejected trials.
- **2026-11-30: homepage design DONE (owner: "good results")** — `/lab/pages/homepage-original/`
  (`app/design-pages/homepage-original/`: the original `/hp-new/` components + `overrides.js`, `marks.js`,
  `phones3d.js`, forks in `sections/`; rounds R1–R12 in its NOTES.md). The draft-based `design-pages/homepage/`
  (Main.dc.html) is abandoned. **Keep in mind:** the SEO/marketing section style may change; the TEXT will
  change for sure; NEW VISUALS are coming for almost the whole page (Designer Brief); **RESPONSIVE still
  needs a pass** (designed on desktop only — planner T-058).
- **Next up in plan L1st:** step 7–9 redesign the new email / SEO / web services pages, and the Designer Brief
  (steps 10–12). Ask the owner which first.
- When the user says "exactly replace / make it the same", match pixel for pixel (structure, nav,
  heights), never a restyled port. Ask about the scope if there's any doubt (2026-11-22 correction).
- Manager created today. Next step: **build the rest of the team together**, one agent at a time.
- 2026-11-19: app moved to `app/` and verified (all main routes 200 on port 3001). Leftover: an empty
  `Web\Backup\ar` folder held open by an old dev server (node pid 7892 under cmd 7044, started 10:42 from
  the old folder, still on port 3000 and returning 500). User stops it, then deletes `Web/`.
- 2026-11-19: `pages/offers.js` fixed, `npm run build` passes (T-022 in review). After the next deploy,
  check the Google Ads "مشاهدة صفحة" conversion still records.
- 2026-11-19: Planner moved into the project: `localhost:3000/lab/planner/`, data in
  `agents/manager/planner.json`. The claude.ai copy (artifact MiDKuYoSVdduEany33P8tm) is retired and no
  longer updated; delete it only if the user asks.
- 2026-11-19: User archived all 12 old plans (G1–G12) — "a lot to do in a short time", starting fresh.
  Their 41 tasks are now all marked `done` in the planner (not confirmed with the user, see below).
- 2026-11-19: Current plan is L1st "Pages Finish" (2026-11-19 → 2026-11-26). The Claude designer delivered
  (`claude-designer/delivery/`); **the user is not satisfied with the result**. Parked: we work on it later
  (T-045). Start by finding out what's wrong with it before asking for a new round.
- **2026-11-22 new direction for L1st (user, confirmed). Tasks get added only after we analyse each point:**
  1. Design system = the **old email page** `/services/emails/` theme → analyse it, make it a reusable theme
     (don't apply to pages yet), with the new ground `#F2F2F2` + the new typography (Almarai, weight by
     level). First **collect all past design systems/try-outs, edit them, pick the one, make it ours**.
  2. Homepage `/hp-new/`: each section looks good alone but the page isn't cohesive. No solution yet —
     figure it out together.
  3. Content ready for 3 of 6 services (SEO, email, web services); hosting, app, marketing still missing.
  4. Each ready service came with final text + a prototype design; redesign the prototype, keep the text.
  5. The user has more points to add — leave room, don't guess.
  Tasks T-046…T-055 in the planner, in the user's order: email theme analysis → new bg/type → DS clean-up →
  homepage → redesign 3 pages → Designer Brief (still on). No deadlines until the user assigns them.
  T-045 closed (replaced).
- Urgent and open: SendGrid key rotation (T-004),
  confirm the knoztech.com domain (T-039), server-side reCAPTCHA + escaping on the contact APIs (T-037, T-038).

## The user
- Owns the Katechs website project (RTL Arabic site for katechs.com). Writes to the Manager in English.
- Works from more than one device. Syncs by pushing and pulling git manually. Agents never run git.
- Likes things simple. Asked for a simpler, dark planner over a feature-heavy one.
- Wants to plan *with* the Manager and decide, not be handed finished surprises.

## Design update — decided 2026-11-19 (user answered the 8 questions)
- An **update** of the current system, not a new one.
- Ground `#F2F2F2` neutral grey · white panels OK · borderless panels for sibling items only ·
  **no accent** (cyan retired) ·
  **typography (approved 2026-11-22): every heading bold 700, hierarchy by size** (hero 54 / section 34 /
  card 19 / body 15–16). Light hero and two-tone + 800 were tried and rejected as "not compatible" — the
  email theme is one-weight; Almarai doesn't mix weights well ·
  titles centred for openers / right-aligned for content sections · navy pill + plain left arrow.
- **Shadows still open**: user "doesn't know" — decide by eye from the Claude designer's versions.
- Recorded in `new-design-system/claude-designer/01-design-direction.md` §4 and the lab page.

## Design taste (from plan L1st, 2026-11-19)
- Pure white backgrounds are too harsh on the eye — wants a softer ground.
- Dislikes boxes and borders, dislikes icons, dislikes anything that looks AI-generated.
- The design system is being recreated; the 2026-09-01 monochrome `.ds-new-*` (bordered cards) is
  no longer the target.
- **`new-design-system/`** (repo root, created by the user 2026-11-19) is the working folder for the new
  system: inspirations in `design system inspirations/`, analyses as Markdown there.
- The new system's live page is `app/pages/lab/new-design-system.js` (WHY / DECISIONS / OPEN lists, then real
  CSS + specimens as decisions land). Planner → Design → "New design system" embeds it; "Current system"
  embeds the real `/lab/design-system/`. Record every decision there.
- Site visuals are made by a **human designer** who doesn't know web design. They need a written
  document (not made yet): service brief, design goals, inspirations. That's the "designs / visuals"
  part of plan L1st.

## How we work
- **Wireframe method for page redesigns (owner approved 2026-12-05, "we will use this method again"):**
  1. Owner names the content reference (e.g. SEO quote V2).
  2. Greyscale wireframes in `new-design-system/wireframes/<page>/`: `01-current.html` (today's layout)
     + `02-proposal.html` (new layout). Same text word for word, same section order and headings;
     verify text by script against the content source. English notes per section, toggleable.
  3. Owner picks → build fully on the design system in `app/design-pages/<page>/` (`data.js` text,
     one file per section, `styles.js` scoped), view `/lab/pages/<page>/`.
  4. Round 2: interactions + drawn visuals (no invented copy, no fake numbers, no icons, reduced motion).
  5. Check by screenshots at 1440 and 390 + text script; log rounds in the page's NOTES.md.
  6. **When a page design is done, list its needed visuals in `docs/visuals/NEEDED.md`** (owner rule
     2026-12-06): "in the page … / in the section … / a visual that expresses …" + the stand-in now.
- **Section patterns (owner 2026-12-06):** shared `app/design-pages/patterns.js` (flat navy lines, no glow or
  gradient; some sections yes, some no; one navy section allowed). Reuse on other pages.
- Currency: ج.م only on service pages for now (owner 2026-12-06); to be replaced by pricing by country (T-071, 2026-12-08).
- **Think with the user, don't jump to execution** (2026-11-19, user correction). When they share a plan
  or a problem, help figure out the solution: ask, lay out options and trade-offs, point out gaps. Don't
  answer with a schedule or start building unless they ask for that.
- Ask before building a guess from an ambiguous sketch or annotation; the user reverts hard on misses.
- Desktop sections fill exactly one screen below the sticky bars. Never shrink, never overflow.
- UI references: 21st.dev and dribbble.com, section by section, several picks, as screenshots, not code.
- Design passes use the `ui-ux-pro-max` skill, then a `design-taste-frontend` check.
- Show work before calling it done (`review` status until the user has seen it).

## Standing decisions
- 2026-11-19: `brain/` and the old 6-agent system removed. The planner and this memory replace them.
- 2026-11-19: Repo layout is `app/`, `content/`, `docs/`, `design-assets/`. Backups moved out to
  `D:\Work\katechs-backups` (delete later, T-044).
- 2026-11-19: The Manager is the default identity of every session in this repo, memory kept in the repo.
- 2026-10-15: Web services split into a hub + one page per service. The consulting area on the hub
  stays untouched.
- 2026-11-22: Design system rebuilt at `/lab/design-system/` (step 4, in review): email theme + #F2F2F2 +
  bold-by-size + card fixes, real CSS scoped `.eds-*`. Old `.ds-*` page → `/lab/design-system-old/`.
  2026-11-22 user edits: **cyan = primary button** (navy text, shine), no navy buttons; **images = borderless
  screen** (no border/shadow, 6px radius, like inspo1); **mustard spice #E0A82E** (badge, marks, step numbers);
  CTA rebuilt as a white tile (navy slab rejected). Open: Q3 icons, confirm shadows. Applying = step 5.
- **2026-11-22: THE design system = `/lab/design-system/` (`app/pages/lab/design-system.js`, `.eds-*`).** User:
  "this is our new design system". Every new page / redesign follows it. Step 5 moves it into style.scss.
  Written spec: `new-design-system/DESIGN-SYSTEM.md` — keep it in sync with the lab page.
- **2026-11-22: page-design workspace = `app/design-pages/`** (user chose "inside app, own folder"). Not the
  live site. `system.js` = the one .eds CSS source (lab page imports it too); one folder per page
  (design files + `NOTES.md`); viewed at `/lab/pages/<page>/` (iframe of
  `/api/lab/design-pages/<page>/…`). Used for homepage now, then emails / SEO / web services.
  **Homepage = the Claude Design export `KaTechs Homepage Draft-project`** copied to
  `app/design-pages/homepage/Main.dc.html` (+assets). My React rebuild from the spec md was rejected
  ("not the same") — use the user's draft files as-is and iterate on them.
- 2026-11-22: The design system base is the old email page theme (`/services/emails/`). The 2026-09-01
  monochrome `.ds-new-*` direction is no longer the target.

## Team
- **Claude designer** — third-party AI designer (Claude Design), added 2026-11-19. Handoff folder
  `new-design-system/claude-designer/` (README, 01 direction = an UPDATE not a new system, 02 current
  system, 03 inspirations, pages/ snapshots). Delivers back into `claude-designer/delivery/`. The 8
  "Default — to confirm" items in 01-design-direction.md are for the user to decide from its versions.
- **Art Director** (`.claude/agents/art-director.md`, notes in `agents/art-director/NOTES.md`) —
  created 2026-11-19. Writes the Designer Brief (`docs/designer-brief/BRIEF.md`) for the human designer:
  edited photos + device mockups, English, many visuals. Brief not started yet.
- **Content Strategist (Quill)** (`.claude/agents/content-strategist.md`) and **Video Producer**
  (`.claude/agents/video-producer.md`), created 2026-11-30; notes in `agents/<name>/NOTES.md`. Quill
  suggests text changes and applies only approved ones. The Video Producer asks before spending credits.
- **Visual process (owner, 2026-11-30):** Quill finds the places needing a visual and what the visitor must
  see (one request each, never how) → owner reviews → for video: owner + Manager + Video Producer agree
  design/style/details → video made → owner reviews. How the video file gets produced is still open.
- The owner wants short answers, and agents run only when they give a task (2026-11-30 corrections).
- Before the Art Director, only the Manager existed. The planner's Agents tab lists the planned roles (Prism, Forge,
  Pulse, Quill, Beacon, Lens). Each becomes real when the user and the Manager build it together.
