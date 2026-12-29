import { Router } from 'express';
import { query } from '../db/pool.js';

const router = Router();

const handle = (fn) => (req, res, next) => Promise.resolve(fn(req, res)).catch(next);

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const text = (value) => (typeof value === 'string' ? value.trim() : '');

// Enquiry data is personal information: the read endpoints stay closed unless
// the deployment sets ADMIN_TOKEN and the caller sends it as a bearer token.
const requireAdmin = (req, res, next) => {
  const token = process.env.ADMIN_TOKEN;
  if (!token || req.get('authorization') !== `Bearer ${token}`) {
    return res.status(401).json({ ok: false, error: 'unauthorized' });
  }
  next();
};

router.post('/contact', handle(async (req, res) => {
  // Use the same SMTP handler in local Express and the Vercel function.
  if (process.env.CONTACT_BACKEND !== 'postgres-resend') {
    const { default: contact } = await import('../../../client/server/contact.js');
    return contact(req, res);
  }
  const body = req.body ?? {};
  const fields = ['name', 'email', 'company', 'topic', 'budget', 'message', 'phone'];
  const values = fields.map(key => text(body[key]) || null);
  const [name, email, , topic, , message, phone] = values;
  const key = text(body.requestId);
  if (!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(key) ||
      !name || !email || !EMAIL.test(email) || !topic || !message || message.length < 20 ||
      body.consent !== 'yes' || values.some((v, i) => v?.length > (i === 5 ? 5000 : 254)) ||
      (phone && (!/^\+?[0-9 ().-]{7,32}$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ''))))) {
    return res.status(400).json({ ok: false, error: 'Check your contact details and consent.' });
  }

  // Persist before notifying. A retry must refer to exactly the same enquiry.
  await query(`INSERT INTO contacts (name,email,company,topic,budget,message,phone,request_id,consent_at)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,now()) ON CONFLICT (request_id) DO NOTHING`, [...values, key]);
  const { rows: [row] } = await query(`SELECT *, now() < created_at + interval '23 hours' AS retryable
    FROM contacts WHERE request_id = $1`, [key]);
  if (!row || fields.some((field, i) => values[i] !== row[field])) {
    return res.status(409).json({ ok: false });
  }
  if (!row.notification_id) {
    const { RESEND_API_KEY, INQUIRY_FROM, INQUIRY_TO } = process.env;
    if (!row.retryable || !RESEND_API_KEY || !INQUIRY_FROM || !INQUIRY_TO) {
      return res.status(503).json({ ok: false });
    }
    // Provider idempotency also covers a crash between acceptance and UPDATE.
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        signal: AbortSignal.timeout(8000),
        headers: {
          Authorization: 'Bearer ' + RESEND_API_KEY,
          'Content-Type': 'application/json',
          'Idempotency-Key': 'inquiry/' + key,
        },
        body: JSON.stringify({
          from: INQUIRY_FROM, to: [INQUIRY_TO], subject: 'Verendal website enquiry',
          text: fields.map((field, i) => field + ': ' + (values[i] || '-')).join('\n'),
        }),
      });
      const id = response.ok && (await response.json()).id;
      if (typeof id !== 'string' || !id) throw new Error('Notification unavailable');
      await query('UPDATE contacts SET notification_id = $1 WHERE request_id = $2', [id, key]);
    } catch {
      return res.status(503).json({ ok: false });
    }
  }
  res.json({ ok: true, notified: true, requestId: key });
}));

router.get('/contacts', requireAdmin, handle(async (req, res) => {
  const { rows } = await query('SELECT id, name, email, phone, company, topic, budget, message, created_at FROM contacts ORDER BY created_at DESC');
  res.json(rows);
}));

router.post('/newsletter', handle(async (req, res) => {
  const email = text(req.body?.email);
  if (!EMAIL.test(email)) return res.status(400).json({ ok: false, error: 'a valid email address is required' });
  const { rows } = await query(
    `INSERT INTO subscribers (email) VALUES ($1)
     ON CONFLICT (email) DO UPDATE SET created_at = subscribers.created_at
     RETURNING id, created_at`,
    [email],
  );
  res.status(201).json({ ok: true, subscriber: rows[0] });
}));

router.get('/subscribers', requireAdmin, handle(async (req, res) => {
  const { rows } = await query('SELECT id, email, created_at FROM subscribers ORDER BY created_at DESC');
  res.json(rows);
}));

export default router;
