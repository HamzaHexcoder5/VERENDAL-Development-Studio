/* Industries sectors — the six sectors as a node-based workflow diagram on the
   brand's deep navy.

   One uniform substrate: a single restrained glow and a single white dot grid
   laid across the whole section, so there is no panel edge behind the diagram.

   Nothing but the diagram: one Verendal trigger at the top, six sector cards in
   a row below it, six measured blue connections and a ruled rail the row stands
   on. Every card is identical and nothing ever moves between them — there is no
   focus cycle, no hover state and nothing waits for a click. The only motion is
   a slow drift travelling along the connections and the source beacon
   breathing. The row sits low in the canvas so the section closes tightly under
   the rail instead of leaving a band of empty space. A vertical spine carries
   the same content on mobile. */

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Reveal from '../services/Reveal.jsx';
import { SECTOR_ICONS } from './SectorIcons.jsx';

const pad = (value) => String(value).padStart(2, '0');

// Short labels keep every card on a single line at any desktop width; the full
// name lives on the mobile spine.
const SHORT = ['Retail', 'Health', 'Public', 'Media', 'Travel', 'SaaS'];

const CANVAS_H = 380;
const NODE_H = 88;
const NODE_GAP = 16;
const SRC_W = 196;
const SRC_H = 64;
const PAD = 24;
// The row stands low: only this much canvas is left under the cards, with the
// rail 16px below them. Together with the section's short bottom padding this
// is what keeps the empty band under the diagram small.
const ROW_BOTTOM = 28;
const RAIL_GAP = 16;

function useMedia(query) {
  const [matches, setMatches] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches,
  );

  useEffect(() => {
    const media = window.matchMedia(query);
    const sync = () => setMatches(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, [query]);

  return matches;
}

/* One sector card. In the canvas it is absolutely positioned by the measured
   layout; below 1024px the same markup simply flows in a column. It is a plain
   element — not a control, and not a state that changes over time.

   The card reads as a small instrument panel: a lit hairline across the top
   edge, a numbered header row closed by a short rule on the right, then the
   sector's icon tile and name on one line. A faint gradient lifts the surface
   toward the top so it never looks like a flat dark rectangle. */
function SectorCard({ index, label, layout }) {
  const Icon = SECTOR_ICONS[index % SECTOR_ICONS.length];
  const style = layout
    ? { left: layout.x, top: layout.y, width: layout.w, height: layout.h }
    : undefined;

  return (
    <div
      style={style}
      className="vx-node group relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0A1826] shadow-[0_24px_50px_-38px_rgba(0,0,0,0.9)] lg:absolute lg:w-auto"
    >
      {/* Lit top edge — the light source the panel is carved from. */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.30)_30%,rgba(255,255,255,0.30)_70%,transparent)]"
      />
      {/* The surface gradient: brightest just under the lit edge, gone by the
          bottom, so the panel has depth instead of one flat fill. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.012)_46%,transparent)]"
      />

      {/* Desktop port: the connection arrives at the centre of the top edge, so
          the dot lives there instead of on the left border. */}
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-0 hidden size-[11px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#0b1a2b] bg-white/40 lg:block"
      />

      {/* Header row: the number, then a short rule closing the line. */}
      <span className="relative flex items-center justify-between px-4 pt-3.5">
        <span className="font-display text-[10px] font-semibold tabular-nums tracking-[0.2em] text-white/45 transition-colors duration-500 group-hover:text-accent">
          {pad(index + 1)}
        </span>
        <span aria-hidden="true" className="h-px w-6 bg-white/15" />
      </span>

      {/* Body row: icon tile and name. On hover the type stays perfectly sharp
          and simply turns brand blue — number, name and icon together. Nothing
          fades, nothing blurs, the panel never moves. */}
      <span className="relative flex items-center gap-3 px-4 pb-3.5 pt-2.5">
        <span className="grid size-[38px] shrink-0 place-items-center rounded-[11px] border border-white/[0.08] bg-white/[0.05] text-white/65 transition-colors duration-500 group-hover:border-accent/40 group-hover:bg-accent/10 group-hover:text-accent">
          <Icon className="size-[18px]" />
        </span>
        <span className="min-w-0 truncate font-display text-[15px] font-bold tracking-[-0.025em] text-white transition-colors duration-500 group-hover:text-accent">
          {label}
        </span>
      </span>
    </div>
  );
}

