import React, { useEffect, useRef, useState } from "react";
import CoverflowCarousel from "../../../components/Sections/CoverflowCarousel";
import { projects } from "../../../data/services/data";
import Rich from "../../seo/rich";
import { work } from "../data";

// S2 أعمالنا: KEPT from the live hub /services/ (owner): the cover-flow ring with the real project screenshots.
// Turns every 4s, drag to turn, click the centre one to see it large (native <dialog>).
export default function Work({ data = work }) {
  const [open, setOpen] = useState(null);
  const dlg = useRef(null);
  const slides = projects.map((p) => ({ src: p.image, alt: `${p.name} — ${p.type}` }));

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  return (
    <section className="hub-sec hub-screen hub-work">
      <div className="hub-wrap">
        <div className="hub-head center">
          <span className="eds-eyebrow">{data.eyebrow}</span>
          <h2 className="eds-h2"><Rich text={data.title} /></h2>
        </div>
      </div>
      <div className="hub-ring">
        <CoverflowCarousel
          slides={slides}
          cardWidth="clamp(210px, 30vw, 400px)"
          cardHeight="clamp(158px, 22.5vw, 300px)"
          autoplay={4000}
          label={data.eyebrow}
          onOpen={setOpen}
        />
      </div>
      <dialog ref={dlg} className="hub-lightbox" aria-label={open !== null ? slides[open].alt : undefined}
        onClose={() => setOpen(null)} onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
        {open !== null && (
          <figure>
            <img src={slides[open].src} alt={slides[open].alt} />
            <figcaption>{projects[open].name} - {projects[open].type}</figcaption>
          </figure>
        )}
        <button type="button" className="hub-lightbox-x" aria-label="إغلاق" onClick={() => setOpen(null)}>×</button>
      </dialog>
    </section>
  );
}
