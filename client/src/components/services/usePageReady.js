import { useEffect, useState } from 'react';

// Resolves once the site loader has handed the page over. On client-side
// navigation there is no loader, so it resolves on the first frame.
export default function usePageReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReady(true);
      return undefined;
    }

    let observer;
    let timer;

    const frame = window.requestAnimationFrame(() => {
      const loader = document.documentElement.hasAttribute('data-preloading') || document.querySelector('.page-reveal');
      if (!loader) {
        setReady(true);
        return;
      }

      observer = new MutationObserver(() => {
        if (document.documentElement.hasAttribute('data-preloading')) return;
        observer.disconnect();
        window.clearTimeout(timer);
        setReady(true);
      });
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-preloading'] });
      timer = window.setTimeout(() => {
        observer.disconnect();
        setReady(true);
      }, 8000);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return ready;
}