export default function IndustriesSectors({ items = [], title = 'Six sectors', lead = '' }) {
  const count = items.length;
  const desktop = useMedia('(min-width: 1024px)');

  const canvasRef = useRef(null);
  const [box, setBox] = useState({ w: 0, h: 0 });

  /* Measure the canvas so the connections follow the real card ports. */
  useLayoutEffect(() => {
    if (!desktop) return undefined;
    const node = canvasRef.current;
    if (!node) return undefined;

    const measure = () => setBox({ w: node.clientWidth, h: node.clientHeight });
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [desktop]);

  const layout = useMemo(() => {
    /* Only the desktop canvas is measured. Without this guard a desktop →
       mobile resize would keep the stale offsets and push the stacked cards
       out of place. */
    if (!desktop) return null;
    const { w, h } = box;
    if (!w || !h || !count) return null;

    const rowW = w - PAD * 2;
    const nodeW = (rowW - NODE_GAP * (count - 1)) / count;
    const srcCx = w / 2;
    const srcTop = PAD;
    const srcBottom = PAD + SRC_H;
    const rowTop = h - ROW_BOTTOM - NODE_H;
    const railY = rowTop + NODE_H + RAIL_GAP;
    const dy = Math.max(40, (rowTop - srcBottom) * 0.5);

    const rows = items.map((item, index) => {
      const x = PAD + index * (nodeW + NODE_GAP);
      const cx = x + nodeW / 2;
      return {
        item,
        index,
        x,
        cx,
        y: rowTop,
        w: nodeW,
        h: NODE_H,
        path: `M ${srcCx} ${srcBottom} C ${srcCx} ${srcBottom + dy}, ${cx} ${rowTop - dy}, ${cx} ${rowTop}`,
      };
    });

    return { srcCx, srcTop, srcBottom, rowTop, railY, rows, nodeW };
  }, [desktop, box, items, count]);

  return (
    <section
      id="sectors"
      className="relative scroll-mt-20 overflow-hidden bg-deep pb-[clamp(40px,3.5vw,52px)] pt-[clamp(48px,5vw,68px)] text-white"
      aria-labelledby="sectors-title"
    >
      {/* One substrate for the whole section: a single restrained glow and a
          single white dot grid. Both reach zero well before the bottom edge, so
          the navy runs straight into the next section without a seam. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(68%_46%_at_50%_-14%,rgba(12,114,245,0.16),transparent_72%),radial-gradient(40%_28%_at_50%_-6%,rgba(255,255,255,0.05),transparent_76%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.075)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(84%_78%_at_50%_44%,#000_26%,transparent_70%)]"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {/* The heading mirrors the "The standard" header on the same page,
            structurally identical: a plain eyebrow, then the title on the left
            against the lead and the count-and-phrase meta on the right —
            "06 sectors / One engineering standard" standing where the standard
            has "06 commitments / In every engagement". No rules, no meter: the
            copy carries the block, exactly as it does there. */}
        <Reveal className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.74fr)] lg:items-end lg:gap-16">
          <div>
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
              The sectors
            </p>
            <h2
              id="sectors-title"
              className="mt-4 max-w-[18ch] font-display text-[clamp(2.1rem,4vw,3.5rem)] font-bold leading-[0.94] tracking-[-0.04em] text-balance text-white"
            >
              {title}
              <span className="text-accent">.</span>
            </h2>
          </div>
          <div className="lg:pb-2">
            <p className="max-w-[42ch] text-[15.5px] leading-relaxed text-white/60">{lead}</p>
            <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-display text-[9.5px] font-semibold uppercase tracking-[0.2em] text-white/55">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              {pad(count)} sectors
              <span aria-hidden="true" className="size-1 rotate-45 border border-white/25" />
              One engineering standard
            </p>
          </div>
        </Reveal>

        <Reveal delay={90} className="mt-9 lg:mt-12">
          {desktop ? (
            <div
              ref={canvasRef}
              className="relative min-w-0"
              style={{ height: CANVAS_H }}
              role="group"
              aria-label="Sector workflow diagram"
            >
              {layout && (
                <>
                  <svg
                    className="pointer-events-none absolute inset-0"
                    width={box.w}
                    height={box.h}
                    aria-hidden="true"
                  >
                    {/* One identical connection per card, each carrying the same
                        slow drift. No edge is ever brighter than another. */}
                    {layout.rows.map((row) => (
                      <path key={`edge-${row.index}`} d={row.path} className="vx-edge" />
                    ))}
                    {layout.rows.map((row) => (
                      <path
                        key={`drift-${row.index}`}
                        d={row.path}
                        className="vx-edge-drift"
                        style={{ animationDelay: `${row.index * -0.6}s` }}
                      />
                    ))}

                    {/* The source port, with a beacon that keeps breathing so
                        the origin reads as live without any interaction. */}
                    <circle cx={layout.srcCx} cy={layout.srcBottom} r="4" fill="#0c72f5" />
                    <circle
                      cx={layout.srcCx}
                      cy={layout.srcBottom}
                      r="4"
                      fill="none"
                      stroke="rgba(12,114,245,0.7)"
                      strokeWidth="1.5"
                      className="vx-node-pulse"
                      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                    />

                    {/* The rail the row stands on, ticked under every card. */}
                    <line
                      x1={PAD}
                      y1={layout.railY}
                      x2={box.w - PAD}
                      y2={layout.railY}
                      stroke="rgba(255,255,255,0.13)"
                    />
                    {layout.rows.map((row) => (
                      <line
                        key={`tick-${row.index}`}
                        x1={row.cx}
                        y1={layout.railY}
                        x2={row.cx}
                        y2={layout.railY + 5}
                        stroke="rgba(255,255,255,0.22)"
                        strokeWidth="1"
                      />
                    ))}
                  </svg>

                  <div
                    className="absolute flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0A1826] px-3.5 shadow-[0_28px_56px_-40px_rgba(0,0,0,0.95)]"
                    style={{
                      left: layout.srcCx - SRC_W / 2,
                      top: layout.srcTop,
                      width: SRC_W,
                      height: SRC_H,
                    }}
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.06]">
                      <img
                        src="/assets/verendal-symbol-for-dark-bg.svg"
                        alt=""
                        className="size-[18px]"
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <span className="min-w-0 leading-tight">
                      <span className="block truncate font-display text-[13.5px] font-bold text-white">
                        Verendal
                      </span>
                      <span className="block truncate font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/40">
                        Industries
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-[6px] left-1/2 size-[12px] -translate-x-1/2 rounded-full border-2 border-[#0A1826] bg-accent shadow-[0_0_12px_rgba(12,114,245,0.7)]"
                    />
                  </div>

                  {layout.rows.map((row) => (
                    <SectorCard
                      key={row.item.name}
                      index={row.index}
                      label={SHORT[row.index] ?? row.item.name}
                      layout={{ x: row.x, y: row.y, w: row.w, h: row.h }}
                    />
                  ))}
                </>
              )}
            </div>
          ) : (
            <div className="relative min-w-0 px-1 py-2">
              <div className="vx-spine relative space-y-3">
                <div className="vx-spine-source relative z-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0A1826] px-3.5 py-3 shadow-[0_24px_50px_-38px_rgba(0,0,0,0.9)]">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.06]">
                    <img
                      src="/assets/verendal-symbol-for-dark-bg.svg"
                      alt=""
                      className="size-[18px]"
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span className="min-w-0 leading-tight">
                    <span className="block truncate font-display text-[13.5px] font-bold text-white">
                      Verendal
                    </span>
                    <span className="block truncate font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/40">
                      Industries
                    </span>
                  </span>
                </div>

                <ol className="relative z-10 space-y-3">
                  {items.map((item, index) => (
                    <li key={item.name}>
                      <SectorCard index={index} label={item.name} />
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
