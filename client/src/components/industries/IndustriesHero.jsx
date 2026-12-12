/* Industries hero — the full-bleed "Industries we serve." statement with the
   aperture full stop from the home hero, the Home / Industries breadcrumb in
   the eyebrow slot, lead copy, the two calls to action and a quiet index of
   a compact stat bar — 06 sectors, 05 markets — under a hairline rule.

   Desktop is one grid that starts at the very top: the breadcrumb, statement,
   lead, actions and stat bar run down the left column while the sector
   map begins level with the breadcrumb in the right, so the map sits right in
   front of "Industries we serve" instead of floating in the middle of the
   fold. The statement is balanced across two lines ("Industries / we serve.")
   rather than forced onto one, which is what lets it stay large inside the
   column.

   The map is the Orbit Rotation component, re-tokenised for the
   brand: three concentric dotted orbits turning at their own speeds, one
   labelled chip per sector riding the two inner rings, and the approved V mark
   dead-centre. Each chip rides a single animation that both travels the ring
   and cancels its own tilt, so "01 Retail" always reads upright while it moves
   — and cannot come back crooked after a scroll. The map runs at every width:
   on the phone it stacks under the copy instead of splitting into columns,
   so there is no breakpoint where the fold goes hollow. */

import { Link } from 'react-router-dom';
import Reveal from '../services/Reveal.jsx';
import { ArrowRight } from '../services/Icons.jsx';
import OrbitRotation from '../ui/orbit-rotation.jsx';
import { SECTOR_ICONS } from './SectorIcons.jsx';

const SHORT = ['Retail', 'Health', 'Public', 'Media', 'Travel', 'SaaS'];
const pad = (value) => String(value).padStart(2, '0');

function SectorMap() {
  const chips = SHORT.map((label, index) => ({
    label,
    num: pad(index + 1),
    icon: SECTOR_ICONS[index % SECTOR_ICONS.length],
  }));

  return (
    <aside className="relative flex w-full max-w-[410px] flex-col" aria-label="Sector map">
      {/* Sized off the viewport height as well as the column, so the whole
          hero still fits a 768px-tall laptop — but floored at 340px, which is
          the narrowest box where a chip still clears the centre mark and stays
          inside the outer ring. The 44vh / 410px caps keep the map a step
          shorter than the copy column instead of matching it. */}
      <div
        className="relative mx-auto aspect-square w-full"
        style={{ maxWidth: 'min(410px, max(340px, 44vh))' }}
      >
        {/* The bloom the old radar glow left behind — keeps the centre lit
            without drawing anything that travels. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(closest-side,rgba(12,114,245,0.20),rgba(12,114,245,0.05)_55%,transparent_76%)]"
        />

        <OrbitRotation
          items={chips}
          center={
            <span
              className="flex items-center justify-center rounded-full border border-white/15 bg-deep/90 shadow-[0_28px_70px_-34px_rgba(12,114,245,0.85)] backdrop-blur-sm"
              style={{ width: 'min(96px, 22%)', height: 'min(96px, 22%)' }}
            >
              <img
                src="/assets/verendal-symbol-for-dark-bg.svg"
                alt=""
                className="h-auto w-[52%]"
                loading="eager"
                decoding="async"
              />
            </span>
          }
        />
      </div>
    </aside>
  );
}

export default function IndustriesHero() {
  return (
    <header className="relative flex flex-col overflow-hidden bg-deep text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(54%_48%_at_86%_-6%,rgba(12,114,245,0.26),transparent_70%),radial-gradient(46%_46%_at_2%_58%,rgba(12,114,245,0.12),transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:92px_92px] [mask-image:radial-gradient(74%_76%_at_50%_0%,#000_8%,transparent_80%)]"
      />

      {/* Bottom padding is deliberately tight: the hero hands straight off to
          "Where we work", so the seam reads as one continuous page rather
          than a dark panel floating over a white band. */}
      <div className="relative mx-auto flex w-full max-w-[1320px] flex-1 flex-col px-5 pb-3 pt-[calc(clamp(100px,12vh,140px)_+_42px)] sm:px-8 sm:pb-4 sm:pt-[calc(clamp(100px,12vh,140px)_+_26px)] lg:px-10">
        {/* Both columns start at the top of the grid: breadcrumb and statement
            on the left, the map level with them on the right. The hero is
            content-height at every width — there is no leftover viewport
            space to distribute, which is what stops a hollow band opening
            under the copy or under the chips. */}
        <div className="grid flex-1 items-start gap-6 sm:gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,410px)] lg:gap-14">
          <div className="min-w-0">
            <Reveal>
              <nav className="pg-crumb m-text-6" aria-label="Breadcrumb">
                <Link to="/">Home</Link>
                <span className="pg-crumb__step">
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">Industries</span>
                </span>
              </nav>
            </Reveal>

            <Reveal delay={70}>
              <h1
                className="mt-4 font-display font-bold leading-[0.86] tracking-[-0.05em] text-balance sm:mt-5"
                style={{ fontSize: 'clamp(2.6rem,min(7vw,14vh),7rem)' }}
              >
                Industries we serve
                <span className="vx-services-period" aria-hidden="true">
                  <span className="vx-services-orbit" />
                  <span className="vx-services-aperture">
                    <img src="/assets/verendal-system-visual.webp" width="900" height="900" alt="" />
                    <span className="vx-services-tint" />
                  </span>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={130}>
              <p className="mt-6 max-w-[46ch] text-[clamp(1rem,1.15vw,1.15rem)] leading-relaxed text-white/65 sm:mt-7">
                Six sectors where software decides whether a day runs smoothly. The problems differ;
                the engineering discipline does not.
              </p>
            </Reveal>

            <Reveal delay={190}>
              <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4 sm:mt-6">
                <Link className="m-btn" to="/contact">
                  <span className="m-btn__label">Start a conversation</span>
                </Link>
                <a className="m-link text-white" href="#sectors">
                  <span className="m-link__label">Explore the six sectors</span>
                  <ArrowRight className="m-link__arrow" />
                </a>
              </div>
            </Reveal>

            {/* A compact stat bar under the actions: the two counts this page
                keeps proving — six sectors, five markets — set as numbers so
                the row reads at a glance instead of as a list of words. The
                diamond separator matches the count-and-phrase meta used
                further down the page. */}
            <Reveal delay={250}>
              <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-3 border-t border-white/[0.08] pt-4 sm:mt-6">
                <p className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
                  <span className="flex items-baseline gap-2">
                    <span className="font-display text-[18px] font-bold leading-none tracking-[-0.03em] text-white tabular-nums">
                      06
                    </span>
                    <span className="font-display text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/45">
                      Sectors
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="size-1 rotate-45 border border-white/20 self-center"
                  />
                  <span className="flex items-baseline gap-2">
                    <span className="font-display text-[18px] font-bold leading-none tracking-[-0.03em] text-white tabular-nums">
                      05
                    </span>
                    <span className="font-display text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/45">
                      Markets
                    </span>
                  </span>
                </p>
              </div>
            </Reveal>
          </div>

          {/* The map is the hero's signature visual and runs at every width —
              the phone gets the same orbit desktop gets, not a flat stand-in. */}
          <Reveal delay={220} className="flex justify-center lg:justify-start">
            <SectorMap />
          </Reveal>
        </div>
      </div>
    </header>
  );
}
