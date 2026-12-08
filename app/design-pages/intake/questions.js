// Intake forms: what we need to know from a client before each service (owner, 2026-12-08: "form per service").
// ONE source for the form (./IntakeForm.js) and the API (pages/api/order.js), so labels in the email match the page.
// The Arabic here is NEW copy written by the Manager: the owner approves it (planner T-070). Keep it short.
//
// Field: { k, label, type, options?, required?, placeholder?, full?, show? }
//   type: text | url | tel | email | number | textarea | choice (one pill) | multi (many pills) | plan
//   plan  = the page's own package list (passed in by the page); falls back to `options`.
//   show  = { k, is: [..] } or { k, not: [..] }: only asked when another answer matches.
import { quote as seoQuote } from "../seo/data";

const DOMAIN = ["لدي دومين واستضافة", "لدي دومين فقط", "لا أملك أياً منهما"];
const WHEN = ["خلال شهر", "خلال 1 إلى 3 أشهر", "لم أحدد بعد"];
const CONTENT = ["جاهزة", "جاهزة جزئياً", "أحتاج مساعدتكم"];
const LANGS = ["العربية", "الإنجليزية", "العربية والإنجليزية"];
const PAGES = ["حتى 5 صفحات", "من 6 إلى 15", "أكثر من 15", "لا أعرف بعد"];
const PRODUCTS = ["أقل من 50", "من 50 إلى 500", "أكثر من 500"];

const plan = (label = "الباقة") => ({ k: "plan", label, type: "plan", full: true });
const activity = { k: "activity", label: "نشاط شركتك", type: "text", required: true, placeholder: "مثال: عيادة أسنان، شركة مقاولات" };
const when = { k: "when", label: "متى تريد البدء؟", type: "choice", options: WHEN, full: true };
const notes = (placeholder = "أي تفاصيل تساعدنا على فهم طلبك") => ({ k: "notes", label: "تفاصيل إضافية", type: "textarea", full: true, placeholder });
const currentUrl = (label = "رابط موقعك الحالي") => ({ k: "currentUrl", label, type: "url", placeholder: "https://" });

// Step 1 on every form: who to call back.
export const CONTACT = {
  title: "بياناتك",
  fields: [
    { k: "name", label: "الاسم", type: "text", required: true },
    { k: "phone", label: "رقم الجوال أو واتساب", type: "tel", required: true },
    { k: "email", label: "البريد الإلكتروني", type: "email" },
    { k: "company", label: "اسم الشركة أو النشاط", type: "text" },
  ],
};

