import React from "react";
import { SecHead } from "../../svc-kit";

// S4 "مميزات استضافة كاتكس" — owner 2026-12-07: reuse the old hosting page's feature grid
// (components/HostingServices/FeatureGrid.js: hairline grid, an icon per cell, a bar that grows on hover).
// Redrawn on the design system: 4 × 2, the 8th cell holds the "تناسب" chips. Icons are bx-* (old page had icons).
const ICONS = ["bx-hdd", "bx-lock-alt", "bx-history", "bx-slider-alt", "bx-pulse", "bx-support", "bx-trending-up"];

export default function Features({ d }) {
  return (
    <section className="hub-sec hub-screen hs-features">
      <div className="hub-wrap">
        <SecHead d={d} center />
        <ul className="hs-fgrid">
          {d.items.map((it, i) => (
            <li key={it.title}>
              <i className={"bx " + ICONS[i]} aria-hidden="true" />
              <h3 className="eds-h3">{it.title}</h3>
              <p className="eds-p">{it.text}</p>
            </li>
          ))}
          <li className="hs-fit">
            <span className="kit-chips-label">{d.chipsLabel}</span>
            {d.chips.map((c) => <span key={c} className="kit-chip">{c}</span>)}
          </li>
        </ul>
      </div>
    </section>
  );
}
