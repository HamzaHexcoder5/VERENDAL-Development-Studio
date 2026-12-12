import { useId } from 'react';

export default function EZPZTypeFold({
  words = ['BIG IDEAS.', 'MADE', 'EZPZ.'],
  background = '#000d1d',
  ink = '#0c72f5',
  paper = '#f7f8fa',
  fontFamily = 'Gabarito, "Arial Black", Arial, sans-serif',
  className,
  style,
  label,
  decorative = false,
}) {
  const id = useId().replace(/:/g, '');
  const titleId = `${id}-title`;
  const letteringId = `${id}-lettering`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1440 1800"
      width="1440"
      height="1800"
      className={className}
      style={{ display: 'block', width: '100%', height: 'auto', ...style }}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative || undefined}
      aria-labelledby={decorative ? undefined : titleId}
      focusable="false"
    >
      {decorative ? null : <title id={titleId}>{label ?? words.join(' ')}</title>}
      <rect width="1440" height="1800" fill={background} />
      <defs>
        <g id={letteringId} fontFamily={fontFamily} fontWeight="700" fill={ink}>
          {words.map((word, index) => (
            <text
              key={word}
              x="18"
              y={238 + index * 226}
              fontSize="270"
              textLength="1014"
              lengthAdjust="spacingAndGlyphs"
            >
              {word}
            </text>
          ))}
        </g>
        {[0, 1, 2].map((index) => (
          <clipPath key={index} id={`${id}-clip-${index}`}>
            <rect width="350" height="790" />
          </clipPath>
        ))}
      </defs>
      <g transform="translate(0 30)" aria-hidden="true">
        {[0, 1, 2].map((index) => (
          <g
            key={index}
            transform={`matrix(.8660254 ${index === 1 ? -0.5 : 0.5} 0 1 ${265 + 0.8660254 * 350 * index} ${387 + (index === 1 ? 175 : 0)})`}
          >
            <rect width="350" height="790" fill={paper} />
            <rect
              width="350"
              height="790"
              fill="black"
              opacity={index === 0 ? 0.12 : index === 2 ? 0.08 : 0}
            />
            <g clipPath={`url(#${id}-clip-${index})`}>
              <use href={`#${letteringId}`} transform={`translate(${-350 * index} 0)`} />
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}
