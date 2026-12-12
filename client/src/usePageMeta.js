import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Per-route document metadata: unique title, meta description, canonical and
// Open Graph values for every indexable page (brief section 10).
export default function usePageMeta(title, description) {
  const { pathname } = useLocation();

  useEffect(() => {
    const url = `https://verendal.com${pathname === '/' ? '/' : pathname}`;
    document.title = title;
    const set = (selector, attr, value) => {
      const node = document.querySelector(selector);
      if (node) node.setAttribute(attr, value);
    };
    set('meta[name="description"]', 'content', description);
    set('meta[property="og:title"]', 'content', title);
    set('meta[property="og:description"]', 'content', description);
    set('meta[property="og:url"]', 'content', url);
    set('link[rel="canonical"]', 'href', url);
  }, [title, description, pathname]);
}
