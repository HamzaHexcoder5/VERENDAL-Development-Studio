/* navigation: fixed top bar: Verendal logo, routes with an accessible Services
   dropdown (CSS :hover/:focus-within, keyboard reachable, Escape closes),
   the primary CTA and the phone menu overlay */

import { Link, NavLink, useLocation } from 'react-router-dom';
import { useSiteContent } from '../site-content.jsx';
import Logo from './Logo.jsx';

export default function Navigation() {
  const { content } = useSiteContent();
  const { pathname } = useLocation();
  const servicesActive = pathname === '/services' || pathname.startsWith('/services/');

  return (
    <header id="navigation" className="nav" data-8b-section="navigation">
      <Link className="nav__brand" to="/" aria-label="Verendal — home"><Logo variant="dark" height={30} /></Link>
      <nav className="nav__links" aria-label="Main">
        <ul data-8b-items=":scope > li">
          <li><NavLink className="m-link-2" to="/" end>Home</NavLink></li>
          <li className="nav__parent">
            <Link className="m-link-2" to="/services" aria-haspopup="true" aria-current={servicesActive ? 'page' : undefined}>Services</Link>
            <div className="nav__drop" aria-label="Service divisions">
              {content.services.map((service) => (
                <Link className="m-link-2" key={service.slug} to={`/services/${service.slug}`}>{service.title}</Link>
              ))}
            </div>
          </li>
          <li><NavLink className="m-link-2" to="/industries">Industries</NavLink></li>
          <li><NavLink className="m-link-2" to="/case-studies">Work</NavLink></li>
          <li><NavLink className="m-link-2" to="/about">About</NavLink></li>
        </ul>
      </nav>
      <Link className="m-btn nav__cta" to="/contact"><span className="m-btn__label">Start a conversation</span></Link>
      <button className="m-btn-2 nav__menu" type="button" aria-expanded="false" aria-controls="menu"><span className="m-btn__label">Menu</span></button>
      <div className="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu" hidden>
        <div className="menu__top"><button className="m-icon menu__close" type="button" aria-label="Close the menu"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3 3 13" /></svg></button></div>
        <ul className="menu__list" data-8b-items=":scope > li">
          <li><NavLink to="/" end>Home<span className="m-dot" aria-hidden="true"></span></NavLink></li>
          <li><NavLink to="/services">Services<span className="m-dot" aria-hidden="true"></span></NavLink></li>
          <li><NavLink to="/industries">Industries<span className="m-dot" aria-hidden="true"></span></NavLink></li>
          <li><NavLink to="/case-studies">Work<span className="m-dot" aria-hidden="true"></span></NavLink></li>
          <li><NavLink to="/about">About<span className="m-dot" aria-hidden="true"></span></NavLink></li>
          <li><NavLink to="/contact">Contact<span className="m-dot" aria-hidden="true"></span></NavLink></li>
        </ul>
        <p className="m-text menu__foot">hello@verendal.com · Sialkot, Pakistan</p>
      </div>
    </header>
  );
}
