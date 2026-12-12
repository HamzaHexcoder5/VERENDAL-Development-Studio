import usePageMeta from '../usePageMeta.js';
import PageHeader from '../components/PageHeader.jsx';
import Contact from '../components/Contact.jsx';

// Contact: the page header plus the enquiry section with the brief's form.
export default function ContactPage() {
  usePageMeta(
    'Contact — Verendal',
    'Start a conversation with Verendal: tell us about the product, workflow or system you want to improve. Every message is read by the team.'
  );

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Contact' }]}
        title="Start a conversation"
        lead="Tell us what you are making and what you need it to do. If it looks like a fit, the next step is a scoped discovery — a written plan before any build commitment."
      />
      <Contact />
    </>
  );
}
