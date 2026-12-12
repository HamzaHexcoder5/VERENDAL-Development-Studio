import { Link, useParams } from 'react-router-dom';
import usePageMeta from '../usePageMeta.js';
import { useSiteContent } from '../site-content.jsx';
import ServiceHero from '../components/services/ServiceHero.jsx';
import ServiceContext from '../components/services/ServiceContext.jsx';
import ServiceScope from '../components/services/ServiceScope.jsx';
import ServiceEngagement from '../components/services/ServiceEngagement.jsx';
import ServiceApproach from '../components/services/ServiceApproach.jsx';
import ServiceTechnology from '../components/services/ServiceTechnology.jsx';
import ServiceFaq from '../components/services/ServiceFaq.jsx';
import ServiceCta from '../components/services/ServiceCta.jsx';
import ServiceCard from '../components/services/ServiceCard.jsx';
import Reveal from '../components/services/Reveal.jsx';
import { ArrowRight } from '../components/services/Icons.jsx';
import { BAND } from '../band.js';

// One template for all six disciplines. The route passes the slug; the copy
// comes from content.servicePages and the photography from content.services, so
// every page stays in step with the single source of truth.
export default function ServiceDetail() {
  const { slug } = useParams();
  const { content } = useSiteContent();
  const index = content.servicePages.findIndex((entry) => entry.slug === slug);
  const page = index >= 0 ? content.servicePages[index] : null;
  const service = page ? content.services.find((entry) => entry.slug === page.slug) : null;

  usePageMeta(
    page ? `${page.title} — Verendal` : 'Page not found — Verendal',
    page ? page.lead : 'The page you are looking for does not exist.',
  );

  if (!page || !service) {
    return (
      <div className="vx flex min-h-[70svh] flex-col items-start justify-center bg-deep px-5 py-32 text-white sm:px-8 lg:px-10">
        <div className="mx-auto w-full max-w-[1320px]">
          <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">404</p>
          <h1 className="mt-5 font-display text-[clamp(2.4rem,5vw,4rem)] font-bold leading-[0.94] tracking-[-0.04em]">
            Page not found
          </h1>
          <p className="mt-5 max-w-[40ch] text-[15.5px] leading-relaxed text-white/60">
            The page you are looking for does not exist. The services are one click away.
          </p>
          <Link
            to="/services"
            className="mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-accent pl-5 pr-6 text-[14px] font-semibold text-white"
          >
            <span className="size-2 rounded-full bg-white" aria-hidden="true" />
            Back to services
          </Link>
        </div>
      </div>
    );
  }

  const related = page.related.map((entry) => {
    const relatedService = content.services.find((item) => item.slug === entry.slug);
    // The cards ride the same band visuals as the services page, keyed by
    // discipline slug, rather than the darker per-service crops.
    return {
      slug: entry.slug,
      name: entry.name,
      line: relatedService?.line ?? '',
      img: relatedService ? BAND[relatedService.slug] ?? relatedService.img : undefined,
    };
  });

  return (
    <div className="vx bg-deep text-white">
      <ServiceHero page={page} />

      <ServiceContext page={page} />

      <ServiceScope page={page} />

      <ServiceEngagement page={page} />

      <ServiceApproach page={page} />

      <ServiceTechnology page={page} />

      <section id="related" className="relative scroll-mt-24 overflow-hidden bg-deep text-white" aria-labelledby="related-title">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(44%_40%_at_100%_0%,rgba(12,114,245,0.14),transparent_70%),radial-gradient(36%_34%_at_0%_100%,rgba(12,114,245,0.08),transparent_72%)]"
        />

        <div className="relative mx-auto w-full max-w-[1320px] px-5 py-[clamp(76px,9vw,124px)] sm:px-8 lg:px-10">
          <Reveal className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.74fr)] lg:items-end lg:gap-16">
            <div>
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">06 — Continue</p>
              <h2
                id="related-title"
                className="mt-4 max-w-[14ch] font-display text-[clamp(2.1rem,4vw,3.5rem)] font-bold leading-[0.94] tracking-[-0.04em] text-balance"
              >
                Related disciplines<span className="text-accent">.</span>
              </h2>
            </div>
            <div className="lg:pb-2">
              <p className="max-w-[36ch] text-[15.5px] leading-relaxed text-white/60">
                Most engagements touch more than one of them. These are the three that pair with this page most often.
              </p>
              <p className="mt-4 flex items-center gap-2 font-display text-[9.5px] font-semibold uppercase tracking-[0.2em] text-white/45">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                {String(related.length).padStart(2, '0')} pairings · One team
              </p>
              <Link
                to="/services"
                className="group mt-5 inline-flex items-center gap-2 text-[13.5px] font-semibold text-white/80 transition-colors duration-300 hover:text-white"
              >
                <span className="border-b border-white/25 pb-1 transition-colors duration-300 group-hover:border-white">
                  All six disciplines
                </span>
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid items-stretch gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {related.map((item, itemIndex) =>
              item.img ? (
                <Reveal key={item.slug} delay={itemIndex * 70} className="h-full">
                  <ServiceCard
                    to={`/services/${item.slug}`}
                    image={item.img}
                    title={item.name}
                    description={item.line}
                    index={String(itemIndex + 1).padStart(2, '0')}
                  />
                </Reveal>
              ) : null,
            )}
          </div>
        </div>
      </section>

      <ServiceFaq
        items={page.faqs}
        title="Fair questions."
        lead={`The questions that come up before a ${page.name.toLowerCase()} engagement.`}
      />

      <ServiceCta title="Start the conversation" text={page.cta} />
    </div>
  );
}
