import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from './Icons.jsx';
import DisciplineScene from './DisciplineScene.jsx';

const pad = (value) => String(value).padStart(2, '0');

export default function DisciplineShowcase({ services }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);
  const [live, setLive] = useState(false);
  const [reduced, setReduced] = useState(false);
  const stageRef = useRef(null);
  const artRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const tabRefs = useRef([]);
  const pointer = useRef({ x: 0, y: 0, dx: 0, dy: 0, dotX: 0, dotY: 0, ringX: 0, ringY: 0, nx: 0, ny: 0, w: 1, h: 1, live: false, frame: 0 });

  const current = services[active] ?? services[0];
  const total = services.length;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const fine = window.matchMedia('(pointer: fine)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const state = pointer.current;

    const render = () => {
      state.frame = 0;
      state.dotX += (state.x - state.dotX) * 0.62;
      state.dotY += (state.y - state.dotY) * 0.62;
      state.ringX += (state.x - state.ringX) * 0.18;
      state.ringY += (state.y - state.ringY) * 0.18;
      state.nx += (state.x / state.w - 0.5 - state.nx) * 0.12;
      state.ny += (state.y / state.h - 0.5 - state.ny) * 0.12;

      if (dotRef.current) dotRef.current.style.transform = `translate3d(${state.dotX}px, ${state.dotY}px, 0)`;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${state.ringX}px, ${state.ringY}px, 0)`;
      if (artRef.current) {
        artRef.current.style.transform = `perspective(1100px) rotateX(${(-state.ny * 2.4).toFixed(3)}deg) rotateY(${(state.nx * 2.4).toFixed(3)}deg) translate3d(${(-state.nx * 12).toFixed(2)}px, ${(-state.ny * 12).toFixed(2)}px, 0) scale(1.07)`;
      }

      const settled =
        Math.abs(state.x - state.dotX) < 0.06 &&
        Math.abs(state.y - state.dotY) < 0.06 &&
        Math.abs(state.x - state.ringX) < 0.06 &&
        Math.abs(state.y - state.ringY) < 0.06 &&
        Math.abs(state.x / state.w - 0.5 - state.nx) < 0.0003 &&
        Math.abs(state.y / state.h - 0.5 - state.ny) < 0.0003;

      if (!settled) state.frame = requestAnimationFrame(render);
    };

    const schedule = () => {
      if (!state.frame) state.frame = requestAnimationFrame(render);
    };

    const enter = (event) => {
      if (!fine.matches || motion.matches) return;
      const rect = stage.getBoundingClientRect();
      state.w = rect.width || 1;
      state.h = rect.height || 1;
      state.x = event.offsetX;
      state.y = event.offsetY;
      state.dotX = state.x;
      state.dotY = state.y;
      state.ringX = state.x;
      state.ringY = state.y;
      state.nx = state.x / state.w - 0.5;
      state.ny = state.y / state.h - 0.5;
      state.live = true;
      setLive(true);
      schedule();
    };

    const move = (event) => {
      if (!fine.matches || motion.matches) return;
      const rect = stage.getBoundingClientRect();
      state.w = rect.width || 1;
      state.h = rect.height || 1;
      state.x = event.offsetX;
      state.y = event.offsetY;
      if (!state.live) {
        state.live = true;
        setLive(true);
      }
      schedule();
    };

    const leave = () => {
      state.live = false;
      setLive(false);
      state.nx = 0;
      state.ny = 0;
      if (artRef.current) artRef.current.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0) scale(1.07)';
      schedule();
    };

    stage.addEventListener('pointerenter', enter);
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerleave', leave);

    return () => {
      setLive(false);
      stage.removeEventListener('pointerenter', enter);
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerleave', leave);
      if (state.frame) cancelAnimationFrame(state.frame);
    };
  }, []);

  const select = (index) => {
    setActive(index);
    setCycle((value) => value + 1);
  };

  const advance = () => {
    if (paused || reduced) return;
    setActive((value) => (value + 1) % total);
    setCycle((value) => value + 1);
  };

  const onKeyDown = (event) => {
    const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    let next = active;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (active + 1) % total;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (active - 1 + total) % total;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = total - 1;
    select(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <aside
      aria-label="Selected disciplines"
      className="w-full max-w-[552px] select-none"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="flex items-center justify-between gap-6 border-b border-white/12 pb-3 font-display text-[10.5px] font-semibold uppercase tracking-[0.18em]">
        <span className="text-white/50">Selected disciplines</span>
        <span className="tabular-nums text-white/30" aria-label={`Discipline ${active + 1} of ${total}`}>
          <span key={`${active}-${cycle}`} className="vx-roll inline-block text-accent">
            {pad(active + 1)}
          </span>
          <span className="mx-1.5 text-white/20">/</span>
          {pad(total)}
        </span>
      </div>

      <div
        ref={stageRef}
        className={`vx-lens vx-grain relative isolate mt-4 aspect-[16/11] overflow-hidden rounded-[26px] bg-panel ring-1 ring-white/10 ${live ? 'is-live' : ''}`}
        aria-hidden="true"
      >
        <div ref={artRef} className="vx-lens__art pointer-events-none absolute inset-0">
          <DisciplineScene slug={current.slug} />
        </div>

        <span className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:54px_54px] opacity-40 [mask-image:radial-gradient(80%_80%_at_50%_50%,#000,transparent_88%)]" />
        <span className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(120%_120%_at_50%_45%,transparent_42%,rgba(0,13,29,0.72)_100%)]" />
        <span className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-deep/55 via-transparent to-deep/10" />

        <span className="pointer-events-none absolute inset-3 z-20" aria-hidden="true">
          <span className="absolute left-0 top-0 size-3 border-l border-t border-white/35" />
          <span className="absolute right-0 top-0 size-3 border-r border-t border-white/35" />
          <span className="absolute bottom-0 left-0 size-3 border-b border-l border-white/35" />
          <span className="absolute bottom-0 right-0 size-3 border-b border-r border-white/35" />
        </span>

        <span className="pointer-events-none absolute left-6 top-6 z-20 font-display text-[9px] font-semibold uppercase tracking-[0.24em] text-white/45">
          VX · {pad(active + 1)}
        </span>
        <span className="pointer-events-none absolute right-6 top-6 z-20 flex items-center gap-2 font-display text-[9px] font-semibold uppercase tracking-[0.24em] text-white/35">
          <span className="size-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(12,114,245,0.9)]" />
          Live
        </span>

        <span ref={ringRef} className="vx-lens__ring" />
        <span ref={dotRef} className="vx-lens__dot" />
      </div>

      <div className="mt-5 flex items-start justify-between gap-5">
        <div className="min-w-0">
          <p className="font-display text-[8.5px] font-semibold uppercase tracking-[0.24em] text-white/32">Verendal</p>
          <h2 key={`title-${current.slug}`} className="vx-roll mt-1.5 font-display text-[clamp(1.4rem,2vw,1.75rem)] font-bold leading-tight tracking-[-0.03em] text-white">
            {current.title}
          </h2>
          <p key={`line-${current.slug}`} className="vx-roll mt-2 min-h-[2.8em] max-w-[38ch] text-[13.5px] leading-relaxed text-white/58">
            {current.line}
          </p>
        </div>
        <Link
          to={`/services/${current.slug}`}
          aria-label={`Explore ${current.title}`}
          className="group inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-white/20 px-4 text-[12.5px] font-semibold text-white/85 transition-colors duration-300 hover:border-accent hover:text-white"
        >
          Explore
          <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="mt-4 flex gap-1.5" role="tablist" aria-label="Disciplines" onKeyDown={onKeyDown}>
        {services.map((service, index) => {
          const isActive = index === active;
          return (
            <button
              key={service.slug}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`${pad(index + 1)} ${service.title}`}
              tabIndex={isActive ? 0 : -1}
              onPointerEnter={() => select(index)}
              onFocus={() => select(index)}
              onClick={() => select(index)}
              className="group relative flex-1 cursor-default border-0 bg-transparent px-0 pb-2 pt-3 text-left appearance-none"
            >
              <span className="absolute left-0 right-0 top-0 h-px overflow-hidden bg-white/15">
                {isActive ? (
                  <span
                    key={`${active}-${cycle}`}
                    data-paused={paused || reduced ? 'true' : 'false'}
                    onAnimationEnd={advance}
                    className="vx-progress block h-full origin-left bg-accent"
                    style={{ animationDuration: reduced ? '0s' : '6.4s', animationPlayState: paused || reduced ? 'paused' : 'running' }}
                  />
                ) : null}
              </span>
              <span
                className={`font-display text-[9.5px] font-semibold tabular-nums tracking-[0.18em] transition-colors duration-300 ${
                  isActive ? 'text-accent' : 'text-white/30 group-hover:text-white/60'
                }`}
              >
                {pad(index + 1)}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {current.title}. {current.line}
      </p>
    </aside>
  );
}
