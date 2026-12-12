import { useEffect, useState } from 'react';

// Tool ticker: the stack for one discipline, moving slowly, paused on hover.
// Two identical halves make the loop seamless. When the visitor asks for
// reduced motion the strip becomes a simple wrapped list instead of a still
// frame full of repeated names.
export default function ToolMarquee({ items, reverse = false }) {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  if (reduced) {
    return (
      <div className="mx-auto w-full max-w-[1320px] px-5 py-5 sm:px-8 lg:px-10">
        <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 whitespace-nowrap border-l border-line pl-5 font-display text-[clamp(1.05rem,1.7vw,1.45rem)] font-semibold tracking-[-0.02em] text-deep/75"
            >
              <span className="size-1.5 shrink-0 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
        <p className="visually-hidden">Tools: {items.join(', ')}.</p>
      </div>
    );
  }

  const half = [...items, ...items, ...items];

  return (
    <div className="vx-marquee relative overflow-hidden">
      <div data-reverse={reverse ? 'true' : 'false'} className="vx-marquee__track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0" aria-hidden="true">
            {half.map((item, index) => (
              <li
                key={`${copy}-${index}`}
                className="flex items-center gap-3.5 whitespace-nowrap border-r border-line px-7 py-5 font-display text-[clamp(1.1rem,1.8vw,1.55rem)] font-semibold tracking-[-0.02em] text-deep/75"
              >
                <span className="size-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
      <p className="visually-hidden">Tools: {items.join(', ')}.</p>
    </div>
  );
}
