import { useEffect, useMemo, useState } from 'react';
import { Cloud, fetchSimpleIcons, renderSimpleIcon } from 'react-icon-cloud';

const cloudProps = {
  containerProps: {
    style: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      height: '100%',
      paddingTop: 0,
    },
  },
  options: {
    reverse: true,
    depth: 1,
    wheelZoom: false,
    imageScale: 2,
    activeCursor: 'default',
    tooltip: 'native',
    initial: [0.05, -0.05],
    clickToFront: 500,
    tooltipDelay: 0,
    outlineColour: '#0000',
    maxSpeed: 0.02,
    minSpeed: 0.008,
  },
};

const renderCustomIcon = (icon) => renderSimpleIcon({
  icon,
  bgHex: '#000D1D',
  fallbackHex: '#FFFFFF',
  minContrastRatio: 2.2,
  size: 42,
  aProps: {
    href: undefined,
    target: undefined,
    rel: undefined,
    onClick: (event) => event.preventDefault(),
  },
});

export default function InteractiveIconCloud({ iconSlugs = [] }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    let alive = true;
    fetchSimpleIcons({ slugs: iconSlugs })
      .then((result) => {
        if (alive) setData(result);
      })
      .catch((error) => {
        console.warn('[icons] could not load the technology cloud:', error.message);
        if (alive) setData(null);
      });
    return () => {
      alive = false;
    };
  }, [iconSlugs]);

  const icons = useMemo(() => {
    if (!data) return null;
    return Object.values(data.simpleIcons).map((icon) => renderCustomIcon(icon));
  }, [data]);

  if (!icons) return null;

  return <Cloud {...cloudProps}>{icons}</Cloud>;
}
