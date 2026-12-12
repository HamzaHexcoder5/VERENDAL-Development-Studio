/* footer: closing greeting "Bye" with the round visual full stop, link
   columns, newsletter, copyright and company line
   (animation: scene:footer) */

import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <p className="m-text-2 footer__bye" style={{ '--len': '3' }}><span className="footer__word">Bye</span><span className="footer__period" aria-hidden="true"><span className="footer__aperture"><img className="footer__img" src="/assets/verendal-system-visual.webp" width="900" height="900" alt="" loading="lazy" /><span className="footer__tint"></span></span></span></p>
      <div className="footer__grid">
        <nav className="footer__col" aria-label="Explore">
          <p className="m-text-6 footer__label">Explore</p>
          <Link className="m-link-2" to="/">Home</Link>
          <Link className="m-link-2" to="/services">Services</Link>
          <Link className="m-link-2" to="/industries">Industries</Link>
          <Link className="m-link-2" to="/case-studies">Work</Link>
          <Link className="m-link-2" to="/about">About</Link>
        </nav>
        <nav className="footer__col" aria-label="Company">
          <p className="m-text-6 footer__label">Company</p>
          <Link className="m-link-2" to="/technology">Technology</Link>
          <Link className="m-link-2" to="/privacy">Privacy</Link>
          <Link className="m-link-2" to="/terms">Terms</Link>
        </nav>
        <div className="footer__col">
          <p className="m-text-6 footer__label">Talk</p>
          <a data-8b-placeholder="email" className="m-link-2" href="mailto:hello@verendal.com">hello@verendal.com</a>
          <Link className="m-link-2" to="/contact">Start a conversation</Link>
        </div>
        <form data-8b-placeholder="form" className="footer__news" noValidate>
          <label className="m-text-7" htmlFor="news-email">Occasional notes from the team<span className="m-dot" aria-hidden="true"></span></label>
          <div className="footer__field">
            <input className="m-field" id="news-email" name="email" type="email" autoComplete="email" placeholder="Your email" required />
            <button className="m-icon" type="submit" aria-label="Subscribe"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg></button>
          </div>
          <p className="m-text-6 footer__note" role="status" aria-live="polite" data-idle="No spam, one email a month, unsubscribe in one click." data-success="You are in. See you next month." data-error="Please enter a valid email address." data-failure="Subscription failed just now. Please try again shortly.">No spam. Unsubscribe whenever you like.</p>
        </form>
      </div>
      <div className="footer__legal m-text-6"><p>© 2026 Verendal</p><p>Sialkot, Pakistan · Working worldwide</p></div>
    </footer>
  );
}
