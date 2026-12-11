/* global process */
/**
 * Vercel Serverless Function: POST /api/contact
 *
 * Receives an inquiry from the website and emails it to the business through
 * Resend (https://resend.com). Secrets and the destination mailbox live in
 * Vercel environment variables, so they are never shipped to the browser.
 *
 * The response never contains the submitted data or the destination address.
 */

const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMITS = { name: 120, email: 254, phone: 40, service: 200, language: 10, message: 5000 };

// Strip control characters (no regex needed). Multi-line fields keep line breaks and tabs;
// single-line fields turn them into spaces so they can never inject extra email headers.
const clean = (value, max, { multiline = false } = {}) => {
  const out = [];
  for (const ch of String(value ?? '')) {
    const code = ch.charCodeAt(0);
    const isControl = code < 32 || code === 127;
    if (!isControl) out.push(ch);
    else if (multiline && (code === 10 || code === 13 || code === 9)) out.push(ch);
    else if (multiline) continue;
    else out.push(' ');
  }
  return out.join('').trim().slice(0, max);
};

const escapeHtml = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );

const send = (res, status, body) => res.status(status).json(body);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return send(res, 405, { ok: false, error: 'Method not allowed' });
  }

  // Optional hardening: only accept submissions from your own domain(s).
  // Set ALLOWED_ORIGINS="https://yourdomain.com,https://www.yourdomain.com"
  const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);
  const origin = req.headers.origin;
  if (allowedOrigins.length && origin && !allowedOrigins.includes(origin)) {
    return send(res, 403, { ok: false, error: 'Forbidden' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return send(res, 400, { ok: false, error: 'Invalid request' });
    }
  }
  body = body || {};

  // Honeypot: real visitors never fill this hidden field. Pretend success, send nothing.
  if (body.website) {
    return send(res, 200, { ok: true });
  }

  const name = clean(body.name, LIMITS.name);
  const email = clean(body.email, LIMITS.email);
  const phone = clean(body.phone, LIMITS.phone) || 'Not provided';
  const service = clean(body.service, LIMITS.service) || 'General inquiry';
  const language = clean(body.language, LIMITS.language) || 'EN';
  const message = clean(body.message, LIMITS.message, { multiline: true });

  if (name.length < 2 || !EMAIL_RE.test(email) || message.length < 5) {
    return send(res, 400, { ok: false, error: 'Please check the form and try again.' });
  }

  const TO = process.env.CONTACT_TO_EMAIL;
  const CC = process.env.CONTACT_CC_EMAIL;
  const FROM = process.env.CONTACT_FROM_EMAIL;
  const API_KEY = process.env.RESEND_API_KEY;

  if (!TO || !FROM || !API_KEY) {
    console.error('Contact form: missing CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL or RESEND_API_KEY');
    return send(res, 500, { ok: false, error: 'Service temporarily unavailable.' });
  }

  const subject = `[nepalpathmedia Inquiry] ${service} — ${name}`;
  const rows = [
    ['Name', name],
    ['Email', email],
    ['Phone / LINE / WhatsApp', phone],
    ['Service / Plan', service],
    ['Language', language],
    ['Received (UTC)', new Date().toISOString()]
  ];

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#1C1E26">
      <h2 style="color:#722F37;margin:0 0 16px">New website inquiry</h2>
      <table cellpadding="6" style="border-collapse:collapse;font-size:14px">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="border-bottom:1px solid #E2ECF5;font-weight:bold;vertical-align:top">${escapeHtml(
                k
              )}</td><td style="border-bottom:1px solid #E2ECF5">${escapeHtml(v)}</td></tr>`
          )
          .join('')}
      </table>
      <h3 style="margin:24px 0 8px">Project details</h3>
      <p style="white-space:pre-wrap;font-size:14px;line-height:1.6">${escapeHtml(message)}</p>
    </div>`;

  const text = [
    'New website inquiry',
    '',
    ...rows.map(([k, v]) => `${k}: ${v}`),
    '',
    'Project details:',
    message
  ].join('\n');

  try {
    const upstream = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        ...(CC ? { cc: [CC] } : {}),
        reply_to: email,
        subject,
        html,
        text
      })
    });

    if (!upstream.ok) {
      console.error('Resend rejected the message:', upstream.status, await upstream.text());
      return send(res, 502, { ok: false, error: 'Could not send right now. Please try again.' });
    }
  } catch (err) {
    console.error('Network error while sending contact email:', err);
    return send(res, 502, { ok: false, error: 'Could not send right now. Please try again.' });
  }

  return send(res, 200, { ok: true });
}
