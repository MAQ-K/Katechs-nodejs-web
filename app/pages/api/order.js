import nodemailer from "nodemailer";
import sgTransport from "nodemailer-sendgrid-transport";
import { SERVICES, stepsFor, isShown } from "../../design-pages/intake/questions";
import { esc, clean, isEmail, isPhone, clientIp, headerCountry, rateLimited, verifyCaptcha } from "../../utils/formGuard";

// The per-service intake forms (design-pages/intake/). One request = one email to sales.
// Env: SENDGRID_API_KEY (required in production), ORDER_TO (default sales@katechs.com),
// ORDER_FROM (default support@katechs.com, must be a verified SendGrid sender), RECAPTCHA_SECRET_KEY.
const TO = process.env.ORDER_TO || "sales@katechs.com";
const FROM = process.env.ORDER_FROM || "support@katechs.com";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "method" });
  }
  const b = req.body && typeof req.body === "object" ? req.body : {};

  // honeypot: people never see this field, bots fill it. Pretend it worked.
  if (b.hp) return res.status(200).json({ ok: true });

  const ip = clientIp(req);
  if (rateLimited("order:" + ip)) return res.status(429).json({ ok: false, error: "rate" });

  const service = String(b.service || "");
  const svc = SERVICES[service];
  if (!svc) return res.status(400).json({ ok: false, error: "service" });

  const cap = await verifyCaptcha(b.token, ip, "order");
  if (!cap.ok) return res.status(400).json({ ok: false, error: "captcha" });

  const values = b.values && typeof b.values === "object" ? b.values : {};
  const rows = [];
  const bad = [];
  for (const step of stepsFor(service)) {
    for (const f of step.fields) {
      if (!isShown(f, values)) continue;
      let v = values[f.k];
      v = f.type === "multi"
        ? (Array.isArray(v) ? v : []).map((x) => clean(x, 80)).filter(Boolean).slice(0, 12).join("، ")
        : clean(Array.isArray(v) ? "" : v, f.type === "textarea" ? 2000 : 200);
      if (f.required && !v) bad.push(f.k);
      else if (v && f.type === "email" && !isEmail(v)) bad.push(f.k);
      else if (v && f.type === "tel" && !isPhone(v)) bad.push(f.k);
      else if (v) rows.push([f.label, v]);
    }
  }
  if (bad.length) return res.status(400).json({ ok: false, error: "fields", fields: bad });

  const name = clean(values.name, 80);
  const country = headerCountry(req);
  const meta = [["الخدمة", svc.title], ["الصفحة", clean(b.page, 200)], ["دولة الزائر (IP)", country]].filter((r) => r[1]);
  const all = [...meta, ...rows];

  const html =
    `<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;font-size:14px;color:#212121">` +
    `<h2 style="margin:0 0 12px">طلب خدمة: ${esc(svc.title)}</h2>` +
    `<table cellpadding="8" style="border-collapse:collapse">` +
    all.map(([k, v]) => `<tr><th align="right" style="background:#f2f2f2;vertical-align:top">${esc(k)}</th><td style="white-space:pre-wrap">${esc(v)}</td></tr>`).join("") +
    `</table></div>`;
  const text = all.map(([k, v]) => `${k}: ${v}`).join("\n");
  const email = clean(values.email, 120);
  const mail = {
    to: TO,
    from: FROM,
    subject: `طلب خدمة: ${svc.title} - ${name}`,
    text,
    html,
    ...(email && isEmail(email) ? { replyTo: email } : {}),
  };

  if (!process.env.SENDGRID_API_KEY) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[order] SENDGRID_API_KEY not set, dev only: the email would be:\n" + mail.subject + "\n" + text);
      return res.status(200).json({ ok: true, dev: true });
    }
    console.error("[order] SENDGRID_API_KEY is not set");
    return res.status(500).json({ ok: false, error: "error" });
  }

  try {
    await nodemailer.createTransport(sgTransport({ auth: { api_key: process.env.SENDGRID_API_KEY } })).sendMail(mail);
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error("[order] send failed", e);
    return res.status(500).json({ ok: false, error: "error" });
  }
}
