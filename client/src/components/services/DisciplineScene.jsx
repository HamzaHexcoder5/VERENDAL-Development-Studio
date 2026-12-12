const ACCENT = '#0c72f5';
const LINE = '#7fb6ff';

function Defs({ id }) {
  return (
    <defs>
      <radialGradient id={`${id}-bg`} cx="76%" cy="12%" r="96%">
        <stop offset="0%" stopColor="#0e2a4a" />
        <stop offset="48%" stopColor="#051528" />
        <stop offset="100%" stopColor="#000d1d" />
      </radialGradient>
      <linearGradient id={`${id}-line`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={LINE} stopOpacity="0.9" />
        <stop offset="100%" stopColor={ACCENT} stopOpacity="0.12" />
      </linearGradient>
      <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={ACCENT} stopOpacity="0.34" />
        <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
      </linearGradient>
      <radialGradient id={`${id}-glow`}>
        <stop offset="0%" stopColor={ACCENT} stopOpacity="0.55" />
        <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
      </radialGradient>
      <filter id={`${id}-blur`} x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="40" />
      </filter>
      <filter id={`${id}-soft`} x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="10" />
      </filter>
    </defs>
  );
}

function Scene({ id, children }) {
  return (
    <svg viewBox="0 0 720 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <Defs id={id} />
      <rect width="720" height="500" fill={`url(#${id}-bg)`} />
      <ellipse cx="560" cy="40" rx="260" ry="190" fill={`url(#${id}-glow)`} opacity="0.5" filter={`url(#${id}-blur)`} />
      <ellipse cx="110" cy="470" rx="220" ry="150" fill={`url(#${id}-glow)`} opacity="0.22" filter={`url(#${id}-blur)`} />
      {children}
    </svg>
  );
}

function Software() {
  const id = 'software';
  return (
    <Scene id={id}>
      <g className="vx-art-drift">
        <path d="M360 250 610 355 360 460 110 355Z" fill={ACCENT} fillOpacity="0.035" stroke="#4b8fe0" strokeOpacity="0.2" />
        <path d="M360 195 610 300 360 405 110 300Z" fill={ACCENT} fillOpacity="0.055" stroke="#4b8fe0" strokeOpacity="0.32" />
        <path d="M360 140 610 245 360 350 110 245Z" fill={ACCENT} fillOpacity="0.075" stroke={LINE} strokeOpacity="0.46" />
        <path d="M360 140v210M110 245l250 105 250-105" stroke={LINE} strokeOpacity="0.16" />
      </g>

      <g className="vx-art-float">
        <rect x="238" y="92" width="244" height="142" rx="18" fill="#07182c" stroke="#4b8fe0" strokeOpacity="0.45" />
        <path d="M238 120h244" stroke="#4b8fe0" strokeOpacity="0.22" />
        <circle cx="258" cy="106" r="3" fill={ACCENT} />
        <circle cx="271" cy="106" r="3" fill="#ffffff" fillOpacity="0.22" />
        <circle cx="284" cy="106" r="3" fill="#ffffff" fillOpacity="0.12" />
        <rect x="260" y="142" width="132" height="8" rx="4" fill="#ffffff" fillOpacity="0.3" />
        <rect x="260" y="160" width="184" height="8" rx="4" fill="#ffffff" fillOpacity="0.16" />
        <rect x="260" y="178" width="104" height="8" rx="4" fill={ACCENT} fillOpacity="0.6" />
        <rect x="260" y="200" width="62" height="18" rx="9" fill={ACCENT} fillOpacity="0.24" />
        <rect x="332" y="200" width="42" height="18" rx="9" fill="#ffffff" fillOpacity="0.07" />
      </g>

      <g className="vx-art-dash" stroke={LINE} strokeOpacity="0.4" fill="none">
        <path d="M360 234v58" />
        <path d="M148 330c74 44 146 64 212 64" />
        <path d="M572 330c-74 44-146 64-212 64" />
      </g>

      <g className="vx-art-float vx-art-delay-2">
        <rect x="508" y="126" width="92" height="46" rx="10" fill="#07182c" stroke="#4b8fe0" strokeOpacity="0.35" />
        <rect x="520" y="140" width="46" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.28" />
        <rect x="520" y="151" width="64" height="5" rx="2.5" fill={ACCENT} fillOpacity="0.5" />
      </g>

      <g className="vx-art-float vx-art-delay-3">
        <rect x="120" y="152" width="76" height="76" rx="14" fill="#07182c" stroke="#4b8fe0" strokeOpacity="0.3" />
        <path d="M140 190h36M140 176l14 14-14 14" stroke={ACCENT} strokeOpacity="0.7" fill="none" />
      </g>

      <g fill={ACCENT}>
        <circle className="vx-art-pulse" cx="596" cy="228" r="3.5" />
        <circle className="vx-art-pulse vx-art-delay-2" cx="126" cy="282" r="3" />
      </g>
    </Scene>
  );
}

function Ai() {
  const id = 'ai';
  const nodes = [
    [150, 330],
    [186, 178],
    [320, 112],
    [470, 146],
    [582, 258],
    [494, 384],
    [330, 402],
  ];
  return (
    <Scene id={id}>
      <g fill="none" stroke={LINE} strokeOpacity="0.3" className="vx-art-dash" strokeWidth="1">
        {nodes.map(([x, y], index) => {
          const [nx, ny] = nodes[(index + 1) % nodes.length];
          return <path key={`o-${x}`} d={`M${x} ${y} L${nx} ${ny}`} />;
        })}
        {nodes.map(([x, y]) => (
          <path key={`h-${x}`} d={`M360 254 Q${(x + 360) / 2} ${(y + 254) / 2 - 34} ${x} ${y}`} strokeOpacity="0.42" />
        ))}
      </g>

      <g className="vx-art-spin" style={{ transformOrigin: '360px 254px' }}>
        <circle cx="360" cy="254" r="176" fill="none" stroke={ACCENT} strokeOpacity="0.22" strokeDasharray="2 16" />
        <circle cx="360" cy="254" r="124" fill="none" stroke={LINE} strokeOpacity="0.16" strokeDasharray="1 12" />
      </g>

      <g className="vx-art-spin-rev" style={{ transformOrigin: '360px 254px' }}>
        <circle cx="360" cy="254" r="150" fill="none" stroke={ACCENT} strokeOpacity="0.3" strokeDasharray="44 420" strokeLinecap="round" />
      </g>

      <circle cx="360" cy="254" r="44" fill="#06182d" stroke={LINE} strokeOpacity="0.45" />
      <circle cx="360" cy="254" r="44" fill={`url(#${id}-glow)`} opacity="0.7" />
      <circle cx="360" cy="254" r="7" fill={ACCENT} />
      <circle className="vx-art-pulse" cx="360" cy="254" r="18" fill="none" stroke={ACCENT} strokeOpacity="0.5" />

      {nodes.map(([x, y], index) => (
        <g key={`${x}-${y}`} className={index % 2 ? 'vx-art-pulse vx-art-delay-2' : 'vx-art-pulse'}>
          <circle cx={x} cy={y} r="12" fill="#07182c" stroke={LINE} strokeOpacity="0.5" />
          <circle cx={x} cy={y} r="3.4" fill={index === 2 || index === 5 ? '#ffffff' : ACCENT} />
        </g>
      ))}

      <g className="vx-art-dash" stroke="#ffffff" strokeOpacity="0.24" fill="none">
        <path d="M320 112 Q240 70 186 178" />
        <path d="M470 146 Q540 120 582 258" />
        <path d="M494 384 Q420 430 330 402" />
      </g>
    </Scene>
  );
}

function Design() {
  const id = 'design';
  return (
    <Scene id={id}>
      <g stroke={LINE} strokeOpacity="0.14">
        <path d="M90 250h540M360 40v420" />
      </g>

      <g className="vx-art-spin" style={{ transformOrigin: '432px 244px' }}>
        <circle cx="432" cy="244" r="152" fill="none" stroke={LINE} strokeOpacity="0.28" strokeDasharray="3 14" />
      </g>
      <circle cx="432" cy="244" r="112" fill={ACCENT} fillOpacity="0.05" stroke={LINE} strokeOpacity="0.4" />
      <circle cx="432" cy="244" r="58" fill={ACCENT} fillOpacity="0.12" stroke={ACCENT} strokeOpacity="0.5" />

      <g className="vx-art-float">
        <rect x="188" y="158" width="168" height="168" rx="6" fill="#07182c" fillOpacity="0.65" stroke={LINE} strokeOpacity="0.45" transform="rotate(-9 272 242)" />
        <path d="M216 300 302 172l72 128Z" fill={ACCENT} fillOpacity="0.1" stroke={ACCENT} strokeOpacity="0.55" />
      </g>

      <path className="vx-art-draw" d="M150 352C236 300 300 366 388 306 462 256 520 288 604 206" fill="none" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.4" />

      <g fill={ACCENT}>
        <circle className="vx-art-pulse" cx="604" cy="206" r="4" />
        <circle className="vx-art-pulse vx-art-delay-3" cx="150" cy="352" r="3" />
      </g>

      <g stroke={LINE} strokeOpacity="0.4">
        <path d="M560 96h44M582 74v44" />
        <path d="M118 386h30M133 371v30" />
      </g>

      <g className="vx-art-float vx-art-delay-2">
        <rect x="512" y="332" width="96" height="64" rx="12" fill="#07182c" stroke="#4b8fe0" strokeOpacity="0.34" />
        <circle cx="536" cy="356" r="8" fill={ACCENT} fillOpacity="0.7" />
        <rect x="552" y="350" width="40" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.3" />
        <rect x="552" y="361" width="26" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.15" />
      </g>
    </Scene>
  );
}

function Growth() {
  const id = 'growth';
  const bars = [42, 74, 62, 112, 92, 148, 128, 186, 168, 226];
  return (
    <Scene id={id}>
      <g stroke="#ffffff" strokeOpacity="0.08">
        <path d="M96 148h540M96 228h540M96 308h540" strokeDasharray="2 10" />
      </g>

      <g>
        {bars.map((height, index) => (
          <rect
            key={height + index}
            x={122 + index * 50}
            y={396 - height}
            width="26"
            height={height}
            rx="6"
            fill={index > 6 ? ACCENT : LINE}
            fillOpacity={index > 6 ? 0.32 : 0.14}
          />
        ))}
      </g>

      <path
        d={`M${122} ${396 - bars[0]} ${bars.map((height, index) => `L${122 + index * 50 + 13} ${396 - height}`).join(' ')}L${122 + 9 * 50 + 13} 396H122Z`}
        fill={`url(#${id}-fill)`}
        opacity="0.5"
      />

      <path
        className="vx-art-draw"
        d={`M122 ${396 - bars[0]} ${bars.map((height, index) => `L${122 + index * 50 + 13} ${396 - height}`).join(' ')}`}
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.65"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <g className="vx-art-pulse" style={{ transformOrigin: '585px 170px' }}>
        <circle cx="585" cy="170" r="14" fill="none" stroke={ACCENT} strokeOpacity="0.5" />
      </g>
      <circle cx="585" cy="170" r="4.5" fill={ACCENT} />
      <path d="M585 170 585 120" stroke={ACCENT} strokeOpacity="0.5" strokeDasharray="2 5" />
      <rect x="556" y="98" width="58" height="22" rx="11" fill={ACCENT} fillOpacity="0.18" stroke={ACCENT} strokeOpacity="0.4" />
      <path d="M568 109h34" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.4" />

      <g stroke={LINE} strokeOpacity="0.4">
        <path d="M96 396h540" />
        <path d="M96 396v10M216 396v10M336 396v10M456 396v10M576 396v10" />
      </g>
    </Scene>
  );
}

function Systems() {
  const id = 'systems';
  return (
    <Scene id={id}>
      <g className="vx-art-float">
        <rect x="150" y="118" width="230" height="270" rx="20" fill="#06182d" stroke="#4b8fe0" strokeOpacity="0.42" />
        {[0, 1, 2, 3].map((row) => (
          <g key={row}>
            <rect x="168" y={138 + row * 60} width="194" height="46" rx="10" fill="#0a2038" stroke="#4b8fe0" strokeOpacity="0.22" />
            <circle className={row % 3 === 0 ? 'vx-art-blink' : 'vx-art-blink vx-art-delay-2'} cx="186" cy={161 + row * 60} r="3.4" fill={ACCENT} />
            <rect x="200" y={157 + row * 60} width="88" height="6" rx="3" fill="#ffffff" fillOpacity="0.2" />
            <rect x="200" y={168 + row * 60} width="56" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.1" />
            <path d={`M334 ${161 + row * 60}h12`} stroke="#ffffff" strokeOpacity="0.2" />
          </g>
        ))}
      </g>

      <g className="vx-art-dash" fill="none" stroke={LINE} strokeOpacity="0.45" strokeWidth="1.2">
        <path d="M384 180C470 160 520 190 594 216" />
        <path d="M384 248C486 242 520 262 612 286" />
        <path d="M384 316C466 330 520 322 578 350" />
      </g>

      <g>
        <circle cx="594" cy="216" r="7" fill="#07182c" stroke={ACCENT} strokeOpacity="0.7" />
        <circle cx="612" cy="286" r="7" fill="#07182c" stroke={ACCENT} strokeOpacity="0.7" />
        <circle cx="578" cy="350" r="7" fill="#07182c" stroke={ACCENT} strokeOpacity="0.7" />
      </g>

      <g fill="none" stroke={ACCENT} strokeOpacity="0.4" className="vx-art-drift">
        <path d="M420 408c30-26 60-26 90 0s60 26 90 0" />
        <path d="M420 426c30-26 60-26 90 0s60 26 90 0" strokeOpacity="0.2" />
        <path d="M420 444c30-26 60-26 90 0s60 26 90 0" strokeOpacity="0.1" />
      </g>

      <g stroke={LINE} strokeOpacity="0.28">
        <path d="M118 118v270M118 388h-14M118 118h-14" />
      </g>
    </Scene>
  );
}

function Cloud() {
  const id = 'cloud';
  return (
    <Scene id={id}>
      <g className="vx-art-drift">
        <path
          d="M198 312c-40 0-62-44-34-76-14-44 30-78 70-64 16-46 78-64 116-32 36-46 116-40 140 12 48-10 82 32 64 72 34 18 30 76-10 88Z"
          fill={ACCENT}
          fillOpacity="0.06"
          stroke={LINE}
          strokeOpacity="0.52"
        />
        <path
          d="M198 312c-40 0-62-44-34-76-14-44 30-78 70-64 16-46 78-64 116-32 36-46 116-40 140 12 48-10 82 32 64 72 34 18 30 76-10 88"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.12"
          strokeDasharray="3 12"
          transform="translate(0 12)"
        />
      </g>

      <g className="vx-art-spin" style={{ transformOrigin: '370px 236px' }}>
        <ellipse cx="370" cy="236" rx="268" ry="104" fill="none" stroke={ACCENT} strokeOpacity="0.24" strokeDasharray="2 14" transform="rotate(-14 370 236)" />
        <ellipse cx="370" cy="236" rx="212" ry="78" fill="none" stroke={LINE} strokeOpacity="0.16" strokeDasharray="2 12" transform="rotate(16 370 236)" />
      </g>

      <g className="vx-art-pulse" style={{ transformOrigin: '542px 266px' }}>
        <circle cx="542" cy="266" r="5" fill={ACCENT} />
      </g>

      <g stroke="#ffffff" strokeOpacity="0.18">
        <path d="M124 374h492" />
      </g>

      <g className="vx-art-dash" stroke={ACCENT} strokeOpacity="0.5" strokeWidth="1.4" fill="none">
        <path d="M142 414h456" />
      </g>

      {[142, 246, 350, 454, 558].map((x, index) => (
        <g key={x}>
          <circle cx={x} cy="414" r="13" fill="#07182c" stroke={LINE} strokeOpacity="0.45" />
          <circle cx={x} cy="414" r="4" fill={index === 2 ? '#ffffff' : ACCENT} />
          {index < 4 ? <path d={`M${x + 22} 414h30`} stroke="#ffffff" strokeOpacity="0.22" /> : null}
        </g>
      ))}

      <g className="vx-art-float vx-art-delay-2">
        <rect x="468" y="56" width="112" height="44" rx="10" fill="#07182c" stroke="#4b8fe0" strokeOpacity="0.3" />
        <circle cx="488" cy="78" r="5" fill={ACCENT} fillOpacity="0.7" />
        <rect x="502" y="70" width="54" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.24" />
        <rect x="502" y="81" width="34" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.12" />
      </g>

      <g stroke={LINE} strokeOpacity="0.32" className="vx-art-dash">
        <path d="M120 120v72M120 120h52" />
      </g>
    </Scene>
  );
}

const SCENES = {
  software: Software,
  'ai-automation': Ai,
  design: Design,
  growth: Growth,
  'it-systems': Systems,
  'cloud-devops': Cloud,
};

export default function DisciplineScene({ slug }) {
  const Art = SCENES[slug] ?? Software;
  return (
    <div key={slug} className="vx-art-in absolute inset-0">
      <Art />
    </div>
  );
}
