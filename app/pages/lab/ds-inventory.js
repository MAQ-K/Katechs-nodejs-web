import React from "react";
import LabShell from "../../components/Lab/LabShell";
import { labGuard } from "../../utils/labData";

// T-048 (step 3) — every design system, page theme, try-out, doc and reference in the project,
// collected in one place and sorted by category so the user can review them. Planner → Design →
// "Everything collected" embeds this page. Nothing here is decided — step 4 edits and picks.
//
// `open`: a route (opens the page) or a repo path (opens the file in VS Code via vscode://).

const R = "d:/Work/katechs-nodejs-web/";

const CATS = [
  {
    id: "systems",
    title: "1. Design systems",
    note: "Whole systems: tokens + components meant to be reused across pages.",
    items: [
      { name: "Legacy template theme", what: "The original bought template: cyan $main-color #1dd3f8, Bootstrap 5, 4px radius, flaticon/boxicons, Almarai. Everything old on the site still sits on it.", used: "Old homepage /, about, contact, news, SSL, VPS, WordPress hosting, website-design, support…", open: ["/", "app/styles/style.scss"], status: "live" },
      { name: "Soft-emboss email theme", what: "White cards with the emboss shadow (no borders), 16px radius, navy popular card, sliding selection, calm motion. Approved as our BASE (2026-11-22) with ground #F2F2F2 + bold-by-size type.", used: "/services/emails/, copied by app-development and hosting", open: ["/lab/email-theme/", "/services/emails/", "new-design-system/email-theme-analysis.md"], status: "base" },
      { name: ".ds-* component layer", what: "Portable navy/cyan emboss components: buttons, cards, lists, splits, accordion, CTA, switch. Built from the services hub look.", used: "Order pages: website-order, hosting-order, digital-market-order, jobs", open: ["/lab/design-system-old/", "/website-order"], status: "live" },
      { name: ".ds-new-* monochrome (2026-09-01)", what: "Bordered monochrome cards, navy ink, no cyan. Was the target until 2026-11-19 — no longer.", used: "Only the lab page", open: ["/lab/design-system-old/"], status: "dropped" },
      { name: "New design system (decisions)", what: "The live list of decisions + open questions for the system we're building now.", used: "Lab only", open: ["/lab/new-design-system/"], status: "lab" },
      { name: "Claude designer's system", what: "Tokens + components the Claude designer derived from our handoff, applied to 4 pages. User not satisfied (T-045).", used: "Not on the site", open: ["new-design-system/claude-designer/delivery/tokens-and-components.md"], status: "rejected" },
    ],
  },
  {
    id: "pages",
    title: "2. Page themes (each page's own look)",
    note: "Pages that got their own visual pass. Each one is a separate mini-system in style.scss or styled-jsx.",
    items: [
      { name: "Hosting services (hosting-*)", what: "Email-theme emboss cards, navy popular plan with rotating beam, cPanel banner, feature grid.", used: "/services/hosting-services/", open: ["/services/hosting-services/"], status: "live" },
      { name: "App development (app-*)", what: "Carried over from the email theme: cyan, emboss, 16px; #f5f6f8 bands, navy dark band, 3D phone orbit, motion layer.", used: "/services/app-development/", open: ["/services/app-development/"], status: "live" },
      { name: "SEO (seo-*)", what: "Its own flat black/white editorial system ($seo-*), alternating bands, no cyan.", used: "/services/seo/", open: ["/services/seo/"], status: "live" },
      { name: "Digital marketing (dm-*)", what: "Visual pass on the UX prototype; navy base, cyan added back on request, AppDev-derived tokens ($dm-*).", used: "/services/digital-marketing/", open: ["/services/digital-marketing/"], status: "live" },
      { name: "Training (tr-*)", what: "Visual pass on the UX prototype, AppDev-derived tokens ($tr-*). The page is switched off (returns 404 on purpose).", used: "/training/ (hidden)", open: ["app/pages/training/index.js"], status: "dropped" },
      { name: "Web services hub (wsv-*)", what: "'Areas' page: off-white areas, navy, dome hero, coverflow carousel, vertical rail nav, packages, consulting area.", used: "/services/ and /services/[area]", open: ["/services/"], status: "live" },
      { name: "New homepage (HpNew, hp-*)", what: "Rebuilt homepage, styled-jsx per section: video hero slider, domain search, floating section nav, services sections. Each section looks good alone, not one page (T-049).", used: "/hp-new/", open: ["/hp-new/", "app/components/HpNew/README.md"], status: "draft" },
      { name: "Old homepage extra sections", what: "homepage-sections.css — sections added to the old homepage after the template build.", used: "/", open: ["app/styles/homepage-sections.css"], status: "live" },
      { name: "UX prototype layer", what: "ux-prototype.css — deliberately unstyled 'functional UX' layer under SEO, marketing and training.", used: "Under seo / digital-marketing / training", open: ["app/styles/ux-prototype.css"], status: "live" },
    ],
  },
  {
    id: "content",
    title: "3. Content-team pages (text + prototype)",
    note: "Pages the content team delivered with final text and their own prototype design. Redesign keeps the text (steps 7–9).",
    items: [
      { name: "General edits theme (base)", what: "Shared UI pass for every -new page: no navy dividers, .default-btn buttons, hero photo, sticky sub-nav offset.", used: "All -new pages that got a UI pass", open: ["app/components/ContentNew/themes/base.js"], status: "live" },
      { name: "New email page", what: "Team prototype + a UI pass that already applies the old email page look (emboss, cyan).", used: "/services/emails-new/", open: ["/services/emails-new/", "app/components/ContentNew/themes/emails.js"], status: "draft" },
      { name: "New SEO — packages v1 / v2", what: "Team prototypes, untouched.", used: "/seo-new/packages-v1, /seo-new/packages-v2", open: ["/seo-new/packages-v1", "/seo-new/packages-v2"], status: "draft" },
      { name: "New SEO — quote v1 / v2", what: "v2 has the general edits only (seo-v2 theme); v1 untouched.", used: "/seo-new/quote-v1, /seo-new/quote-v2", open: ["/seo-new/quote-v1", "/seo-new/quote-v2"], status: "draft" },
      { name: "New web services (5 pages)", what: "Team prototypes: hub, custom website, online store, Salla store, WordPress.", used: "/web-design-new/**", open: ["/web-design-new/", "/web-design-new/custom-website", "/web-design-new/online-store", "/web-design-new/salla-store", "/web-design-new/wordpress"], status: "draft" },
      { name: "Content source", what: "The team's source pages; build-content-new.js generates app/data/content-new/.", used: "—", open: ["content/"], status: "doc" },
    ],
  },
  {
    id: "lab",
    title: "4. Lab & try-outs",
    note: "Dev-only pages and experimental components.",
    items: [
      { name: "Design system lab (rebuilt)", what: "Step 4: the email theme as THE system, with the new ground + type and the card fixes. The old .ds-* / .ds-new-* page moved to /lab/design-system-old/.", used: "Lab", open: ["/lab/design-system/", "/lab/design-system-old/"], status: "base" },
      { name: "Components lab", what: "Component specimens.", used: "Lab", open: ["/lab/components/"], status: "lab" },
      { name: "Motion lab", what: "Motion / 3D / UI-kit experiments (emboss recipe, border beam, etc. came from here).", used: "Lab", open: ["/lab/motion/", "app/components/Motion/"], status: "lab" },
      { name: "Sections lab", what: "Self-contained styled-jsx sections: HeroBuildSmarter, CoverflowCarousel.", used: "Coverflow is used on /services/", open: ["/lab/sections/", "app/components/Sections/README.md"], status: "lab" },
      { name: "UI library", what: "Inspiration images and UI references library.", used: "Lab", open: ["/lab/ui-library/"], status: "lab" },
      { name: "Area transitions", what: "Transition experiments between page areas (services hub).", used: "Lab", open: ["/lab/area-transitions/"], status: "lab" },
      { name: "Email theme lab", what: "Step 2: email theme with ground #F2F2F2 + bold-by-size type, Original/New toggle.", used: "Lab", open: ["/lab/email-theme/"], status: "base" },
      { name: "Old template demos", what: "Template leftovers: service-details, style-3, style-4, old web services, HomeOne–HomeFive components.", used: "Not linked from the site", open: ["/services/style-3/", "/services/style-4/", "/services/service-details/", "/services/old-web-services"], status: "dropped" },
    ],
  },
  {
    id: "docs",
    title: "5. Documents",
    note: "Written specs, analyses and handoffs.",
    items: [
      { name: "Design system docs (old)", what: "design-system.md, design-system-export.md, elements code.md, scroll-snap-mechanism.md.", used: "—", open: ["docs/design-system/design-system.md", "docs/design-system/design-system-export.md", "docs/design-system/elements code.md", "docs/design-system/scroll-snap-mechanism.md"], status: "doc" },
      { name: "Homepage vision", what: "VISION.md, README, description, Homepage.pdf, structure drafts.", used: "—", open: ["docs/homepage/VISION.md", "docs/homepage/README.md", "docs/homepage/structure-drafts"], status: "doc" },
      { name: "Inspiration analysis", what: "Art Director's analysis of the 5 inspirations (2026-11-19).", used: "—", open: ["new-design-system/inspiration-analysis.md"], status: "doc" },
      { name: "Email theme analysis", what: "Step 1 (2026-11-22). 4 open questions: cyan, button, icons, shadows.", used: "—", open: ["new-design-system/email-theme-analysis.md"], status: "base" },
      { name: "Claude designer handoff", what: "README, 01 design direction, 02 current system, 03 inspirations, page snapshots.", used: "—", open: ["new-design-system/claude-designer/README.md", "new-design-system/claude-designer/01-design-direction.md", "new-design-system/claude-designer/02-current-design-system.md"], status: "doc" },
    ],
  },
  {
    id: "refs",
    title: "6. Inspirations & assets",
    note: "Reference images and source visuals.",
    items: [
      { name: "New DS inspirations (5)", what: "Ocamba, Metafore, UX Creatives, Luxura, Whenevr.", used: "—", open: ["new-design-system/design system inspirations/"], status: "doc" },
      { name: "Old DS inspirations (4)", what: "cards, img, split-img, tags style.", used: "—", open: ["docs/design-system/inspirations/"], status: "doc" },
      { name: "Homepage inspirations", what: "Homepage references and images.", used: "—", open: ["docs/homepage/inspirations/", "docs/homepage/images/"], status: "doc" },
      { name: "Design assets", what: "Source images, mockups, screenshots, 'Visuals Creating area'.", used: "Not served", open: ["design-assets/"], status: "doc" },
    ],
  },
  {
    id: "outside",
    title: "7. Outside designers' work",
    note: "Work delivered by people/agents outside the repo team.",
    items: [
      { name: "Claude designer delivery (4 pages)", what: "Homepage, old email, new email, SEO packages v1 redesigned as static HTML. Grey placeholder visuals, template-like split heroes.", used: "Not on the site", open: ["new-design-system/claude-designer/delivery/"], status: "rejected" },
    ],
  },
];

