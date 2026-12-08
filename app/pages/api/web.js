import nodemailer from "nodemailer";
import sgTransport from "nodemailer-sendgrid-transport";
import { esc, clean, isEmail, clientIp, rateLimited, verifyCaptcha } from "../../utils/formGuard";

// Website order form (components/Contact/WebOrder.js). T-037/T-038: values are cleaned and HTML-escaped, a rate limit per IP, and reCAPTCHA is checked
// when the form sends a token (the old live forms send none). See utils/formGuard.js.
const mailer = nodemailer.createTransport(sgTransport({ auth: { api_key: process.env.SENDGRID_API_KEY } }));

export default async (req, res) => {
  if (req.method !== "POST") return res.status(405).send("Method not allowed");
  const b = req.body && typeof req.body === "object" ? req.body : {};
  const ip = clientIp(req);
  if (rateLimited("web:" + ip)) return res.status(429).send("Too many requests");
  if (b.token) {
    const cap = await verifyCaptcha(b.token, ip, "contact");
    if (!cap.ok) return res.status(400).send("Captcha failed");
  }
  const name = clean(b.name, 100), email = clean(b.email, 120), number = clean(b.number, 30), text = clean(b.text, 3000), company = clean(b.company, 150), company_info = clean(b.company_info, 300), Domain = clean(b.Domain, 100), Type = clean(b.Type, 100);
  if (!name || !number || (email && !isEmail(email))) return res.status(400).send("Missing or invalid fields");
  const data = {
    to: "support@knoztech.com",
    from: "support@knoztech.com",
    subject: "طلب عرض سعر",
    text: [name, email, number, company, company_info, Type, Domain, "", text].join("\n"),
    html: `<b>Name:</b> ${esc(name)} <br />
      <b>Email:</b> ${esc(email)} <br />
      <b>Number:</b> ${esc(number)} <br />
      <b>Company Name:</b> ${esc(company)} <br />
      <b>Company info:</b> ${esc(company_info)} <br />
      <b>Type:</b> ${esc(Type)} <br />
      <b>Domain:</b> ${esc(Domain)} <br />
      <b>Message:</b> ${esc(text)} <br />`,
    ...(isEmail(email) ? { replyTo: email } : {}),
  };

  try {
    await mailer.sendMail(data);
    res.status(200).send("Email sent successfully");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error processing request");
  }
};
