/* concepts: the case-studies work list — the journal section's exact layout
   and scroll animation (scene:journal) applied to the five capability
   concepts: a sticky photo frame of the project imagery beside a story per
   concept, each with a meta line, the concept name and its description. */

import { useSiteContent } from '../site-content.jsx';

// The five sectors, in bio order — mobility, loyalty, ordering, ticketing and
// commerce — so every meta line names the discipline the concept belongs to.
const DOMAINS = ['Mobility', 'Loyalty', 'Ordering', 'Ticketing', 'Commerce'];

export default function Concepts() {
  const { content } = useSiteContent();
  const work = content.work || [];

  return (
    <section id="journal" className="concepts" data-8b-section="journal" aria-labelledby="concepts-title">
      <div className="journal__head">
        <h2 className="m-text-3" id="concepts-title" data-8b-motion="rise">Capability concepts<span className="m-dot" aria-hidden="true"></span></h2>
      </div>
      <div className="journal__body">
        <div className="journal__frame" data-8b-items=":scope > img" data-8b-fixed="5">
          {work.map((item, index) => (
            <img className="journal__shot" src={item.img.src} width={item.img.width} height={item.img.height} alt={item.img.alt} loading="lazy" key={index} />
          ))}
        </div>
        <ol className="journal__list" data-8b-items=":scope > .story" data-8b-fixed="5">
          {work.map((item, index) => (
            <li className="story" key={index}>
              <p className="m-text-6 story__meta"><span>Verendal</span> · Capability concept · {DOMAINS[index] ?? 'Concept'}</p>
              <h3 className="m-text-7">{item.name}</h3>
              <p className="m-text story__text">{item.line}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
