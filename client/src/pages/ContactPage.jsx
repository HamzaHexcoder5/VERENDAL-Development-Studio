import usePageMeta from '../usePageMeta.js';
import { Link } from 'react-router-dom';
import Contact from '../components/Contact.jsx';

// Contact: the page header plus the enquiry section with the brief's form.
export default function ContactPage() {
  usePageMeta(
    'Contact — Verendal',
    'Start a conversation with Verendal: tell us about the product, workflow or system you want to improve. Every message is read by the team.'
  );

  return (
    <>
      <header className="enquiry-head">
        <nav className="pg-crumb m-text-6" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span>
          <span aria-current="page">Contact</span>
        </nav>
        <div className="enquiry-head__grid">
          <h1 className="m-text-3">Start a<br />conversation<span>.</span></h1>
          <div className="enquiry-head__copy">
            <p>What are you building, and who is it for? Tell us what needs to change. If we&rsquo;re a good fit, we&rsquo;ll outline the scope and next steps in writing before you commit.</p>
            <a href="#project-enquiry" onClick={event => {
              event.preventDefault();
              const form = document.getElementById('project-enquiry');
              form.scrollIntoView({ block: 'start' });
              form.elements.namedItem('name').focus({ preventScroll: true });
            }}>Share your project <span aria-hidden="true">&#8595;</span></a>
          </div>
        </div>
      </header>
      <Contact />
    </>
  );
}
