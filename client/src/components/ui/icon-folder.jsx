import * as React from "react";

/* ------------------------------------------------------------------ */
/*  Icon Folder — a glass folder with the discipline's tools fanned     */
/*  out of it. Pops in when it scrolls into view; hover / tap / Enter   */
/*  spreads the icons wider. The folder tab is drawn to the real card   */
/*  width so the pocket never drifts at small sizes.                    */
/* ------------------------------------------------------------------ */

const THEMES = {
  dark: {
    chipBg: "rgba(36,36,36,.7)",
    chipBorder: "#282828",
    chipInk: "#9f9f9f",
    back: "linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,.008) 60%)",
    backEdge: "rgba(255,255,255,.07)",
    front: "linear-gradient(160deg,rgba(255,255,255,.1),rgba(255,255,255,.015) 55%),rgba(10,16,26,.66)",
    frontEdge: ["rgba(255,255,255,.38)", "rgba(255,255,255,.1)", "rgba(255,255,255,0)"],
    glow: "rgba(12,114,245,.2)",
    pillBg: "rgba(0,0,0,.55)",
    pillBorder: "rgba(255,255,255,.08)",
    tileRing: "rgba(255,255,255,.14)",
    tileShadow: "rgba(0,0,0,.55)",
    focus: "rgba(255,255,255,.4)",
  },
  light: {
    chipBg: "rgba(255,255,255,.7)",
    chipBorder: "#e2e2e2",
    chipInk: "#6b6b6b",
    back: "linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.015) 60%)",
    backEdge: "rgba(0,0,0,.08)",
    front: "linear-gradient(160deg,rgba(255,255,255,.95),rgba(255,255,255,.55) 55%),rgba(240,240,238,.7)",
    frontEdge: ["rgba(255,255,255,1)", "rgba(0,0,0,.06)", "rgba(0,0,0,.04)"],
    glow: "rgba(60,44,255,.10)",
    pillBg: "rgba(255,255,255,.8)",
    pillBorder: "rgba(0,0,0,.08)",
    tileRing: "rgba(0,0,0,.08)",
    tileShadow: "rgba(0,0,0,.18)",
    focus: "rgba(0,0,0,.35)",
  },
};

/* Folder outlines: the front pocket carries its tab on the left, the back
   plate on the right, so the two silhouettes read as one object. */
const pathL = (w, h, r, d, tw, s) =>
  `M0 ${r}A${r} ${r} 0 0 1 ${r} 0L${tw} 0C${tw + s * 0.55} 0 ${tw + s * 0.45} ${d} ${tw + s} ${d}L${w - r} ${d}A${r} ${r} 0 0 1 ${w} ${d + r}L${w} ${h - r}A${r} ${r} 0 0 1 ${w - r} ${h}L${r} ${h}A${r} ${r} 0 0 1 0 ${h - r}Z`;

const pathR = (w, h, r, d, tw, s) => {
  const x = w - tw;
  return `M0 ${d + r}A${r} ${r} 0 0 1 ${r} ${d}L${x - s} ${d}C${x - s * 0.45} ${d} ${x - s * 0.55} 0 ${x} 0L${w - r} 0A${r} ${r} 0 0 1 ${w} ${r}L${w} ${h - r}A${r} ${r} 0 0 1 ${w - r} ${h}L${r} ${h}A${r} ${r} 0 0 1 0 ${h - r}Z`;
};

const reducedQuery = "(prefers-reduced-motion: reduce)";
const compactQuery = "(max-width: 639px)";

