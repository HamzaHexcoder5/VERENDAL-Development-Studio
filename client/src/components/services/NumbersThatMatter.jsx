import Reveal from './Reveal.jsx';
import { ArrowRight, FileStack, Folder, Key, Layers, Shield } from './Icons.jsx';
import { trackSpotlight } from '../../lib/spotlight.js';

const FACTS = [
  {
    value: '06',
    label: 'Disciplines',
    text: 'Software, AI, design, growth, systems and cloud — one accountable team.',
    icon: Layers,
    tone: 'bg-white border-line text-deep',
    iconTone: 'bg-accent/10 text-accent',
    textTone: 'text-muted',
    metaTone: 'text-deep/60',
    place: 'lg:col-start-1 lg:row-start-1',
  },
  {
    value: '05',
    label: 'Gates',
    text: 'Written approvals from brief to launch. Nothing moves until the gate behind it is signed.',
    icon: Shield,
    tone: 'bg-[#eef5ff] border-[#dbe8ff] text-deep',
    iconTone: 'bg-accent text-white',
    textTone: 'text-deep/70',
    metaTone: 'text-deep/60',
    place: 'lg:col-start-2 lg:row-start-1',
  },
  {
    value: '03',
    label: 'Folders',
    text: 'Discovery, build and handover — the same three close every engagement.',
    icon: Folder,
    tone: 'bg-white border-line text-deep',
    iconTone: 'bg-accent/10 text-accent',
    textTone: 'text-muted',
    metaTone: 'text-deep/60',
    place: 'lg:col-start-1 lg:row-start-2',
  },
  {
    value: '12',
    label: 'Artefacts',
    text: 'Documents, contracts, runbooks and access registers, handed over in full.',
    icon: FileStack,
    tone: 'bg-accent-deep border-accent-deep text-white',
    iconTone: 'bg-white/15 text-white',
    textTone: 'text-white',
    metaTone: 'text-white',
    place: 'lg:col-start-2 lg:row-start-2',
  },
];

export default function NumbersThatMatter() {
  return (
    <section
      id="numbers"
      className="relative scroll-mt-24 overflow-hidden bg-fog text-deep"
      aria-labelledby="numbers-title"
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
              By the numbers
            </p>
            <h2
              id="numbers-title"
              className="mt-4 max-w-[15ch] font-display text-[clamp(2.1rem,4vw,3.5rem)] font-bold leading-[0.94] tracking-[-0.04em] text-balance"
            >
              Numbers that matter
            </h2>
          </div>
          <div className="lg:pb-2">
            <p className="max-w-[42ch] text-[15.5px] leading-relaxed text-muted">
              A quick look at how every Verendal engagement is scoped, delivered and handed over.
            </p>
            <a
              href="#deliverables"
              className="group mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-deep"
            >
              <span className="border-b border-current pb-1 opacity-80">See the handover</span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-3.5 sm:grid-cols-2 lg:mt-16 lg:auto-rows-fr lg:grid-cols-3 lg:grid-rows-2 lg:gap-4">
          {FACTS.map((fact, index) => {
            const Icon = fact.icon;

            return (
              <Reveal
                as="article"
                key={fact.label}
                delay={index * 70}
                onPointerMove={trackSpotlight}
                className={`vx-spot-host group relative flex min-h-[214px] flex-col overflow-hidden rounded-card border p-6 shadow-[0_34px_80px_-64px_rgba(0,13,29,0.5)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 sm:p-7 ${fact.tone} ${fact.place}`}
              >
                <span className="vx-card-spot" aria-hidden="true" />

                <div className="relative z-10 flex items-start justify-between gap-6">
                  <span className={`grid size-12 place-items-center rounded-2xl ${fact.iconTone}`}>
                    <Icon className="size-5" />
                  </span>
                  <span className={`font-display text-[9px] font-semibold uppercase tracking-[0.2em] ${fact.metaTone}`}>
                    {String(index + 1).padStart(2, '0')} / 04
                  </span>
                </div>

                <div className="relative z-10 mt-auto pt-6">
                  <p className="font-display text-[clamp(2.9rem,4.6vw,4.2rem)] font-bold leading-[0.85] tracking-[-0.055em]">
                    {fact.value}
                  </p>
                  <h3 className="mt-2.5 font-display text-[1.12rem] font-bold tracking-[-0.02em]">{fact.label}</h3>
                  <p className={`mt-2 max-w-[34ch] text-[13px] leading-relaxed ${fact.textTone}`}>{fact.text}</p>
                </div>
              </Reveal>
            );
          })}

          <Reveal
            as="article"
            delay={280}
            onPointerMove={trackSpotlight}
            className="vx-spot-host group relative flex flex-col overflow-hidden rounded-card border border-white/10 bg-deep p-6 text-white shadow-[0_44px_100px_-60px_rgba(0,13,29,0.85)] sm:col-span-2 sm:p-7 lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_80%_0%,rgba(12,114,245,0.28),transparent_72%),radial-gradient(50%_50%_at_0%_100%,rgba(12,114,245,0.14),transparent_72%)]"
            />
            <span className="vx-card-spot" aria-hidden="true" />

            <div className="relative z-10 flex items-start justify-between gap-6">
              <span className="grid size-12 place-items-center rounded-2xl bg-white/10 text-white">
                <Key className="size-5" />
              </span>
              <span className="font-display text-[9px] font-semibold uppercase tracking-[0.2em] text-white/60">
                Ownership
              </span>
            </div>

            <div className="relative z-10 mt-6">
              <p className="font-display text-[clamp(3.1rem,4.9vw,4.6rem)] font-bold leading-[0.82] tracking-[-0.06em]">
                100%
              </p>
              <h3 className="mt-2.5 font-display text-[1.3rem] font-bold tracking-[-0.025em]">Yours</h3>
              <p className="mt-2 max-w-[34ch] text-[13px] leading-relaxed text-white/60">
                Code, accounts, designs and documentation are created in your name and stay there.
              </p>
            </div>

            <div aria-hidden="true" className="relative z-10 mt-5 flex flex-1 items-end justify-center pb-1">
              <div className="relative aspect-square w-full max-w-[280px]">
                <span className="absolute inset-[4%] rounded-full border border-white/[0.08]" />
                <span className="vx-orbit absolute inset-[16%] rounded-full border border-dashed border-white/15" />
                <span className="absolute inset-[30%] rounded-full border border-accent/35 bg-accent/10" />
                <span className="absolute inset-[16%]">
                  <span className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_14px_rgba(12,114,245,0.9)]" />
                  <span className="absolute bottom-0 right-[18%] size-1 rounded-full bg-white/40" />
                </span>

                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid size-24 place-items-center rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md">
                    <img src="/assets/verendal-symbol-for-dark-bg.svg" alt="" className="size-9" />
                  </span>
                </span>

                <span className="absolute left-0 top-[20%] rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 font-display text-[9px] font-semibold uppercase tracking-[0.14em] text-white/55">
                  Code
                </span>
                <span className="absolute right-0 top-[44%] rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 font-display text-[9px] font-semibold uppercase tracking-[0.14em] text-white/55">
                  Accounts
                </span>
                <span className="absolute bottom-[14%] left-[10%] rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 font-display text-[9px] font-semibold uppercase tracking-[0.14em] text-white/55">
                  Docs
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
