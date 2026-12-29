import { Link } from 'react-router-dom';
import BudgetSelect from './BudgetSelect.jsx';
import ProjectTypeSelect from './ProjectTypeSelect.jsx';

import './Enquiry.css';
import { createPortal } from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import Channels from './Channels.jsx';

import { contactError } from '../formRules.js';

export default function Contact() {
  const [note, setNote] = useState('');
  const [toast, setToast] = useState(null);
  useEffect(() => {
    if (!toast) return;
    const close = event => { if (event.key === 'Escape') setToast(null); };
    document.addEventListener('keydown', close);
    const timer = toast.kind === 'success' ? setTimeout(() => setToast(null), 8000) : null;
    return () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', close);
    };
  }, [toast]);

  function notify(kind, title, message) {
    setNote('');
    setToast({ kind, title, message });
  }

  const [busy, setBusy] = useState(false);
  const pending = useRef(null);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (busy) return;
    const data = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
    const error = contactError(data);
    form.querySelectorAll('[aria-invalid]').forEach(el => el.removeAttribute('aria-invalid'));
    if (error) {
      const [key, message] = error;
      const field = form.elements.namedItem(key);
      const target = field.closest('.budget')?.querySelector('.budget__trigger') || field;
      target.setAttribute('aria-invalid', 'true');
      target.setAttribute('aria-describedby', 'validation-detail');
      target.focus();
      notify('validation', 'Check your details', message);
      return;
    }
    const payload = JSON.stringify(data);
    setToast(null);
    setBusy(true);
    setNote('Sending your message...');
    try {
      if (pending.current?.payload !== payload) {
        pending.current = { payload, requestId: crypto.randomUUID() };
      }
      const { requestId } = pending.current;
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(30000),
        body: JSON.stringify({ ...data, requestId }),
      });
      const result = await response.json();
      if (response.status === 503) {
        const body = [
          'Name: ' + data.name, 'Email: ' + data.email, 'Company: ' + (data.company || '-'),
          'Project type: ' + data.topic, 'Phone: ' + (data.phone || '-'),
          'Budget: ' + (data.budget || 'Prefer not to say'), 'Consent to reply: yes',
          '', data.message,
        ].join('\r\n');
        const link = 'mailto:hello@verendal.com,ali@verendal.com?subject=Project%20enquiry&body=' + encodeURIComponent(body);
        notify('error', 'Message not sent', <>Online sending is temporarily unavailable. <a href={link}>Send these details in your email app</a>.</>);
        return;
      }
      if (!response.ok || result.ok !== true || result.notified !== true || result.requestId !== requestId) {
        throw new Error('Unconfirmed');
      }
      pending.current = null;
      const current = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]));
      if (JSON.stringify(current) === payload) form.reset();
      notify('success', 'Message sent', 'Thank you for contacting Verendal. Our team will review your project and reply to your work email.');
    } catch {
      notify('error', 'Delivery unconfirmed', <>We couldn&apos;t confirm delivery. Please retry or email <a href="mailto:hello@verendal.com">hello@verendal.com</a>.</>);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <h2 className="m-text-3 contact__title" id="contact-title" style={{ '--len': '10' }}><span className="contact__voice">Let's talk</span><span className="m-dot" aria-hidden="true"></span></h2>
      <div className="contact__grid">
        <div className="contact__info">
          <p className="m-text-5 contact__lead">Tell us what you are making and what you need it to do. Every message is read by the team, and we reply with next steps once we have checked the fit.</p>
          <a data-8b-placeholder="email" className="contact__mail" href="mailto:hello@verendal.com"><span>hello@verendal.com</span></a>
          <Channels />
          <dl className="contact__places">
            <div><dt className="m-text-7">Sialkot</dt><dd className="m-text">Punjab, Pakistan<br />hello@verendal.com</dd></div>
            <div><dt className="m-text-7">Markets</dt><dd className="m-text">United States, United Kingdom,<br />Europe, Australia, Canada</dd></div>
          </dl>
        </div>
        <form id="project-enquiry" onSubmit={submit} onInput={() => { if (!busy) { setNote(''); setToast(null); } }} data-8b-placeholder="form" className="contact__form m-surface" noValidate>
          <div className="contact__pair">
            <label className="m-text-6">Name<input className="m-field" name="name" maxLength={120} type="text" autoComplete="name" required /></label>
            <label className="m-text-6">Work email<input className="m-field" name="email" maxLength={254} type="email" autoComplete="email" required /></label>
          </div>
          <div className="contact__pair">
            <label className="m-text-6">Company (optional)<input className="m-field" name="company" maxLength={160} type="text" autoComplete="organization" /></label>
            <div className="m-text-6 budget-field">
              <label className="budget-field__label" id="project-label" htmlFor="contact-project">Project type</label>
              <ProjectTypeSelect id="contact-project" name="topic" labelledBy="project-label" />
            </div>
          </div>
          <label className="m-text-6">Phone (optional)<input className="m-field" name="phone" type="tel" autoComplete="tel" maxLength={32} /></label>
          <div className="m-text-6 budget-field">
            <label className="budget-field__label" id="budget-label" htmlFor="contact-budget">Budget (optional)</label>
            <BudgetSelect id="contact-budget" name="budget" labelledBy="budget-label" />
          </div>
          <label className="m-text-6">Project context (at least 20 characters)<textarea className="m-field" name="message" rows="3" maxLength={5000} minLength="20" required placeholder="The problem, the users, the deadline"></textarea></label>
          <label className="m-text-6 contact__consent"><input className="contact__check" type="checkbox" name="consent" value="yes" required /><span>I agree that Verendal may use these details to respond to my enquiry, as described in the <Link to="/privacy">privacy policy</Link>.</span></label>
          <div className="contact__actions">
            <button className="m-btn" type="submit" disabled={busy} aria-busy={busy}><span className="m-btn__label">{busy ? 'Sending...' : 'Send message'}</span></button>
            <div id="contact-status" className="m-text contact__status" role="status" aria-live="polite">
              {note}
              <span id="validation-detail" className="visually-hidden">{toast?.kind === 'validation' ? toast.message : null}</span>
            </div>
          </div>
        </form>
      </div>
      {toast && createPortal(
        <div className="enquiry-toast" data-kind={toast.kind}>
          <span className="enquiry-toast__icon" aria-hidden="true">{toast.kind === 'success' ? '\u2713' : '!'}</span>
          <div role={toast.kind === 'success' ? 'status' : 'alert'} aria-atomic="true">
            <strong>{toast.title}</strong>
            {toast.message}
          </div>
          <button type="button" aria-label="Dismiss notification" onClick={() => setToast(null)}>&times;</button>
        </div>, document.body
      )}
    </section>
  );
}
