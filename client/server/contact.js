import { enquiryEmail } from './enquiryEmail.js';
import nodemailer from 'nodemailer';
import { createHash } from 'node:crypto';
import { contactError, validEmail } from '../src/formRules.js';

const recipients = ['hello@verendal.com', 'ali@verendal.com'];
const attempts = new Map();
const requests = new Map();

function transport() {
  const { SMTP_HOST: host, SMTP_USER: user, SMTP_PASS: pass } = process.env;
  const port = Number(process.env.SMTP_PORT || 465);
  if (!host || !user || !pass || ![465, 587].includes(port)) return null;
  return nodemailer.createTransport({
    host, port, secure: port === 465, requireTLS: true, auth: { user, pass },
    connectionTimeout: 6000, greetingTimeout: 6000, socketTimeout: 12000,
    disableFileAccess: true, disableUrlAccess: true,
  });
}

// Per-process protection. Shared rate limits belong at the deployment edge.
function prune(map) {
  for (const [key, entry] of map) if (entry.expires <= Date.now() && !entry.pending) map.delete(key);
}

export default async function contact(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const fail = status => res.status(status).json({ ok: false });
  if (req.method !== 'POST') return fail(405);
  if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] || '')) return fail(415);
  if (req.headers['sec-fetch-site'] === 'cross-site') return fail(403);
  if (Number(req.headers['content-length']) > 32768) return fail(413);

  const body = req.body || {};
  const { requestId, email } = body;
  if (contactError(body) || typeof requestId !== 'string' ||
      !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(requestId)) return fail(400);

  prune(attempts);
  prune(requests);
  const ip = req.ip || req.headers['x-real-ip'] || req.socket?.remoteAddress;
  const count = attempts.get(ip) || { n: 0, expires: Date.now() + 60000 };
  if (attempts.size >= 5000 || ++count.n > 6) return fail(429);
  attempts.set(ip, count);

  const from = process.env.SMTP_FROM || process.env.SMTP_USER;
  if (!validEmail(from)) return fail(503);
  const { subject, text, html } = enquiryEmail(body);
  const fingerprint = createHash('sha256').update(text).digest('hex');
  const entry = requests.get(requestId) || {
    fingerprint, remaining: recipients, expires: Date.now() + 3600000,
  };
  if (entry.fingerprint !== fingerprint || entry.pending) return fail(409);
  if (entry.remaining.length) {
    const mailer = transport();
    if (!mailer || requests.size >= 5000) return fail(503);
    requests.set(requestId, entry);
    entry.pending = true;
    try {
      const outcome = await mailer.sendMail({
        from, to: entry.remaining, replyTo: email,
        subject, text, html,
        messageId: '<' + requestId + '@verendal.com>',
      });
      // On a partial SMTP acceptance only retry the rejected addresses.
      entry.remaining = entry.remaining.filter(address => !outcome.accepted.includes(address));
      if (entry.remaining.length) {
        console.warn('contact-smtp partial', entry.remaining.length);
        return fail(502);
      }
    } catch (error) {
      // Keep addresses, credentials, provider messages and enquiry details out of logs.
      const reason = /application.specific|app password/i.test(error.response || '') ? 'app-password-required'
        : /authentication failed|invalid credentials/i.test(error.response || '') ? 'authentication-failed'
        : 'unconfirmed';
      console.error('contact-smtp', error.code, error.responseCode, error.command, reason);
      return fail(502);
    } finally {
      entry.pending = false;
    }
  }
  return res.status(200).json({ ok: true, notified: true, requestId });
}
