import React from "react";
import Rich from "../../seo/rich";
import { audit } from "../data";

// S5 Free audit: text + the 3 checks as rows | the score card as a white report sheet. The bars are the content's
// own illustrative numbers (it labels them "أرقام توضيحية"); they fill in when the sheet comes into view.
export default function Audit() {
  const sh = audit.sheet;
  return (
    <section id="audit" className="hub-sec hub-screen hub-audit pat pat-navy pat-dashed">
      <div className="hub-wrap hub-split">
        <div>
          <div className="hub-head">
            <span className="eds-eyebrow">{audit.eyebrow}</span>
            <h2 className="eds-h2"><Rich text={audit.title} /></h2>
            <p className="hub-lead">{audit.lead}</p>
          </div>
          <ul className="hub-checks">
            {audit.checks.map((c) => <li key={c.title}><h3 className="eds-h3">{c.title}</h3><p className="eds-p">{c.text}</p></li>)}
          </ul>
          <a className="eds-btn" href={audit.cta.href}>{audit.cta.label}</a>
        </div>
        <div className="eds-tile hub-sheet">
          <span className="hub-sheet-no">{sh.no}</span>
          <p className="hub-sheet-t">{sh.title}</p>
          <ul>
            {sh.rows.map((r) => (
              <li key={r.label}>
                <div><span>{r.label}</span><b>{r.value}</b></div>
                <i className="hub-bar"><i style={{ width: r.value + "%" }} /></i>
              </li>
            ))}
          </ul>
          <p className="eds-small">{sh.note}</p>
        </div>
      </div>
    </section>
  );
}
