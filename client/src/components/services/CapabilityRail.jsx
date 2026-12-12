import { Link } from 'react-router-dom';
import { ArrowUpRight } from './Icons.jsx';

const pad = (value) => String(value).padStart(2, '0');

function DisciplineItem({ service, copyIndex }) {
  const hidden = copyIndex === 1;

  return (
    <li className="flex shrink-0 items-center gap-7 sm:gap-10">
      <Link
        to={`/services/${service.slug}`}
        aria-hidden={hidden ? 'true' : undefined}
        tabIndex={hidden ? -1 : undefined}
        aria-label={`${service.title} — ${service.line}`}
        className="group flex items-baseline gap-3.5 whitespace-nowrap sm:gap-5"
      >
        <span className="font-display text-[10px] font-semibold tabular-nums tracking-[0.18em] text-accent">
          {service.index}
        </span>
        <span className="font-display text-[clamp(1.18rem,2.1vw,1.72rem)] font-bold leading-none tracking-[-0.035em] text-white/80 transition-colors duration-300 group-hover:text-white">
          {service.title}
        </span>
        <span className="hidden text-[11.5px] text-white/40 transition-colors duration-300 group-hover:text-white/60 lg:inline" aria-hidden="true">
          {service.tags[0]}
        </span>
        <span className="grid size-7 place-items-center rounded-full border border-white/10 text-white/25 transition-all duration-300 group-hover:border-accent/50 group-hover:bg-accent group-hover:text-white">
          <ArrowUpRight className="size-3.5" />
        </span>
      </Link>
      <span aria-hidden="true" className="size-1 shrink-0 rotate-45 bg-white/15" />
    </li>
  );
}

function TagItem({ tag, copyIndex }) {
  const hidden = copyIndex === 1;

  return (
    <li className="flex shrink-0 items-center gap-7" aria-hidden={hidden ? 'true' : undefined}>
      <span className="whitespace-nowrap font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50 transition-colors duration-300 hover:text-white/70">
        {tag}
      </span>
      <span aria-hidden="true" className="size-1 shrink-0 rounded-full bg-accent/45" />
    </li>
  );
}

export default function CapabilityRail({ services }) {
  const items = services.map((service, index) => ({ ...service, index: pad(index + 1) }));
  const allTags = services.flatMap((service) => service.tags);

  return (
    <section
      id="capabilities"
      style={{ padding: 0 }}
      className="relative scroll-mt-24 overflow-hidden border-b border-white/10 bg-deep"
      aria-labelledby="capabilities-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(48%_130%_at_50%_0%,rgba(12,114,245,0.13),transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(12,114,245,0.55),transparent)]"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-white/10 py-6">
          <div className="flex items-center gap-3">
            <span className="size-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(12,114,245,0.9)]" />
            <h2
              id="capabilities-title"
              className="font-display text-[10.5px] font-semibold uppercase tracking-[0.22em] text-white/60"
            >
              Capabilities
            </h2>
            <span aria-hidden="true" className="hidden h-3 w-px bg-white/15 sm:block" />
            <p className="hidden text-[12px] text-white/35 sm:block">Everything the studio takes on, in one line.</p>
          </div>

          <p className="flex items-center gap-2 font-display text-[9.5px] font-semibold uppercase tracking-[0.2em] text-white/45">
            <span className="size-1 rounded-full bg-accent/70" />
            {pad(items.length)} disciplines · Always moving
          </p>
        </div>
      </div>

      <div className="vx-marquee relative overflow-hidden border-b border-white/[0.06] py-7 sm:py-8">
        <div className="vx-marquee__track flex w-max items-center" style={{ animationDuration: '58s' }}>
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center pr-7 sm:pr-10">
              {items.map((service) => (
                <DisciplineItem key={`${copy}-${service.slug}`} service={service} copyIndex={copy} />
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="vx-marquee relative overflow-hidden py-4">
        <div
          aria-hidden="true"
          data-reverse="true"
          className="vx-marquee__track flex w-max items-center"
          style={{ animationDuration: '74s' }}
        >
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center pr-7">
              {allTags.map((tag) => (
                <TagItem key={`${copy}-${tag}`} tag={tag} copyIndex={copy} />
              ))}
            </ul>
          ))}
        </div>
      </div>

      <p className="sr-only">
        Capabilities: {items.map((service) => `${service.index} ${service.title}`).join(', ')}.
      </p>
    </section>
  );
}
