import React from "react";
import LabShell from "../../components/Lab/LabShell";
import { labGuard } from "../../utils/labData";

// T-046 (step 1) — the old email page theme analysis, shown visually for review in
// Planner → Design → "Email theme analysis". Text source: new-design-system/email-theme-analysis.md
// (keep both in sync). Revised 2026-11-22 from computed styles: card section rebuilt.
// Every specimen below uses the theme's real values.

const COLORS = [
  ["Page ground", "#FFFFFF", "Every section except features → #F2F2F2 (step 2)"],
  ["Band", "#F7F8FA", "Features section → #E9E9E9"],
  ["Navy", "#0A1F44", "Popular plan card, plan buttons, plan ticks (8% tint)"],
  ["Accent (cyan)", "#1DD3F8", "Eyebrows, hero button, active tab, popular badge, 'pick' link, FAQ +, ring, feature badges — Q1"],
  ["Cyan tint", "#EAFCFF", "Selected type card, hero box (→ #BCE8F3), icon wells #F6FDFF"],
  ["Navbar", "#060C4A", "Header"],
  ["Headings", "#212121", ""],
  ["Body", "#4D4D4D", ""],
  ["Disabled", "#9CA3AF", "Plan features not included"],
  ["FAQ question bar", "#F4F4F4", "From the accordion library, not the theme"],
];

const TYPE = [
  ["Hero title", 54, 700, "بريدك الإلكتروني بإسم نشاطك التجاري", "was 42px — now 54px (step 2)"],
  ["Section title", 34, 700, "اختر الباقة المناسبة لنشاطك", "was 30–34px"],
  ["Plan title", 20, 700, "بريد إلكتروني احترافي", "site-wide plan block"],
  ["Price", 32, 700, "1,039 ج.م", ""],
  ["Body", 16, 400, "احصل على بريد إلكتروني احترافي يعكس هوية علامتك التجارية.", "15–16px / 1.8"],
  ["Small", 14, 400, "لكل مستخدم في الشهر", "13–14.5px"],
];

// The four strengths of the same recipe — exact values from the live page.
const SH = {
  heavy: "0 24px 48px -20px rgba(15,23,42,.18), 0 8px 16px -10px rgba(15,23,42,.12), inset 0 -10px 0 rgba(0,0,0,.03), inset 0 6px 0 rgba(255,255,255,.55)",
  standard: "0 7.77px 16px rgba(15,23,42,.06), 0 3px 3px rgba(15,23,42,.08), inset 0 -8px 0 rgba(0,0,0,.03), inset 0 4px 0 rgba(255,255,255,.6)",
  light: "0 5px 11px rgba(15,23,42,.055), 0 2px 2px rgba(15,23,42,.09), inset 0 -5px 0 rgba(0,0,0,.03), inset 0 2.5px 0 rgba(255,255,255,.55)",
  flat: "0 5px 11px rgba(15,23,42,.05), 0 2px 2px rgba(15,23,42,.07)",
};

const LAYERS = [
  ["0 7.77px 16px rgba(15,23,42,.06)", "Soft drop — lifts the card off the ground"],
  ["0 3px 3px rgba(15,23,42,.08)", "Contact shadow — a tight dark line right under the edge"],
  ["inset 0 -8px 0 rgba(0,0,0,.03)", "Bottom LIP — an 8px darker band inside the bottom edge. The signature you actually see."],
  ["inset 0 4px 0 rgba(255,255,255,.6)", "Top highlight — invisible on white cards; shows on tinted / navy surfaces and a little on #F2F2F2"],
];

const STRENGTHS = [
  ["Heavy", "heavy", "Hero image box", "−10 / 6px"],
  ["Standard", "standard", "Type cards, plan cards", "−8 / 4px"],
  ["Light", "light", "Pill tabs", "−5 / 2.5px"],
  ["Flat", "flat", "FAQ rows", "no lip"],
];

