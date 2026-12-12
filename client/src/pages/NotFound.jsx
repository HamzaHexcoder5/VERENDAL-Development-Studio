import { Link } from 'react-router-dom';
import usePageMeta from '../usePageMeta.js';

// 404. Rendered inside <Layout>, so the navigation and footer stay put and
// the router link returns to the site without a full page load.
export default function NotFound() {
  usePageMeta('Page not found — Verendal', 'The page you are looking for does not exist.');

  return (
    <div className="nf">
      <p className="m-text-6 nf__code">404<span className="m-dot" aria-hidden="true"></span></p>
      <h1 className="m-text-3 nf__title">Page not found</h1>
      <p className="m-text-5 nf__lead">The page you are looking for does not exist. The studio is one click away.</p>
      <Link className="m-btn nf__back" to="/"><span className="m-btn__label">Back to the studio</span></Link>
    </div>
  );
}
