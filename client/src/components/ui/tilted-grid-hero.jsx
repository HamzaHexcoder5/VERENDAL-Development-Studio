import * as React from "react";
import { cn } from "../../lib/utils.js";

const SLICES = 1;
const CAMERA = 1.6;
const DEFAULT_MAX_WIDTH = 55;

function arc(bend) {
  return (CAMERA - 1 + Math.cos(bend)) / (2 * CAMERA * Math.sin(bend));
}

function measure(width, height, tile, aspect, gap, bend, maxWidth) {
  const h = Math.min(
    (tile / 100) * height,
    ((maxWidth / 100) * width) / aspect,
  );
  const radius = width * arc(bend);

  if (!(h > 0) || !(radius > 0)) {
    return { columns: 2, sweep: 0, unit: 0, limit: 0 };
  }

  const deg = (rad) => (rad * 180) / Math.PI;
  const unit = deg(h / radius);
  const pitch = (aspect + gap / 100) * unit;
  const limit = deg(bend) + (aspect * unit) / 2;
  const columns = Math.min(60, Math.max(2, Math.ceil((2 * limit) / pitch)));
  const round = (n) => +n.toFixed(4);
  const sweep = round((columns * pitch) / 2);

  return {
    columns,
    sweep,
    unit: round(unit),
    limit: round(Math.min(sweep, limit)),
  };
}