const CARDS = [
  ["Service-type cards", "Standard emboss, radius 5px (the only non-16 card), padding 32/28. Icon well 62px r8 #F6FDFF with the brand logo (almost invisible on white). Selected: a cyan-tint layer slides card to card and sits OVER the inset shadows — so the selected card loses its lip and looks flat. 'اختر هذه الباقة' fades in cyan."],
  ["Plan cards (site-wide since 2026-09-02)", "Standard emboss, r16, padding 32/26. Order: badge (popular only, cyan pill, navy text) → icon well 50px r14 → title 20 → price 32 → monthly → hairline → ✓/✗ list (navy ticks on 8% navy) → full-width NAVY button r10 → note. Shared with hosting, app, SEO, marketing, training."],
  ["Popular plan", "Same card, navy #0A1F44 surface (the white top highlight shows here). White text, ticks 16% white, button inverts to white/navy. Wrapped in a 2px rotating light ring (cyan → teal → white, r18, 7s / 2.2s on hover)."],
  ["Pill tabs", "Light emboss, r100, white, icon + label. Active: a cyan fill slides between tabs, text turns white."],
  ["Hero image box", "Heavy emboss, r16, cyan gradient #EAFCFF → #BCE8F3, a floating envelope ICON (no real image), 3D tilt ±10°."],
  ["Feature cards (bento)", "OFF-RECIPE: 1px border, no shadow at rest, r16, padding 40/32. Inside: bordered stat pill, bordered icon rings, bordered chart box (#FAFAFA). Boxes inside boxes."],
  ["FAQ rows", "White r16, flat emboss (no lip). Question bar is GREY #F4F4F4 (library CSS) — rows read as grey bars. The whole list has a 1px library BORDER around it. + in a cyan-tint circle rotates to ×."],
];

const GOOD = [
  "The emboss tile — depth + a bottom lip instead of borders. Fits 'no boxes, no borders'.",
  "One recipe at four strengths — a clear rule for how raised something is.",
  "The plan card is already site-wide (6 pages) — our closest thing to a real component.",
  "The navy popular card with the inverted button — strong, no extra colour.",
  "Sliding selection (cards + tabs) — the signature interaction.",
  "Calm, single-curve motion.",
];

const BAD = [
  ["Feature cards use borders", "+ bordered rings and chart boxes inside → move to emboss, drop inner borders."],
  ["FAQ: library border + grey #F4F4F4 bars", "→ remove the wrapper border; bars become white tiles."],
  ["Selected type card loses its lip", "The tint layer covers the inset shadow → tint under the shadow."],
  ["Type cards 5px radius", "→ 16px."],
  ["Plan cards lift twice", "CSS −6px + framer −8px → one lift."],
  ["Top highlight tuned for white", "Check on #F2F2F2 (looked fine in step 2)."],
  ["Icon wells invisible on white", "Only hold logos/icons → drop or make real panels."],
  ["Two button systems", "Cyan + shine (hero) vs navy flat (plans) — Q2."],
  ["Cyan spread across the page", "Q1."],
  ["Icons everywhere", "Q3."],
  ["No real visuals", "Designer Brief."],
  ["Section heights follow content", "One-screen rule."],
];

const QUESTIONS = [
  ["Cyan", "(a) keep, (b) navy everywhere — the plans already are, or (c) only for small things: badge, active tab, ring?"],
  ["Button", "The navy flat button from the plans everywhere, the cyan with shine, or the decided navy pill + plain arrow?"],
  ["Icons", "Remove them all, or keep only functional ones (✓ / ✗, +)?"],
  ["Shadows", "Adopt the emboss tile, with its 4 strengths, as THE card system?"],
];

const Tile = ({ shadow, children, style }) => (
  <div className="ea-tile" style={{ boxShadow: shadow, ...style }}>
    {children}
  </div>
);

