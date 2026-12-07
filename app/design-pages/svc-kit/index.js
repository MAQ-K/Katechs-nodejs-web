import React from "react";
import Head from "next/head";
import Rich from "../seo/rich";

// Shared building blocks for the app, marketing and hosting service pages (2026-12-07). Same look as the
// custom / WordPress / online-store / Salla pages: numbered rows (no cards), plan tiles that draw their size,
// a timeline with a drawing per step, the closing form. Text always comes from each page's generated data.js.

export function PageHead({ head }) {
  return (
    <Head>
      <title>{head.title}</title>
      {head.meta.map((m, i) => <meta key={i} {...m} />)}
      <meta name="robots" content="noindex, nofollow" />
      {head.jsonLd.map((j, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: j }} />)}
    </Head>
  );
}

export function SecHead({ d, center }) {
  return (
    <div className={"hub-head" + (center ? " center" : "")}>
      <span className="eds-eyebrow">{d.eyebrow}</span>
      <h2 className="eds-h2"><Rich text={d.title} /></h2>
      {d.lead && <p className="hub-lead"><Rich text={d.lead} /></p>}
    </div>
  );
}

export function Chips({ d, center }) {
  if (!d.chips) return null;
  return (
    <div className={"kit-chips" + (center ? " center" : "")}>
      <span className="kit-chips-label">{d.chipsLabel}</span>
      {d.chips.map((c) => <span key={c} className="kit-chip" dir="auto">{c}</span>)}
    </div>
  );
}

export function Rows({ items, two }) {
  return (
    <ol className={"hub-rows kit-rows" + (two ? " two" : "")}>
      {items.map((w, i) => (
        <li key={w.title}><span className="hub-n">{i + 1}</span><h3 className="eds-h3">{w.title}</h3><p className="eds-p"><Rich text={w.text} /></p></li>
      ))}
    </ol>
  );
}

// A section: head + numbered rows on one side, a drawing (children) on the other. visualFirst puts the drawing
// on the right (RTL start). Without children the text takes the full width.
export function RowsSection({ d, cls = "", pattern = "", band, two, visualFirst, children }) {
  const text = (
    <div>
      <SecHead d={d} />
      <Rows items={d.items} two={two} />
      <Chips d={d} />
      {d.note && <p className="cw-note start"><Rich text={d.note} /></p>}
    </div>
  );
  return (
    <section className={["hub-sec hub-screen", band && "band", pattern, cls].filter(Boolean).join(" ")}>
      <div className={"hub-wrap" + (children ? " hub-split" : "")}>
        {children && visualFirst ? <>{children}{text}</> : <>{text}{children}</>}
      </div>
    </section>
  );
}

// 3 plans side by side, the badge one raised. A plan shows a fixed price (+ period, + a small line) or, when it
// has none, its "price on request" text. Each plan draws its size (draws[plan.draw]).
export function Plans3({ d, draws, cls = "", pattern = "pat pat-cross", band }) {
  return (
    <section id="packages" className={["hub-sec cw-packages kit-plans-sec", band && "band", pattern, cls].filter(Boolean).join(" ")}>
      <div className="hub-wrap">
        <SecHead d={d} center />
        <div className="cw-plans">
          {d.plans.map((pl) => (
            <article key={pl.name} className={"eds-tile cw-plan" + (pl.best ? " best" : "")}>
              {pl.best && <span className="cw-badge">{d.badge}</span>}
              <span className="kit-plan-draw" aria-hidden="true">{draws[pl.draw]}</span>
              <h3 className="eds-h3">{pl.name}</h3>
              <p className="eds-small">{pl.desc}</p>
              {pl.price ? (
                <>
                  <p className="cw-price"><strong>{pl.price}</strong> {pl.currency} <span className="kit-per">{pl.per}</span></p>
                  {pl.sub && <p className="eds-small kit-sub">{pl.sub}</p>}
                </>
              ) : (
                <p className="kit-quote-price">{pl.priceText}</p>
              )}
              <ul className="eds-list cw-ticks">
                {pl.top.map((t) => <li key={t}><i className="eds-tick" aria-hidden="true">✓</i>{t}</li>)}
              </ul>
              <a className={"eds-btn" + (pl.best ? "" : " eds-btn-ghost")} href={pl.cta.href}>{pl.cta.label}</a>
            </article>
          ))}
        </div>
        {d.note && <p className="cw-note"><Rich text={d.note} /></p>}
      </div>
    </section>
  );
}

// Timeline: dots on one line that fills on view; above each dot a small drawing of what you get at that step.
export function Steps({ d, draws = [], cls = "", pattern = "", band = true, before }) {
  const n = d.steps.length;
  return (
    <section className={["hub-sec hub-screen cw-process", band && "band", pattern, cls].filter(Boolean).join(" ")}>
      <div className="hub-wrap">
        <SecHead d={d} center />
        {before}
        <ol className={"cw-tl kit-tl" + n} style={{ "--n": n }}>
          {d.steps.map((s, i) => (
            <li key={s.title} style={{ "--d": i * 0.3 + "s" }}>
              <span className="cw-dot">{i + 1}</span>
              {draws[i] && <span className="kit-step-draw" aria-hidden="true">{draws[i]}</span>}
              <h3 className="eds-h3">{s.title}</h3>
              <p className="eds-p"><Rich text={s.text} /></p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// "Which way?" rows (same look as the online-store page's Paths, os-* classes from OS_CSS): ours first as a raised
// tile, the other way as a quiet row. drawFor(option) returns the drawing for each row.
export function Paths({ d, drawFor, cls = "", pattern = "pat pat-dots" }) {
  return (
    <section className={["hub-sec hub-screen os-paths", pattern, cls].filter(Boolean).join(" ")}>
      <div className="hub-wrap">
        <SecHead d={d} center />
        <ul className="os-path-list">
          {d.options.map((o, i) => (
            <li key={o.name} className={i === 0 ? "eds-tile ours" : ""}>
              <span className="os-path-draw kit-path-draw" aria-hidden="true">{drawFor(o)}</span>
              <div>
                {o.tag && <span className="eds-badge spice kit-path-tag">{o.tag}</span>}
                <h3 className="eds-h3">{o.name}</h3>
                <p className="os-fit"><small>{d.fitLabel}</small>{o.fit}</p>
              </div>
              <dl className="os-facts">
                {d.labels.map((l, k) => <div key={l}><dt>{l}</dt><dd>{o.facts[k]}</dd></div>)}
              </dl>
            </li>
          ))}
        </ul>
        {d.note && <p className="cw-note"><Rich text={d.note} /></p>}
      </div>
    </section>
  );
}

// أعمالنا while there is no real material: the content's 3 placeholder slots, drawn as empty frames.
export function Slots({ d }) {
  return (
    <section className="hub-sec kit-slots">
      <div className="hub-wrap">
        <SecHead d={d} center />
        <ul className="kit-slot-list">
          {d.cards.map((c, i) => (
            <li key={i}>
              <span className="kit-slot-img">{c.img}</span>
              <h3 className="eds-h3">{c.name}</h3>
              <p className="eds-small">{c.meta}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
