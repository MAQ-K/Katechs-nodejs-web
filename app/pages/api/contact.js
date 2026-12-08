import nodemailer from "nodemailer";
import sgTransport from "nodemailer-sendgrid-transport";
import { esc, clean, isEmail, clientIp, rateLimited, verifyCaptcha } from "../../utils/formGuard";

// Contact form (/contact/). T-037/T-038: values are cleaned and HTML-escaped, a rate limit per IP, and reCAPTCHA is checked
// when the form sends a token (the old live forms send none). See utils/formGuard.js.
const mailer = nodemailer.createTransport(sgTransport({ auth: { api_key: process.env.SENDGRID_API_KEY } }));

export default async (req, res) => {
  if (req.method !== "POST") return res.status(405).send("Method not allowed");
  const b = req.body && typeof req.body === "object" ? req.body : {};
  const ip = clientIp(req);
  if (rateLimited("contact:" + ip)) return res.status(429).send("Too many requests");
  if (b.token) {
    const cap = await verifyCaptcha(b.token, ip, "contact");
    if (!cap.ok) return res.status(400).send("Captcha failed");
  }
  const name = clean(b.name, 100), email = clean(b.email, 120), number = clean(b.number, 30), subject = clean(b.subject, 150), text = clean(b.text, 3000);
  if (!name || !text || (email && !isEmail(email))) return res.status(400).send("Missing or invalid fields");
  const data = {
    to: "support@katechs.com",
    from: "support@katechs.com",
    subject: "Contact Us Form",
    text: [name, email, number, subject, "", text].join("\n"),
    html: `<b>Name:</b> ${esc(name)} <br />
      <b>Email:</b> ${esc(email)} <br />
      <b>Number:</b> ${esc(number)} <br />
      <b>Subject:</b> ${esc(subject)} <br />
      <b>Message:</b> ${esc(text)}`,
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
