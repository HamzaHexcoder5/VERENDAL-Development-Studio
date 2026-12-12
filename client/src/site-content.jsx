import { createContext, useContext, useEffect, useState } from 'react';
import CONTENT from './content.js';

// Site content. The bundled copy renders immediately (identical markup, no flash),
// then the same collections arrive from PostgreSQL through GET /api/content.
const ContentContext = createContext({ content: CONTENT, settled: false });

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(CONTENT);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch('/api/content', { headers: { Accept: 'application/json' } })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(`status ${response.status}`))))
      .then((data) => {
        if (alive && data && typeof data === 'object') setContent((previous) => ({ ...previous, ...data }));
      })
      .catch((error) => {
        if (alive) console.warn('[content] using the bundled copy:', error.message);
      })
      .finally(() => {
        if (alive) setSettled(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  return <ContentContext.Provider value={{ content, settled }}>{children}</ContentContext.Provider>;
}

export const useSiteContent = () => useContext(ContentContext);
export const useSettled = () => useContext(ContentContext).settled;
