import React from "react";

// Drawn stand-ins (no text, no numbers, no icons): small pages made of bars, in the design system's colours.
// <i> = a line, .d = dark bar, .b = block, .c = cyan button, .s/.xs = shorter. All decorative (aria-hidden).
const Row = ({ n = 3, cls = "" }) => <span className={"cw-row " + cls}>{Array.from({ length: n }, (_, i) => <i key={i} />)}</span>;

const KINDS = {
  // S2 column heads
  ours: <><i className="d" /><i className="b" /><span className="cw-twocol"><i /><i className="c" /></span></>,
  // S3 site types
  company: <><i className="d" /><i className="b" /><Row /></>,
  landing: <><i className="t s" /><i className="xs mid" /><i className="field" /><i className="field" /><i className="c mid" /></>,
  gallery: <><i className="d" /><Row cls="tall" /><Row cls="tall" /></>,
  // WordPress page: news site with a lead story, a WooCommerce shop with a cart
  news: <><i className="d" /><span className="cw-news"><i className="b" /><span><i /><i className="s" /><i /><i className="xs" /></span></span><Row /><Row /></>,
  shop: <><span className="cw-shopbar"><i className="d" /><i className="cart" /></span><Row /><Row /><i className="c" /></>,
  // S5 plan sizes
  one: <><i className="d" /><i className="b" /><i /><i className="s" /></>,
  products: <><i className="d" /><Row /><Row /></>,
  // S6 phone loading the site
  phone: <><span className="cw-load"><b /></span><i className="d" /><i className="b tallb" /><i /><i className="s" /><Row /><i className="c" /></>,
  // S7 what you get at each step
  brief: <><i className="d s" /><i /><i /><i className="s" /><i /><i className="xs" /></>,
  wire: <><i className="s" /><i className="b" /><i /></>,
  code: <><i className="s" /><i className="in" /><i className="in2" /><i className="xs" /><i className="s" /></>,
  built: <><i className="d" /><i className="b" /><Row /></>,
  train: <><span className="cw-mini-admin"><span className="nav"><i className="on" /><i /><i /></span><span className="main"><i className="s" /><i /><i /></span></span><span className="cw-cursor" /></>,
  live: <><i className="d" /><i className="b" /><Row /><span className="cw-cursor" /></>,
  // Online store page: S2 option heads (a store inside a platform's frame / a template with plugin blocks)
  platform: <><i className="frame" /><Row /><Row /></>,
  plugins: <><i className="d" /><Row /><span className="cw-plug"><i /><i /></span></>,
  // Online store page: S6 steps (3 screens to approve / store linked to payment / the first order arrives)
  trio: <>{[0, 1, 2].map((k) => <span key={k} className="cw-trio"><i className="s" /><i className="b" /><i /></span>)}</>,
  linked: <><span className="cw-linked"><i className="d" /><i className="pay" /></span><Row /><i className="s" /></>,
  // Salla page: S5 step 1 (an account in your name, one plan picked)
  account: <><i className="d s" /><i className="field" /><span className="cw-plans3"><i /><i className="on" /><i /></span></>,
  first: <><i className="note1" /><i className="d s" /><i /><i className="xs" /></>,
};

export function Sketch({ kind, className = "" }) {
  return <span className={`cw-sk cw-sk-${kind} ${className}`} aria-hidden="true">{KINDS[kind]}</span>;
}

// S2: WordPress head = three look-alike template pages.
export function Templates() {
  return <span className="cw-tpl" aria-hidden="true">{[0, 1, 2].map((k) => <span key={k} className="cw-sk"><i className="d" /><i className="b" /></span>)}</span>;
}

// S5: a page, a stack of pages, or a stack with a product grid.
export function Size({ size }) {
  if (size === "two") return <span className="cw-size two" aria-hidden="true"><Sketch kind="one" /><Sketch kind="one" className="mirror" /></span>;
  if (size === "shop") return <span className="cw-size" aria-hidden="true"><Sketch kind="shop" /></span>;
  if (size === "one") return <span className="cw-size" aria-hidden="true"><Sketch kind="one" /></span>;
  return (
    <span className="cw-size stack" aria-hidden="true">
      <Sketch kind={size === "products" ? "products" : "one"} />
      <span className="cw-sk back1" /><span className="cw-sk back2" />
    </span>
  );
}

// S5 4th plan: a control panel (navy side menu + content).
export function Panel() {
  return (
    <span className="cw-sk cw-panel" aria-hidden="true">
      <span className="nav"><i className="on" /><i /><i /></span>
      <span className="main"><i className="d s" /><Row /><i /><i className="s" /></span>
    </span>
  );
}

// S4 (R2, owner: "change this"): a drawn booking app instead of the slot grid — a small app window (navy bar,
// side list of clients, a week of 5 days with appointments). In view, a new appointment drops into a free spot (cyan).
const WEEK = [[1, 2], [2], [1, 1, 2], [], [2, 1]]; // appointment heights per day (rows)
export function Booking() {
  return (
    <span className="cw-book" aria-hidden="true">
      <span className="bar"><b /><b /><b /></span>
      <span className="body">
        <span className="people">{[0, 1, 2].map((k) => <span key={k}><i className="av" /><i /></span>)}</span>
        <span className="week">
          {WEEK.map((day, i) => (
            <span key={i} className="day">
              <i className="dh" />
              {day.map((h, k) => <i key={k} className={"ap h" + h} />)}
              {i === 3 && <i className="ap h2 new" />}
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}
