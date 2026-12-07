import React from "react";
import Rich from "../../seo/rich";
import { SecHead, Chips, Rows } from "../../svc-kit";

// S2 domain first (the biggest buying keywords): head, a big search bar, the extensions as 8px chips, then the
// 3 domain jobs as numbered rows in 3 columns. The search is a stand-in: no lookup endpoint yet (NOTES.md).
export default function Domain({ d }) {
  return (
    <section className="hub-sec hub-screen hs-domain pat pat-grid">
      <div className="hub-wrap">
        <SecHead d={d} center />
        <form className="hs-search" role="search" onSubmit={(e) => e.preventDefault()}>
          <input type="text" dir="auto" aria-label={d.search.placeholder} placeholder={d.search.placeholder} />
          <button type="submit" className="eds-btn">{d.search.btn}</button>
        </form>
        <Chips d={d} center />
        <div className="hs-three"><Rows items={d.items} /></div>
        {d.note && <p className="cw-note"><Rich text={d.note} /></p>}
      </div>
    </section>
  );
}
