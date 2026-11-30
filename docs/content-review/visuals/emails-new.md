# Visual analysis: new email page (`/services/emails-new/`)

2026-11-30. Visuals only. Based on `content/Email-Services/katechs-email.html`, the emails theme
(`app/components/ContentNew/themes/emails.js`), the design preview and its 1440x800 screenshots.
The page's goal: get a business owner to choose a plan or send the request form.
No visual requests yet. They come after you pick.

## 1. Verdict

The page needs **no extra visual spots**. It needs the ones it already has to be real.
Priority: replace the Gmail promo image, make the phone setup video, and get real client proof (or hide those slots).
The code-drawn decoration (sparkline, icon rings, particle dots) can simply go, which also makes the page feel less full.

## 2. Every spot, top to bottom

| # | Spot | What is there now | Verdict | Type | Priority |
|---|------|-------------------|---------|------|----------|
| 1 | Hero | Real photo (people at laptops, `cta-bg.jpg`) under a heavy navy layer | Keep | (photo) | Low |
| 2 | Section tab bar | Text only | No visual | - | - |
| 3 | «لماذا بريد باسم شركتك؟» image | Real image, but a Gmail promo: Google branding, English demo mail, no company address. The team's slot asks for «صورة: صندوق بريد باسم شركة على لابتوب وجوال» | **Replace** | Screen mockup | **1, high** |
| 4 | «هل يحدث هذا في شركتك؟» 3 problems + closing line | Numbers 01-03, text | No visual | - | - |
| 5 | «مميزات خدمة البريد الإلكتروني» | Code-drawn: a rising line chart, a fake user panel with switches, 4 icons in rings (some animated) | **Remove the graphics** (one optional real screenshot) | None / screenshot | Medium |
| 6 | «خطط تناسب احتياجات شركتك» | Text, tabs, price cards, ticks | No visual | - | - |
| 7 | «ساعدني في اختيار خطتي» | The tool, plus a code-drawn particle network and pulsing glow | No visual. **Remove the particles** | None | Medium-low |
| 8 | 4 start steps | Numbers 1-4, text | No visual | - | - |
| 9 | Setup video | **Placeholder** «[فيديو قصير لإعداد البريد على الجوال]», 1:00. Caption: «شاهد: كيف تضيف بريد شركتك على جوالك في دقيقة» | **Needs a visual** | Video | **2, high** |
| 10 | Numbers under «شركات تراسل عملاءها ببريد كاتكس» | Large numerals; one is **placeholder** «[عدد]» | No visual (needs the real number or removal of that item) | - | Blocker |
| 11 | 6 client logos | **Placeholders** «[شعار عميل]» | **Needs real material** | Real logos | **3, high** |
| 12 | Client video + quote | **Placeholders** «[فيديو رأي العميل]», «[اسم العميل]», «[المنصب · اسم الشركة]» and the quote | **Needs real material** | Video / photo | **3, high** |
| 13 | «الأسئلة الشائعة» | Text accordion | No visual | - | - |
| 14 | «ابدأ بريد شركتك اليوم» form | Text, ticks, form | No visual | - | - |
| 15 | Social share image (`og:image`, not visible on the page) | **Placeholder** «[صورة المشاركة 1200x630]» | **Needs a visual** | Still | Medium, before publish |

Footer and WhatsApp button are shared site parts and were not reviewed.

Content problem that blocks visuals: rows 9-12 and 15 show bracketed text. None of them can be published like this.

## 3. Spots that need a new or replaced visual

### A. «لماذا بريد باسم شركتك؟» (row 3)

**Job.** The text says «العميل يحكم على شركتك من أول رسالة. عرض سعر يصل من info@yourcompany.com يقنع أكثر من عرض يصل من بريد مجاني.» The visitor has to *see* their company name arriving in a customer's inbox. The current image cannot do that: it shows Gmail, the thing the next block argues against («بريد مجاني يُضعف ثقة العميل»), even though Katechs also sells Google Workspace. At about 505 px wide its inbox text is also unreadable.

| Option | What the visitor sees | Type, effort | Needed |
|---|---|---|---|
| A1 | The team's brief as written: a laptop and phone showing a company mailbox with the company address | Device mockup, easy | Real mailbox screen on a demo account. Weakness: at this size the address will be tiny |
| **A2** | One large, borderless close-up of a received quote email. Sender name and `info@yourcompany.com` are the largest, clearest thing, with a subject about a price offer and one attachment | Screen mockup, easy to medium | A designed or real mail screen. Any Arabic sample text is marked DRAFT for approval |
| A3 (best, hard) | A short silent loop: the quote arrives in the customer's inbox, opens, and the company address comes into focus | Video / motion, hard | A2 first, then animation, plus a still frame for phones and reduced motion |

