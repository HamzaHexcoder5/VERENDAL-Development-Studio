/* again: the section wheel — six cards on a circle that turns with scroll.
   Reused with props: the homepage shows the technology layers, the industries
   page shows the sectors (animation: scene:again) */

export default function Again({ items, title, lead }) {
  return (
    <section id="again" data-8b-section="again" aria-labelledby="again-title">
      <div className="again__stage">
        <div className="again__head">
          <h2 className="m-text-3" id="again-title">{title}<span className="m-dot" aria-hidden="true"></span></h2>
          <p className="m-text-5 again__lead">{lead}</p>
        </div>
        <div className="again__swing">
          <ul className="again__wheel" data-8b-items=":scope > .partner">
            {items.map((item, index) => (
              <li className="partner" key={index}>
                <div className="partner__card"><img className="partner__img" src={item.img.src} width={item.img.width} height={item.img.height} alt={item.img.alt} loading="lazy" />
                <div className="partner__text"><span className="m-badge partner__year">{item.year}</span><h3 className="m-text-4 partner__name">{item.name}</h3><p className="m-text partner__line">{item.line}</p></div></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
