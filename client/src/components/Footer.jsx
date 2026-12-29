import './StudioDetails.css';
import Channels, { SocialLinks } from './Channels.jsx';
import Logo from './Logo.jsx';
import { useSiteContent } from '../site-content.jsx';
import { Link } from 'react-router-dom';

import { useState } from 'react';

import { openDraft } from './emailDraft.js';
import { validEmail } from '../formRules.js';

export default function Footer() {
  const { content } = useSiteContent();
  const [note, setNote] = useState('');

  function subscribe(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = form.elements.email.value.trim();
    if (!validEmail(email)) {
      setNote('Please enter a valid email address.');
      form.elements.email.focus();
      return;
    }
    openDraft('Newsletter signup request', [
      'Hello Verendal,', '',
      'Please subscribe ' + email + ' to occasional notes from the team.',
      '', 'Thank you!',
    ]);
    setNote('Send the email to hello@verendal.com to request signup.');
  }
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="footer__grid">
        <div className="footer__identity">
          <Link to="/" aria-label="Verendal home"><Logo height={42} /></Link>
          <p>We design and build software, websites and automated workflows for teams around the world.</p>
          <address>
            <span>Sialkot, Pakistan</span>
            <a href="mailto:hello@verendal.com">hello@verendal.com</a>
            <Channels />
          </address>
          <SocialLinks />
        </div>
        <nav className="footer__col" aria-label="Explore">
          <h2>Explore</h2>
          <Link to="/">Home</Link>
          <Link to="/about">About us</Link>
          <Link to="/industries">Industries</Link>
          <Link to="/case-studies">Case studies</Link>
          <Link to="/technology">Technology</Link>
          <Link to="/contact">Contact us</Link>
        </nav>
        <nav className="footer__col" aria-label="Our services">
          <h2><Link to="/services">Our services</Link></h2>
          {content.services.map(service => (
            <Link key={service.slug} to={'/services/' + service.slug}>{service.title}</Link>
          ))}
        </nav>
        <form onSubmit={subscribe} className="footer__news" noValidate>
          <label className="m-text-7" htmlFor="news-email">Occasional notes from the team<span className="m-dot" aria-hidden="true"></span></label>
          <div className="footer__field">
            <input className="m-field" id="news-email" aria-describedby="news-status" maxLength={254} onInput={() => setNote('')} name="email" type="email" autoComplete="email" placeholder="Your email" required />
            <button className="m-icon" type="submit" aria-label="Request newsletter signup"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg></button>
          </div>
          <p id="news-status" className="m-text-6 footer__note" role="status" aria-live="polite">{note || 'The arrow opens a signup request in your email app.'}</p>
        </form>
      </div>
      <div className="footer__legal">
        <Link to="/terms">Terms of use</Link>
        <Link to="/privacy">Privacy policy</Link>
        <small>&copy; {new Date().getFullYear()} Verendal. All rights reserved.</small>
        <button type="button" aria-label="Back to top" onClick={() => {
          window.scrollTo({ top: 0, behavior: 'instant' });
          document.querySelector('.nav__brand')?.focus({ preventScroll: true });
        }}>&uarr;</button>
      </div>
    </footer>
  );
}
