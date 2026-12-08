import React, { useEffect, useRef, useState } from "react";
import { stepsFor, isShown, UI } from "./questions";
import { captchaToken, warmCaptcha } from "./recaptcha";
import { INTAKE_CSS } from "./styles";

// The per-service intake form (owner, 2026-12-08). Steps: contact, then the service's questions (./questions.js).
// Sends to /api/order/. Lives inside a page's #quote tile; needs the .eds scope (design system) around it.
//   service  key in SERVICES        plans   the page's package names (fills the "plan" field)
//   submit   button text override   note    small line under the button
export default function IntakeForm({ service, plans, submit, note, className = "" }) {
  const steps = stepsFor(service).map((s) => ({
    ...s,
    fields: s.fields
      .map((f) => (f.type === "plan" ? { ...f, type: "choice", options: plans && plans.length ? plans : f.options } : f))
      .filter((f) => f.type !== "choice" || (f.options && f.options.length)),
  }));
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | sent | fields | captcha | rate | error
  const [ready, setReady] = useState(false); // no submit before hydration (it would GET the answers into the URL)
  useEffect(() => setReady(true), []);
  const formRef = useRef(null);
  const headRef = useRef(null);
  const id = (k) => `ik-${service}-${k}`;

  if (!steps.length) return null;
  const last = step === steps.length - 1;
  const cur = steps[step];

  const set = (k, v) => setValues((p) => ({ ...p, [k]: v }));
  const toggle = (k, o) => setValues((p) => {
    const list = Array.isArray(p[k]) ? p[k] : [];
    return { ...p, [k]: list.includes(o) ? list.filter((x) => x !== o) : [...list, o] };
  });
  const go = (n) => {
    setStep(n);
    setState("idle");
    requestAnimationFrame(() => headRef.current && headRef.current.focus({ preventScroll: true }));
  };

  const send = async () => {
    setState("sending");
    const token = await captchaToken("order");
    try {
      const r = await fetch("/api/order/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service, values, token, page: window.location.pathname, hp: formRef.current.elements.hp.value }),
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.ok) return setState("sent");
      setState(UI.errors[d.error] ? d.error : "error");
      if (d.error === "fields" && d.fields) {
        const at = steps.findIndex((s) => s.fields.some((f) => d.fields.includes(f.k)));
        if (at >= 0 && at !== step) setStep(at);
      }
    } catch (e) {
      setState("error");
    }
  };

  const onSubmit = (e) => {
    e.preventDefault(); // native validation already passed for the fields on screen
    if (state === "sending") return;
    if (last) send();
    else go(step + 1);
  };

  if (state === "sent") {
    return (
      <div className={"ik ik-done " + className} role="status">
        <style dangerouslySetInnerHTML={{ __html: INTAKE_CSS }} />
        <strong>{UI.sentTitle}</strong>
        <p className="eds-p">{UI.sentText}</p>
      </div>
    );
  }

  const field = (f) => {
    if (!isShown(f, values)) return null;
    const label = <>{f.label}{f.required && <span className="ik-req" aria-hidden="true">*</span>}</>;
    const cls = "eds-field" + (f.full ? " full" : "");
    if (f.type === "choice" || f.type === "multi") {
      const multi = f.type === "multi";
      const picked = values[f.k];
      return (
        <fieldset key={f.k} className={cls + " ik-choices"}>
          <legend>{label}</legend>
          <div className="ik-pills">
            {f.options.map((o, i) => (
              <label key={o} className="ik-pill">
                <input
                  type={multi ? "checkbox" : "radio"}
                  name={f.k}
                  value={o}
                  required={!multi && f.required && i === 0}
                  checked={multi ? Array.isArray(picked) && picked.includes(o) : picked === o}
                  onChange={() => (multi ? toggle(f.k, o) : set(f.k, o))}
                />
                <span>{o}</span>
              </label>
            ))}
          </div>
        </fieldset>
      );
    }
    const common = {
      id: id(f.k),
      name: f.k,
      className: "eds-input",
      required: !!f.required,
      placeholder: f.placeholder,
      value: values[f.k] || "",
      onChange: (e) => set(f.k, e.target.value),
    };
    const ltr = ["url", "tel", "email"].includes(f.type) || (f.placeholder || "").startsWith("http") || /\.com$/.test(f.placeholder || "");
    return (
      <div key={f.k} className={cls}>
        <label htmlFor={id(f.k)}>{label}</label>
        {f.type === "textarea" ? (
          <textarea {...common} rows="2" maxLength={2000} />
        ) : (
          <input
            {...common}
            type={f.type === "url" ? "text" : f.type}
            inputMode={f.type === "url" ? "url" : f.type === "number" ? "numeric" : undefined}
            min={f.type === "number" ? 1 : undefined}
            maxLength={200}
            dir={ltr ? "ltr" : undefined}
            autoComplete={{ name: "name", phone: "tel", email: "email", company: "organization" }[f.k] || "off"}
          />
        )}
      </div>
    );
  };

  return (
    <form ref={formRef} className={"ik " + className} method="post" action="/api/order/" onSubmit={onSubmit} onFocus={warmCaptcha}>
      <style dangerouslySetInnerHTML={{ __html: INTAKE_CSS }} />
      <div className="ik-top">
        <h3 ref={headRef} tabIndex={-1}>{cur.title}</h3>
        <span className="ik-count">{UI.step(step + 1, steps.length)}</span>
      </div>
      <div className="ik-bar" aria-hidden="true"><i style={{ width: `${((step + 1) / steps.length) * 100}%` }} /></div>

      <div className="eds-form ik-grid">{cur.fields.map(field)}</div>

      <div className="ik-hp" aria-hidden="true">
        <label>اترك هذا الحقل فارغاً<input name="hp" tabIndex={-1} autoComplete="off" defaultValue="" /></label>
      </div>

      <div className="ik-nav">
        {step > 0 && (
          <button type="button" className="eds-btn eds-btn-ghost ik-back" onClick={() => go(step - 1)} disabled={state === "sending"}>{UI.back}</button>
        )}
        <button type="submit" className="eds-btn ik-go" disabled={!ready || state === "sending"}>
          {state === "sending" ? UI.sending : last ? submit || UI.submit : UI.next}
        </button>
      </div>

      <div aria-live="polite">
        {UI.errors[state] && (
          <p className="ik-msg">
            {UI.errors[state]} {state === "error" && <a href={UI.whatsapp} target="_blank" rel="noopener noreferrer">واتساب</a>}
          </p>
        )}
        {note && !UI.errors[state] && <p className="eds-small ik-note">{note}</p>}
      </div>
    </form>
  );
}
