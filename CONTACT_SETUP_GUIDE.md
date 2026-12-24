# Contact & Resume Setup Guide — Param Soni Portfolio V2

The portfolio uses **direct email (`mailto:`)** with zero third-party email providers, API routes, databases, or secrets required.

---

## 1. Public Contact Email

- Default email configured on `/contact`: `paramsoni.me@gmail.com`
- Override or manage it anytime in Sanity Studio → **Site Settings → Contact & Socials → Email Address** (click **Publish**).

How `/contact` works:
- Displays your email address prominently with a **Send Me an Email** button (`mailto:paramsoni.me@gmail.com`) and a **Copy Email** button.
- Includes a lightweight **Draft an Email** form (Name, Email, Subject, Message) that opens the visitor's default email app with a prefilled `mailto:` draft. The page clearly states that the visitor must send the email from their own email client.
- Displays your verified LinkedIn and GitHub profiles sourced from Sanity.

---

## 2. Resume PDF Setup (Sanity)

1. Open Sanity Studio (`https://param-dev.sanity.studio`) → **Site Settings → Media & Resume**.
2. Upload your PDF into **Resume PDF**.
3. Click **Publish**.
4. The portfolio automatically exposes the real file URL (`resumeUrl`) and filename (`resumeFilename`) in the header navigation, hero CTA, `/about`, and `/contact`.
5. If no PDF is uploaded, the Resume CTA is hidden in navigation/hero and `/contact` displays a clean empty note.

---

## 3. Environment Variables

No email, Resend, or Turnstile environment variables are needed. Only the public Sanity variables in `.env.example` apply.
