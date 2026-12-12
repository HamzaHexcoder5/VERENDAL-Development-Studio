/* studio: "Why work with Verendal" — the photo collage that deals out from a
   pile, with the practical differentiators instead of open roles
   (animation: scene:studio) */

import { Link } from 'react-router-dom';
import { useSiteContent } from '../site-content.jsx';

export default function Studio() {
  const { content } = useSiteContent();

  return (
    <section id="studio" data-8b-section="studio" aria-labelledby="studio-title">
      <div className="studio__head">
        <h2 className="m-text-3" id="studio-title">Why work with Verendal<span className="m-dot" aria-hidden="true"></span></h2>
        <p className="m-text-5 studio__lead" data-8b-motion="ink" data-8b-split="words">Verendal is founder-led and based in Sialkot, working with clients across the United States, United Kingdom, Europe, Australia and Canada. We scope before we build, keep you talking to the people writing the code, and hand over systems you can run without us.</p>
      </div>
      <div className="studio__collage">
        {content.studioShots.map((shot, index) => (
          <figure className={shot.className} key={index}><img src={shot.img.src} width={shot.img.width} height={shot.img.height} alt={shot.img.alt} loading="lazy" /></figure>
        ))}
        <div className="studio__roles">
          <h3 className="m-text-7" data-8b-motion="rise">What you can expect<span className="m-dot" aria-hidden="true"></span></h3>
          <ul data-8b-items=":scope > li">
            {content.expectations.map((item, index) => (
              <li className="role" key={index}><span className="m-text-7">{item.title}</span><span className="m-text-6 role__place">{item.place}</span></li>
            ))}
          </ul>
          <Link className="m-link" to="/contact"><span className="m-link__label">Start a conversation</span><svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg></Link>
        </div>
      </div>
    </section>
  );
}
