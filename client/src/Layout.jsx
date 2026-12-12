import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useSettled } from './site-content.jsx';
import { useMotion } from './motion/useMotion.js';
import { rehonse } from './motion/scripts.js';
import Navigation from './components/Navigation.jsx';
import Footer from './components/Footer.jsx';

// The shell every route renders inside: skip link, persistent navigation, the
// page itself, persistent footer. The motion kit starts once here (it attaches
// window-level listeners exactly once), and after every client-side navigation
// the page effects run: scroll to the top (or to the hash target), then rehonse
// so the new page's sections are measured, numbered and animated. Navigation
// and footer never unmount, so their bindings survive every route change.
export default function Layout() {
  const settled = useSettled();
  useMotion(settled);

  const { pathname, hash } = useLocation();
  const lastPath = useRef(null);

  useEffect(() => {
    const changed = lastPath.current !== pathname;
    lastPath.current = pathname;

    // The first render waits for the content API before the motion kit exists.
    // initMotion() handles that page; only later route changes need rehonse().
    if (!settled) return;

    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) target.scrollIntoView();
      else if (changed) window.scrollTo(0, 0);
      if (changed) rehonse();
      return;
    }

    if (!changed) return; // first mount: leave the browser's own position alone
    window.scrollTo(0, 0);
    rehonse();
  }, [pathname, hash, settled]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navigation />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
