/* Industries standard — the six commitments as a horizontal rail rather than
   another vertical ledger: six ruled columns across the page, each with its
   ghost numeral, the discipline's icon, the commitment and what it means.
   Vertical hairlines separate the columns; the row closes on a rule at both
   ends. Below xl the rail folds into two- and three-column rows on the same
   horizontal rules. The hover keeps the spotlight treatment the rest of the
   site uses. */

import Reveal from '../services/Reveal.jsx';
import { Code, Key, Person, Plug, Scope, Shield } from '../services/Icons.jsx';
import { trackSpotlight } from '../../lib/spotlight.js';

const ICONS = [Scope, Person, Code, Key, Plug, Shield];
const pad = (value) => String(value).padStart(2, '0');

export default function IndustriesStandard({ items = [] }) {
  return (
    <section
      className="relative overflow-hidden bg-white text-deep"
      aria-labelledby="industries-standard-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(46%_42%_at_100%_0%,rgba(12,114,245,0.07),transparent_72%)]"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-5 pb-[clamp(76px,9vw,124px)] pt-[clamp(64px,6vw,92px)] sm:px-8 lg:px-10">
        <Reveal className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.74fr)] lg:items-end lg:gap-16">
          <div>
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-deep">
              The standard
            </p>
            <h2
              id="industries-standard-title"
              className="mt-4 max-w-[18ch] font-display text-[clamp(2.1rem,4vw,3.5rem)] font-bold leading-[0.94] tracking-[-0.04em] text-balance"
            >
              The problems differ. The discipline does not<span className="text-accent">.</span>
            </h2>
          </div>
          <div className="lg:pb-2">
            <p className="max-w-[42ch] text-[15.5px] leading-relaxed text-muted">
              Six commitments that hold in every sector — written into the scope, not promised on a
              page.
            </p>
            <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-display text-[9.5px] font-semibold uppercase tracking-[0.2em] text-deep/60">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              {pad(items.length)} commitments
              <span aria-hidden="true" className="size-1 rotate-45 border border-deep/20" />
              In every engagement
            </p>
          </div>
        </Reveal>

        {/* The horizontal rail: one row of six on xl, folding down on
            narrower screens while keeping the same ruled rhythm. */}
        <ol className="mt-11 grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:grid-cols-3 xl:mt-14 xl:border-b xl:border-line xl:grid-cols-6">
          {items.map((item, index) => {
            const Icon = ICONS[index % ICONS.length];

            return (
              <Reveal
                as="li"
                key={item.title}
                delay={index * 55}
                onPointerMove={trackSpotlight}
                className="vx-spot-host group relative border-b border-line py-7 pl-2 pr-5 transition-colors duration-500 hover:bg-fog/70 xl:border-b-0 xl:border-l xl:border-line xl:py-9 xl:pl-6 xl:pr-6 xl:first:border-l-0"
              >
                {/* The accent rail: it grows top-down along the column's left
                    edge, bright at the top and fading out, with a soft glow so
                    it reads as light rather than a flat stripe. The column's
                    content is inset from this edge so the rail always has its
                    own lane. */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-full w-0.5 origin-top scale-y-0 bg-[linear-gradient(180deg,#0c72f5,rgba(12,114,245,0.55)_55%,rgba(12,114,245,0.12))] shadow-[0_0_10px_rgba(12,114,245,0.6)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                />
                <span className="vx-card-spot" aria-hidden="true" />

                <div className="relative z-10 flex items-start justify-between gap-3">
                  <span className="font-display text-[clamp(1.9rem,2.4vw,2.5rem)] font-bold leading-none tabular-nums tracking-[-0.06em] text-deep/10 transition-colors duration-500 group-hover:text-accent/25">
                    {pad(index + 1)}
                  </span>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-white text-deep/45 transition-all duration-500 group-hover:border-accent/40 group-hover:text-accent">
                    <Icon className="size-4" />
                  </span>
                </div>

                <h3 className="relative z-10 mt-6 font-display text-[clamp(1.02rem,1.2vw,1.15rem)] font-bold leading-snug tracking-[-0.025em] text-deep transition-colors duration-500 group-hover:text-accent-deep">
                  {item.title}
                </h3>

                <p className="relative z-10 mt-2.5 text-[13.5px] leading-relaxed text-muted transition-colors duration-500 group-hover:text-deep/70">
                  {item.place}
                </p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
