import { Router } from 'express';
import { query } from '../db/pool.js';

// What the two forms send. The browser shows the template's own status text, so
// these endpoints only validate, store and report; they never change the copy.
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
  const body = req.body ?? {};
  const name = text(body.name);
  const email = text(body.email);
  const message = text(body.message);
  if (!name || !EMAIL.test(email) || !message) {
    return res.status(400).json({ ok: false, error: 'name, a valid email and a message are required' });
  }
  const { rows } = await query(
    `INSERT INTO contacts (name, email, company, topic, budget, message)
     VALUES ($1,$2,$3,$4,$5,$6) RETURNING id, created_at`,
    [name, email, text(body.company) || null, text(body.topic) || null, text(body.budget) || null, message],
  );
  res.status(201).json({ ok: true, contact: rows[0] });
}));

router.get('/contacts', requireAdmin, handle(async (req, res) => {
  const { rows } = await query('SELECT id, name, email, company, topic, budget, message, created_at FROM contacts ORDER BY created_at DESC');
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
