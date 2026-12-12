import { useEffect, useState } from 'react';
import GlassFolder from '../ui/glass-folder.jsx';
import Reveal from './Reveal.jsx';

const pad = (value) => String(value).padStart(2, '0');

const FOLDERS = [
  {
    label: 'Discovery',
    art: 'aurora',
    seed: 5,
    placement: 'bottom-left',
    summary: 'The written brief everything else is measured against — problem, measures, scope and risk.',
    files: [
      { name: 'Problem statement', meta: 'Signed off' },
      { name: 'Success measures', meta: 'Agreed' },
      { name: 'Scope and estimate', meta: 'PDF · 6 pages' },
      { name: 'Risk register', meta: 'Living doc' },
    ],
  },
  {
    label: 'Build',
    art: 'none',
    seed: 9,
    placement: 'top-left',
    summary: 'The working system, its contracts and a release trail you can follow from the first commit.',
    files: [
      { name: 'Design system', meta: '42 components', art: 'verdant' },
      { name: 'API contracts', meta: 'OpenAPI' },
      { name: 'Release checklist', meta: 'Markdown' },
      { name: 'Staging build', meta: 'v0.9.4', art: 'glacier' },
    ],
  },
  {
    label: 'Handover',
    art: 'ember',
    seed: 12,
    tone: 'dark',
    placement: 'top-right',
    summary: 'The keys: repository, runbooks, access register and an annotated architecture map.',
    files: [
      { name: 'Repository', meta: 'Git · yours' },
      { name: 'Runbooks', meta: '12 pages' },
      { name: 'Access register', meta: 'Updated' },
      { name: 'Architecture map', meta: 'Annotated', art: 'aurora' },
    ],
  },
];

function useFolderWidth() {
  const [width, setWidth] = useState(340);

  useEffect(() => {
    const sync = () => {
      const vw = window.innerWidth;
      const columns = vw >= 1024 ? 3 : vw >= 640 ? 2 : 1;
      const pad = vw >= 1024 ? 80 : vw >= 640 ? 64 : 40;
      const gutter = vw >= 1024 ? 48 : 40;
      const available = Math.min(vw, 1320) - pad;
      const fit = (available - (columns - 1) * gutter) / columns;
      setWidth(Math.round(Math.max(260, Math.min(340, fit))));
    };
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, []);

  return width;
}

export default function DeliverableFolders() {
  const width = useFolderWidth();
  const [openIndex, setOpenIndex] = useState(null);
  const totalFiles = FOLDERS.reduce((sum, folder) => sum + folder.files.length, 0);

  return (
    <section id="deliverables" className="relative scroll-mt-24 overflow-hidden bg-deep text-white" aria-labelledby="deliverables-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 text-white opacity-[0.13]"
        style={{
          backgroundImage: 'radial-gradient(currentColor 1.1px, transparent 1.4px)',
          backgroundSize: '22px 22px',
          maskImage: 'radial-gradient(72% 66% at 50% 46%, #000 20%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(72% 66% at 50% 46%, #000 20%, transparent 78%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(48%_46%_at_82%_6%,rgba(12,114,245,0.16),transparent_70%),radial-gradient(42%_40%_at_6%_96%,rgba(12,114,245,0.1),transparent_72%)]"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-5 py-[clamp(80px,10vw,132px)] sm:px-8 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.74fr)] lg:items-end lg:gap-16">
          <div>
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">The handover</p>
            <h2
              id="deliverables-title"
              className="mt-4 max-w-[16ch] font-display text-[clamp(2rem,4.2vw,3.4rem)] font-bold leading-[0.95] tracking-[-0.04em] text-balance"
            >
              Everything leaves with you.
            </h2>
          </div>
          <div className="lg:pb-2">
            <p className="max-w-[40ch] text-[15.5px] leading-relaxed text-white/60">
              Every engagement closes with the same three folders: the brief we agree, the system we build,
              and the documentation to run it without us.
            </p>
            <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-display text-[9.5px] font-semibold uppercase tracking-[0.2em] text-white/50">
              <span>{pad(FOLDERS.length)} folders</span>
              <span aria-hidden="true" className="size-1 rotate-45 border border-white/25" />
              <span>{pad(totalFiles)} artefacts</span>
              <span aria-hidden="true" className="size-1 rotate-45 border border-white/25" />
              <span>Yours to keep</span>
            </p>
          </div>
        </div>

        <Reveal className="mt-14 grid grid-cols-1 justify-items-center gap-x-10 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-x-12">
          {FOLDERS.map((folder, index) => (
            <div
              key={folder.label}
              id={`deliverable-folder-${index}`}
              className="flex w-full justify-center"
            >
              <GlassFolder
                label={folder.label}
                art={folder.art}
                seed={folder.seed}
                tone={folder.tone}
                labelPlacement={folder.placement}
                files={folder.files}
                width={width}
                appearDelay={index * 140}
                open={openIndex === index}
                onOpenChange={(next) => setOpenIndex(next ? index : null)}
                action="none"
              />
            </div>
          ))}
        </Reveal>

        <div className="mt-10 flex flex-col items-center gap-3 text-center lg:mt-14">
          <p
            className={`max-w-[46ch] text-[13.5px] leading-relaxed transition-colors duration-500 ${
              openIndex === null ? 'text-white/45' : 'text-white/70'
            }`}
          >
            {openIndex === null
              ? 'Open a folder to see what leaves with you.'
              : FOLDERS[openIndex].summary}
          </p>
          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
            <span>Click a folder to open</span>
            <span aria-hidden="true" className="size-1 rotate-45 border border-white/20" />
            <span>Every file is yours</span>
            <span aria-hidden="true" className="size-1 rotate-45 border border-white/20" />
            <span>No lock-in</span>
          </p>
        </div>
      </div>
    </section>
  );
}
