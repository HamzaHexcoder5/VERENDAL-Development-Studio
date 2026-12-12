import { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';
import { ArrowRight, Plus } from './Icons.jsx';

const pad = (value) => String(value).padStart(2, '0');

export default function ServiceFaq({ items, eyebrow = 'Questions', title = 'Fair questions.', lead }) {
  const [open, setOpen] = useState(0);

  return (
    <section id="service-faq" className="relative scroll-mt-24 overflow-hidden bg-white text-deep" aria-labelledby="service-faq-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(42%_38%_at_0%_100%,rgba(12,114,245,0.06),transparent_72%)]"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-5 py-[clamp(76px,9vw,124px)] sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.74fr)_minmax(0,1.26fr)] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-deep">{eyebrow}</p>
            <h2
              id="service-faq-title"
              className="mt-4 max-w-[13ch] font-display text-[clamp(2.1rem,3.9vw,3.5rem)] font-bold leading-[0.94] tracking-[-0.04em] text-balance"
            >
              {title}
            </h2>
            <p className="mt-5 max-w-[34ch] text-[15px] leading-relaxed text-muted">
              {lead ?? 'The questions that come up before a first engagement, answered plainly.'}
            </p>
            <p className="mt-5 flex items-center gap-2 font-display text-[9.5px] font-semibold uppercase tracking-[0.2em] text-deep/55">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              {pad(items.length)} questions · Answered plainly
            </p>
            <Link
              to="/contact"
              className="group mt-7 inline-flex items-center gap-2 text-[14px] font-semibold text-deep"
            >
              <span className="border-b border-current pb-1 opacity-80">Ask something else</span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <Reveal delay={80} className="border-t border-line">
            {items.map((item, index) => {
              const isOpen = open === index;

              return (
                <div key={item.question ?? index} className="relative border-b border-line">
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
                    aria-controls={`service-faq-panel-${index}`}
                    className={`group flex w-full cursor-pointer items-start justify-between gap-6 px-4 text-left transition-colors duration-300 sm:px-5 ${
                      isOpen ? 'bg-fog/80' : 'bg-transparent hover:bg-fog/60'
                    }`}
                  >
                    <span className="flex items-start gap-5 py-6">
                      <span
                        className={`mt-1 font-display text-[10.5px] font-semibold tabular-nums tracking-[0.16em] transition-colors duration-300 ${
                          isOpen ? 'text-accent-deep' : 'text-deep/55'
                        }`}
                      >
                        {pad(index + 1)}
                      </span>
                      <span
                        className={`max-w-[52ch] font-display text-[clamp(1.05rem,1.45vw,1.28rem)] font-semibold leading-snug tracking-[-0.01em] transition-colors duration-300 ${
                          isOpen ? 'text-deep' : 'text-deep/80 group-hover:text-deep'
                        }`}
                      >
                        {item.question}
                      </span>
                    </span>
                    <Plus
                      className={`mt-7 size-4 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-45 text-accent-deep' : 'text-deep/45 group-hover:text-deep'
                      }`}
                    />
                  </button>

                  <div
                    id={`service-faq-panel-${index}`}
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
      </div>
    </section>
  );
}
