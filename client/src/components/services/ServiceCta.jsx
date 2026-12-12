import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';
import { ArrowRight } from './Icons.jsx';
import { trackSpotlight } from '../../lib/spotlight.js';

export default function ServiceCta({ title, text }) {
  return (
    <section id="contact-cta" className="scroll-mt-24 bg-white text-deep">
      <div className="mx-auto w-full max-w-[1320px] px-5 pb-[clamp(72px,9vw,120px)] sm:px-8 lg:px-10">
        <Reveal className="relative overflow-hidden rounded-card bg-deep text-white">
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
            className="vx-orbit pointer-events-none absolute -bottom-40 right-16 size-[280px] rounded-full border border-dashed border-white/[0.08]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-8 left-8 hidden select-none font-display text-[10rem] font-bold leading-none tracking-[-0.06em] text-white/[0.025] lg:block"
          >
            VX
          </span>

          <div
            onPointerMove={trackSpotlight}
            className="vx-spot-host relative grid gap-10 px-6 py-11 sm:px-10 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:items-end lg:gap-16 lg:px-16 lg:py-16"
          >
            <span className="vx-card-spot" aria-hidden="true" />

            <div className="relative z-10">
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">Next step</p>
              <h2 className="mt-4 max-w-[15ch] font-display text-[clamp(2.2rem,4.6vw,3.8rem)] font-bold leading-[0.94] tracking-[-0.04em] text-balance">
                {title}
                <span className="text-accent">.</span>
              </h2>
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

            <div className="relative z-10 lg:pb-1">
              <p className="max-w-[44ch] text-[15px] leading-relaxed text-white/65">{text}</p>

              <div className="mt-6">
                <p className="font-display text-[9px] font-semibold uppercase tracking-[0.2em] text-white/45">
                  A useful first message has
                </p>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {['The problem', 'The constraint', 'The deadline'].map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11.5px] text-white/60"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 flex items-center gap-2.5 border-t border-white/10 pt-4 font-display text-[9px] font-semibold uppercase tracking-[0.2em] text-white/40">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(12,114,245,0.9)]" />
                Scoped reply, direct contact
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
