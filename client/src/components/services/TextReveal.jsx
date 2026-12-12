import usePageReady from './usePageReady.js';

// Headline words lift out of a blur once the loader clears. Lines are passed as
// an array so the break points stay under the designer's control, not the
// viewport's.
export default function TextReveal({ as: Tag = 'h1', lines, dot = false, className = '' }) {
  const ready = usePageReady();
  let wordIndex = 0;

  return (
    <Tag className={`vx-text-reveal ${ready ? 'is-ready' : ''} ${className}`.trim()} aria-label={lines.join(' ')}>
      {lines.map((line, lineIndex) => (
        <span key={line} className="block">
          {line.split(' ').map((word, index) => {
            const delay = wordIndex;
            wordIndex += 1;
            return (
              <span key={`${word}-${index}`}>
                <span className="vx-word" style={{ '--i': delay }} aria-hidden="true">
                  {word}
                </span>
                {' '}
              </span>
            );
          })}
          {dot && lineIndex === lines.length - 1 ? <span className="vx-dot" aria-hidden="true" /> : null}
        </span>
      ))}
    </Tag>
  );
}
