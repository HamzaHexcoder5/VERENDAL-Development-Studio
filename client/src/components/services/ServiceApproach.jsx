import Reveal from './Reveal.jsx';

export default function ServiceApproach({ page }) {
  return (
    <section id="approach" className="relative scroll-mt-24 overflow-hidden bg-deep text-white" aria-labelledby="approach-title">
      <span className="vx-aurora" aria-hidden="true" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:84px_84px] [mask-image:radial-gradient(76%_90%_at_24%_40%,#000_4%,transparent_76%)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 select-none font-display text-[clamp(14rem,26vw,26rem)] font-bold leading-none tracking-[-0.08em] text-white/[0.022]"
      >
        04
      </span>

      <div className="relative mx-auto w-full max-w-[1320px] px-5 py-[clamp(80px,10vw,136px)] sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,1.45fr)] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">04 — Approach</p>
            <h2
              id="approach-title"
              className="mt-4 font-display text-[clamp(2.1rem,4vw,3.5rem)] font-bold leading-[0.94] tracking-[-0.04em]"
            >
              Our approach<span className="text-accent">.</span>
            </h2>

            <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-5">
              <span className="grid size-11 place-items-center rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md">
                <img src="/assets/verendal-symbol-for-dark-bg.svg" alt="" className="size-5" />
              </span>
              <div>
                <p className="font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
                  Founder-led delivery
                </p>
                <p className="mt-1 font-display text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white/35">
                  Sialkot · Working worldwide
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80} className="relative border-t border-white/12 pt-8">
            <span
              aria-hidden="true"
              className="absolute -top-6 left-0 font-display text-[clamp(4rem,7vw,6rem)] font-bold leading-none text-accent/25"
            >
              “
            </span>

            <p className="max-w-[58ch] text-[clamp(1.35rem,2.35vw,2.1rem)] font-medium leading-[1.32] tracking-[-0.025em] text-white/85">
              {page.approach}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-white/10 pt-5">
              <p className="font-display text-[9.5px] font-semibold uppercase tracking-[0.2em] text-white/35">
                Verendal — founder-led delivery
              </p>
              <p className="flex items-center gap-2 font-display text-[9.5px] font-semibold uppercase tracking-[0.2em] text-white/55">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(12,114,245,0.9)]" />
                Written down, not implied
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
