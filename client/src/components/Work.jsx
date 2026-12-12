/* work: selected builds — five large image cards on a horizontal track, each a
   photograph linking to the case-studies page (animation: scene:work). The home
   cards carry image only: the concept names and their "Capability concept"
   labels live on the case-studies page, and the key photo stays descriptive. */

import { Link } from 'react-router-dom';
import { useSiteContent } from '../site-content.jsx';

export default function Work({
  linked = true,
  title = 'Selected work',
  lead = 'Five capability concepts, each labelled as one. Approved client work joins them here only with permission.',
}) {
  const { content } = useSiteContent();
  const Shell = linked ? Link : 'div';

  return (
    <section id="work" data-8b-section="work" aria-labelledby="work-title">
      <div className="work__plate" aria-hidden="true"></div>
      <div className="work__stage">
        <div className="work__head">
          <h2 className="m-text-3" id="work-title">{title}<span className="m-dot" aria-hidden="true"></span></h2>
          <p className="m-text-5 work__lead">{lead}</p>
        </div>
        <div className="work__window">
          <ul className="work__track" data-8b-items=":scope > .case" data-8b-fixed="5">
            {content.work.map((item, index) => (
              <li className="case" key={index}>
                <Shell className="case__link" {...(linked ? { to: '/case-studies' } : {})} aria-label={`${item.tag}: ${item.name}`}>
                  <div className="case__media"><img className="case__img" src={item.img.src} width={item.img.width} height={item.img.height} alt={item.img.alt} loading="lazy" decoding="async" /></div>
                </Shell>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