export function TiltedGridHero({
  images,
  speed = 4,
  tileHeight = 26,
  aspectRatio = 16 / 9,
  gap = 6,
  axis = 56,
  curve = 80,
  fade = 12,
  maxWidth = DEFAULT_MAX_WIDTH,
  children,
  className,
  ...props
}) {
  const ref = React.useRef(null);
  const tileRefs = React.useRef([]);
  const bend = (Math.min(85, Math.max(5, curve)) * Math.PI) / 180;
  const [layout, setLayout] = React.useState(null);
  const [shown, setShown] = React.useState({});
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const next = measure(width, height, tileHeight, aspectRatio, gap, bend, maxWidth);
      setLayout((prev) =>
        prev?.columns === next.columns &&
        prev.sweep === next.sweep &&
        prev.unit === next.unit
          ? prev
          : next,
      );
    });

    ro.observe(el);
    return () => ro.disconnect();
  }, [tileHeight, aspectRatio, gap, bend, maxWidth]);

  React.useEffect(() => {
    images.forEach(({ src }) => {
      if (!src) return;
      const preload = new Image();
      preload.src = src;
    });
  }, [images]);

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const geometry = React.useMemo(() => {
    const base = layout ?? measure(1200, 560, tileHeight, aspectRatio, gap, bend, maxWidth);
    const radius = `${+(100 * arc(bend)).toFixed(3)}cqw`;
    const turn = (deg) =>
      `translateZ(${radius}) rotateY(${+deg.toFixed(4)}deg) translateZ(-${radius})`;
    return { ...base, radius, turn };
  }, [layout, tileHeight, aspectRatio, gap, bend, maxWidth]);

  const paint = React.useCallback(
    (elapsed, updateLaps, lastLaps) => {
      const { columns, sweep, turn } = geometry;
      const duration = Math.max(0.5, columns * speed);

      for (let t = 0; t < columns; t += 1) {
        const node = tileRefs.current[t];
        if (!node) continue;

        const cycles = (elapsed + t * speed) / duration;
        const progress = cycles % 1;
        const angle = -sweep + progress * 2 * sweep;
        const edgeFade = 0.05;
        const opacity = Math.min(1, progress / edgeFade, (1 - progress) / edgeFade);

        node.style.transform = turn(angle);
        node.style.opacity = opacity.toFixed(3);
        node.style.visibility = "visible";

        if (updateLaps && lastLaps) {
          const lap = Math.floor(cycles);
          if (lastLaps[t] !== lap) {
            lastLaps[t] = lap;
            const first = columns - 1 - t;
            setShown((prev) => {
              const next = lap * columns + first;
              return prev[t] === next ? prev : { ...prev, [t]: next };
            });
          }
        }
      }
    },
    [geometry, speed],
  );

  React.useLayoutEffect(() => {
    paint(0, false, null);
  }, [paint]);

  React.useEffect(() => {
    if (reduced) return undefined;

    const el = ref.current;
    if (!el) return undefined;

    let raf = 0;
    let visible = true;
    let elapsed = 0;
    let last = performance.now();
    const lastLaps = {};

    const tick = (now) => {
      raf = 0;
      if (!visible) return;
      elapsed += Math.min(0.08, (now - last) / 1000);
      last = now;
      paint(elapsed, true, lastLaps);
      raf = requestAnimationFrame(tick);
    };

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([entry]) => {
            const next = entry.isIntersecting;
            if (next === visible) return;
            visible = next;
            if (visible) {
              last = performance.now();
              raf = requestAnimationFrame(tick);
            } else {
              cancelAnimationFrame(raf);
              raf = 0;
            }
          })
        : null;

    io?.observe(el);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
    };
  }, [geometry, speed, reduced, paint]);

  const u = (n) =>
    `calc(${+n.toFixed(4)} * min(${tileHeight}cqh, ${+(
      maxWidth / aspectRatio
    ).toFixed(4)}cqw))`;

  const { columns } = geometry;
  const share = aspectRatio / SLICES;

  return (
    <div
      ref={ref}
      className={cn("relative overflow-hidden", className)}
      {...props}
      style={{ containerType: "size", ...props.style }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: layout ? 1 : 0,
          perspective: `${+(100 * arc(bend) * CAMERA).toFixed(3)}cqw`,
          perspectiveOrigin: `50% ${axis}%`,
        }}
      >
        {Array.from({ length: columns }, (_, t) => {
          const first = columns - 1 - t;
          const img = images[(shown[t] ?? first) % Math.max(images.length, 1)];

          return (
            <div
              key={t}
              ref={(node) => {
                tileRefs.current[t] = node;
              }}
              className="absolute will-change-transform"
              style={{
                left: `calc(50% - ${u(aspectRatio / 2)})`,
                top: `calc(${axis}% - ${u(0.5)})`,
                width: u(aspectRatio),
                height: u(1),
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
              }}
            >
              {Array.from({ length: SLICES }, (_, k) => (
                <div
                  key={k}
                  className={cn(
                    "absolute top-0 overflow-hidden bg-panel",
                    k === 0 && "rounded-l-[18px]",
                    k === SLICES - 1 && "rounded-r-[18px]",
                  )}
                  style={{
                    left: u((aspectRatio - share) / 2),
                    width:
                      k === SLICES - 1 ? u(share) : `calc(${u(share)} + 1px)`,
                    height: u(1),
                    transform: geometry.turn(
                      (aspectRatio / 2 - (k + 0.5) * share) * geometry.unit,
                    ),
                  }}
                >
                  {img?.src ? (
                    <img
                      src={img.src}
                      alt=""
                      draggable={false}
                      loading="eager"
                      decoding="async"
                      className="absolute top-0 max-w-none object-cover"
                      style={{
                        left: u(-k * share),
                        width: `calc(${u(aspectRatio)} + 1px)`,
                        height: u(1),
                      }}
                    />
                  ) : null}

                  <span
                    className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(135deg,rgba(0,13,29,0.34),rgba(12,114,245,0.05)_50%,rgba(0,13,29,0.3))]"
                    aria-hidden="true"
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-1/3 bg-gradient-to-t from-deep/55 to-transparent" aria-hidden="true" />

                  <span className="vx-grain pointer-events-none absolute inset-0 z-[3]" aria-hidden="true" />

                  {img?.label ? (
                    <span className="pointer-events-none absolute inset-0 z-10">
                      <span className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-deep/65 to-transparent" />
                      <span className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-deep/70 px-2.5 py-1.5 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.85)] backdrop-blur-md">
                        <span className="font-display text-[8px] font-semibold tabular-nums tracking-[0.12em] text-accent">
                          {img.index}
                        </span>
                        <span className="font-display text-[11.5px] font-semibold tracking-[-0.01em] text-white sm:text-[13px]">
                          {img.label}
                        </span>
                      </span>
                    </span>
                  ) : null}

                  <span className="pointer-events-none absolute inset-x-6 bottom-0 z-10 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" aria-hidden="true" />
                  <span className="pointer-events-none absolute inset-0 z-10 rounded-[18px] ring-1 ring-inset ring-white/15" aria-hidden="true" />
                </div>
              ))}
            </div>
          );
        })}
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          backgroundImage: `linear-gradient(to right, var(--color-deep) 0%, transparent ${fade}%, transparent ${100 - fade}%, var(--color-deep) 100%)`,
        }}
      />

      {children}
    </div>
  );
}

export default TiltedGridHero;
