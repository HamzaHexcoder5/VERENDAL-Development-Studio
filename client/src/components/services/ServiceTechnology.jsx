import Reveal from './Reveal.jsx';
import ToolMarquee from './ToolMarquee.jsx';

const pad = (value) => String(value).padStart(2, '0');

export default function ServiceTechnology({ page }) {
  const evenTech = page.tech.filter((_, index) => index % 2 === 0);
  const oddTech = page.tech.filter((_, index) => index % 2 === 1);

  return (
    <section
      id="technology"
      className="relative scroll-mt-24 overflow-hidden bg-fog pb-[clamp(76px,9vw,124px)] text-deep"
      aria-labelledby="technology-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(44%_40%_at_100%_0%,rgba(12,114,245,0.08),transparent_72%)]"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-5 pt-[clamp(76px,9vw,124px)] sm:px-8 lg:px-10">
        <Reveal className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.74fr)] lg:items-end lg:gap-16">
          <div>
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-deep">
              05 — Technology
            </p>
            <h2
              id="technology-title"
              className="mt-4 max-w-[15ch] font-display text-[clamp(2.1rem,4vw,3.5rem)] font-bold leading-[0.94] tracking-[-0.04em] text-balance"
            >
              Tools we work with<span className="text-accent">.</span>
            </h2>
          </div>
          <div className="lg:pb-2">
            <p className="max-w-[42ch] text-[15.5px] leading-relaxed text-muted">
              Chosen to fit the problem, the team who will maintain it and the constraints you actually have — never
              the other way round.
            </p>
            <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-display text-[9.5px] font-semibold uppercase tracking-[0.2em] text-deep/60">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              Named competently
              <span aria-hidden="true" className="size-1 rotate-45 border border-deep/20" />
              Trade-offs written down
            </p>
          </div>
        </Reveal>
      </div>

      <Reveal className="relative mt-12 border-y border-line bg-white lg:mt-16">
        <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-4 border-b border-line px-5 py-3.5 sm:px-8 lg:px-10">
          <p className="flex items-center gap-2.5 font-display text-[9.5px] font-semibold uppercase tracking-[0.22em] text-deep/50">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            Stack index
          </p>
          <p className="font-display text-[9.5px] font-semibold uppercase tracking-[0.18em] text-deep/40">
            {pad(page.tech.length)} named tools
          </p>
        </div>

        <ToolMarquee items={evenTech} />

        {oddTech.length ? (
          <div className="border-t border-line bg-fog/40">
            <ToolMarquee items={oddTech} reverse />
          </div>
        ) : null}
      </Reveal>
    </section>
  );
}
