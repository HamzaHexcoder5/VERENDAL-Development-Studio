/* capabilities: the six service disciplines as a connected practice — a plain
   list of cards, each with deliverable badges, a photo and a link to its full
   service page. The photographs are static (no reveal): the old iris/stack
   scroll scene was retired because it made the section lag and catch while
   scrolling. */

import { Link } from 'react-router-dom';
import { useSiteContent } from '../site-content.jsx';
// The home cards reuse the band visuals from the services page, keyed by
// discipline slug, so the two pages stay visually in step.
import { BAND } from '../band.js';

export default function Capabilities() {
  const { content } = useSiteContent();

  return (
    <section id="capabilities" data-8b-section="capabilities" aria-labelledby="capabilities-title">
      <div className="capabilities__head">
        <h2 className="m-text-3" id="capabilities-title" data-8b-motion="rise">What we do<span className="m-dot" aria-hidden="true"></span></h2>
        <p className="m-text-5 capabilities__lead">Six disciplines and one team in the room, from the first conversation to the last release.</p>
      </div>
      <ol className="capabilities__deck" data-8b-items=":scope > .service" data-8b-fixed="6">
        {content.services.map((item, index) => {
          const img = BAND[item.slug] ?? item.img;
          return (
            <li className="service m-surface" key={index}>
              <div className="service__text">
                <h3 className="m-text-4">{item.title}</h3>
                <p className="m-text-5 service__line">{item.line}</p>
                <Link className="m-link service__link" to={`/services/${item.slug}`}><span className="m-link__label">Explore {item.title}</span><svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg></Link>
                <ul className="service__tags" data-8b-items=":scope > li">{item.tags.map((tag, tagIndex) => <li className="m-badge" key={tagIndex}>{tag}</li>)}</ul>
              </div>
              <div className="service__media"><img src={img.src} width={img.width} height={img.height} alt={img.alt} loading="lazy" decoding="async" /></div>
              <span className="service__shade" aria-hidden="true"></span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
