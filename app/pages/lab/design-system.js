import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LabShell from "../../components/Lab/LabShell";
import { labGuard } from "../../utils/labData";
import { EdsStyles } from "../../design-pages/system";

// THE design system, rebuilt 2026-11-22 (plan L1st, step 4 / T-056).
// Main = the old email page theme (/services/emails/, analysis in
// new-design-system/email-theme-analysis.md) + the two approved edits:
//   1. ground #F2F2F2 (band #E9E9E9)        2. every heading bold 700, hierarchy by size
// + the card fixes from the analysis (marked FIX below and on the page).
// Decided 2026-11-22: cyan = primary button (navy text), images = borderless 6px screen, mustard spice. Q3 icons open.
//
// Lab only. The real CSS lives here, scoped under .eds; step 5 ("make it ours") moves it into
// styles/style.scss and onto the pages. The previous .ds-* / .ds-new-* page is /lab/design-system-old/.

const EASE = [0.22, 1, 0.36, 1];

const TOKENS = {
  colour: [
    ["--eds-ground", "#F2F2F2", "Page ground (was #FFFFFF) — edit 1"],
    ["--eds-band", "#E9E9E9", "Alternate section (was #F7F8FA)"],
    ["--eds-surface", "#FFFFFF", "Every card / tile"],
    ["--eds-navy", "#0A1F44", "Popular card, plan buttons, ticks"],
    ["--eds-navy-hover", "#0F2E68", "Navy hover (= lighten 8%)"],
    ["--eds-header", "#060C4A", "Navbar"],
    ["--eds-cyan", "#1DD3F8", "PRIMARY action — every main button (decided 2026-11-22)"],
    ["--eds-spice", "#E0A82E", "Spice — mustard. Highlights only: badge, marks, step numbers"],
    ["--eds-tint", "#EAFCFF", "Selected card tint (→ #D8F6FC)"],
    ["--eds-heading", "#212121", "Headings"],
    ["--eds-body", "#4D4D4D", "Body text"],
    ["--eds-disabled", "#9CA3AF", "Excluded / disabled"],
  ],
  radius: [
    ["--eds-r-card", "16px", "Every card (type cards were 5px — FIX)"],
    ["--eds-r-ring", "18px", "Popular ring wrapper"],
    ["--eds-r-well", "14px", "Icon well"],
    ["--eds-r-btn", "10px", "Button"],
    ["--eds-r-media", "6px", "Images — borderless screen, no shadow (inspo1)"],
    ["--eds-r-pill", "100px", "Tabs, badges"],
  ],
};

const SHADOWS = [
  ["--eds-raise-heavy", "Heavy", "Hero media", "0 24px 48px -20px rgba(15,23,42,.18), 0 8px 16px -10px rgba(15,23,42,.12), inset 0 -10px 0 rgba(0,0,0,.03), inset 0 6px 0 rgba(255,255,255,.55)"],
  ["--eds-raise", "Standard (thin, 2026-12-07)", "Cards, plans, feature cards", "0 1px 2px rgba(15,23,42,.07), 0 2px 6px rgba(15,23,42,.05), inset 0 -3px 0 rgba(0,0,0,.025), inset 0 1.5px 0 rgba(255,255,255,.6)"],
  ["--eds-raise-light", "Light (thin)", "Pill tabs, small controls", "0 1px 2px rgba(15,23,42,.06), 0 1px 4px rgba(15,23,42,.04), inset 0 -2px 0 rgba(0,0,0,.025), inset 0 1px 0 rgba(255,255,255,.55)"],
  ["--eds-raise-hover", "Hover (thin)", "Standard on hover (+ lift 6px, once)", "0 1px 2px rgba(15,23,42,.07), 0 8px 18px -8px rgba(15,23,42,.14), inset 0 -3px 0 rgba(0,0,0,.025), inset 0 1.5px 0 rgba(255,255,255,.6)"],
  ["--eds-raise-old", "Old standard (saved)", "Before 2026-12-07; the old FAQ", "0 7.77px 16px rgba(15,23,42,.06), 0 3px 3px rgba(15,23,42,.08), inset 0 -8px 0 rgba(0,0,0,.03), inset 0 4px 0 rgba(255,255,255,.6)"],
];

