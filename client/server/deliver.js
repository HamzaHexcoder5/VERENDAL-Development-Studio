import { createHash } from 'node:crypto';
import { contactError, validEmail } from '../src/formRules.js';

// Best-effort burst protection per warm function instance.
const recent = new Map();
function limited(ip) {
  const now = Date.now();
  for (const [key, value] of recent) if (value.until <= now) recent.delete(key);
  const entry = recent.get(ip) || { count: 0, until: now + 60000 };
  if (!recent.has(ip) && recent.size >= 5000) return true;
  recent.set(ip, entry);
  return ++entry.count > 8;
}

export async function deliver(req, res, kind) {
  res.setHeader('Cache-Control', 'no-store');
  const fail = status => res.status(status).json({ ok: false });
  if (req.method !== 'POST') return fail(405);
  if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] || '')) return fail(415);
  if (Number(req.headers['content-length']) > 32768) return fail(413);
  if (req.headers['sec-fetch-site'] === 'cross-site') return fail(403);
  const body = req.body || {};
  const { email, requestId } = body;
  const contact = kind === 'contact';
  if (!validEmail(email) || (contact && (contactError(body) ||
      typeof requestId !== 'string' || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(requestId)))) return fail(400);
  const { RESEND_API_KEY, INQUIRY_FROM, INQUIRY_TO = 'hello@verendal.com' } = process.env;
  if (!RESEND_API_KEY || !INQUIRY_FROM || !INQUIRY_TO) return fail(503);
  if (limited(req.headers['x-real-ip'] || req.socket?.remoteAddress)) return fail(429);
  const address = contact ? email : email.toLowerCase();
  const key = contact ? requestId : createHash('sha256').update(address).digest('hex');
  const text = contact ? [
    'Name: ' + body.name, 'Email: ' + email, 'Company: ' + (body.company || '-'),
    'Project type: ' + body.topic, 'Phone: ' + (body.phone || '-'),
    'Budget: ' + (body.budget || '-'), 'Consent: yes', '', body.message,
  ].join('\n') : 'Newsletter signup requested by ' + address;
  try {
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST', signal: AbortSignal.timeout(8000),
      headers: {
        Authorization: 'Bearer ' + RESEND_API_KEY, 'Content-Type': 'application/json',
        'Idempotency-Key': 'verendal/' + kind + '/' + key,
      },
      body: JSON.stringify({
        from: INQUIRY_FROM, to: [INQUIRY_TO], reply_to: address, text,
        subject: contact ? 'Verendal project enquiry' : 'Verendal newsletter signup',
      }),
    });
    const id = result.ok && (await result.json()).id;
    if (typeof id !== 'string' || !id) return fail(502);
    return res.status(200).json({ ok: true, notified: true, ...(contact && { requestId }) });
  } catch {
    return fail(502);
  }
}
