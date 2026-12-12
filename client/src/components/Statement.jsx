/* statement: "What Verendal delivers" — the business problems the company is
   equipped to solve, a lead paragraph and an index into the page
   (animation: scene:statement) */

import { Link } from 'react-router-dom';

export default function Statement() {
  return (
    <section id="statement" data-8b-section="statement" aria-labelledby="statement-title">
      <h2 className="m-text-3 statement__title" id="statement-title" aria-label="What Verendal delivers"><span className="statement__line">What Verendal</span><span className="statement__line">delivers<span className="m-dot statement__dot" aria-hidden="true"></span></span></h2>
      <div className="statement__body">
        <p className="m-text-5 statement__lead" data-8b-motion="ink" data-8b-split="words">New digital products, disconnected systems, manual processes, digital experiences that lose people and infrastructure nobody wants to own — Verendal designs, builds and improves the software behind all five. One founder-led team, from the first conversation to the handover.</p>
        <nav className="statement__index" aria-label="On this page" data-8b-motion="arrive" data-8b-enter="85%">
          <ul data-8b-items=":scope > li">
            <li><a className="m-link" href="#capabilities"><span className="m-link__label">What we do</span><svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg></a></li>
            <li><a className="m-link" href="#work"><span className="m-link__label">Selected work</span><svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg></a></li>
            <li><a className="m-link" href="#method"><span className="m-link__label">How we work</span><svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg></a></li>
            <li><a className="m-link" href="#techstack"><span className="m-link__label">Technology</span><svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg></a></li>
            <li><a className="m-link" href="#studio"><span className="m-link__label">Why Verendal</span><svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg></a></li>
            <li><Link className="m-link" to="/contact"><span className="m-link__label">Start a conversation</span><svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg></Link></li>
          </ul>
        </nav>
      </div>
    </section>
  );
}
