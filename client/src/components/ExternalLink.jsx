import { useSyncExternalStore } from 'react';

// Match the site's desktop navigation, including after a resize or rotation.
const desktop = window.matchMedia('(min-width: 900px)');
const subscribe = notify => {
  desktop.addEventListener('change', notify);
  return () => desktop.removeEventListener('change', notify);
};
const isDesktop = () => desktop.matches;

export default function ExternalLink(props) {
  const newTab = useSyncExternalStore(subscribe, isDesktop);
  return <a {...props} target={newTab ? '_blank' : '_self'} rel="noopener noreferrer" />;
}