const Analysis = () => (
  <LabShell
    active="New DS"
    title="Old email page — theme analysis"
    subtitle="Step 1, revised from what the browser renders (computed styles + close-ups). Source: /services/emails/ — components/Emails/, style.scss ~6740–7660, the site-wide plan block ~17390, and the accordion library CSS."
  >
    <div className="ea-links">
      <a href="/services/emails/" target="_blank" rel="noreferrer">Open the original page ↗</a>
      <a href="/lab/email-theme/" target="_blank" rel="noreferrer">Open with step 2 applied ↗</a>
    </div>

    <section className="ea-sec">
      <h2>1. How the cards are made — the soft-emboss tile</h2>
      <p className="ea-dim">White, no border, radius 16px, four shadow layers. What you actually see: a white tile with a thicker grey lip along the bottom — like a key cap.</p>
      <div className="ea-anat">
        <div className="ea-ground white">
          <Tile shadow={SH.standard} style={{ width: 260, height: 170 }}>
            <b>Standard tile</b>
            <small>look at the bottom edge</small>
          </Tile>
        </div>
        <ol className="ea-layers">
          {LAYERS.map(([v, d]) => (
            <li key={v}>
              <code>{v}</code>
              <span>{d}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="ea-sec">
      <h2>2. One recipe, four strengths</h2>
      <p className="ea-dim">Depth scales with importance. Top row on the original white, bottom row on the new #F2F2F2.</p>
      {["white", "grey"].map((g) => (
        <div className={`ea-ground ${g}`} key={g}>
          {STRENGTHS.map(([n, k, used, lip]) => (
            <Tile key={k} shadow={SH[k]} style={{ width: 200, height: 130 }}>
              <b>{n}</b>
              <small>{used}</small>
              <small>{lip}</small>
            </Tile>
          ))}
          <Tile shadow="none" style={{ width: 200, height: 130, border: "1px solid rgba(15,23,42,.08)" }}>
            <b>Off-recipe</b>
            <small>Feature cards</small>
            <small>1px border</small>
          </Tile>
        </div>
      ))}
    </section>

    <section className="ea-sec">
      <h2>3. The card types, rebuilt from the real values</h2>
      <div className="ea-ground white ea-specs" dir="rtl">
        <div className="ea-spec">
          <small className="ea-cap" dir="ltr">Type card · selected loses its lip</small>
          <div style={{ display: "flex", gap: 14 }}>
            <Tile shadow={SH.standard} style={{ width: 150, height: 110, borderRadius: 5 }}>
              <b>بريد Google</b>
            </Tile>
            <Tile shadow="none" style={{ width: 150, height: 110, borderRadius: 5, background: "linear-gradient(160deg,#eafcff,#d8f6fc)" }}>
              <b>بريد احترافي</b>
              <small style={{ color: "#1dd3f8" }}>✓ اختر هذه الباقة</small>
            </Tile>
          </div>
        </div>
        <div className="ea-spec">
          <small className="ea-cap" dir="ltr">Plan card + popular (navy, inverted button, ring)</small>
          <div style={{ display: "flex", gap: 14 }}>
            <Tile shadow={SH.standard} style={{ width: 170, height: 200, justifyContent: "space-between" }}>
              <div>
                <b>احترافي</b>
                <div className="ea-price">1,039</div>
              </div>
              <span className="ea-btn navy">احجز الآن</span>
            </Tile>
            <div className="ea-ring">
              <Tile shadow={SH.standard} style={{ width: 170, height: 200, background: "#0a1f44", color: "#fff", justifyContent: "space-between" }}>
                <div>
                  <span className="ea-badge">الأكثر طلبا</span>
                  <b>+ الإنتاجية</b>
                  <div className="ea-price">1,559</div>
                </div>
                <span className="ea-btn white">احجز الآن</span>
              </Tile>
            </div>
          </div>
        </div>
        <div className="ea-spec">
          <small className="ea-cap" dir="ltr">Pill tabs · light emboss, sliding cyan</small>
          <div style={{ display: "flex", gap: 10 }}>
            <span className="ea-pill on">بريد احترافي</span>
            <span className="ea-pill" style={{ boxShadow: SH.light }}>Google Workspace</span>
          </div>
        </div>
        <div className="ea-spec">
          <small className="ea-cap" dir="ltr">FAQ · library border + grey bars</small>
          <div className="ea-faqwrap">
            <div className="ea-faq" style={{ boxShadow: SH.flat }}>
              <div className="ea-faq-q">هل يمكنني نقل بريدي القديم؟ <i>+</i></div>
            </div>
            <div className="ea-faq" style={{ boxShadow: SH.flat }}>
              <div className="ea-faq-q">كيف تتم حماية بريدي؟ <i>+</i></div>
            </div>
          </div>
        </div>
      </div>
      <div className="ea-rows">
        {CARDS.map(([n, d]) => (
          <div className="ea-row" key={n}>
            <b>{n}</b>
            <p>{d}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="ea-sec">
      <h2>4. Colour (as rendered)</h2>
      <p className="ea-dim">Correction: the plan cards are navy-led — navy buttons and ticks. Cyan there is only the badge and the ring.</p>
      <div className="ea-swatches">
        {COLORS.map(([n, hex, note]) => (
          <div className="ea-sw" key={n}>
            <span style={{ background: hex }} />
            <b>{n}</b>
            <code>{hex}</code>
            {note && <small>{note}</small>}
          </div>
        ))}
      </div>
    </section>

    <section className="ea-sec">
      <h2>5. Typography — Almarai, every heading bold, hierarchy by size</h2>
      <div className="ea-type" dir="rtl">
        {TYPE.map(([n, size, w, sample, note]) => (
          <div className="ea-tr" key={n}>
            <div className="ea-tmeta" dir="ltr">
              <b>{n}</b>
              <small>
                {size}px · {w}
                {note ? ` · ${note}` : ""}
              </small>
            </div>
            <div style={{ fontFamily: "Almarai, sans-serif", fontSize: size, fontWeight: w, lineHeight: 1.3, color: "#212121" }}>{sample}</div>
          </div>
        ))}
      </div>
    </section>

    <section className="ea-sec">
      <h2>6. Layout & motion</h2>
      <ul>
        <li>Bootstrap container (~1320px), 3-column grids, hero in two halves. Headings centred (hero right-aligned).</li>
        <li>160px above the hero; 60–100px at the bottom of each section; only features has top padding (80px). Sections are as tall as their content.</li>
        <li>framer-motion, one easing [0.22, 1, 0.36, 1]: staggered fade-ups (once), sliding selection, count-up numbers, drawing chart lines, floating hero icon + 3D tilt, lift on hover.</li>
      </ul>
    </section>

    <div className="ea-two">
      <section className="ea-sec">
        <h2>7. Keep</h2>
        <ol>{GOOD.map((g) => <li key={g}>{g}</li>)}</ol>
      </section>
      <section className="ea-sec">
        <h2>8. Breaks or clashes (cards first)</h2>
        <ol>
          {BAD.map(([p, w]) => (
            <li key={p}>
              <b>{p}</b> — <span className="ea-dim">{w}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>

    <section className="ea-sec">
      <h2>9. Open questions (answer in step 4)</h2>
      <div className="ea-qs">
        {QUESTIONS.map(([t, q], i) => (
          <div className="ea-q" key={t}>
            <b>
              Q{i + 1} · {t}
            </b>
            <p>{q}</p>
          </div>
        ))}
      </div>
    </section>

    <style jsx>{`
      .ea-links {
        display: flex;
        gap: 16px;
        margin: 0 0 24px;
      }
      .ea-links a {
        text-decoration: underline;
      }
      .ea-sec {
        margin: 0 0 40px;
      }
      .ea-sec h2 {
        font-size: 18px;
        margin: 0 0 8px;
      }
      .ea-dim,
      small {
        color: var(--lab-dim);
      }
      .ea-ground {
        display: flex;
        flex-wrap: wrap;
        gap: 24px;
        align-items: flex-start;
        border-radius: 14px;
        padding: 32px;
        margin: 12px 0;
        font-family: Almarai, sans-serif;
      }
      .ea-ground.white {
        background: #fff;
        border: 1px solid var(--lab-line);
      }
      .ea-ground.grey {
        background: #f2f2f2;
      }
      .ea-ground :global(.ea-tile) {
        background: #fff;
        border-radius: 16px;
        padding: 18px 20px;
        display: flex;
        flex-direction: column;
        gap: 4px;
        color: #212121;
      }
      .ea-ground :global(.ea-tile small) {
        color: #6b7280;
      }
      .ea-anat {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 24px;
        align-items: center;
      }
      .ea-layers {
        display: grid;
        gap: 10px;
      }
      .ea-layers li {
        display: grid;
        gap: 2px;
      }
      .ea-layers code {
        font-size: 12px;
      }
      .ea-specs {
        gap: 36px;
      }
      .ea-cap {
        display: block;
        margin-bottom: 10px;
        color: #6b7280 !important;
        font-family: system-ui, sans-serif;
      }
      .ea-price {
        font-size: 26px;
        font-weight: 700;
      }
      .ea-btn {
        display: block;
        text-align: center;
        border-radius: 10px;
        padding: 9px;
        font-weight: 700;
        font-size: 13px;
      }
      .ea-btn.navy {
        background: #0a1f44;
        color: #fff;
      }
      .ea-btn.white {
        background: #fff;
        color: #0a1f44;
      }
      .ea-badge {
        display: inline-block;
        background: #1dd3f8;
        color: #0a1f44;
        border-radius: 100px;
        padding: 3px 10px;
        font-size: 11px;
        font-weight: 700;
        margin-bottom: 6px;
      }
      .ea-ring {
        padding: 2px;
        border-radius: 18px;
        background: conic-gradient(from 200deg, transparent 0deg 250deg, #1dd3f8 300deg, #5ce1c9 340deg, #fff 356deg, transparent 360deg);
      }
      .ea-pill {
        background: #fff;
        border-radius: 100px;
        padding: 11px 20px;
        font-weight: 700;
        font-size: 13px;
        color: #212121;
      }
      .ea-pill.on {
        background: #1dd3f8;
        color: #fff;
      }
      .ea-faqwrap {
        border: 1px solid rgba(0, 0, 0, 0.1);
        padding: 10px;
        display: grid;
        gap: 10px;
        width: 300px;
      }
      .ea-faq {
        border-radius: 16px;
        overflow: hidden;
        background: #fff;
      }
      .ea-faq-q {
        background: #f4f4f4;
        padding: 14px 16px;
        font-weight: 700;
        font-size: 13px;
        color: #212121;
        display: flex;
        justify-content: space-between;
      }
      .ea-faq-q i {
        font-style: normal;
        color: #1dd3f8;
      }
      .ea-swatches {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
        gap: 14px;
      }
      .ea-sw {
        display: grid;
        gap: 2px;
        font-size: 13px;
      }
      .ea-sw span {
        height: 56px;
        border-radius: 10px;
        border: 1px solid var(--lab-line);
        margin-bottom: 6px;
      }
      .ea-type {
        display: grid;
        gap: 4px;
        background: #f2f2f2;
        border-radius: 14px;
        padding: 20px 24px;
      }
      .ea-tr {
        display: grid;
        grid-template-columns: 200px 1fr;
        gap: 16px;
        align-items: center;
        padding: 10px 0;
        border-bottom: 1px solid rgba(0, 0, 0, 0.06);
      }
      .ea-tmeta {
        display: grid;
        font-size: 13px;
        color: #212121;
      }
      .ea-tmeta small {
        color: #6b7280;
      }
      ul,
      ol {
        margin: 0;
        padding-inline-start: 20px;
        line-height: 1.8;
      }
      .ea-rows {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 12px;
      }
      .ea-row,
      .ea-q {
        border: 1px solid var(--lab-line);
        border-radius: 12px;
        padding: 12px 14px;
        display: grid;
        gap: 4px;
        align-content: start;
      }
      .ea-row p,
      .ea-q p {
        margin: 0;
        line-height: 1.55;
      }
      .ea-two {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 32px;
      }
      .ea-qs {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
        gap: 14px;
      }
      @media (max-width: 900px) {
        .ea-two,
        .ea-anat,
        .ea-tr {
          grid-template-columns: 1fr;
        }
      }
    `}</style>
  </LabShell>
);

export async function getServerSideProps() {
  if (labGuard()) return { notFound: true };
  return { props: {} };
}

export default Analysis;
