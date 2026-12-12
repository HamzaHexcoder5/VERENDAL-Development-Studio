import { useEffect, useRef } from 'react';

// Scroll reveal for the rebuilt service pages. One observer per element, fired
// once, and skipped entirely when the visitor asked for reduced motion.
export default function Reveal({
  as: Tag = 'div',
  delay = 0,
  className = '',
  rootMargin = '0px 0px -10% 0px',
  threshold = 0.12,
  style,
  children,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.classList.add('is-in');
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        node.classList.add('is-in');
        observer.disconnect();
      },
      { rootMargin, threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin, threshold]);

  return (
    <Tag
      ref={ref}
      className={`vx-reveal ${className}`.trim()}
      style={{ '--vx-delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
