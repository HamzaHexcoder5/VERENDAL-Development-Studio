/* technology ticker: the tools named for this discipline, in a slow marquee.
   Each half of the track repeats the list so the loop always overflows the
   container; the visible halves are decorative and a plain list carries the
   same information for assistive tech. */

const REPEATS = 3;

export default function TechMarquee({ items, reverse = false }) {
  const half = Array.from({ length: REPEATS }, () => items).flat();

  return (
    <div className={reverse ? 'sv-marquee sv-marquee--reverse' : 'sv-marquee'}>
      <div className="sv-marquee__track">
        <ul className="sv-marquee__group" aria-hidden="true">
          {half.map((item, index) => <li className="sv-marquee__item" data-copy={index >= items.length ? 'true' : undefined} key={index}>{item}</li>)}
        </ul>
        <ul className="sv-marquee__group" aria-hidden="true">
          {half.map((item, index) => <li className="sv-marquee__item" data-copy={index >= items.length ? 'true' : undefined} key={index}>{item}</li>)}
        </ul>
      </div>
      <p className="visually-hidden">Technology: {items.join(', ')}.</p>
    </div>
  );
}
