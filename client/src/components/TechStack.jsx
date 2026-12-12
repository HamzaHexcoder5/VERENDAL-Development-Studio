/* technology: a pure-black feature section. One paragraph sits on the left;
   the interactive technology cloud sits on the right with a centred "Our stack"
   label above and the VERENDAL rail beside it. */

import { lazy, Suspense, useEffect, useRef, useState } from 'react';

const InteractiveIconCloud = lazy(() => import('./ui/InteractiveIconCloud.jsx'));

const ICON_SLUGS = [
  'typescript', 'react', 'nodedotjs', 'python', 'postgresql', 'graphql',
  'docker', 'kubernetes', 'terraform', 'googlecloud', 'github',
  'prometheus', 'grafana', 'figma', 'openai', 'cloudflare', 'express',
];

export default function TechStack() {
  const cloudRef = useRef(null);
  const [showCloud, setShowCloud] = useState(false);

  useEffect(() => {
    const node = cloudRef.current;
    if (!node || !('IntersectionObserver' in window)) {
      setShowCloud(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShowCloud(true);
        observer.disconnect();
      }
    }, { rootMargin: '900px 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="techstack" data-8b-section="techstack" aria-labelledby="techstack-title">
      <div className="techstack__grid">
        <div className="techstack__copy">
          <h2 className="m-text-4" id="techstack-title" data-8b-motion="rise">Technology and engineering<span className="m-dot" aria-hidden="true"></span></h2>
          <p className="m-text-5 techstack__lead">Every layer is chosen to fit the problem, never assembled from a logo wall. We begin with the interface, choose services and data boundaries that stay maintainable, then add cloud, automation and observability only where they earn their place. Everything is documented, versioned and handed over with the system.</p>
        </div>
        <aside className="techstack__aside">
          <div className="techstack__showcase">
            <p className="techstack__stack-label">Our stack</p>
            <div className="techstack__cloud" ref={cloudRef} aria-hidden="true">
              {showCloud ? (
                <Suspense fallback={null}>
                  <InteractiveIconCloud iconSlugs={ICON_SLUGS} />
                </Suspense>
              ) : null}
            </div>
            <span className="techstack__vertical" aria-hidden="true"><span>[VERENDAL]</span></span>
          </div>
        </aside>
      </div>
    </section>
  );
}
