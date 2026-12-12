/* hero: first screen: the Verendal wordmark as a giant one-line title whose
   full stop is a giant round visual, with lead copy and the two CTAs
   (primary contact, secondary capabilities) (animation: scene:hero) */

import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section id="hero" data-8b-section="hero" aria-labelledby="hero-title">
      <div className="hero__intro">
        <p className="m-text-5 hero__lead">Engineering digital products for ambitious businesses. Software, AI and dependable systems.</p>
        <Link className="m-btn" to="/contact"><span className="m-btn__label">Start a conversation</span></Link>
        <Link className="m-link hero__link" to="/services"><span className="m-link__label">Explore our services</span><svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg></Link>
      </div>
      <h1 className="m-text-2 hero__title" id="hero-title" style={{ '--len': '8' }}><span className="hero__word"><span className="hero__mask"><span className="hero__glyphs">Verendal</span></span></span><span className="hero__period" aria-hidden="true"><span className="hero__stage"><span className="hero__orbit"><span className="hero__moon"><img className="hero__moon-mark" src="/assets/verendal-v-white.svg" width="240" height="167" alt="" /></span></span><span className="hero__aperture"><img className="hero__img" src="/assets/verendal-system-visual.webp" width="900" height="900" alt="" fetchPriority="high" /><span className="hero__tint"></span></span></span></span></h1>
    </section>
  );
}
