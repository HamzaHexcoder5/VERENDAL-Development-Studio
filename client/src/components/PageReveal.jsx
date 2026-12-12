import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function PageReveal({ children }) {
  const [done, setDone] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ));
  const rootRef = useRef(null);
  const barRef = useRef(null);
  const progressRef = useRef(null);
  const percentRef = useRef(null);

  useEffect(() => {
    document.getElementById('boot')?.remove();
    if (done) return undefined;
    const root = rootRef.current;
    const bar = barRef.current;
    const progress = progressRef.current;
    const percent = percentRef.current;
    if (!root) return undefined;

    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.setAttribute('data-preloading', '');
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;

    const state = { value: 0 };
    const update = () => {
      if (bar) bar.style.transform = `scaleX(${state.value / 100})`;
      if (percent) percent.textContent = `${Math.round(state.value)}%`;
      progress?.setAttribute('aria-valuenow', String(Math.round(state.value)));
    };
    update();

    const block = (event) => {
      event.preventDefault();
      event.stopPropagation();
    };
    root.addEventListener('wheel', block, { passive: false });
    root.addEventListener('touchmove', block, { passive: false });

    const intro = gsap.timeline();
    intro
      .fromTo('.page-reveal__v', { scale: 0.9, opacity: 0.6 }, { scale: 1, opacity: 1, duration: 1, ease: 'power3.out' })
      .fromTo('.page-reveal__top', { y: -8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' }, 0)
      .fromTo('.page-reveal__rail', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, 0.1);

    let exited = false;
    let maxTimer;
    const cleanup = () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      document.documentElement.removeAttribute('data-preloading');
      root.removeEventListener('wheel', block);
      root.removeEventListener('touchmove', block);
      clearTimeout(maxTimer);
    };

    const exit = () => {
      if (exited) return;
      exited = true;
      gsap.timeline({
        onComplete: () => {
          cleanup();
          setDone(true);
        },
      })
        .to('.page-reveal__v', { scale: 1.05, opacity: 0, duration: 0.32, ease: 'power2.in' })
        .to(['.page-reveal__top', '.page-reveal__rail', '.page-reveal__progress'], { opacity: 0, duration: 0.28, ease: 'power2.in' }, '-=0.2')
        .to(root, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.55, ease: 'power3.inOut' }, '-=0.16');
    };

    const progressTween = gsap.to(state, { value: 82, duration: 0.7, ease: 'power2.out', onUpdate: update });
    // Cap the font wait. The reveal used to wait for *every* webfont on the page,
    // so a slow display face (the Work hero's Anton) kept scroll blocked for
    // seconds. Racing it against a short timeout opens the page promptly; the
    // face simply swaps in underneath instead of stalling the whole screen.
    const fontsReady = Promise.race([
      document.fonts?.ready ?? Promise.resolve(),
      new Promise((resolve) => setTimeout(resolve, 850)),
    ]);

    Promise.all([
      new Promise((resolve) => setTimeout(resolve, 700)),
      fontsReady,
    ]).then(() => {
      if (exited) return;
      gsap.to(state, { value: 100, duration: 0.2, ease: 'power2.inOut', onUpdate: update, onComplete: exit });
    });

    maxTimer = setTimeout(() => {
      if (exited) return;
      progressTween.kill();
      state.value = 100;
      update();
      exit();
    }, 6000);

    return () => {
      cleanup();
      intro.kill();
      progressTween.kill();
    };
  }, [done]);

  return (
    <>
      {children}
      {done ? null : (
        <div className="page-reveal" ref={rootRef} role="status" aria-label="Loading Verendal">
          <p className="page-reveal__top" aria-hidden="true">VERENDAL</p>
          <span className="page-reveal__rail page-reveal__rail--left" aria-hidden="true"><span>[VERENDAL]</span></span>
          <span className="page-reveal__rail page-reveal__rail--right" aria-hidden="true"><span>[VERENDAL]</span></span>
          <div className="page-reveal__inner">
            <img className="page-reveal__v" src="/assets/verendal-v-color-dark.svg" width="240" height="167" alt="" />
            <div className="page-reveal__progress">
              <div
                className="page-reveal__line"
                ref={progressRef}
                role="progressbar"
                aria-label="Page loading progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={0}
              >
                <span className="page-reveal__bar" ref={barRef} />
              </div>
              <span className="page-reveal__percent" ref={percentRef}>0%</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