function useMedia(query) {
  const [matches, setMatches] = React.useState(false);

  React.useEffect(() => {
    const media = window.matchMedia(query);
    const sync = () => setMatches(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [query]);

  return matches;
}

function Tile({ icon, ring, shadow }) {
  return (
    <div
      className="grid h-full w-full place-items-center overflow-hidden rounded-[inherit]"
      style={{
        background: icon.src ? undefined : icon.background ?? "#2a2a2a",
        boxShadow: `0 18px 40px ${shadow}, 0 0 0 1px ${ring}`,
      }}
    >
      {icon.src ? (
        <img src={icon.src} alt="" draggable={false} className="h-full w-full object-cover" />
      ) : (
        icon.node
      )}
    </div>
  );
}

export function IconFolder({
  title = "Toolkit",
  tags = [],
  icons = [],
  theme = "dark",
  defaultOpen = false,
  spread = 70,
  showPill = true,
  className = "",
}) {
  const t = THEMES[theme];
  const compact = useMedia(compactQuery);
  const reduced = useMedia(reducedQuery);
  const gid = React.useId().replace(/:/g, "");

  const rootRef = React.useRef(null);
  const frontRef = React.useRef(null);
  const backRef = React.useRef(null);

  const [shown, setShown] = React.useState(false);
  const [open, setOpen] = React.useState(defaultOpen);
  const [hover, setHover] = React.useState(false);
  const [hi, setHi] = React.useState(null);
  const [frontD, setFrontD] = React.useState("");
  const [backD, setBackD] = React.useState("");

  React.useEffect(() => setOpen(defaultOpen), [defaultOpen]);

  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setShown(true), {
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    const front = frontRef.current;
    const back = backRef.current;
    if (!front || !back) return undefined;

    const r = compact ? 20 : 24;
    const depth = compact ? 20 : 24;
    const tab = compact ? 38 : 46;

    const sync = () => {
      const fw = front.offsetWidth;
      const fh = front.offsetHeight;
      const bw = back.offsetWidth;
      const bh = back.offsetHeight;
      if (fw && fh) setFrontD(pathL(fw, fh, r, depth, Math.round(fw * 0.42), tab));
      if (bw && bh) setBackD(pathR(bw, bh, r, depth, Math.round(bw * 0.4), tab));
    };

    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(front);
    ro.observe(back);
    return () => ro.disconnect();
  }, [compact]);

  const height = compact ? 252 : 286;
  const tile = compact ? 82 : 101;
  const tileRadius = compact ? 22 : 26;
  const frontHeight = compact ? 152 : 180;
  const iconTop = compact ? 30 : 36;
  const gap = spread * (compact ? 0.7 : 1);

  const n = icons.length;
  const rs = n > 1 ? 25 / (n - 1) : 0;
  const wide = open || hover;
  const ease = "cubic-bezier(.2,.8,.2,1)";
  const toggle = () => setOpen((value) => !value);
  const visible = shown || reduced;

  return (
    <div
      ref={rootRef}
      role="button"
      tabIndex={0}
      aria-expanded={open}
      aria-label={`${title}: ${tags.join(", ")}`}
      onClick={toggle}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggle();
        }
      }}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => {
        setHover(false);
        setHi(null);
      }}
      className={`relative isolate w-full max-w-[420px] cursor-pointer select-none outline-none [-webkit-tap-highlight-color:transparent] focus-visible:rounded-3xl focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 ${className}`}
      style={{
        height,
        letterSpacing: "-0.04em",
        outlineColor: t.focus,
        zIndex: wide ? 2 : undefined,
        opacity: visible ? 1 : 0,
        transform: visible ? (wide ? "translateY(-4px) scale(1.015)" : "none") : "translateY(34px) scale(.92)",
        transition: reduced ? "none" : `transform .9s ${ease}, opacity .6s ease`,
      }}
    >
      <div
        className="pointer-events-none absolute left-[8%] right-[8%] top-10 -z-10 h-[200px] rounded-full opacity-90 blur-[22px]"
        style={{ background: `radial-gradient(closest-side, ${t.glow}, transparent)` }}
      />

      <div
        ref={backRef}
        className="absolute inset-x-0 bottom-0 top-[14px]"
        style={{ background: t.back, clipPath: backD ? `path('${backD}')` : undefined }}
      >
        <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          <path d={backD} fill="none" stroke={t.backEdge} strokeWidth="2" />
        </svg>
      </div>

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {icons.map((icon, index) => {
          const k = index - (n - 1) / 2;
          const gapNow = wide ? gap * 1.15 : gap;
          const y = k * k * (compact ? 7 : 9) - (wide ? 4 : 0);
          const rot = k * rs * (wide ? 1.2 : 1);

          return (
            <div
              key={icon.label ?? index}
              className="absolute left-1/2 [backface-visibility:hidden]"
              style={{
                top: iconTop,
                width: tile,
                height: tile,
                marginLeft: -tile / 2,
                borderRadius: tileRadius,
                zIndex: hi === index ? 5 : undefined,
                opacity: visible ? 1 : 0,
                transform: visible
                  ? `translate3d(${k * gapNow}px, ${y}px, 0) rotate(${rot}deg)`
                  : `translate3d(${k * gap * 0.6}px, 80px, 0)`,
                transition: reduced ? "none" : `transform ${wide ? 0.6 : 0.9}s ${ease}, opacity .5s`,
                transitionDelay: reduced ? "0s" : wide ? `${index * 0.04}s` : `${0.3 + index * 0.08}s`,
              }}
            >
              <div
                className="pointer-events-auto relative h-full w-full rounded-[inherit]"
                onPointerEnter={(event) => event.pointerType === "mouse" && setHi(index)}
                onPointerLeave={() => setHi((current) => (current === index ? null : current))}
                style={{
                  transform:
                    hi === index
                      ? `translateY(-24px) rotate(${-rot}deg) scale(1.08)`
                      : hi !== null
                        ? "scale(.96)"
                        : "none",
                  filter: hi !== null && hi !== index ? "saturate(.75) brightness(.85)" : "none",
                  transition: reduced ? "none" : `transform .45s ${ease}, filter .3s ease`,
                }}
              >
                <Tile icon={icon} ring={t.tileRing} shadow={t.tileShadow} />
                {icon.label ? (
                  <span
                    className="pointer-events-none absolute bottom-full left-1/2 mb-2.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium leading-4 backdrop-blur-[8px]"
                    style={{
                      background: t.pillBg,
                      borderColor: t.pillBorder,
                      color: "#fff",
                      opacity: hi === index ? 1 : 0,
                      transform: `translateX(-50%) translateY(${hi === index ? 0 : 6}px)`,
                      transition: reduced ? "none" : `opacity .25s ease, transform .35s ${ease}`,
                    }}
                  >
                    {icon.label}
                  </span>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      <div
        ref={frontRef}
        className="absolute inset-x-0 bottom-0 overflow-hidden backdrop-blur-[18px] backdrop-saturate-150"
        style={{
          height: frontHeight,
          background: t.front,
          clipPath: frontD ? `path('${frontD}')` : undefined,
          transform: wide ? "translateY(6px)" : "none",
          transition: reduced ? "none" : `transform .6s ${ease}`,
        }}
      >
        <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id={`edge-${gid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={t.frontEdge[0]} />
              <stop offset=".35" stopColor={t.frontEdge[1]} />
              <stop offset="1" stopColor={t.frontEdge[2]} />
            </linearGradient>
          </defs>
          <path d={frontD} fill="none" stroke={`url(#edge-${gid})`} strokeWidth="2" />
        </svg>

        <p
          className="m-0 font-display font-semibold leading-[26px] text-white"
          style={{ padding: `${compact ? 28 : 34}px 18px 0`, fontSize: compact ? 18 : 20 }}
        >
          {title}
        </p>
        <div className="mx-[18px] mt-3 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11.5px] leading-5 backdrop-blur-[7px]"
              style={{
                background: t.chipBg,
                borderColor: hi !== null && icons[hi]?.label === tag ? t.focus : t.chipBorder,
                color: hi !== null && icons[hi]?.label === tag ? "#fff" : t.chipInk,
                transition: "border-color .25s ease, color .25s ease",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {showPill ? (
          <span
            className="absolute bottom-3.5 right-3.5 flex items-center gap-1.5 rounded-full border px-1.5 py-1"
            style={{ background: t.pillBg, borderColor: t.pillBorder }}
            aria-hidden="true"
          >
            {icons.map((icon, index) => (
              <span
                key={index}
                className="block overflow-hidden rounded-[7px]"
                style={{
                  width: compact ? 19 : 22,
                  height: compact ? 19 : 22,
                  background: icon.src ? undefined : icon.background,
                }}
              >
                {icon.src ? (
                  <img src={icon.src} alt="" className="h-full w-full object-cover" />
                ) : (
                  <span className="grid h-full w-full place-items-center [&_img]:h-[64%] [&_img]:w-[64%] [&_img]:object-contain [&_svg]:h-[60%] [&_svg]:w-[60%]">
                    {icon.node}
                  </span>
                )}
              </span>
            ))}
          </span>
        ) : null}
      </div>
    </div>
  );
}

export default IconFolder;
