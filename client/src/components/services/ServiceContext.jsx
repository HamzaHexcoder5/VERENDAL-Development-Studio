import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';
import EZPZTypeFold from '../ui/ezpz-type-fold.jsx';
import { ArrowRight, Code, Layers, Person, Plug, Scope, Shield } from './Icons.jsx';
import { trackSpotlight } from '../../lib/spotlight.js';

const pad = (value) => String(value).padStart(2, '0');
const ICONS = [Scope, Plug, Code, Layers, Shield, Person];

export default function ServiceContext({ page }) {
  return (
    <section id="context" className="relative scroll-mt-24 overflow-hidden bg-fog text-deep" aria-labelledby="problems-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(46%_44%_at_100%_0%,rgba(12,114,245,0.08),transparent_72%)]"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-5 py-[clamp(76px,9vw,124px)] sm:px-8 lg:px-10">
        <Reveal className="overflow-hidden rounded-card bg-white shadow-[0_50px_120px_-80px_rgba(0,13,29,0.6)] ring-1 ring-line">
          <div className="relative grid gap-6 overflow-hidden border-b border-line px-6 py-9 sm:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.68fr)] lg:items-end lg:gap-16 lg:px-14 lg:py-12">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-28 size-72 rounded-full bg-[radial-gradient(circle,rgba(12,114,245,0.09),transparent_68%)]"
            />

            <div className="relative">
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-deep">
                01 — Context
              </p>
              <h2
                id="problems-title"
                className="mt-4 max-w-[16ch] font-display text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[0.95] tracking-[-0.04em] text-balance"
              >
                Problems we solve<span className="text-accent">.</span>
              </h2>
            </div>

            <div className="relative lg:pb-1">
              <p className="max-w-[42ch] text-[15px] leading-relaxed text-muted">
                The situations that usually bring a team to this page — and the map we draw before proposing
                anything.
              </p>
              <p className="mt-5 flex items-center gap-2 font-display text-[9.5px] font-semibold uppercase tracking-[0.2em] text-deep/60">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                {pad(page.problems.length)} recurring signals · Diagnosis first
              </p>
            </div>
          </div>

          <div className="grid border-t border-line lg:grid-cols-[minmax(280px,0.7fr)_minmax(0,1.3fr)]">
            <div className="relative flex flex-col items-center justify-center border-b border-line p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
              <div className="w-full max-w-[420px] overflow-hidden rounded-[22px] ring-1 ring-deep/10">
                <EZPZTypeFold
                  words={['MAP.', 'BEFORE', 'BUILD.']}
                  background="#000d1d"
                  ink="#0c72f5"
                  paper="#f7f8fa"
                  decorative
                />
              </div>
              <p className="mt-4 text-center font-display text-[9px] font-semibold uppercase tracking-[0.2em] text-deep/60">
                People · Process · Data · Risk
              </p>
              <p className="mt-1.5 text-center text-[12.5px] leading-relaxed text-muted">
                Mapped before proposed
              </p>
            </div>

            <div className="flex h-full flex-col">
              <div className="hidden items-center justify-between gap-6 border-b border-line bg-fog/70 px-6 py-3 font-display text-[9px] font-semibold uppercase tracking-[0.2em] text-deep/60 sm:flex sm:px-8 lg:px-10">
                <span>Signal · What we see</span>
                <span>Mapped</span>
              </div>

              <ul className="grid flex-1 sm:auto-rows-fr sm:grid-cols-2">
                {page.problems.map((item, index) => {
                  const Icon = ICONS[index % ICONS.length];

                  return (
                    <li
                      key={index}
                      onPointerMove={trackSpotlight}
                      className="vx-spot-host group relative overflow-hidden border-b border-line transition-colors duration-500 hover:bg-fog sm:odd:border-r"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-0 h-full w-0.5 origin-top scale-y-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                      />
                      <span className="vx-card-spot" aria-hidden="true" />

                      <div className="relative z-10 flex h-full items-center gap-4 px-6 py-7 sm:px-8 lg:px-10 lg:py-8">
                        <span className="mt-0.5 font-display text-[10px] font-semibold tabular-nums tracking-[0.18em] text-accent-deep">
                          {pad(index + 1)}
                        </span>
                        <div className="flex min-w-0 flex-1 items-start justify-between gap-4">
                          <p className="max-w-[38ch] font-display text-[1.02rem] font-bold leading-snug tracking-[-0.02em] text-deep">
                            {item}
                          </p>
                          <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-white text-deep/50 transition-all duration-500 group-hover:border-accent/35 group-hover:text-accent">
                            <Icon className="size-4" />
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 bg-deep px-6 py-6 sm:px-10 lg:px-14">
            <p className="flex max-w-[52ch] items-center gap-2.5 text-[13px] leading-relaxed text-white/60">
              <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_10px_rgba(12,114,245,0.9)]" />
              Nothing is scoped until the current state is written down in full.
            </p>
            <Link to="/contact" className="group inline-flex items-center gap-2 text-[13px] font-semibold text-white">
              <span className="border-b border-white/30 pb-1 transition-colors duration-300 group-hover:border-white">
                Start a conversation
              </span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
