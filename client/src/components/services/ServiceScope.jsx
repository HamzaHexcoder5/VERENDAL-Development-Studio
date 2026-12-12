import Reveal from './Reveal.jsx';

const pad = (value) => String(value).padStart(2, '0');

export default function ServiceScope({ page }) {
  return (
    <section
      id="scope"
      className="relative scroll-mt-24 overflow-hidden border-y border-line bg-white text-deep"
      aria-labelledby="scope-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(42%_46%_at_100%_0%,rgba(12,114,245,0.07),transparent_70%),radial-gradient(38%_42%_at_0%_100%,rgba(12,114,245,0.05),transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(0,13,29,0.032)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,13,29,0.032)_1px,transparent_1px)] [background-size:92px_92px] [mask-image:radial-gradient(70%_70%_at_50%_20%,#000_8%,transparent_78%)]"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-5 py-[clamp(76px,9vw,124px)] sm:px-8 lg:px-10">
        <Reveal className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.74fr)] lg:items-end lg:gap-16">
          <div>
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-deep">
              02 — Scope
            </p>
            <h2
              id="scope-title"
              className="mt-4 max-w-[14ch] font-display text-[clamp(2.1rem,4vw,3.5rem)] font-bold leading-[0.94] tracking-[-0.04em] text-balance"
            >
              What you get<span className="text-accent">.</span>
            </h2>
          </div>
          <div className="lg:pb-2">
            <p className="max-w-[42ch] text-[15.5px] leading-relaxed text-muted">
              Concrete deliverables, agreed in writing before the work starts — each one with its assumptions and
              exclusions named.
            </p>
            <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-display text-[9.5px] font-semibold uppercase tracking-[0.2em] text-deep/60">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              {pad(page.deliverables.length)} items
              <span aria-hidden="true" className="size-1 rotate-45 border border-deep/20" />
              Fixed before build
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-12 lg:mt-16">
          <div className="flex items-center justify-between gap-6 border-b border-line py-3.5 font-display text-[9.5px] font-semibold uppercase tracking-[0.2em] text-deep/45">
            <span>Manifest</span>
            <span>{pad(page.deliverables.length)} deliverables</span>
          </div>

          <ol>
            {page.deliverables.map((item, index) => (
              <Reveal
                as="li"
                key={index}
                delay={index * 45}
                className="group relative border-b border-line transition-colors duration-300 hover:bg-fog/70"
              >
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
                <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-x-4 py-6 sm:gap-x-6 sm:py-7 lg:gap-x-8">
                  <span className="font-display text-[10.5px] font-semibold tabular-nums tracking-[0.18em] text-accent-deep">
                    {pad(index + 1)}
                  </span>
                  <span className="min-w-0 font-display text-[clamp(1.5rem,3.2vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-deep/85 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:text-deep sm:whitespace-nowrap">
                    {item}
                  </span>
                  <span className="hidden items-center gap-2 font-display text-[8.5px] font-semibold uppercase tracking-[0.18em] text-deep/35 transition-colors duration-300 group-hover:text-deep/60 sm:flex">
                    <span aria-hidden="true" className="size-1 rounded-full bg-accent/60" />
                    In scope
                  </span>
                </div>
              </Reveal>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
