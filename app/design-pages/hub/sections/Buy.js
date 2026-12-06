import React from "react";
import { services } from "../data";

// Price ("يبدأ من" + amount in ج.م only: owner 2026-12-06 "keep it as one") and the button to the service's own page.
export default function Buy({ s, big }) {
  const unit = services.currency[0].label;
  return (
    <div className="hub-buy">
      <div className={big ? "hub-price big" : "hub-price"}>
        <small>{services.from}</small>
        <strong>{s.price.egp}<span>{unit}</span></strong>
      </div>
      <a className="eds-btn" href={s.cta.href}>{s.cta.label}</a>
    </div>
  );
}
