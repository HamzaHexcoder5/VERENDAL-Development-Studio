/* page header: the dark opening block on every interior page — breadcrumb,
   one clear H1, a lead and the action row (brief: consistent breadcrumbs) */

import { Link } from 'react-router-dom';

export default function PageHeader({ crumbs = [], title, lead, actions }) {
  return (
    <header className="pg-head">
      <nav className="pg-crumb m-text-6" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        {crumbs.map((crumb, index) => (
          <span className="pg-crumb__step" key={index}>
            <span aria-hidden="true">/</span>
            {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span aria-current="page">{crumb.label}</span>}
          </span>
        ))}
      </nav>
      <h1 className="m-text-3 pg-title" data-8b-motion="rise">{title}</h1>
      {lead ? <p className="m-text-5 pg-lead">{lead}</p> : null}
      {actions ? <div className="pg-actions">{actions}</div> : null}
    </header>
  );
}
