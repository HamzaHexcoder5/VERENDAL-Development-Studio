import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';
import IconFolder from '../ui/icon-folder.jsx';
import { getToolkit } from './toolkits.jsx';

export default function ServiceHero({ page }) {
  const tools = getToolkit(page.slug);
  const tags = tools.map((tool) => tool.label);

  const [first, ...rest] = page.name.split(' and ');
  const lines = rest.length ? [`${first} and`, rest.join(' and ')] : [page.name];
  const longest = Math.max(...lines.map((line) => line.length));
  const lineLen = (longest * 1.1 + 0.7).toFixed(2);

  return (
    <header className="relative flex min-h-[100svh] flex-col overflow-hidden bg-deep text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(54%_48%_at_82%_0%,rgba(12,114,245,0.24),transparent_70%),radial-gradient(44%_44%_at_0%_52%,rgba(12,114,245,0.12),transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:92px_92px] [mask-image:radial-gradient(74%_76%_at_50%_0%,#000_8%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-[52%] bg-[radial-gradient(58%_56%_at_62%_50%,rgba(12,114,245,0.16),transparent_72%)] blur-2xl"
      />

      <div className="relative mx-auto flex w-full max-w-[1320px] flex-1 flex-col px-5 pb-10 pt-[96px] sm:px-8 lg:px-10 lg:pb-16 lg:pt-[132px]">
        <nav className="flex flex-wrap items-center gap-2 font-display text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white/40">
          <Link to="/" className="transition-colors duration-300 hover:text-white">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/services" className="transition-colors duration-300 hover:text-white">
            Services
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-white/75">{page.name}</span>
        </nav>

        <div className="grid flex-1 items-center gap-10 py-8 sm:gap-16 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-14 lg:py-0">
          <div className="vx-hero-copy relative z-10 max-w-[620px]">
            <Reveal>
              <h1 className="vx-detail-title vx-roll m-0" style={{ "--line": lineLen }} aria-label={page.name}>
                {lines.map((line, index) => (
                  <span key={line} aria-hidden="true">
                    {line}
                    {index === lines.length - 1 ? (
                      <span className="vx-services-period">
                        <span className="vx-services-orbit" />
                        <span className="vx-services-aperture">
                          <img src="/assets/verendal-system-visual.webp" width="900" height="900" alt="" />
                          <span className="vx-services-tint" />
                        </span>
                      </span>
                    ) : null}
                  </span>
                ))}
              </h1>
            </Reveal>

            <Reveal delay={90}>
              <p className="mt-7 max-w-[48ch] text-[clamp(1rem,1.15vw,1.15rem)] leading-relaxed text-white/65">
                {page.lead}
              </p>
            </Reveal>

            <Reveal delay={150}>
              <div className="mt-9">
                <Link
                  to="/contact"
                  className="group inline-flex h-12 items-center gap-3 rounded-full bg-accent pl-5 pr-6 text-[14px] font-semibold text-white transition-colors duration-300 hover:bg-accent-deep"
                >
                  <span className="size-2 rounded-full bg-white" aria-hidden="true" />
                  Start a conversation
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="relative flex flex-col items-center justify-center lg:pl-4">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(560px,94vw)] -translate-x-1/2 -translate-y-1/2"
            >
              <span className="absolute inset-[4%] rounded-full border border-white/[0.05]" />
              <span className="vx-orbit absolute inset-[12%] rounded-full border border-dashed border-white/[0.12]" />
              <span className="absolute inset-[36%] rounded-full border border-accent/25 bg-accent/[0.05]" />
              <span className="absolute left-1/2 top-[12%] size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_16px_rgba(12,114,245,0.95)]" />
              <span className="absolute bottom-[20%] right-[16%] size-1 rounded-full bg-white/40" />
              <span className="absolute left-[14%] top-[58%] size-1 rounded-full bg-white/25" />
            </span>

            <Reveal className="relative z-10 w-full max-w-[430px]">
              <IconFolder
                title="Toolkit"
                tags={tags}
                icons={tools}
                theme="dark"
                spread={84}
                showPill
                className="mx-auto"
              />
            </Reveal>

            <Reveal delay={90} className="relative z-10 mt-5">
              <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-display text-[9.5px] font-semibold uppercase tracking-[0.24em] text-white/35">
                <span>{String(tools.length).padStart(2, '0')} tools</span>
                <span aria-hidden="true" className="size-1 rotate-45 border border-white/20" />
                <span className="vx-hint-fine">Hover to spread</span>
                <span aria-hidden="true" className="vx-hint-fine size-1 rotate-45 border border-white/20" />
                <span className="vx-hint-coarse">Tap to open</span>
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </header>
  );
}
