import usePageMeta from '../usePageMeta.js';
import { useSiteContent } from '../site-content.jsx';
import IndustriesHero from '../components/industries/IndustriesHero.jsx';
import IndustriesCoverage from '../components/industries/IndustriesCoverage.jsx';
import IndustriesSectors from '../components/industries/IndustriesSectors.jsx';
import IndustriesStandard from '../components/industries/IndustriesStandard.jsx';
import ServiceCta from '../components/services/ServiceCta.jsx';

export default function Industries() {
  const { content } = useSiteContent();

  usePageMeta(
    'Industries — Verendal',
    'Sectors Verendal builds for: retail and e-commerce, health and wellbeing, public and civic, media and entertainment, travel and hospitality, and startups and SaaS.'
  );

  return (
    <div className="vx bg-deep text-white">
      <IndustriesHero />

      <IndustriesCoverage />

      <IndustriesSectors
        items={content.industries}
        title="Six sectors"
        lead="Booking, ordering, publishing, admissions, membership, operations — the plumbing behind each, made dependable."
      />

      <IndustriesStandard items={content.expectations} />

      <ServiceCta
        title="Working in one of these sectors"
        text="Tell us the workflow that is costing you time — we will map it before proposing anything."
      />
    </div>
  );
}
