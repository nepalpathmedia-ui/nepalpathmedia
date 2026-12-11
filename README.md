# nepalpathmedia website

React + Vite single-page site with multilingual content (EN / JA / NE), a works
carousel, pricing, SEO blog section, and a booking form.

- Local development: `npm install && npm run dev`
- Production build: `npm run build`
- Deployment (Vercel + Resend + custom domain): see **DEPLOYMENT.md**

Contact form submissions are handled by `api/contact.js` (Vercel serverless function).
Secrets belong in environment variables, see `.env.example`.
