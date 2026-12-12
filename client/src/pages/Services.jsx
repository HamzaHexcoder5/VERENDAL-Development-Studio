import { useEffect, useState } from 'react';
import usePageMeta from '../usePageMeta.js';
import { useSiteContent } from '../site-content.jsx';
import TiltedGridHero from '../components/ui/tilted-grid-hero.jsx';
import NumbersThatMatter from '../components/services/NumbersThatMatter.jsx';
import DeliverableFolders from '../components/services/DeliverableFolders.jsx';
import ProcessSteps from '../components/services/ProcessSteps.jsx';
import Expectations from '../components/services/Expectations.jsx';
import ClosingSection from '../components/services/ClosingSection.jsx';
import { BAND_LIST } from '../band.js';

export default function Services() {
  const { content } = useSiteContent();
  const [compact, setCompact] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 639px)').matches,
  );

  useEffect(() => {
    const media = window.matchMedia('(max-width: 639px)');
    const sync = () => setCompact(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  usePageMeta(
    'Services — Verendal',
    'Six service disciplines from one team: software, AI and automation, design, growth, IT and systems, and cloud and DevOps.',
  );

  return (
    <div className="vx bg-deep text-white">
      <header className="vx-services-hero relative flex min-h-[100svh] flex-col overflow-hidden bg-deep max-sm:min-h-[88svh]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(58%_50%_at_82%_-4%,rgba(12,114,245,0.26),transparent_70%),radial-gradient(40%_42%_at_0%_28%,rgba(12,114,245,0.1),transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:92px_92px] [mask-image:radial-gradient(74%_72%_at_50%_0%,#000_8%,transparent_76%)]"
        />

        <div className="relative flex flex-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 h-[40%] -translate-y-1/2 bg-[radial-gradient(58%_100%_at_50%_50%,rgba(12,114,245,0.22),transparent_72%)] blur-2xl"
          />
          <TiltedGridHero
            images={BAND_LIST}
            speed={4}
            tileHeight={compact ? 50 : 38}
            aspectRatio={compact ? 4 / 3 : 16 / 9}
            gap={compact ? 5 : 6}
            curve={compact ? 44 : 66}
            axis={compact ? 55 : 56}
            maxWidth={compact ? 100 : 55}
            fade={compact ? 12 : 14}
            className="relative h-auto w-full sm:h-[clamp(400px,60svh,660px)]"
          />
        </div>

        <div className="relative z-10 w-full px-5 pb-[clamp(28px,6svh,72px)] sm:px-8 lg:px-10">
          <h1 className="vx-services-title m-text-2 m-0 vx-roll">
            Services
            <span className="vx-services-period" aria-hidden="true">
              <span className="vx-services-orbit" />
              <span className="vx-services-aperture">
                <img src="/assets/verendal-system-visual.webp" width="900" height="900" alt="" />
                <span className="vx-services-tint" />
              </span>
            </span>
          </h1>
        </div>
      </header>

      <NumbersThatMatter />

      <DeliverableFolders />

      <ProcessSteps />

      <Expectations items={content.expectations} />

      <ClosingSection faqs={content.faqs} />
    </div>
  );
}
