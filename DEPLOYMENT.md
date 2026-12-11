# nepalpathmedia: Deployment Guide

This guide takes the site from your computer to a live custom domain such as
`https://yourdomain.com`, with a working contact form.

| Part | Service | Cost |
|---|---|---|
| Website (React + Vite) | Vercel | Free tier is enough |
| Contact form email | Resend | Free tier: 3,000 emails/month |
| Domain + DNS | Your registrar (Namecheap, GoDaddy, Cloudflare, etc.) | Your existing domain |

Replace `yourdomain.com` everywhere below with your real domain.

---

## 0. What you need

- Node.js 18 or newer for running the site on your computer (`node -v`).
  - **macOS 10.15 (Catalina):** Node 20 and newer do not install on this macOS version. Install **Node 18 LTS** from the nodejs.org "Previous Releases" page, or with nvm: `nvm install 18 && nvm use 18`.
  - **Newer Macs:** the current LTS from https://nodejs.org also works.
  - Vercel builds the site on its own servers, so you don't need Node on your Mac to deploy. Pushing to GitHub is enough.
- A GitHub account, and a Vercel account (sign up with GitHub).
- A Resend account (https://resend.com).
- Login access to your domain's DNS settings.
- Your project photos (4 recommended, see step 1).

---

## 1. Add your Selected Works photos

Save your photos in `public/works/` with these exact lowercase names:

```
public/works/work-1.jpg   → E-Commerce & Web App
public/works/work-2.jpg   → Full-Stack E-Commerce
public/works/work-3.jpg   → Hospitality & Local SEO
public/works/work-4.jpg   → Editorial & Media Portal
```

Recommended: 1600 × 1000 px, JPG or WebP, under 300 KB each (compress at
https://squoosh.app). Until a file exists, a placeholder image is shown.

To change a slide's title, category, or description, edit `src/App.jsx`
(search for `works: {`, in each language block).

---

## 2. Run the site on your computer

> On macOS 10.15 you can skip this step. Push to GitHub and Vercel builds and
> publishes the site for you. Local testing is optional.

```bash
cd nepalpathmedia-web
npm install
npm run dev
```

Open http://localhost:5173. The site works here, but the contact form only
sends through the Vercel function. To test the form locally, see step 8.

---

## 3. Set up Resend (sends the inquiry emails)

1. Sign up at https://resend.com.
2. **Add your domain:** Domains → Add Domain → `yourdomain.com`. Resend shows
   DNS records (TXT and MX, for DKIM, SPF and sending). Add them exactly as shown
   at your registrar, then click **Verify**. This can take minutes to hours.
3. **Create an API key:** API Keys → Create API Key → permission "Sending access".
   Copy it now (it starts with `re_`); Resend shows it only once.

> Until the domain is verified, Resend only delivers to the account owner's own
> email address. This is expected. Finish verification before going live.

---

## 4. Put the code on GitHub

Use a **private** repository.

```bash
cd nepalpathmedia-web
git init
git add .
git commit -m "nepalpathmedia website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/nepalpathmedia-web.git
git push -u origin main
```

`node_modules/`, `dist/`, and any `.env` file are excluded by `.gitignore`.

---

## 5. Deploy on Vercel

1. Go to https://vercel.com/new → **Import** your GitHub repository.
2. Confirm the settings (usually detected automatically):
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Before clicking Deploy, open **Environment Variables** and add:

| Name | Value | Notes |
|---|---|---|
| `RESEND_API_KEY` | `re_xxxxxxxx` | From step 3. Keep secret. |
| `CONTACT_TO_EMAIL` | `nepalpathmediaservices@gmail.com` | Where inquiries arrive. Never shown on the site. |
| `CONTACT_CC_EMAIL` | `contact@nepalpath.com` | Optional. Leave out if not needed. |
| `CONTACT_FROM_EMAIL` | `nepalpathmedia <noreply@yourdomain.com>` | Must use the domain verified in Resend. |
| `ALLOWED_ORIGINS` | `https://yourdomain.com,https://www.yourdomain.com,https://YOUR-PROJECT.vercel.app` | Comma-separated, no spaces. Blocks form posts from other sites. |

4. Click **Deploy** and wait about a minute.
5. Open the `*.vercel.app` URL and test the form.

> After changing an environment variable, go to Deployments → latest → **⋯ →
> Redeploy**. Variables apply only to new deployments.

---

## 6. Connect your custom domain

1. In Vercel: your project → **Settings → Domains**.
2. Add `yourdomain.com` and `www.yourdomain.com`.
3. At your registrar, open DNS for `yourdomain.com` and add the records Vercel
   shows. They are normally:

| Type | Name / Host | Value |
|---|---|---|
| A | `@` (root) | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |

   Always use the exact values Vercel displays, since they can change. Remove any
   conflicting old records for `@` or `www` (for example, parking-page records).

4. Vercel verifies the records and issues a free SSL certificate (HTTPS). This
   usually takes 5 to 30 minutes, and occasionally up to 48 hours. Wait for the
   green check.
5. Pick one primary domain (for example `yourdomain.com`). Vercel redirects the other.

---

## 7. Update SEO and domain references

**`index.html`**: add inside `<head>`:

```html
<link rel="canonical" href="https://yourdomain.com/" />
<meta property="og:url" content="https://yourdomain.com/" />
```

**`src/App.jsx`**: search for `nepalpathmedia.com/blog/` and replace it with
`yourdomain.com/blog/` (the SEO preview in the blog reader).

Commit and push (step 9).

**Google Search Console** (recommended): add a Domain property for `yourdomain.com`,
verify with the DNS TXT record Google provides, and submit a sitemap later if you add one.

---

## 8. Test the contact form

1. Open `https://yourdomain.com`, scroll to **Book a Service Now**, and send a test message.
2. Expected: the form shows **"Your message has been delivered."** and nothing else.
   The visitor never sees the message content, the inbox address, or a mailto link.
3. Check `CONTACT_TO_EMAIL`. The email should arrive within a minute (check spam the
   first time). Clicking **Reply** should address the visitor.
4. If it fails, see step 11.

**Optional: test locally with the real function**

```bash
npm i -g vercel          # or use: npx vercel
vercel link              # choose your Vercel project
vercel env pull .env.local
vercel dev               # open http://localhost:3000 (form works here)
```

`.env.local` is git-ignored, so your keys stay private.

---

## 9. Publish updates

Every push to `main` redeploys automatically:

```bash
git add .
git commit -m "Update works photos"
git push
```

---

## 10. Security hardening

### 10a. Turn on two-factor sign-in (do this first)

Most real account takeovers happen through stolen passwords, not website code.
Enable two-factor authentication (2FA) on every account below. Menu names change
over time, so look for "Security", "Two-factor", or "2-Step Verification".

| Account | Where to find 2FA |
|---|---|
| GitHub | Profile photo → **Settings → Password and authentication → Two-factor authentication** |
| Vercel | Avatar → **Account Settings → Authentication** (or Security) |
| Resend | **Settings** → Security / Two-factor authentication |
| Gmail (`nepalpathmediaservices@gmail.com`) | Google Account → **Security → 2-Step Verification** |
| Domain registrar | Account or security settings (for example "Two-factor" or "2FA") |

Store the recovery codes somewhere safe, such as a password manager.

### 10b. Add a rate limit to the contact form

This stops one visitor, or a bot, from sending hundreds of messages. It is a
Vercel Firewall rule. Steps as of this writing; button labels can change, so
follow the closest match:

1. Go to https://vercel.com/dashboard and open your **nepalpathmedia** project.
2. Click the **Firewall** tab (sometimes under **Security**).
3. Click **Configure** → **Add New Rule** (or **Create Rule**).
4. Set the rule:
   - **Name:** `Limit contact form`
   - **If:** `Path` **equals** `/api/contact`
   - **And:** `Method` **equals** `POST`
   - **Then:** **Rate limit**, **5 requests per 1 minute**, per **IP address**
   - **Action when exceeded:** **Deny** (or **Challenge** if offered)
5. Click **Save** and then **Publish**. The rule applies immediately, without a redeploy.

To test it, submit the form six times in one minute. The sixth attempt should be
blocked, and your inbox should not receive it.

> If you don't see Firewall rate limiting on your Vercel plan, tell me and I'll
> add a limit in the code instead, or set up Cloudflare in front of the site.

### 10c. Checklist

- [x] Inbox address and API key live only in Vercel environment variables, never in browser code.
- [x] The browser never receives the inbox address and never sees a copy of what was submitted.
- [x] A hidden honeypot field silently blocks basic spam bots.
- [x] Length limits and email-format checks run on the server.
- [x] `ALLOWED_ORIGINS` blocks form posts from other websites (a speed bump, not a lock).
- [x] Security headers in `vercel.json` (no framing, no MIME sniffing, HTTPS enforced).
- [x] Build tooling upgraded to Vite 7; `npm audit` reports no known vulnerabilities.
- [ ] Two-factor sign-in on all accounts (10a).
- [ ] Rate limit on `/api/contact` (10b).
- [ ] If the Resend key is ever exposed: create a new key, update `RESEND_API_KEY` in Vercel, redeploy, and delete the old key.
- [ ] Run `npm audit` every few months and update packages.
- [ ] Keep the GitHub repository private.

## 11. Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Form says "could not be sent" | Missing or wrong variable, or Resend rejected the email | Vercel → project → **Logs**. Look for `Resend rejected` or `missing`. Fix the variable, then Redeploy. |
| Form returns 403 | Your site address is missing from `ALLOWED_ORIGINS` | Add the exact address (`https://`, no trailing slash), then Redeploy. |
| Form returns 404 locally | `npm run dev` does not run the API | Use `vercel dev`. |
| Emails land in spam | Domain DNS not fully verified | Confirm every record shows verified in Resend. |
| Emails never arrive | `CONTACT_FROM_EMAIL` domain not verified | Verify the domain in Resend. |
| Domain says "Invalid Configuration" | DNS wrong or still propagating | Compare with Vercel's values, wait, click **Refresh**. |
| Works photos show a placeholder | File name or case mismatch | Use `work-1.jpg` … `work-4.jpg` exactly, in `public/works/`. |
| Build fails on Vercel | Code error | Open the deployment → **Build Logs**. Reproduce with `npm run build`. |

---

## 12. Quick reference

| Task | Where / command |
|---|---|
| Run locally | `npm run dev` |
| Run locally with working form | `vercel dev` |
| Production build | `npm run build` |
| Contact API | `api/contact.js` |
| Security headers | `vercel.json` |
| Environment template | `.env.example` |
| All site text (EN / JA / NE) | `src/App.jsx` → `TRANSLATIONS` |
| Works photos | `public/works/` |