**Recommendation: A2.** It shows the one thing the text claims and stays readable in the slot. It shows less than the team's "laptop and phone" note, so that is your call. A phone beside it is only worth adding if the address stays readable. Avoid: Google branding, a real client's mail, and a side-by-side that shows the free address landing in spam (a stronger claim than this section's text makes).

### B. Features graphics (row 5)

**Job.** Show what comes with the service. The four texts already do it. The line chart under «إرسال واستقبال سريع» looks like growth data and measures nothing. The switches panel is an invented interface. The icon rings go against "no icons, nothing AI-looking".

| Option | What the visitor sees | Type, effort | Needed |
|---|---|---|---|
| **B1** | Four text items, no chart, no panel, no icons | No visual, easy | Code change only (and a re-balance of the one-screen layout) |
| B2 | Same, plus one real screenshot of the account control panel next to «إدارة سهلة» («أضف حسابات فريقك أو أوقفها أو غيّر كلمات مرورها من لوحة واحدة.») | Real screenshot, medium | The real panel with demo accounts and no private data |
| B3 (hard) | A short recording of adding an account in that panel | Video, hard | Panel access, recording and edit. It would be a second video on the page |

**Recommendation: B1.** If the real panel looks clean, B2 is the one addition worth having, because it is proof and not decoration. Never redraw a panel that doesn't exist.

### C. Chooser background (row 7)

**Job.** Get the visitor to use the form and see a suggested plan. The moving dot network says nothing about that, competes with the form, and is a typical AI/tech decoration.

| Option | What the visitor sees | Type, effort |
|---|---|---|
| **C1** | Plain section ground, no particles, no glow | No visual, easy |
| C2 | Keep only the soft glow | Existing decoration, easy |

**Recommendation: C1.** Nothing needs to be made. (This decoration came from an earlier UI pass, not from the team's page.)

### D. Setup video (row 9)

**Job.** Beside step 4, «نساعدك على بدء الاستخدام», it shows that using the mailbox on a phone is easy. Text cannot prove "in one minute".

| Option | What the visitor sees | Type, effort | Needed |
|---|---|---|---|
| D1 | No video for now: the figure is hidden and the steps take the width | No visual, easy | Layout change. It drops the team's slot and caption, so it needs your approval |
| **D2** | A real phone screen recording: add the account, then the first message appears. Short Arabic captions, no voice-over, 60 seconds or less | Video, medium | A demo mailbox, a phone, the approved setup steps, a poster frame |
| D3 (best, hard) | The same real recording, with a hand and phone filmed in an office, close-ups on each tap and an Arabic voice-over | Filmed video, hard | Filming, voice, edit. Must be redone if the setup screens change |

**Recommendation: D2** (Video Producer). The screens must be real, not generated. Show the poster at 1:00 only if the final video is about that long, and keep «في دقيقة» only if the real setup fits in a minute.

### E. Client logos (row 11)

**Job.** Back up the heading «شركات تراسل عملاءها ببريد كاتكس». These should be companies that actually use Katechs email, not just any Katechs client.

| Option | What the visitor sees | Type, effort | Needed |
|---|---|---|---|
| E1 | The logo row hidden until the logos exist | No visual, easy | Your approval |
| **E2** | One quiet row of real logos, single tone, **no card boxes**. Fewer than six is fine | Real logos, easy to medium | The list, permission from each client, good logo files |

**Recommendation: E2**, with E1 as the launch fallback. There are logo files in `app/public/images/clients/`, but I found nothing saying those companies use Katechs email, so I would not reuse them without your confirmation.

### F. Client video and quote (row 12)

**Job.** A real customer saying what changed. This is the strongest proof on the page, and only if it is real.

| Option | What the visitor sees | Type, effort | Needed |
|---|---|---|---|
| F1 | The video and quote block hidden | No visual, easy | Your approval |
| F2 | The real quote with the person's name, role, company and, if they agree, their photo. No video | Photo + text, easy to medium | A willing customer and written permission |
| F3 (best, hard) | The 1:30 video as the team planned, plus the quote | Filmed video, hard | A willing customer, filming or a good self-recording, edit, Arabic captions, permission |

**Recommendation: F2 if a customer agrees, F1 until then.** Move to F3 later. No stock people, AI faces or sample quotes.

### G. Social share image (row 15)

**Job.** Identify the page when its link is shared, for example on WhatsApp.

| Option | What it shows | Type, effort | Needed |
|---|---|---|---|
| G1 | Navy ground, Katechs logo and the page's H1 «إنشاء بريد إلكتروني احترافي باسم شركتك» | Still, easy | Logo and type |
| **G2** | The same with a crop of the A2 screen | Still, easy once A2 exists | A2 |

**Recommendation: G2.** Use G1 if the page must be published before A2 is ready. 1200x630.

### Hero (row 1): no change recommended

The photo is generic and says nothing about email, but it is heavily darkened and the headline reads clearly. A mailbox mockup here would repeat A2 one screen later. If it bothers you, the easy change is plain navy with no photo. A real Katechs team photo is the better but harder option, and I don't know whether one exists.

## 4. Questions for you

1. Can we get a demo mailbox on «بريد كاتكس», with screens of the inbox and the control panel? What mail system and phone app does a client actually use? This decides how real A2 can be, whether B2 is possible, and what D2 records.
2. Which companies use Katechs email **and** allow their logo to be shown? Will one of them give a quote, a photo or a video? If there are none yet, may we hide those blocks at launch (E1, F1)?
3. A2: are you happy with a readable close-up in place of the team's "laptop and phone" note, or must both devices stay?

## Visual requests

To be written after you pick.
