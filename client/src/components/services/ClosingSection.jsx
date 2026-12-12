import { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';
import { ArrowRight, Plus } from './Icons.jsx';
import { trackSpotlight } from '../../lib/spotlight.js';

const pad = (value) => String(value).padStart(2, '0');

export default function ClosingSection({ faqs }) {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-white text-deep" aria-labelledby="faq-title">
      <div className="mx-auto w-full max-w-[1320px] px-5 py-[clamp(72px,9vw,120px)] sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-deep">Questions</p>
            <h2
              id="faq-title"
              className="mt-4 max-w-[14ch] font-display text-[clamp(2.1rem,3.9vw,3.5rem)] font-bold leading-[0.94] tracking-[-0.04em] text-balance"
            >
              Fair questions.
            </h2>
            <p className="mt-5 max-w-[32ch] text-[15px] leading-relaxed text-muted">
              The things worth knowing before a first engagement.
            </p>
            <p className="mt-5 flex items-center gap-2 font-display text-[9.5px] font-semibold uppercase tracking-[0.2em] text-deep/55">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              {pad(faqs.length)} questions · Answered plainly
            </p>
            <Link to="/contact" className="group mt-7 inline-flex items-center gap-2 text-[14px] font-semibold text-deep">
              <span className="border-b border-current pb-1 opacity-80">Ask something else</span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <Reveal delay={100} className="border-t border-line">
            {faqs.map((item, index) => {
              const isOpen = open === index;

              return (
                <div key={item.question} className="relative border-b border-line">
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 h-full w-0.5 origin-top bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? 'scale-y-100' : 'scale-y-0'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    className={`group flex w-full cursor-pointer items-start justify-between gap-6 px-4 text-left transition-colors duration-300 sm:px-5 ${
                      isOpen ? 'bg-fog/80' : 'bg-transparent hover:bg-fog/60'
                    }`}
                  >
                    <span className="flex items-start gap-5 py-6">
                      <span
                        className={`mt-1 font-display text-[10.5px] font-semibold tabular-nums tracking-[0.16em] transition-colors duration-300 ${
                          isOpen ? 'text-accent-deep' : 'text-deep/60'
                        }`}
                      >
                        {pad(index + 1)}
                      </span>
                      <span
                        className={`font-display text-[clamp(1.05rem,1.45vw,1.28rem)] font-semibold leading-snug tracking-[-0.01em] transition-colors duration-300 ${
                          isOpen ? 'text-deep' : 'text-deep/80 group-hover:text-deep'
                        }`}
                      >
                        {item.question}
                      </span>
                    </span>
                    <Plus
                      className={`mt-7 size-4 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-45 text-accent-deep' : 'text-deep/50 group-hover:text-deep'
                      }`}
                    />
                  </button>

                  <div
                    id={`faq-panel-${index}`}
                    aria-hidden={isOpen ? undefined : 'true'}
                    className="vx-faq-panel grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <p
                        className={`max-w-[62ch] pb-6 pl-[61px] pr-8 text-[15px] leading-relaxed text-muted transition-opacity duration-500 sm:pl-[65px] ${
                          isOpen ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>

        <Reveal className="relative mt-[clamp(56px,7vw,96px)] overflow-hidden rounded-card bg-deep text-white">
          <span className="vx-aurora" aria-hidden="true" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(70%_90%_at_80%_0%,#000_5%,transparent_75%)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 size-[340px] rounded-full border border-white/10"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 right-16 size-[280px] rounded-full border border-white/[0.06]"
          />

          <div
            onPointerMove={trackSpotlight}
            className="vx-spot-host relative grid gap-10 px-6 py-11 sm:px-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-end lg:gap-16 lg:px-16 lg:py-16"
          >
            <span className="vx-card-spot" aria-hidden="true" />
            <div className="relative z-10">
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">Next step</p>
              <h2 className="mt-4 max-w-[15ch] font-display text-[clamp(2rem,4.2vw,3.4rem)] font-bold leading-[0.94] tracking-[-0.04em] text-balance">
                Not sure which discipline you need?
              </h2>
            </div>

            <div className="relative z-10 lg:pb-1">
              <p className="max-w-[42ch] text-[15px] leading-relaxed text-white/65">
                Describe the problem in a few sentences — we will tell you plainly where it belongs.
              </p>

              <div className="mt-6">
                <p className="font-display text-[9px] font-semibold uppercase tracking-[0.2em] text-white/45">
                  A useful first message has
                </p>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {['The problem', 'The constraint', 'The deadline'].map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11.5px] text-white/55"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link to="/contact" className="m-btn">
                  <span className="m-btn__label">Start a conversation</span>
                </Link>
                <a href="mailto:hello@verendal.com" className="m-link text-white">
                  <span className="m-link__label">hello@verendal.com</span>
                  <ArrowRight className="m-link__arrow" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
