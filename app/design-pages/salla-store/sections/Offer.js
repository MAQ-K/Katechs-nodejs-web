import React from "react";
import Rich from "../../seo/rich";
import { offer } from "../data";

// S3 what we offer — the page's idea, "we hand it over ready". One drawn store built in 3 numbered layers:
// 01 the look (banner + theme), 02 the products (grid), 03 payment + shipping (checkout strip). In view the layers
// fill in one by one, in order. Beside it the 3 items as numbered rows with their chips. No cards. Pattern: grid.
// Reduced motion: the store is shown complete.
export default function Offer() {
  const o = offer;
  return (
    <section className="hub-sec band hub-screen sl-offer pat pat-grid">
      <div className="hub-wrap hub-split">
        <div>
          <div className="hub-head">
            <span className="eds-eyebrow">{o.eyebrow}</span>
            <h2 className="eds-h2"><Rich text={o.title} /></h2>
            <p className="hub-lead">{o.lead}</p>
          </div>
          <ol className="sl-items">
            {o.items.map((t, i) => (
              <li key={t.title}>
                <span className="cw-no">{String(i + 1).padStart(2, "0")}</span>
                <div><h3 className="eds-h3">{t.title}</h3><p className="eds-p">{t.text}</p><span className="cw-chip">{t.ex}</span></div>
              </li>
            ))}
          </ol>
        </div>
        <span className="cw-sk sl-store" aria-hidden="true">
          <span className="top"><i className="logo" /><i className="s" /><i className="cart" /></span>
          <span className="layer l1"><b>01</b><i className="banner" /><i className="s" /></span>
          <span className="layer l2"><b>02</b><span className="grid">{[0, 1, 2, 3, 4, 5].map((k) => <i key={k} />)}</span></span>
          <span className="layer l3"><b>03</b><span className="chk"><i /><i /><i className="pay" /></span></span>
        </span>
      </div>
    </section>
  );
}