const TYPE = [
  ["Hero", "eds-hero", "54 / 1.3 · 700", "بريدك الإلكتروني بإسم نشاطك التجاري"],
  ["Section", "eds-h2", "34 / 1.4 · 700", "اختر الباقة المناسبة لنشاطك"],
  ["Card", "eds-h3", "20 / 1.5 · 700", "بريد إلكتروني احترافي"],
  ["Price", "eds-price", "32 / 1.2 · 700", "1,039 ج.م"],
  ["Body", "eds-p", "16 / 1.8 · 400", "احصل على بريد إلكتروني احترافي يعكس هوية علامتك التجارية، مع حماية متقدمة."],
  ["Small", "eds-small", "14 / 1.7 · 400", "لكل مستخدم في الشهر"],
  ["Eyebrow", "eds-eyebrow", "14 · 700 · cyan (OPEN Q1)", "خطط الأسعار"],
];

const TYPES = [
  { id: "pro", name: "بريد إلكتروني احترافي", desc: "بريد احترافي يمكنك استخدامه من خلال أي متصفح أو ربطه بالأوت لوك والجوال." },
  { id: "google", name: "بريد Google Workspace", desc: "أدوات احترافية تتضمن تطبيقات التعاون والإنتاجية." },
  { id: "ms", name: "بريد مايكروسوفت 365", desc: "تتضمن تطبيقات Office الأفضل في فئتها مثل Word و Excel." },
];

const PLANS = [
  { name: "بريد إلكتروني احترافي", year: "1,039", month: "86", feats: [["ضمان تشغيل 99.9%", 1], ["مكافحة الفيروسات والبريد العشوائي", 1], ["بريد ويب كامل المواصفات", 1], ["تخزين الملفات السحابية", 0], ["أونلاين أوفيس سويت", 0]] },
  { name: "احترافي + الإنتاجية", year: "1,559", month: "130", popular: true, feats: [["ضمان تشغيل 99.9%", 1], ["مكافحة الفيروسات والبريد العشوائي", 1], ["بريد ويب كامل المواصفات", 1], ["تخزين الملفات السحابية", 1], ["أونلاين أوفيس سويت", 1]] },
];

const FAQ = [
  ["هل يمكنني استخدام البريد الإلكتروني باسم نطاقي الخاص؟", "نعم، البريد الإلكتروني يكون بصيغة email@your-domain.com باسم نشاطك التجاري."],
  ["هل يمكنني نقل بريدي الإلكتروني القديم؟", "نعم، نوفر أداة ترحيل ذاتية وفريق دعم ينقل بريدك بلا تعقيد."],
  ["هل البريد الإلكتروني يعمل على الجوال والمتصفح معًا؟", "نعم، نفس البريد في كل مكان: المتصفح، الجوال، أو تطبيق الأوت لوك."],
];

const FIXES = [
  ["Type cards 5px → 16px", "One radius for every card."],
  ["Selected card keeps its lip", "The sliding tint now sits under the shadow (shadow drawn by a top layer), so the selected card stays raised."],
  ["Plan cards lift once", "Was CSS −6px + framer −8px. Now one lift: 6px."],
  ["Feature cards → emboss tile", "No 1px border; no bordered rings / chart boxes inside. Boxes-in-boxes removed."],
  ["FAQ: no library border, white rows", "The 1px border around the list and the grey #F4F4F4 bars are gone; rows are standard tiles."],
  ["One button: cyan", "Cyan with navy text + the theme's shine is THE primary button everywhere (plans, forms, search, CTA). Navy buttons removed (user, 2026-11-22)."],
  ["Images: borderless screen", "No border, no shadow, 6px radius, full-bleed — like inspo1. Applies to every image slot (user, 2026-11-22)."],
  ["Mustard spice", "#E0A82E added as a second, rare colour: popular badge, heading marks, step numbers (user, 2026-11-22)."],
  ["CTA rebuilt", "The navy slab is gone: a white raised tile, text + cyan button + link, image on the side (user, 2026-11-22)."],
];

