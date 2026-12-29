import bundled from '../content.js';
import usePageMeta from '../usePageMeta.js';
import { useSiteContent } from '../site-content.jsx';
import PageHeader from '../components/PageHeader.jsx';
import PageCta from '../components/PageCta.jsx';

// The text pages — about, technology, privacy, terms — all rendered from
// content.site[page]: header, prose blocks, closing CTA.
const META = {
  about: {
    crumb: 'About',
    description: 'Verendal is a founder-led software and digital solutions company in Sialkot, Pakistan, working with businesses in the United States, United Kingdom, Europe, Australia and Canada.',
  },
  technology: {
    crumb: 'Technology',
    description: 'How Verendal chooses what to build with — by layer and by problem, from interface to operations and handover.',
  },
  privacy: {
    crumb: 'Privacy',
    description: 'What Verendal collects when you contact us, why, and what we do with it.',
  },
  terms: {
    crumb: 'Terms',
    description: 'The conditions for using the Verendal website and how we treat the material on it.',
  },
};

export default function ProsePage({ page }) {
  const { content } = useSiteContent();
  const entry = META[page];
  // Keep collection disclosures in sync with the shipped form, even on older databases.
  const data = page === 'privacy' ? bundled.site.privacy : content.site[page];

  usePageMeta(`${data.title} — Verendal`, entry.description);

  return (
    <>
      <PageHeader crumbs={[{ label: entry.crumb }]} title={data.title} lead={data.lead} />
      <section className="pg-section">
        <div data-8b-motion="arrive" data-8b-enter="85%">
          <div className="pg-prose" data-8b-items=":scope > .pg-block">
            {data.blocks.map((block, index) => (
              <div className="pg-block" key={index}>
                <h2 className="m-text-4 pg-h2">{block.h}</h2>
                <p className="m-text-5">{block.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <PageCta
        title="Have a question this page did not answer?"
        text="Send it over — every message is read by the team."
      />
    </>
  );
}
