/* Orbit Rotation — the sector map of concentric dotted orbits, re-tokenised
   for this site.

   The catalog component lays brand icons out on concentric dotted orbits around
   a centre mark, each ring spinning on its own clock. Three things changed to
   carry *labelled* sector chips instead of bare logos:

   1. Orbit sizes are now percentages of the square container rather than rem,
      so the whole system scales with the map box and a chip can never be
      pushed past its edge.
   2. **Every chip rides one circle.** All six sit on the middle ring at exact
      60° intervals, numbered clockwise from the top (01 Retail at twelve
      o'clock, 04 Media at six), so the ring reads as one deliberate sequence
      instead of two crowded rings fighting each other. The inner and outer
      rings stay purely decorative — one tight dashed circle around the centre
      mark, one wide dashed frame — which leaves the chip circle as the only
      line with anything on it. The middle ring's diameter is tuned so the
      60° chord between chip centres stays wider than the widest chip
      ("02 Health") at the caller's 340px box floor as well as at the full
      440px desktop box, so neighbours never touch while the ring turns.
   3. Each chip rides its own arc element, and that arc carries **one**
      animation performing the trip around the ring *and* the counter-rotation
      that keeps the chip upright, in a single transform chain. The original
      built this from two animations — the ring spun and each chip spun back —
      which only stays upright while both timelines agree. Browsers rebuild
      composited layers during scroll, and a chip whose layer came back a frame
      out of phase with its ring stayed tilted for good: "06 SaaS" and "01
      Retail" would come back crooked after scrolling down and up again. One
      animation on one element cannot drift against itself, so the labels are
      upright by construction.
   4. The arc's base transform repeats the first keyframe, so with
      `prefers-reduced-motion` every chip parks at its own angle instead of
      collapsing onto the centre mark.

   The chip ring shares its duration with the arcs, so a dot on the line and
   the chip riding it turn as one rigid system. The two decorative rings run on
       their own clock in reverse so the assembly still reads as layered orbits.

   The ring diameters are tuned against the chip's fixed pixel width: the
   middle ring sits far enough out that the chip's inner edge clears the
   centre mark, and far enough in that its outer edge stays inside the wide
   frame ring — checked at the caller's 340px box floor as well as at the full
   440px desktop box. */

import { cn } from '../../lib/utils';

const pad = (value) => String(value).padStart(2, '0');

export function OrbitRotation({
  items = [],
  center = null,
  ringDiameters = [34, 68, 100],
  duration = 48,
  outerDuration = 82,
  className,
  ...props
}) {
  // The middle ring is the chip circle; the rings either side of it are
  // decoration only.
  const chipRingIndex = Math.min(1, ringDiameters.length - 1);
  const count = Math.max(items.length, 1);

  return (
    <div className={cn('relative aspect-square w-full', className)} {...props}>
      {/* Decorative rings turn on their own clock in reverse; the chip circle
          shares the arcs' duration so a dot on the line and the chip riding
          it move as one rigid system. */}
      {ringDiameters.map((diameter, ringIndex) => {
        const isChipRing = ringIndex === chipRingIndex;
        const ringDuration = isChipRing ? duration : outerDuration;

        return (
          <div
            key={diameter}
            aria-hidden="true"
            className={cn(
              'vx-orbit-ring absolute left-1/2 top-1/2 rounded-full border-2',
              isChipRing
                ? 'border-dotted border-white/[0.16]'
                : 'border-dashed border-white/[0.09]',
            )}
            style={{
              width: `${diameter}%`,
              height: `${diameter}%`,
              marginLeft: `-${diameter / 2}%`,
              marginTop: `-${diameter / 2}%`,
              '--vx-orbit-dur': `${ringDuration}s`,
              animationDirection: isChipRing ? 'normal' : 'reverse',
              animationDuration: `${ringDuration}s`,
            }}
          />
        );
      })}

      {/* One arc per chip, every arc on the same circle at an exact
          1/n of a turn: 01 Retail parks at twelve o'clock and the numbering
          then runs clockwise around the ring. The arc fills the map square and
          centres the chip, so `--vx-r` can be stated as a percentage of the
          box — the radius the chip rides — while the single keyframe chain
          both moves it and cancels its own tilt. */}
      {items.map((item, itemIndex) => {
        const diameter = ringDiameters[chipRingIndex];
        const angle = (itemIndex * 360) / count;
        const radius = -(diameter / 2);

        return (
          <div
            key={item.label ?? itemIndex}
            className="vx-orbit-arc absolute inset-0 flex items-center justify-center"
            style={{
              '--vx-a': `${angle}deg`,
              '--vx-r': `${radius}%`,
              '--vx-orbit-dur': `${duration}s`,
            }}
          >
            <div className="vx-orbit-chip whitespace-nowrap">
              {item.render ? (
                item.render()
              ) : (
                <span className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/12 bg-deep/95 px-2 py-[5px] shadow-[0_12px_28px_-18px_rgba(0,0,0,0.95)]">
                  {item.icon ? <item.icon className="size-[11px] text-accent" /> : null}
                  <span className="font-display text-[9.5px] font-semibold tabular-nums tracking-[0.1em] text-accent">
                    {item.num ?? pad(itemIndex + 1)}
                  </span>
                  <span className="font-display text-[10px] font-semibold uppercase tracking-[0.06em] text-white/85">
                    {item.label}
                  </span>
                </span>
              )}
            </div>
          </div>
        );
      })}

      {/* The centre mark, dead-centre and clear of every ring. The wrapper is
          full-bleed so a child sized in % resolves against the whole map. */}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        {center}
      </div>
    </div>
  );
}

export default OrbitRotation;
