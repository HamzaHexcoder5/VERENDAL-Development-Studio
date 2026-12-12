import Reveal from './Reveal.jsx';
import { Code, Key, Layers, Plug, Scope, Shield } from './Icons.jsx';
import { trackSpotlight } from '../../lib/spotlight.js';

const pad = (value) => String(value).padStart(2, '0');

const NOTES = {
  'Discovery and scoping': 'A short, written assessment before any build commitment.',
  'Prototype or MVP': 'The smallest version that answers the riskiest question first.',
  'Full build': 'Design, engineering and launch handled as one engagement.',
  Integration: 'Connect the tools you already run instead of replacing them.',
  Modernisation: 'Replace what blocks you; keep what still earns its place.',
  'Ongoing support': 'Monitoring, fixes and iteration inside agreed boundaries.',
  'Use-case assessment': 'A ranked shortlist of what is worth automating, and what is not.',
  Prototype: 'A working test of the idea against your real data.',
  'Workflow automation build': 'The chosen process, automated with human checkpoints.',
  'Ongoing tuning': 'Evaluation, fixes and improvements after the workflow is live.',
  'Discovery and research': 'Interviews, evidence and a written point of view.',
  'Design system': 'Tokens, components and rules engineers can build from.',
  Redesign: 'A measured rebuild of the flows that matter most.',
  'Ongoing design support': 'A steady design partner inside your delivery cycle.',
  'Technical audit': 'Crawl, speed, structure and measurement — written up plainly.',
  'SEO foundation build': 'Technical fixes and page architecture built to be indexed.',
  'Conversion optimisation': 'Find where intent leaks, then test the fix.',
  'Ongoing growth work': 'Content, experiments and reporting on a monthly rhythm.',
  'Current-state assessment': 'Inventory, dependencies, access and risk, documented.',
  'System design and rollout': 'The target state, planned in windows with rollback.',
  Migration: 'Move in stages, in parallel, and cut over only when proven.',
  'Managed support': 'Agreed channels, hours and response boundaries.',
  'Architecture review': 'A candid read of reliability, cost and reversibility.',
  'Pipeline and platform build': 'CI/CD, environments and infrastructure as code.',
  'Ongoing operations': 'Monitoring, releases and cost control inside agreed bounds.',
};

function iconFor(name) {
  if (/discover|research|audit|assessment/i.test(name)) return Scope;
  if (/prototype|redesign|design system/i.test(name)) return Layers;
  if (/build|integration|migration|rollout/i.test(name)) return Code;
  if (/support|tuning|operations|growth work/i.test(name)) return Shield;
  return Plug;
}

