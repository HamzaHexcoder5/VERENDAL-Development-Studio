import { useLayoutEffect } from 'react';
import { initMotion } from './scripts.js';

// The template ran its inline scripts while the document was parsing. React renders
// the same markup first, so they run just before paint instead - and only once the
// content has settled, so every measurement is taken on the final DOM.
let started = false;

export function useMotion(settled) {
  useLayoutEffect(() => {
    if (!settled || started) return;
    started = true;
    initMotion();
  }, [settled]);
}