const OPEN = [
  ["Q1 · Cyan — ANSWERED", "Cyan is the action colour (buttons, active tab, ring, FAQ +). Navy stays for ink and the popular card."],
  ["Q2 · Button — ANSWERED", "Cyan primary, navy text, shine on hover. Secondary = text link."],
  ["Q3 · Icons", "Kept only where functional (✓ ✗ +). Logos / decorative icons removed from the specimens."],
  ["Shadows", "Answered by this rebuild: the emboss tile at 3 strengths + hover IS the card system — confirm."],
];

const Tick = ({ on }) => <i className={on ? "eds-tick" : "eds-tick off"}>{on ? "✓" : "✕"}</i>;

const DesignSystem = () => {
  const [type, setType] = useState(0);
  const [open, setOpen] = useState(0);

  return (
    <LabShell
      title="Design system"
      subtitle="Rebuilt 2026-11-22. Main = the old email page theme + ground #F2F2F2 + bold-by-size type + the card fixes from the analysis. Real CSS, lab only — step 5 applies it to the site. Old .ds-* page: /lab/design-system-old/."
    >
      <div className="eds-meta">
        <a href="/lab/email-theme-analysis/">Analysis (source) ↗</a>
        <a href="/services/emails/" target="_blank" rel="noreferrer">Original email page ↗</a>
        <a href="/lab/design-system-old/">Previous system (.ds-*) ↗</a>
      </div>

      <div className="eds-legend">
        <span className="tag fix">FIX</span> changed from the theme by the analysis
        <span className="tag open">OPEN</span> kept as-is until you decide
      </div>

      {/* ============ 1. TOKENS ============ */}
      <h2 className="lab-h">1. Colour</h2>
      <div className="lab-sw">
        {TOKENS.colour.map(([v, hex, note]) => (
          <div key={v}>
            <span style={{ background: hex }} />
            <code>{v}</code>
            <b>{hex}</b>
            <small>{note}</small>
          </div>
        ))}
      </div>

      <h2 className="lab-h">2. Typography — Almarai, every heading bold, hierarchy by size</h2>
      <div className="eds" dir="rtl">
        <div className="eds-stage">
          {TYPE.map(([n, cls, spec, sample]) => (
            <div className="eds-typerow" key={n}>
              <div className={cls}>{sample}</div>
              <small dir="ltr">
                <b>{n}</b> · .{cls} · {spec}
              </small>
            </div>
          ))}
        </div>
      </div>

      <h2 className="lab-h">3. Depth — the soft-emboss tile</h2>
      <p className="lab-note">One recipe, scaled to importance: soft drop + contact shadow + an 8px bottom lip + a 4px top highlight. No borders anywhere. Flat (no lip) is retired — FAQ rows now use Standard.</p>
      <div className="eds" dir="rtl">
        <div className="eds-stage eds-row">
          {SHADOWS.map(([v, n, use, val]) => (
            <div className="eds-tile eds-shadowspec" style={{ boxShadow: val }} key={v}>
              <b>{n}</b>
              <small dir="ltr">{v}</small>
              <small>{use}</small>
            </div>
          ))}
        </div>
      </div>

      <h2 className="lab-h">4. Radius</h2>
      <div className="lab-sw">
        {TOKENS.radius.map(([v, val, note]) => (
          <div key={v}>
            <span style={{ borderRadius: val === "100px" ? 100 : val, background: "#fff", boxShadow: SHADOWS[1][3] }} />
            <code>{v}</code>
            <b>{val}</b>
            <small>{note}</small>
          </div>
        ))}
      </div>

      {/* ============ 2. COMPONENTS ============ */}
      <h2 className="lab-h">5. Buttons <span className="tag fix">DECIDED: cyan primary</span></h2>
      <div className="eds" dir="rtl">
        <div className="eds-stage eds-row">
          <button className="eds-btn">احجز الآن</button>
          <button className="eds-btn" disabled>
            غير متاح
          </button>
          <a className="eds-link" href="#">
            تحدث معنا ←
          </a>
          <div className="eds-onnavy">
            <button className="eds-btn">احجز الآن</button>
            <a className="eds-link light" href="#">
              تحدث معنا ←
            </a>
          </div>
          <small dir="ltr">Primary = cyan, navy text, shine on hover · disabled · secondary = text link · same on navy</small>
        </div>
      </div>

      <h2 className="lab-h">
        Spice — mustard <span className="tag new">NEW</span>
      </h2>
      <p className="lab-note">A second colour used rarely, for attention — never for actions (that's cyan). Badge, a mark under the key word of a heading, step numbers.</p>
      <div className="eds" dir="rtl">
        <div className="eds-stage eds-row">
          <span className="eds-badge spice">الأكثر طلبا</span>
          <span className="eds-h2">
            بريد <span className="eds-mark">باسم شركتك</span>
          </span>
          <span className="eds-step-n">01</span>
          <span className="eds-tag spice">عرض محدود</span>
        </div>
      </div>

      <h2 className="lab-h">6. Selector cards + pill tabs <span className="tag fix">FIX</span></h2>
      <p className="lab-note">Click a card or a tab — both drive the same selection and the tint / fill slides. The selected card now keeps its raised lip. Radius 16 (was 5).</p>
      <div className="eds" dir="rtl">
        <div className="eds-stage">
          <div className="eds-grid3">
            {TYPES.map((t, i) => (
              <motion.div key={t.id} className={`eds-select${i === type ? " on" : ""}`} onClick={() => setType(i)} whileTap={{ scale: 0.98 }} transition={{ duration: 0.25, ease: EASE }}>
                {i === type && <motion.div layoutId="eds-sel" className="eds-select-bg" transition={{ duration: 0.45, ease: EASE }} />}
                <h3 className="eds-h3">{t.name}</h3>
                <p className="eds-small">{t.desc}</p>
                <span className="eds-pick">✓ اختر هذه الباقة</span>
              </motion.div>
            ))}
          </div>
          <div className="eds-tabs">
            {TYPES.map((t, i) => (
              <button key={t.id} className={`eds-tab${i === type ? " on" : ""}`} onClick={() => setType(i)}>
                {i === type && <motion.span layoutId="eds-tab" className="eds-tab-bg" transition={{ duration: 0.4, ease: EASE }} />}
                <span>{t.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <h2 className="lab-h">7. Plan cards <span className="tag fix">FIX: one lift</span></h2>
      <p className="lab-note">The site-wide plan card (shared by 6 pages since 2026-09-02). Popular = navy surface, inverted button, 2px rotating ring. Hover lifts 6px once.</p>
      <div className="eds" dir="rtl">
        <div className="eds-stage">
          <div className="eds-grid2">
            {PLANS.map((p) => {
              const card = (
                <div className={`eds-plan${p.popular ? " pop" : ""}`}>
                  {p.popular && <span className="eds-badge spice">الأكثر طلبا</span>}
                  <h3 className="eds-h3">{p.name}</h3>
                  <div className="eds-plan-price">
                    <span className="eds-price">{p.year} ج.م</span>
                    <span className="eds-small">/ السنة</span>
                  </div>
                  <div className="eds-plan-month eds-small">أو {p.month} ج.م / الشهر</div>
                  <ul className="eds-list">
                    {p.feats.map(([f, on]) => (
                      <li key={f} className={on ? "" : "off"}>
                        <Tick on={on} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button className="eds-btn eds-btn-block">احجز الآن</button>
                  <span className="eds-small eds-note">لكل مستخدم في الشهر</span>
                </div>
              );
              return p.popular ? (
                <div className="eds-ring" key={p.name}>
                  {card}
                </div>
              ) : (
                <React.Fragment key={p.name}>{card}</React.Fragment>
              );
            })}
          </div>
        </div>
      </div>

      <h2 className="lab-h">8. Feature cards <span className="tag fix">FIX: emboss, no borders</span></h2>
      <div className="eds" dir="rtl">
        <div className="eds-stage band">
          <div className="eds-grid3">
            <div className="eds-tile eds-feature">
              <div className="eds-stat">99.9%</div>
              <h3 className="eds-h3">ضمان تشغيل</h3>
            </div>
            <div className="eds-tile eds-feature">
              <h3 className="eds-h3">حماية متقدمة</h3>
              <p className="eds-small">مكافحة الفيروسات والبريد العشوائي على كل رسالة واردة تلقائيا.</p>
            </div>
            <div className="eds-tile eds-feature">
              <svg viewBox="0 0 220 60" className="eds-spark">
                <polygon points="0,54 20,50 40,52 60,44 80,46 100,37 120,39 140,29 160,31 180,20 200,14 220,6 220,60 0,60" className="area" />
                <polyline points="0,54 20,50 40,52 60,44 80,46 100,37 120,39 140,29 160,31 180,20 200,14 220,6" />
              </svg>
              <h3 className="eds-h3">أداء فائق السرعة</h3>
              <p className="eds-small">بريد ويب كامل المواصفات يعمل بسلاسة على أي اتصال إنترنت.</p>
            </div>
          </div>
        </div>
      </div>

      <h2 className="lab-h">9. FAQ <span className="tag fix">MAIN since 2026-12-07: the old app page&apos;s FAQ</span></h2>
      <p className="lab-note">Heading centred above the list, one column (820px), white rows with a soft shadow and no lip, radius 16, each row lifts 3px on hover. Answers stay in the HTML when closed.</p>
      <div className="eds" dir="rtl">
        <div className="eds-stage">
          <div className="eds-faq-head">
            <span className="eds-eyebrow">الأسئلة الشائعة</span>
            <h2 className="eds-h2">أسئلة يطرحها عملاؤنا قبل البدء</h2>
          </div>
          <div className="eds-faq">
            {FAQ.map(([q, a], i) => (
              <div className="eds-tile eds-faq-row" key={q}>
                <button className="eds-faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                  <span>{q}</span>
                  <i className={open === i ? "on" : ""}>+</i>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} style={{ overflow: "hidden" }}>
                      <p className="eds-p eds-faq-a">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>

      <h2 className="lab-h">9b. Old FAQ <span className="tag">saved, not used (2026-11-22 → 2026-12-06)</span></h2>
      <p className="lab-note">Title on the side, rows = standard tiles with the lip, no lift. Class: <code>.eds-faq.old</code>.</p>
      <div className="eds" dir="rtl">
        <div className="eds-stage" style={{ display: "grid", gridTemplateColumns: "0.7fr 1.3fr", gap: 48, alignItems: "start" }}>
          <div style={{ display: "grid", gap: 10 }}>
            <span className="eds-eyebrow">الأسئلة الشائعة</span>
            <h2 className="eds-h2">أسئلة يطرحها عملاؤنا قبل البدء</h2>
          </div>
          <div className="eds-faq old">
            {FAQ.map(([q, a], i) => (
              <div className="eds-tile eds-faq-row" key={q}>
                <button className="eds-faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                  <span>{q}</span>
                  <i className={open === i ? "on" : ""}>+</i>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} style={{ overflow: "hidden" }}>
                      <p className="eds-p eds-faq-a">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>

      <h2 className="lab-h">10. Motion</h2>
      <ul className="lab-list">
        <li>One easing everywhere: <code>[0.22, 1, 0.36, 1]</code> (framer-motion) / <code>cubic-bezier(.22,1,.36,1)</code> (CSS).</li>
        <li>Tap 0.25s · slide (selection, tabs) 0.4–0.45s · reveal 0.5–0.55s, fade-up 20–26px, stagger 0.08–0.1s, once.</li>
        <li>Hover: deeper shadow + lift 6px, once. Count-up numbers and drawing lines only on scroll-in.</li>
      </ul>

      <h2 className="lab-h">11. Layout</h2>
      <ul className="lab-list">
        <li>Container ~1320px, grid gap 24–30px, 3 / 2 columns, stacks under 992px.</li>
        <li>Section titles centred over full-width content; hero right-aligned with media on the left.</li>
        <li>Sections alternate ground <code>#F2F2F2</code> / band <code>#E9E9E9</code>. (One-screen rule: still to apply.)</li>
      </ul>

      {/* ============ 3. COMMON COMPONENTS (derived from the theme) ============ */}
      <h2 className="lab-h" style={{ marginTop: 56 }}>
        12. Common components <span className="tag new">NEW — derived from the theme</span>
      </h2>
      <p className="lab-note">Not on the email page — built from the same rules (raised tile, navy, Almarai bold-by-size, one easing) so you can see the whole kit. Raised = clickable / content; pressed (inset) = where you type.</p>

      <h3 className="lab-h3">Section header</h3>
      <div className="eds" dir="rtl">
        <div className="eds-stage">
          <div className="eds-head">
            <span className="eds-eyebrow">لماذا تحتاج هذه الخدمة</span>
            <h2 className="eds-h2">
              كل ما يحتاجه <span className="eds-mark">بريدك الاحترافي</span>
            </h2>
            <p className="eds-p">حماية متقدمة، أداء سريع، ودعم فني يهتم بك — في باقة واحدة تناسب حجم نشاطك.</p>
          </div>
        </div>
      </div>

      <h3 className="lab-h3">Hero</h3>
      <div className="eds" dir="rtl">
        <div className="eds-stage">
          <div className="eds-hero-wrap">
            <div>
              <nav className="eds-crumb" aria-label="breadcrumb">
                <a href="#">الرئيسية</a>
                <span>/</span>
                <a href="#">الخدمات</a>
                <span>/</span>
                <b>البريد الإلكتروني</b>
              </nav>
              <h1 className="eds-hero">بريدك الإلكتروني بإسم نشاطك التجاري</h1>
              <p className="eds-p" style={{ margin: "16px 0 28px" }}>احصل على بريد إلكتروني احترافي يعكس هوية علامتك التجارية، مع حماية متقدمة وتوافق كامل مع جميع الأجهزة.</p>
              <div className="eds-actions">
                <button className="eds-btn">اختر خطتك</button>
                <a className="eds-link" href="#">
                  تحدث معنا على واتساب ←
                </a>
              </div>
            </div>
            <div className="eds-media tall">
              <span>صورة / موكاب — بلا إطار ولا ظل</span>
            </div>
          </div>
        </div>
      </div>

      <h3 className="lab-h3">Form fields</h3>
      <div className="eds" dir="rtl">
        <div className="eds-stage">
          <form className="eds-form eds-tile" onSubmit={(e) => e.preventDefault()}>
            <div className="eds-field">
              <label htmlFor="eds-name">الاسم</label>
              <input id="eds-name" className="eds-input" placeholder="اكتب اسمك" />
            </div>
            <div className="eds-field">
              <label htmlFor="eds-mail">البريد الإلكتروني</label>
              <input id="eds-mail" className="eds-input is-error" defaultValue="name@" aria-invalid="true" />
              <small className="eds-err">صيغة البريد غير صحيحة</small>
            </div>
            <div className="eds-field">
              <label htmlFor="eds-sel">الخدمة</label>
              <select id="eds-sel" className="eds-input">
                <option>بريد إلكتروني احترافي</option>
                <option>Google Workspace</option>
                <option>مايكروسوفت 365</option>
              </select>
            </div>
            <div className="eds-field">
              <label htmlFor="eds-phone">رقم الجوال</label>
              <input id="eds-phone" className="eds-input" placeholder="05xxxxxxxx" disabled />
              <small className="eds-help">حقل معطّل</small>
            </div>
            <div className="eds-field full">
              <label htmlFor="eds-msg">رسالتك</label>
              <textarea id="eds-msg" className="eds-input" rows={3} placeholder="اكتب تفاصيل طلبك" />
            </div>
            <div className="eds-field full eds-checks">
              <label className="eds-check">
                <input type="checkbox" defaultChecked /> <span>أوافق على الشروط والأحكام</span>
              </label>
              <label className="eds-check">
                <input type="radio" name="eds-r" defaultChecked /> <span>شهري</span>
              </label>
              <label className="eds-check">
                <input type="radio" name="eds-r" /> <span>سنوي</span>
              </label>
              <label className="eds-switch">
                <input type="checkbox" defaultChecked /> <i /> <span>أرسل لي العروض</span>
              </label>
            </div>
            <div className="eds-field full">
              <button className="eds-btn eds-btn-block" type="submit">
                أرسل الطلب
              </button>
            </div>
          </form>
        </div>
      </div>

      <h3 className="lab-h3">Search bar (domain search)</h3>
      <div className="eds" dir="rtl">
        <div className="eds-stage">
          <form className="eds-tile eds-search" onSubmit={(e) => e.preventDefault()}>
            <b>ابحث عن اسم النطاق</b>
            <input className="eds-input" placeholder="اكتب اسم النطاق الذي تريده" aria-label="اسم النطاق" />
            <button className="eds-btn" type="submit">
              بحث
            </button>
          </form>
        </div>
      </div>

      <h3 className="lab-h3">Badges, tags, pagination</h3>
      <div className="eds" dir="rtl">
        <div className="eds-stage eds-row">
          <span className="eds-tag navy">الأكثر طلبا</span>
          <span className="eds-tag cyan">جديد</span>
          <span className="eds-tag soft">خطة سنوية</span>
          <span className="eds-tag ok">متاح</span>
          <span className="eds-tag bad">غير متاح</span>
          <nav className="eds-pages" aria-label="pagination">
            <a href="#">‹</a>
            <a href="#" className="on">1</a>
            <a href="#">2</a>
            <a href="#">3</a>
            <a href="#">›</a>
          </nav>
        </div>
      </div>

      <h3 className="lab-h3">Steps</h3>
      <div className="eds" dir="rtl">
        <div className="eds-stage">
          <div className="eds-grid3 four">
            {["اختر الباقة", "أكمل بياناتك", "نجهز بريدك", "ابدأ المراسلة"].map((s, i) => (
              <div className="eds-tile eds-step" key={s}>
                <span className="eds-step-n">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="eds-h3">{s}</h3>
                <p className="eds-small">خطوة بسيطة لا تأخذ أكثر من دقائق.</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <h3 className="lab-h3">Stats row</h3>
      <div className="eds" dir="rtl">
        <div className="eds-stage">
          <div className="eds-tile eds-stats">
            {[
              ["+1200", "عميل"],
              ["99.9%", "ضمان تشغيل"],
              ["24/7", "دعم فني"],
              ["2011", "نعمل منذ"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="eds-stat">{n}</div>
                <span className="eds-small">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <h3 className="lab-h3">Testimonial + media + logo strip</h3>
      <div className="eds" dir="rtl">
        <div className="eds-stage">
          <div className="eds-grid2 wide">
            <figure className="eds-tile eds-quote">
              <blockquote className="eds-p">«انتقلنا لبريد باسم شركتنا خلال يوم واحد، والدعم كان يرد علينا فعلاً.»</blockquote>
              <figcaption>
                <span className="eds-avatar">م</span>
                <span>
                  <b>محمد أحمد</b>
                  <small className="eds-small">مدير شركة تجارية</small>
                </span>
              </figcaption>
            </figure>
            <div className="eds-media">
              <span>صورة حقيقية (من المصمم)</span>
            </div>
          </div>
          <div className="eds-logos">
            {["شعار", "شعار", "شعار", "شعار", "شعار"].map((l, i) => (
              <span key={i}>{l}</span>
            ))}
          </div>
        </div>
      </div>

      <h3 className="lab-h3">Notices</h3>
      <div className="eds" dir="rtl">
        <div className="eds-stage eds-notices">
          <div className="eds-notice info">
            <b>معلومة</b> يمكنك ترقية باقتك في أي وقت.
          </div>
          <div className="eds-notice ok">
            <b>تم</b> وصلنا طلبك، سنتواصل معك خلال ساعة.
          </div>
          <div className="eds-notice bad">
            <b>خطأ</b> تعذر إرسال الطلب، حاول مرة أخرى.
          </div>
        </div>
      </div>

      <h3 className="lab-h3">Comparison table</h3>
      <div className="eds" dir="rtl">
        <div className="eds-stage">
          <div className="eds-tile eds-table-wrap">
            <table className="eds-table">
              <thead>
                <tr>
                  <th>الميزة</th>
                  <th>احترافي</th>
                  <th className="hl">+ الإنتاجية</th>
                  <th>365</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["مساحة البريد", "10GB", "30GB", "50GB"],
                  ["تخزين سحابي", "—", "✓", "✓"],
                  ["أوفيس أونلاين", "—", "✓", "✓"],
                  ["دعم فني", "✓", "✓", "✓"],
                ].map((r) => (
                  <tr key={r[0]}>
                    <td>{r[0]}</td>
                    <td>{r[1]}</td>
                    <td className="hl">{r[2]}</td>
                    <td>{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <h3 className="lab-h3">Modal + tooltip (static preview)</h3>
      <div className="eds" dir="rtl">
        <div className="eds-stage eds-modal-stage">
          <div className="eds-modal" role="dialog" aria-label="تأكيد الطلب">
            <h3 className="eds-h3">تأكيد الطلب</h3>
            <p className="eds-small">ستحصل على بريد احترافي لمدة سنة بقيمة 1,039 ج.م.</p>
            <div className="eds-actions" style={{ marginTop: 20 }}>
              <button className="eds-btn">تأكيد</button>
              <button className="eds-btn eds-btn-ghost">إلغاء</button>
            </div>
          </div>
          <div className="eds-tip-demo">
            <span className="eds-tip">لكل مستخدم في الشهر</span>
            <span className="eds-link">ما معنى هذا؟</span>
          </div>
        </div>
      </div>

      <h3 className="lab-h3">CTA (rebuilt)</h3>
      <div className="eds" dir="rtl">
        <div className="eds-stage">
          <div className="eds-tile eds-cta">
            <div className="eds-cta-text">
              <span className="eds-eyebrow">ابدأ اليوم</span>
              <h2 className="eds-h2">
                جاهز تبدأ ببريد <span className="eds-mark">باسم شركتك</span>؟
              </h2>
              <p className="eds-p">فريقنا يجهز كل شيء خلال يوم عمل واحد، وتبدأ المراسلة من نفس اليوم.</p>
              <div className="eds-actions">
                <button className="eds-btn">ابدأ الآن</button>
                <a className="eds-link" href="#">
                  تحدث معنا على واتساب ←
                </a>
              </div>
            </div>
            <div className="eds-media">
              <span>صورة</span>
            </div>
          </div>
        </div>
      </div>

      <div className="lab-two">
        <div>
          <h2 className="lab-h">Edits made in this rebuild</h2>
          <ol className="lab-list">
            {FIXES.map(([t, d]) => (
              <li key={t}>
                <b>{t}</b> — {d}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="lab-h">Still open</h2>
          <ol className="lab-list">
            {OPEN.map(([t, d]) => (
              <li key={t}>
                <b>{t}</b> — {d}
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* lab chrome (scoped) */}
      <style jsx>{`
        .eds-meta {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          margin: 0 0 12px;
        }
        .eds-meta a {
          text-decoration: underline;
        }
        .eds-legend {
          display: flex;
          gap: 8px;
          align-items: center;
          flex-wrap: wrap;
          font-size: 13px;
          color: var(--lab-dim);
          margin: 0 0 28px;
        }
        .lab-h {
          font-size: 18px;
          margin: 36px 0 10px;
          display: flex;
          gap: 10px;
          align-items: center;
        }
        .lab-note {
          color: var(--lab-dim);
          margin: 0 0 10px;
          max-width: 760px;
        }
        .tag {
          font-size: 11px;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: 100px;
          border: 1px solid;
        }
        .tag.fix {
          color: #0a7d3b;
        }
        .tag.open {
          color: #a15c00;
        }
        .tag.new {
          color: #1d4ed8;
        }
        .lab-h3 {
          font-size: 14px;
          margin: 26px 0 8px;
          color: var(--lab-dim);
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }
        .lab-sw {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
          gap: 16px;
        }
        .lab-sw > div {
          display: grid;
          gap: 2px;
          font-size: 12.5px;
        }
        .lab-sw span {
          height: 52px;
          border-radius: 10px;
          border: 1px solid var(--lab-line);
          margin-bottom: 6px;
        }
        .lab-sw small {
          color: var(--lab-dim);
        }
        .lab-list {
          margin: 0;
          padding-inline-start: 20px;
          line-height: 1.85;
        }
        .lab-two {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 32px;
        }
        @media (max-width: 900px) {
          .lab-two {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* ===== THE SYSTEM — real CSS, scoped under .eds. Step 5 moves this into style.scss. ===== */}
      <EdsStyles />
    </LabShell>
  );
};

export async function getServerSideProps() {
  if (labGuard()) return { notFound: true };
  return { props: {} };
}

export default DesignSystem;