function ConstantBand({ count }) {
  return (
    <Reveal
      as="article"
      onPointerMove={trackSpotlight}
      className="vx-spot-host relative mt-10 overflow-hidden rounded-card border border-white/10 bg-deep p-7 text-white shadow-[0_44px_100px_-60px_rgba(0,13,29,0.85)] sm:p-8 lg:mt-12 lg:p-10"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(48%_80%_at_88%_10%,rgba(12,114,245,0.24),transparent_72%),radial-gradient(38%_60%_at_0%_100%,rgba(12,114,245,0.1),transparent_72%)]"
      />
      <span className="vx-card-spot" aria-hidden="true" />

      <div className="relative z-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-white/10 text-white">
              <Key className="size-5" />
            </span>
            <span className="font-display text-[9px] font-semibold uppercase tracking-[0.2em] text-white/50">
              The constant
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-end gap-x-8 gap-y-3">
            <p className="font-display text-[clamp(3.2rem,5vw,4.4rem)] font-bold leading-[0.82] tracking-[-0.06em]">
              100%
            </p>
            <div className="pb-1">
              <h3 className="font-display text-[1.3rem] font-bold tracking-[-0.025em]">Scoped in writing</h3>
              <p className="mt-2 max-w-[54ch] text-[13px] leading-relaxed text-white/60">
                Every one of the {pad(count)} models is priced, scoped and agreed in writing before work starts —
                assumptions and exclusions named.
              </p>
            </div>
          </div>
        </div>

        <div className="hidden items-center gap-6 lg:flex" aria-hidden="true">
          <div className="relative size-32 shrink-0">
            <span className="absolute inset-0 rounded-full border border-white/[0.08]" />
            <span className="vx-orbit absolute inset-[15%] rounded-full border border-dashed border-white/15" />
            <span className="absolute inset-[31%] rounded-full border border-accent/35 bg-accent/10" />
            <span className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_14px_rgba(12,114,245,0.9)]" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid size-14 place-items-center rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md">
                <img src="/assets/verendal-symbol-for-dark-bg.svg" alt="" className="size-6" />
              </span>
            </span>
          </div>

          <ul className="space-y-2.5">
            {['Scope', 'Build', 'Handover'].map((label) => (
              <li
                key={label}
                className="flex items-center gap-2 font-display text-[9px] font-semibold uppercase tracking-[0.18em] text-white/50"
              >
                <span aria-hidden="true" className="size-1 rounded-full bg-accent" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}

export default function ServiceEngagement({ page }) {
  const models = page.engagements;

  return (
    <section
      id="engagement"
      className="relative scroll-mt-24 overflow-hidden bg-fog text-deep"
      aria-labelledby="engagement-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(46%_40%_at_50%_0%,rgba(12,114,245,0.09),transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(0,13,29,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,13,29,0.035)_1px,transparent_1px)] [background-size:88px_88px] [mask-image:radial-gradient(64%_60%_at_50%_18%,#000_8%,transparent_74%)]"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-5 py-[clamp(76px,9vw,124px)] sm:px-8 lg:px-10">
        <Reveal className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.74fr)] lg:items-end lg:gap-16">
          <div>
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-deep">
              03 — Engagement
            </p>
            <h2
              id="engagement-title"
              className="mt-4 max-w-[15ch] font-display text-[clamp(2.1rem,4vw,3.5rem)] font-bold leading-[0.94] tracking-[-0.04em] text-balance"
            >
              Ways to start<span className="text-accent">.</span>
            </h2>
          </div>
          <div className="lg:pb-2">
            <p className="max-w-[42ch] text-[15.5px] leading-relaxed text-muted">
              From a short assessment to an ongoing build — pick the smallest step that answers the question in
              front of you.
            </p>
            <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-display text-[9.5px] font-semibold uppercase tracking-[0.2em] text-deep/60">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              {pad(models.length)} models
              <span aria-hidden="true" className="size-1 rotate-45 border border-deep/20" />
              Smallest useful step first
            </p>
          </div>
        </Reveal>

        <ol className="relative mt-12 lg:mt-16">
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[19px] top-0 w-px bg-gradient-to-b from-transparent via-accent/40 to-transparent lg:left-1/2 lg:-translate-x-1/2"
          />

          {models.map((item, index) => {
            const Icon = iconFor(item);
            const isLeft = index % 2 === 0;
            const isBlue = index % 2 === 1;

            return (
              <Reveal
                as="li"
                key={item}
                delay={index * 60}
                className="group relative pb-8 pl-12 last:pb-0 sm:pl-14 lg:grid lg:grid-cols-2 lg:gap-x-16 lg:pb-10 lg:pl-0"
              >
                <span
                  className={`absolute left-[19px] top-6 z-10 grid size-9 -translate-x-1/2 place-items-center rounded-full border-2 font-display text-[9px] font-semibold tabular-nums tracking-[0.08em] ring-4 ring-fog transition-all duration-500 group-hover:scale-105 lg:left-1/2 lg:size-12 lg:text-[11px] ${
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
                      Model {pad(index + 1)}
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
                      {index === 0 ? 'Start here' : `${pad(index + 1)} / ${pad(models.length)}`}
                    </span>
                  </div>

                  <h3 className="relative z-10 mt-5 font-display text-[clamp(1.35rem,1.8vw,1.65rem)] font-bold leading-tight tracking-[-0.035em]">
                    {item}
                  </h3>
                  <p
                    className={`relative z-10 mt-2 max-w-[54ch] text-[13.5px] leading-[1.7] ${
                      isBlue ? 'text-white/90' : 'text-white/65'
                    }`}
                  >
                    {NOTES[item] ?? 'Scoped around the outcome, with the terms written down.'}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </ol>

        <ConstantBand count={models.length} />
      </div>
    </section>
  );
}
