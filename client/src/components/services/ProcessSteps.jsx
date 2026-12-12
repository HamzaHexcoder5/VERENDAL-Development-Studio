import Reveal from './Reveal.jsx';
import { ArrowUpRight, Code, Layers, Scope, TrendUp } from './Icons.jsx';
import { trackSpotlight } from '../../lib/spotlight.js';

const pad = (value) => String(value).padStart(2, '0');

const STAGES = [
  {
    title: 'Discover',
    text: 'Interviews, data and a look at the current state before anything is drawn. You receive a written problem statement and the measures we will be judged against.',
    gate: 'Signed brief',
    icon: Scope,
  },
  {
    title: 'Shape',
    text: 'Flows, architecture and a delivery plan take shape together. Scope, estimate and milestones are agreed in writing, with assumptions and exclusions named.',
    gate: 'Agreed scope',
    icon: Layers,
  },
  {
    title: 'Build',
    text: 'Design and engineering run in short cycles with demos you can click. Code review, tests and a staging environment are part of every release.',
    gate: 'Milestone review',
    icon: Code,
  },
  {
    title: 'Launch',
    text: 'Go-live happens against criteria agreed in advance, with monitoring, a rollback path and runbooks already in place. You approve the launch.',
    gate: 'Your approval',
    icon: ArrowUpRight,
  },
  {
    title: 'Improve',
    text: 'Real usage is watched, changes are measured against the baseline, and the next step is prioritised on evidence rather than opinion.',
    gate: 'Regular review',
    icon: TrendUp,
  },
];

export default function ProcessSteps() {
  return (
    <section id="process" className="relative scroll-mt-24 overflow-hidden bg-white text-deep" aria-labelledby="process-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(46%_48%_at_100%_0%,rgba(12,114,245,0.08),transparent_72%)]"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-5 py-[clamp(76px,9vw,124px)] sm:px-8 lg:px-10">
        <Reveal className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.74fr)] lg:items-end lg:gap-16">
          <div>
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-deep">
              The engagement
            </p>
            <h2
              id="process-title"
              className="mt-4 max-w-[15ch] font-display text-[clamp(2.1rem,4vw,3.5rem)] font-bold leading-[0.94] tracking-[-0.04em] text-balance"
            >
              One plan. Five gates.
            </h2>
          </div>

          <div className="lg:pb-2">
            <p className="max-w-[42ch] text-[15.5px] leading-relaxed text-muted">
              The same terms hold across all six disciplines. Nothing moves to the next stage until the gate
              behind it is signed off.
            </p>
            <p className="mt-5 flex items-center gap-2 font-display text-[9.5px] font-semibold uppercase tracking-[0.2em] text-deep/60">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              05 gates · Nothing moves unsigned
            </p>
          </div>
        </Reveal>

        <ol className="relative mt-12 lg:mt-16">
          <span
            aria-hidden="true"
            className="absolute left-[19px] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-accent/40 to-transparent lg:left-1/2 lg:-translate-x-1/2"
          />

          {STAGES.map((stage, index) => {
            const Icon = stage.icon;
            const isLeft = index % 2 === 0;
            const isBlue = index % 2 === 1;

            return (
              <Reveal
                as="li"
                key={stage.title}
                delay={index * 70}
                className="group relative pb-8 pl-12 last:pb-0 sm:pl-14 lg:grid lg:grid-cols-2 lg:gap-x-16 lg:pb-10 lg:pl-0"
              >
                <span
                  className={`absolute left-[19px] top-6 z-10 grid size-9 -translate-x-1/2 place-items-center rounded-full border-2 font-display text-[9px] font-semibold tabular-nums tracking-[0.08em] ring-4 ring-white transition-all duration-500 group-hover:scale-105 lg:left-1/2 lg:size-12 lg:text-[11px] ${
                    isBlue
                      ? 'border-white/70 bg-accent-deep text-white shadow-[0_10px_30px_-10px_rgba(10,102,222,0.7)]'
                      : 'border-accent/70 bg-deep text-white shadow-[0_10px_30px_-10px_rgba(0,13,29,0.6)]'
                  }`}
                >
                  {pad(index + 1)}
                </span>

                <article
                  onPointerMove={trackSpotlight}
                  className={`vx-spot-host relative overflow-hidden rounded-2xl border p-5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 sm:p-6 ${
                    isBlue
                      ? 'border-accent-deep bg-accent-deep text-white shadow-[0_34px_80px_-48px_rgba(10,102,222,0.65)] hover:border-white/40 hover:shadow-[0_40px_90px_-48px_rgba(10,102,222,0.75)]'
                      : 'border-deep bg-deep text-white shadow-[0_34px_80px_-48px_rgba(0,13,29,0.6)] hover:border-accent/50 hover:shadow-[0_40px_90px_-48px_rgba(12,114,245,0.45)]'
                  } ${isLeft ? 'lg:col-start-1' : 'lg:col-start-2'}`}
                >
                  <span
                    className={isBlue ? 'vx-card-spot vx-card-spot--light' : 'vx-card-spot'}
                    aria-hidden="true"
                  />

                  <div className="relative z-10 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span
                      className={`grid size-10 place-items-center rounded-xl ${
                        isBlue ? 'bg-white/15 text-white' : 'bg-accent text-white'
                      }`}
                    >
                      <Icon className="size-5" />
                    </span>
                    <span
                      className={`font-display text-[9px] font-semibold uppercase tracking-[0.2em] ${
                        isBlue ? 'text-white/90' : 'text-white/60'
                      }`}
                    >
                      Stage {pad(index + 1)}
                    </span>
                    <span
                      className={`ml-auto inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-display text-[8.5px] font-semibold uppercase tracking-[0.14em] ${
                        isBlue
                          ? 'border-white/25 bg-deep/25 text-white'
                          : 'border-white/10 bg-white/[0.06] text-white/80'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`size-1 rounded-full ${isBlue ? 'bg-white' : 'bg-accent'}`}
                      />
                      Gate · {stage.gate}
                    </span>
                  </div>

                  <h3 className="relative z-10 mt-5 font-display text-[clamp(1.35rem,1.8vw,1.65rem)] font-bold leading-tight tracking-[-0.035em]">
                    {stage.title}
                  </h3>
                  <p
                    className={`relative z-10 mt-2 max-w-[54ch] text-[13.5px] leading-[1.7] ${
                      isBlue ? 'text-white/90' : 'text-white/65'
                    }`}
                  >
                    {stage.text}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