const STATUS = {
  base: ["Our base", "#0a7d3b"],
  live: ["Live on site", "#0a1f44"],
  draft: ["Draft page", "#7a5a00"],
  lab: ["Lab only", "#555"],
  doc: ["Doc / ref", "#555"],
  dropped: ["Dropped", "#a33"],
  rejected: ["Rejected", "#a33"],
};

const href = (o) => (o.startsWith("/") ? o : `vscode://file/${R}${o}`);
const label = (o) => (o.startsWith("/") ? o : `📄 ${o.split("/").filter(Boolean).pop()}`);
const total = CATS.reduce((n, c) => n + c.items.length, 0);

const Inventory = () => (
  <LabShell
    active="New DS"
    title="Everything collected"
    subtitle={`Step 3 — every design system, page theme, try-out, doc and reference in the project (${total} items, ${CATS.length} categories). Routes open the page; 📄 opens the file in VS Code. Nothing decided here — step 4 edits and picks.`}
  >
    <nav className="inv-jump">
      {CATS.map((c) => (
        <a key={c.id} href={`#${c.id}`}>
          {c.title.replace(/^\d+\. /, "")} <span>{c.items.length}</span>
        </a>
      ))}
    </nav>

    {CATS.map((c) => (
      <section className="inv-cat" id={c.id} key={c.id}>
        <h2>{c.title}</h2>
        <p className="inv-note">{c.note}</p>
        <div className="inv-grid">
          {c.items.map((it) => (
            <div className="inv-item" key={it.name}>
              <div className="inv-top">
                <b>{it.name}</b>
                <em style={{ color: STATUS[it.status][1], borderColor: STATUS[it.status][1] }}>{STATUS[it.status][0]}</em>
              </div>
              <p>{it.what}</p>
              <small>Used on: {it.used}</small>
              <div className="inv-links">
                {it.open.map((o) => (
                  <a key={o} href={href(o)} target={o.startsWith("/") ? "_blank" : undefined} rel="noreferrer">
                    {label(o)}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    ))}

    <style jsx>{`
      .inv-jump {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 0 0 28px;
      }
      .inv-jump a {
        padding: 6px 12px;
        border: 1px solid var(--lab-line);
        border-radius: 100px;
        font-size: 13px;
        color: inherit;
      }
      .inv-jump span {
        color: var(--lab-dim);
      }
      .inv-cat {
        margin: 0 0 40px;
        scroll-margin-top: 80px;
      }
      .inv-cat h2 {
        font-size: 18px;
        margin: 0 0 4px;
      }
      .inv-note {
        color: var(--lab-dim);
        margin: 0 0 14px;
      }
      .inv-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 14px;
      }
      .inv-item {
        border: 1px solid var(--lab-line);
        border-radius: 12px;
        padding: 14px 16px;
        display: grid;
        gap: 6px;
        align-content: start;
      }
      .inv-top {
        display: flex;
        justify-content: space-between;
        gap: 10px;
        align-items: start;
      }
      .inv-top em {
        font-style: normal;
        font-size: 11px;
        white-space: nowrap;
        border: 1px solid;
        border-radius: 100px;
        padding: 1px 8px;
      }
      .inv-item p {
        margin: 0;
        line-height: 1.55;
        font-size: 14px;
      }
      .inv-item small {
        color: var(--lab-dim);
      }
      .inv-links {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 12px;
        font-size: 13px;
      }
      .inv-links a {
        text-decoration: underline;
        word-break: break-all;
      }
    `}</style>
  </LabShell>
);

export async function getServerSideProps() {
  if (labGuard()) return { notFound: true };
  return { props: {} };
}

export default Inventory;
