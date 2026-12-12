/* the closing CTA band on interior pages: one invitation, a short explanation
   and the site's single primary CTA label (brief: consistent CTA) */

import { Link } from 'react-router-dom';

export default function PageCta({ title, text, className, children }) {
  return (
    <section className={className ? `pg-cta ${className}` : 'pg-cta'}>
      <h2 className="m-text-4 pg-cta__title" data-8b-motion="rise">{title}</h2>
      {text ? <p className="m-text-5 pg-cta__lead">{text}</p> : null}
      {children}
      <Link className="m-btn-2" to="/contact"><span className="m-btn__label">Start a conversation</span></Link>
    </section>
  );
}
