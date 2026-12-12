import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from './Icons.jsx';
import Reveal from './Reveal.jsx';
import { trackSpotlight } from '../../lib/spotlight.js';

const pad = (value) => String(value).padStart(2, '0');

export default function DisciplineIndex({ services }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-6 border-b border-deep/12 pb-3 font-display text-[10.5px] font-semibold uppercase tracking-[0.18em] text-deep/60">
        <span>Index</span>
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-accent" />
          {pad(services.length)} disciplines
        </span>
      </div>

      <ul className="vx-index mt-9 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-14">
        {services.map((service, index) => (
          <Reveal as="li" key={service.slug} delay={index * 70} className="vx-index__item min-w-0">
            <Link
              to={`/services/${service.slug}`}
              className="group block rounded-[24px] outline-offset-4"
              aria-label={`${service.title} — ${service.line}`}
              onPointerMove={trackSpotlight}
            >
              <div className="vx-spot-host relative aspect-[4/3] overflow-hidden rounded-[22px] bg-deep ring-1 ring-deep/10 transition-[box-shadow,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:shadow-[0_36px_70px_-40px_rgba(0,13,29,0.55)] group-hover:ring-accent/35">
                <img
                  src={service.img.src}
                  width={service.img.width}
                  height={service.img.height}
                  alt={service.img.alt}
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                />

                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/15 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100"
                />

                <span className="vx-card-spot" aria-hidden="true" />

                <span className="absolute left-4 top-4 z-10 inline-flex items-center rounded-full border border-white/20 bg-deep/35 px-2.5 py-1.5 font-display text-[10px] font-semibold tabular-nums tracking-[0.18em] text-white/85 backdrop-blur-md">
                  {pad(index + 1)}
                </span>

                <span className="absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-full border border-white/25 bg-deep/45 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ArrowUpRight className="size-4" />
                </span>

                <span className="absolute inset-x-4 bottom-4 z-10 flex flex-wrap gap-1.5">
                  {service.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/10 px-2.5 py-1 text-[10.5px] font-medium leading-none text-white/80 backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </span>

                <span className="pointer-events-none absolute inset-0 z-[3] rounded-[22px] ring-1 ring-inset ring-white/10" />
              </div>

              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-[clamp(1.2rem,1.55vw,1.45rem)] font-bold leading-tight tracking-[-0.025em] text-deep">
                  {service.title}
                </h3>
                <span className="shrink-0 font-display text-[9.5px] font-semibold uppercase tracking-[0.18em] text-deep/60 transition-colors duration-300 group-hover:text-accent-deep">
                  Explore
                </span>
              </div>

              <p className="mt-2.5 max-w-[40ch] text-[14px] leading-relaxed text-muted">{service.line}</p>

              <span aria-hidden="true" className="mt-5 block h-px overflow-hidden bg-deep/10">
                <span className="block h-full w-0 bg-accent transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full group-focus-visible:w-full" />
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>

      <div className="mt-12 flex flex-col gap-4 border-t border-deep/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12.5px] leading-relaxed text-muted">
          Every discipline page covers scope, deliverables and a sample plan.
        </p>
        <Link
          to="/contact"
          className="group inline-flex items-center gap-2 self-start text-[13px] font-semibold text-deep sm:self-auto"
        >
          <span className="border-b border-current pb-1 opacity-75 transition-opacity duration-300 group-hover:opacity-100">
            Not sure where to start? Talk to us
          </span>
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
