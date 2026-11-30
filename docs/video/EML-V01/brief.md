# EML-V01 brief (DRAFT, under discussion)

_2026-11-30. The request is approved (`docs/content-review/requests/emails-new.md`). Nothing below the
"Fixed" part is decided. No script or storyboard yet._

## Fixed (from the approved request)
- **One message:** with email in the company's name, clients trust it more, the mail stays the
  company's, and offers get seen.
- **Viewer:** the owner or manager of an Arabic-speaking business.
- **Where it plays:** the image slot beside the lead text, about 600x350 on desktop. The three problem
  columns and the solution line stay below it.
- **Story:** (1) free address vs company address on a price offer, (2) an employee leaves, (3) spam vs
  inbox with correct authentication. End: one company email answers all three, prepared by Katechs,
  managed from one panel.
- **Don't show:** plans, prices, storage, documents, meetings, phone setup, a feature or panel tour,
  invented names, numbers or results, a delivery guarantee.
- Works muted. Arabic, RTL.

## Call to action (proposed)
None inside the video. The page carries on to the plans.

## Proposed direction
- **Look:** flat motion design in the design system: grey ground, white tiles, Almarai, navy ink, one
  mustard touch on the sender address. One large mail row or object at a time. No people, icons,
  laptop mockup, 3D or copied Gmail interface.
- **Real things rule:** these drawn mail rows are diagrams, not product screens. They must not pose as
  Gmail or Katechs screens. Needs the owner's yes.
- **Story:** one before/after change per problem, in the same place on screen. Very few words, because
  the text below already explains each problem.
- **Length:** about 30 s.
- **Playback:** starts muted when in view, plays once, holds the last frame, replay button. Poster only
  for reduced motion.
- **Sound:** none. No voice-over, no music.
- **Size:** 16:9, 1920x1080 master. At 600 px wide it shows at 31%, so main text is at least 56 px on
  the master. On phones (about 360 px wide, 19%) it needs about 80 px; test this first.

## Facts
| Fact | State |
|---|---|
| Accounts can be added, disabled and have passwords changed from one panel | On the page (features, «إدارة سهلة») |
| Katechs sets domain authentication so mail reaches the inbox | On the page (FAQ, mail security). Must not become a guarantee |
| Company accounts belong to the company, not the employee | On the page (FAQ) |
| When an employee leaves: can the company read the old mail or pass it on? | **Not confirmed** |
| Both points hold for Katechs mail, Google Workspace and Microsoft 365 | **Not confirmed** |

## Production route (not decided)
Checked on this computer, 2026-11-30:
- **Present:** Node, Chrome, Python with Pillow, OBS Studio, Photoshop 2022; in the app: framer-motion,
  three, sharp.
- **Not found** (PATH, app packages, Program Files): ffmpeg, Remotion, After Effects, Premiere,
  Blender.

| Route | What it takes | Cost |
|---|---|---|
| A. Animation in code (pick) | Built in HTML in the browser, then exported to MP4 by OBS capture (a person, may drop frames) or with ffmpeg (free, not installed, install needs a yes). Building it is code: the Video Producer needs permission, or another agent builds it | No paid tool planned |
| B. Human motion designer | Gets the brief, script and storyboard | Unknown |
| C. Generation tool | Spends credits, may upload files; high risk of the AI look and broken Arabic | Unknown, not checked. Not recommended |

## References
None yet. Wanted from the owner: 2 or 3 short product explainers they like and 1 they dislike.

## Still to do after approval
Script, storyboard, one short test (one scene, checked at 600 px and at phone width), then production.
Delivery details (format, file size, poster, captions) follow the route.