export const SERVICES = {
  "custom-website": {
    title: "تصميم موقع مخصص",
    steps: [
      { title: "عن موقعك", fields: [
        plan(),
        activity,
        { k: "siteType", label: "نوع الموقع", type: "choice", full: true, options: ["موقع تعريفي للشركة", "موقع خدمات وحجوزات", "بوابة أو منصة", "غير ذلك"] },
        { k: "pages", label: "عدد الصفحات التقريبي", type: "choice", full: true, options: PAGES },
      ] },
      { title: "التفاصيل", fields: [
        { k: "content", label: "النصوص والصور", type: "choice", options: CONTENT, full: true },
        { k: "langs", label: "لغة الموقع", type: "choice", options: LANGS, full: true },
        { k: "domain", label: "الدومين والاستضافة", type: "choice", options: DOMAIN, full: true },
        currentUrl("رابط موقعك الحالي إن وجد"),
        { k: "refs", label: "مواقع تعجبك", type: "text", placeholder: "روابط، أو أسماء مواقع" },
        when,
        notes(),
      ] },
    ],
  },

  "online-store": {
    title: "متجر إلكتروني مخصص",
    steps: [
      { title: "عن متجرك", fields: [
        plan(),
        { k: "sells", label: "ماذا تبيع؟", type: "text", required: true, placeholder: "مثال: ملابس، أجهزة، منتجات رقمية" },
        { k: "products", label: "عدد المنتجات التقريبي", type: "choice", options: PRODUCTS },
        { k: "sellingNow", label: "هل تبيع أونلاين الآن؟", type: "choice", full: true, options: ["لا، أبدأ من الصفر", "على منصة متاجر أخرى", "على السوشيال ميديا فقط"] },
        { ...currentUrl("رابط متجرك أو صفحتك الحالية"), full: true, show: { k: "sellingNow", not: ["لا، أبدأ من الصفر"] } },
      ] },
      { title: "البيع والتوصيل", fields: [
        { k: "pay", label: "طرق الدفع التي تريدها", type: "multi", full: true, options: ["الدفع عند الاستلام", "بطاقات بنكية", "محافظ إلكترونية", "تحويل بنكي"] },
        { k: "ship", label: "التوصيل", type: "choice", full: true, options: ["عبر شركة شحن", "توصيل بنفسي", "منتجات رقمية بلا شحن"] },
        { k: "app", label: "هل تحتاج تطبيق جوال للمتجر؟", type: "choice", options: ["نعم", "لاحقاً", "لا"] },
        { k: "domain", label: "الدومين والاستضافة", type: "choice", options: DOMAIN, full: true },
        when,
        notes(),
      ] },
    ],
  },

  "salla-store": {
    title: "متجر سلة",
    steps: [
      { title: "عن متجرك", fields: [
        plan(),
        { k: "sells", label: "ماذا تبيع؟", type: "text", required: true, placeholder: "مثال: عطور، ملابس، قهوة" },
        { k: "products", label: "عدد المنتجات التقريبي", type: "choice", options: PRODUCTS },
        { k: "sallaAccount", label: "هل لديك حساب على سلة؟", type: "choice", options: ["نعم", "لا، أحتاج إنشاءه"] },
        { k: "license", label: "هل لديك سجل تجاري أو وثيقة عمل حر؟", type: "choice", full: true, options: ["نعم", "قيد الإصدار", "لا"] },
      ] },
      { title: "التفاصيل", fields: [
        { k: "design", label: "تصميم المتجر", type: "choice", full: true, options: ["ثيم جاهز مع تعديلات", "تصميم خاص", "ساعدوني في الاختيار"] },
        { k: "content", label: "صور المنتجات وأوصافها", type: "choice", options: CONTENT, full: true },
        { ...currentUrl("رابط متجرك أو حسابك على السوشيال ميديا"), full: true },
        when,
        notes(),
      ] },
    ],
  },

  wordpress: {
    title: "موقع ووردبريس",
    steps: [
      { title: "عن موقعك", fields: [
        plan(),
        activity,
        { k: "project", label: "المشروع", type: "choice", full: true, options: ["موقع جديد", "تطوير موقع ووردبريس قائم", "نقل موقع من منصة أخرى"] },
        { ...currentUrl(), full: true, show: { k: "project", not: ["موقع جديد"] } },
        { k: "siteType", label: "نوع الموقع", type: "choice", full: true, options: ["موقع تعريفي للشركة", "مدونة أو موقع محتوى", "متجر ووكومرس"] },
      ] },
      { title: "التفاصيل", fields: [
        { k: "pages", label: "عدد الصفحات التقريبي", type: "choice", full: true, options: PAGES },
        { k: "content", label: "النصوص والصور", type: "choice", options: CONTENT, full: true },
        { k: "langs", label: "لغة الموقع", type: "choice", options: LANGS, full: true },
        { k: "domain", label: "الدومين والاستضافة", type: "choice", options: DOMAIN, full: true },
        when,
        notes(),
      ] },
    ],
  },

  "app-development": {
    title: "تطوير تطبيق جوال",
    steps: [
      { title: "عن تطبيقك", fields: [
        plan("المنصة"),
        { k: "idea", label: "فكرة التطبيق باختصار", type: "textarea", required: true, full: true, placeholder: "ماذا يفعل التطبيق، ومن سيستخدمه؟" },
        { k: "stage", label: "أين وصلت؟", type: "choice", full: true, options: ["فكرة فقط", "لدي تصميم للواجهات", "لدي تطبيق قائم يحتاج تطوير"] },
        { k: "audience", label: "لمن التطبيق؟", type: "choice", full: true, options: ["لعملائي", "لموظفي الشركة", "للاثنين"] },
      ] },
      { title: "الخصائص", fields: [
        { k: "features", label: "ما يحتاجه التطبيق", type: "multi", full: true, options: ["تسجيل دخول للمستخدمين", "دفع إلكتروني", "إشعارات", "خرائط وتتبع", "لوحة تحكم للإدارة", "ربط بموقع أو نظام قائم"] },
        { k: "refs", label: "تطبيقات تشبه فكرتك", type: "text", full: true, placeholder: "أسماء تطبيقات أو روابطها" },
        when,
        notes(),
      ] },
    ],
  },

  "digital-marketing": {
    title: "التسويق الإلكتروني",
    steps: [
      { title: "عن نشاطك", fields: [
        plan(),
        activity,
        { k: "links", label: "رابط موقعك أو صفحاتك", type: "text", placeholder: "https://" },
        { k: "goal", label: "هدفك الأول", type: "choice", full: true, options: ["مبيعات أكثر", "رسائل وعملاء محتملون", "انتشار ومتابعون", "زيارات للموقع"] },
        { k: "market", label: "السوق المستهدف", type: "text", full: true, placeholder: "مثال: القاهرة والإسكندرية" },
      ] },
      { title: "الحملات", fields: [
        { k: "channels", label: "المنصات", type: "multi", full: true, options: ["فيسبوك وإنستغرام", "تيك توك", "سناب شات", "إكس", "لينكدإن", "إعلانات جوجل"] },
        { k: "before", label: "هل أعلنت من قبل؟", type: "choice", full: true, options: ["نعم، بنفسي", "نعم، مع شركة", "لا"] },
        { k: "budget", label: "الميزانية الإعلانية الشهرية", type: "choice", options: ["محددة لدي", "أحتاج اقتراحكم"] },
        { k: "creative", label: "المحتوى والتصميمات", type: "choice", options: ["جاهزة", "نحتاج تصميمها"] },
        notes(),
      ] },
    ],
  },

  hosting: {
    title: "الاستضافة",
    steps: [
      { title: "عن موقعك", fields: [
        plan(),
        { k: "siteType", label: "ماذا ستستضيف؟", type: "choice", full: true, options: ["موقع ووردبريس", "متجر إلكتروني", "موقع مخصص", "أكثر من موقع"] },
        { k: "moving", label: "هل موقعك مستضاف الآن؟", type: "choice", full: true, options: ["نعم، أريد نقله", "لا، موقع جديد"] },
        { ...currentUrl(), full: true, show: { k: "moving", is: ["نعم، أريد نقله"] } },
      ] },
      { title: "التفاصيل", fields: [
        { k: "domain", label: "الدومين", type: "choice", options: ["لدي دومين", "أحتاج دومين جديد"] },
        { k: "wantDomain", label: "الدومين الذي تريده", type: "text", placeholder: "yourcompany.com", show: { k: "domain", is: ["أحتاج دومين جديد"] } },
        { k: "traffic", label: "الزيارات الشهرية التقريبية", type: "choice", full: true, options: ["أقل من 10 آلاف", "من 10 إلى 100 ألف", "أكثر من 100 ألف", "لا أعرف"] },
        { k: "mail", label: "هل تحتاج بريداً إلكترونياً باسم الدومين؟", type: "choice", full: true, options: ["نعم", "لا"] },
        notes(),
      ] },
    ],
  },

  emails: {
    title: "البريد الإلكتروني",
    steps: [
      { title: "عن بريدك", fields: [
        { k: "plan", label: "نوع البريد", type: "choice", full: true, options: ["بريد كاتكس", "Google Workspace", "Microsoft 365", "ساعدوني في الاختيار"] },
        { k: "accounts", label: "عدد الحسابات", type: "number", required: true },
        { k: "domain", label: "نطاق شركتك", type: "choice", options: ["لدي نطاق", "أحتاج نطاقاً جديداً"] },
        { k: "domainName", label: "اسم النطاق", type: "text", full: true, placeholder: "yourcompany.com" },
      ] },
      { title: "بريدك الحالي", fields: [
        { k: "provider", label: "بريدك الحالي على", type: "choice", full: true, options: ["لا يوجد بريد للشركة", "Gmail أو Hotmail مجاني", "مزود بريد آخر"] },
        { k: "migrate", label: "هل تريد نقل الرسائل القديمة؟", type: "choice", full: true, options: ["نعم", "لا"], show: { k: "provider", not: ["لا يوجد بريد للشركة"] } },
        { k: "devices", label: "أين يستخدم فريقك البريد؟", type: "multi", full: true, options: ["الكمبيوتر", "الجوال", "المتصفح"] },
        notes("مثال: نحتاج عناوين info وsales وخمسة حسابات للموظفين"),
      ] },
    ],
  },

  // SEO: step 2 = the content team's own fields (quote V2), word for word; step 3 = what we add.
  seo: {
    title: "تحسين محركات البحث (SEO)",
    steps: [
      { title: "عن موقعك", fields: [
        { k: "website", label: seoQuote.fields.website, type: "url", required: true, full: true, placeholder: "https://" },
        { k: "type", label: seoQuote.fields.type.label, type: "choice", required: true, full: true, options: seoQuote.fields.type.options },
        { k: "country", label: seoQuote.fields.country.label, type: "choice", required: true, full: true, options: seoQuote.fields.country.options },
        { k: "goal", label: seoQuote.fields.goal.label, type: "textarea", full: true, placeholder: seoQuote.fields.goal.placeholder },
      ] },
      { title: "التفاصيل", fields: [
        { k: "keywords", label: "كلمات تريد أن يجدك بها العملاء", type: "text", full: true, placeholder: "مثال: تصميم مطابخ في القاهرة" },
        { k: "competitors", label: "مواقع منافسيك", type: "text", full: true, placeholder: "روابط، أو أسماء" },
        { k: "platform", label: "موقعك مبني على", type: "choice", full: true, options: ["ووردبريس", "سلة أو زد", "شوبيفاي", "موقع مخصص", "لا أعرف"] },
        { k: "before", label: "هل عملت على السيو من قبل؟", type: "choice", options: ["نعم", "لا"] },
        { k: "access", label: "هل لديك وصول إلى Google Search Console؟", type: "choice", options: ["نعم", "لا", "لا أعرف"] },
      ] },
    ],
  },
};

// Interface text (new copy, owner approves with the questions).
export const UI = {
  next: "التالي",
  back: "السابق",
  submit: "أرسل الطلب",
  sending: "جارٍ الإرسال...",
  step: (i, n) => `الخطوة ${i} من ${n}`,
  sentTitle: "وصلنا طلبك",
  sentText: "نراجع إجاباتك ونتواصل معك خلال 24 ساعة.",
  errors: {
    fields: "راجع الحقول المطلوبة.",
    captcha: "تعذر التحقق من الطلب. حدّث الصفحة وحاول مرة أخرى.",
    rate: "أرسلت طلبات كثيرة. حاول بعد قليل.",
    error: "تعذر الإرسال. حاول مرة أخرى أو راسلنا على واتساب.",
  },
  whatsapp: "https://wa.me/201555085828",
};

// A field is asked only when its `show` rule matches the answers so far.
export function isShown(f, values) {
  if (!f.show) return true;
  const v = values[f.show.k];
  if (f.show.is) return f.show.is.includes(v);
  if (f.show.not) return !!v && !f.show.not.includes(v);
  return true;
}

// All steps of one service: contact first, then the service's own.
export const stepsFor = (service) => (SERVICES[service] ? [CONTACT, ...SERVICES[service].steps] : []);
