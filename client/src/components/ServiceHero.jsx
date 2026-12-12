/* service hero: the discipline's opening block — breadcrumb, index, title,
   lead and actions on the left, the discipline visual with capability chips on
   the right, then the three facts that hold for every engagement */

import { Link } from 'react-router-dom';

export default function ServiceHero({ page, service, index, total }) {
  const number = String(index + 1).padStart(2, '0');

  return (
    <header className="sv-detail">
      <div className="sv-detail__grid">
        <div className="sv-detail__copy">
          <nav className="pg-crumb m-text-6" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="pg-crumb__step"><span aria-hidden="true">/</span><Link to="/services">Services</Link></span>
            <span className="pg-crumb__step"><span aria-hidden="true">/</span><span aria-current="page">{page.name}</span></span>
          </nav>
          <p className="sv-eyebrow">Discipline {number} / {String(total).padStart(2, '0')}</p>
          <h1 className="m-text-3 sv-detail__title" data-8b-motion="rise">{page.title}<span className="m-dot" aria-hidden="true"></span></h1>
          <p className="m-text-5 sv-detail__lead">{page.lead}</p>
          <div className="sv-detail__actions">
            <Link className="m-btn" to="/contact"><span className="m-btn__label">Start a conversation</span></Link>
            <Link className="m-link" to="/services"><span className="m-link__label">All disciplines</span><svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg></Link>
          </div>
        </div>
        <figure className="sv-detail__media">
          <img src={service.img.src} width={service.img.width} height={service.img.height} alt={service.img.alt} />
          <span className="sv-detail__figure" aria-hidden="true">{number}</span>
          <ul className="sv-detail__chips">
            {service.tags.slice(0, 4).map((tag, tagIndex) => <li className="m-badge" key={tagIndex}>{tag}</li>)}
          </ul>
        </figure>
      </div>
      <dl className="sv-facts">
        <div className="sv-fact"><dt>Deliverables</dt><dd>{page.deliverables.length} agreed in scope</dd></div>
        <div className="sv-fact"><dt>Ways to start</dt><dd>{page.engagements.length} engagement models</dd></div>
        <div className="sv-fact"><dt>Handover</dt><dd>Code, docs and credentials</dd></div>
      </dl>
    </header>
  );
}
