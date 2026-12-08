import React, { useState } from "react";
import { captchaToken, warmCaptcha } from "../intake/recaptcha";
import { form as f } from "./data";

// The real contact form: same endpoint (/api/contact) as the live page. reCAPTCHA is v3 (invisible): the v2
// checkbox failed with "Invalid key type" (T-064). See ../intake/recaptcha.js.
const EMPTY = { name: "", email: "", number: "", subject: "", text: "" };

export default function Form() {
  const [v, setV] = useState(EMPTY);
  const [state, setState] = useState("idle"); // idle | sending | sent | error

  const field = (name) => ({
    id: "co-" + name,
    name,
    className: "eds-input",
    required: true,
    value: v[name],
    onChange: (e) => setV((p) => ({ ...p, [name]: e.target.value })),
  });

  const submit = async (e) => {
    e.preventDefault();
    setState("sending");
    const token = await captchaToken("contact");
    try {
      const r = await fetch("/api/contact/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, token }) });
      if (!r.ok) throw new Error(r.status);
      setV(EMPTY);
      setState("sent");
    } catch (err) {
      setState("error");
    }
  };

  return (
    <div className="eds-tile co-form-tile">
      <h2 className="eds-h3">{f.title}</h2>
      <form className="eds-form cw-form" onSubmit={submit} onFocus={warmCaptcha}>
        <div className="eds-field"><label htmlFor="co-name">{f.name}</label><input {...field("name")} autoComplete="name" /></div>
        <div className="eds-field"><label htmlFor="co-number">{f.number}</label><input {...field("number")} type="tel" autoComplete="tel" dir="ltr" /></div>
        <div className="eds-field"><label htmlFor="co-email">{f.email}</label><input {...field("email")} type="email" autoComplete="email" dir="ltr" /></div>
        <div className="eds-field">
          <label htmlFor="co-subject">{f.subject}</label>
          <select {...field("subject")}>
            <option value="">{f.choose}</option>
            {f.subjects.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="eds-field full"><label htmlFor="co-text">{f.text}</label><textarea {...field("text")} rows="5" /></div>
        <div className="eds-field full"><button type="submit" className="eds-btn eds-btn-block" disabled={state === "sending"}>{state === "sending" ? f.sending : f.submit}</button></div>
        <div className="eds-field full" aria-live="polite">
          {["sent", "error"].includes(state) && <p className={"co-status" + (state === "sent" ? "" : " error")}>{f[state]}</p>}
        </div>
      </form>
    </div>
  );
}
