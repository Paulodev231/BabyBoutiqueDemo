import { useId, useState } from 'react';

/*
 * Custom vector garment illustrations — crisp at every size and never broken.
 * Each garment type is described as one or more "parts" (filled outlines that can
 * carry a fabric pattern) plus optional decorative details drawn on top.
 */

const SHAPES = {
  onesie: (c) => ({
    parts: [
      {
        d: 'M78 38 Q100 54 122 38 L144 46 L167 66 L155 89 L137 79 L137 126 Q137 146 124 156 L113 166 Q100 171 87 166 L76 156 Q63 146 63 126 L63 79 L45 89 L33 66 L56 46 Z',
        pattern: true,
      },
    ],
    details: (
      <>
        <path d="M78 38 Q100 54 122 38" fill="none" stroke={c.trim} strokeWidth="5" strokeLinecap="round" />
        <path d="M78 39 L68 54 M122 39 L132 54" stroke={c.line} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        <path d="M33 66 L45 89 M167 66 L155 89" stroke={c.trim} strokeWidth="6" strokeLinecap="round" />
        <path d="M63 126 Q63 146 76 156 L87 166 M137 126 Q137 146 124 156 L113 166" fill="none" stroke={c.trim} strokeWidth="4" strokeLinecap="round" />
        <circle cx="92" cy="163.5" r="2.6" fill={c.line} opacity="0.7" />
        <circle cx="100" cy="165.5" r="2.6" fill={c.line} opacity="0.7" />
        <circle cx="108" cy="163.5" r="2.6" fill={c.line} opacity="0.7" />
      </>
    ),
  }),

  sleepsuit: (c) => ({
    parts: [
      {
        d: 'M80 32 Q100 46 120 32 L141 38 Q152 42 158 52 L172 78 L156 88 L138 66 L138 112 L135 168 Q134 180 121 180 L109 180 Q103 180 103 172 L100 126 L97 172 Q97 180 91 180 L79 180 Q66 180 65 168 L62 112 L62 66 L44 88 L28 78 L42 52 Q48 42 59 38 Z',
        pattern: true,
      },
    ],
    details: (
      <>
        <path d="M80 32 Q100 46 120 32" fill="none" stroke={c.trim} strokeWidth="5" strokeLinecap="round" />
        <path d="M100 42 L100 124" stroke={c.line} strokeWidth="2.2" strokeDasharray="3 3" />
        <rect x="96.5" y="48" width="7" height="11" rx="3" fill={c.trim} />
        <path d="M28 78 L44 88 M172 78 L156 88" stroke={c.trim} strokeWidth="8" strokeLinecap="round" />
        <path d="M65.4 166 Q66 180 79 180 L91 180 Q97 180 97 172 L97.4 166 Z" fill={c.trim} opacity="0.9" />
        <path d="M102.6 166 L103 172 Q103 180 109 180 L121 180 Q134 180 134.6 166 Z" fill={c.trim} opacity="0.9" />
      </>
    ),
  }),

  set: (c) => ({
    parts: [
      {
        d: 'M66 106 L134 106 L139 174 Q139 178 135 178 L111 178 Q108 178 107.5 174 L100 132 L92.5 174 Q92 178 89 178 L65 178 Q61 178 61 174 Z',
        fill: c.bottom || c.trim,
        pattern: false,
      },
      {
        d: 'M80 24 Q100 38 120 24 L141 30 L162 50 L151 67 L137 58 L137 96 Q137 100 133 100 L67 100 Q63 100 63 96 L63 58 L49 67 L38 50 L59 30 Z',
        pattern: true,
      },
    ],
    details: (
      <>
        <path d="M80 24 Q100 38 120 24" fill="none" stroke={c.trim} strokeWidth="5" strokeLinecap="round" />
        <path d="M38 50 L49 67 M162 50 L151 67" stroke={c.trim} strokeWidth="6" strokeLinecap="round" />
        <path d="M66 106 L134 106 L134.6 114 L65.4 114 Z" fill={c.line} opacity="0.25" />
        <path d="M96 114 Q92 124 90 126 M104 114 Q108 124 110 126" stroke={c.line} strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.7" />
        <path d="M61.5 168 L92.8 168 M107.2 168 L138.5 168" stroke={c.line} strokeWidth="2" opacity="0.45" />
      </>
    ),
  }),

  cardigan: (c) => ({
    parts: [{ d: KNIT_BODY, pattern: true }],
    details: (
      <>
        <KnitRibs c={c} />
        <path d="M100 46 L100 156" stroke={c.line} strokeWidth="2" opacity="0.55" />
        <path d="M78 38 L100 90 L122 38" fill="none" stroke={c.trim} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
        {[102, 120, 138].map((y) => (
          <g key={y}>
            <circle cx="100" cy={y} r="4.2" fill={c.button || c.line} />
            <circle cx="98.6" cy={y - 1.3} r="1.1" fill="#fff" opacity="0.5" />
          </g>
        ))}
      </>
    ),
  }),

  sweater: (c) => ({
    parts: [{ d: KNIT_BODY, pattern: true }],
    details: (
      <>
        <KnitRibs c={c} />
        <path d="M78 38 Q100 54 122 38" fill="none" stroke={c.trim} strokeWidth="8" strokeLinecap="round" />
        <circle cx="131" cy="43" r="3.4" fill={c.line} />
        <circle cx="139" cy="46" r="3.4" fill={c.line} />
      </>
    ),
  }),

  bonnet: (c) => ({
    parts: [
      {
        d: 'M46 112 Q44 50 100 42 Q156 50 154 112 Q154 128 140 130 L134 128 Q126 100 100 98 Q74 100 66 128 L60 130 Q46 128 46 112 Z',
        pattern: true,
      },
    ],
    details: (
      <>
        <path d="M62 129 Q72 95 100 93 Q128 95 138 129" fill="none" stroke={c.trim} strokeWidth="8" strokeLinecap="round" />
        <path d="M62 130 Q56 152 70 174 M138 130 Q144 152 130 174" fill="none" stroke={c.trim} strokeWidth="5" strokeLinecap="round" />
        <path d="M100 44 L100 92" stroke={c.line} strokeWidth="1.6" opacity="0.4" />
        <g transform="translate(126 66)">
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} cx="0" cy="-6" rx="4" ry="6" fill={c.trim} transform={`rotate(${r})`} />
          ))}
          <circle r="3.4" fill={c.line} />
        </g>
      </>
    ),
  }),

  booties: (c) => ({
    parts: [
      { d: BOOTIE, pattern: true, transform: 'translate(-8 -6)', extra: <BootieDetails c={c} /> },
      { d: BOOTIE, pattern: true, transform: 'translate(58 18)', extra: <BootieDetails c={c} /> },
    ],
    details: null,
  }),

  bib: (c) => ({
    parts: [
      { d: BIB, fill: c.trim, pattern: false, transform: 'translate(20 -8) rotate(9 100 108)' },
      { d: BIB, pattern: true, extra: <path d={BIB} fill="none" stroke={c.trim} strokeWidth="4" opacity="0.9" /> },
    ],
    details: (
      <>
        <circle cx="67" cy="52" r="4.5" fill={c.trim} stroke={c.line} strokeWidth="1.5" />
        <path d="M70 140 Q100 152 130 140" fill="none" stroke={c.trim} strokeWidth="2" strokeDasharray="4 4" opacity="0.8" />
      </>
    ),
  }),
};

const KNIT_BODY =
  'M76 36 Q100 50 124 36 L146 42 Q160 48 166 64 L180 124 Q181 130 175 131 L162 133 Q157 134 156 129 L146 86 L146 150 Q146 156 140 156 L60 156 Q54 156 54 150 L54 86 L44 129 Q43 134 38 133 L25 131 Q19 130 20 124 L34 64 Q40 48 54 42 Z';

const BOOTIE =
  'M44 64 Q44 58 50 58 L86 58 Q92 58 92 64 L93 112 Q122 114 130 134 Q134 152 116 156 L50 156 Q36 156 36 142 L40 112 Z';

const BIB =
  'M74 50 Q76 80 100 82 Q124 80 126 50 L140 48 Q164 62 164 108 Q164 166 100 168 Q36 166 36 108 Q36 62 60 48 Z';

function KnitRibs({ c }) {
  return (
    <>
      <path d="M54 144 L146 144 L146 150 Q146 156 140 156 L60 156 Q54 156 54 150 Z" fill={c.trim} />
      <path d="M23 113 L46 118 L44 129 Q43 134 38 133 L25 131 Q19 130 20 124 Z" fill={c.trim} />
      <path d="M177 113 L154 118 L156 129 Q157 134 162 133 L175 131 Q181 130 180 124 Z" fill={c.trim} />
      <path
        d={Array.from({ length: 15 }, (_, i) => `M${60 + i * 6} 146 L${60 + i * 6} 154`).join(' ')}
        stroke={c.line}
        strokeWidth="1.2"
        opacity="0.35"
      />
    </>
  );
}

function BootieDetails({ c }) {
  return (
    <>
      <path d="M44 64 Q44 58 50 58 L86 58 Q92 58 92 64 L92.4 82 L43.2 82 Z" fill={c.trim} />
      <path
        d={Array.from({ length: 7 }, (_, i) => `M${50 + i * 6.5} 62 L${50 + i * 6.5} 78`).join(' ')}
        stroke={c.line}
        strokeWidth="1.2"
        opacity="0.3"
      />
      <path d="M38 150 Q41 156 50 156 L116 156 Q127 155 131 146" fill="none" stroke={c.line} strokeWidth="5" strokeLinecap="round" />
      <circle cx="104" cy="124" r="4" fill={c.trim} stroke={c.line} strokeWidth="1.2" />
    </>
  );
}

function PatternDef({ id, pattern, color }) {
  const col = color || '#ffffff';
  switch (pattern) {
    case 'dots':
      return (
        <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r="2.4" fill={col} opacity="0.85" />
        </pattern>
      );
    case 'stripes':
      return (
        <pattern id={id} width="200" height="12" patternUnits="userSpaceOnUse">
          <rect x="0" y="0" width="200" height="5" fill={col} opacity="0.9" />
        </pattern>
      );
    case 'stars':
      return (
        <pattern id={id} width="26" height="26" patternUnits="userSpaceOnUse">
          <path transform="translate(7 7)" d="M0 -4.5 Q0.7 -0.7 4.5 0 Q0.7 0.7 0 4.5 Q-0.7 0.7 -4.5 0 Q-0.7 -0.7 0 -4.5 Z" fill={col} opacity="0.75" />
          <circle cx="20" cy="19" r="1.6" fill={col} opacity="0.6" />
        </pattern>
      );
    case 'knit':
      return (
        <pattern id={id} width="12" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 2 L6 8 L12 2" fill="none" stroke={col} strokeWidth="1.6" opacity="0.7" />
        </pattern>
      );
    case 'cable':
      return (
        <pattern id={id} width="24" height="22" patternUnits="userSpaceOnUse">
          <path d="M6 0 Q18 11 6 22 M18 0 Q6 11 18 22" fill="none" stroke={col} strokeWidth="2.6" opacity="0.75" />
        </pattern>
      );
    default:
      return null;
  }
}

export function GarmentArt({ art, title, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const c = art;
  const shape = (SHAPES[c.type] || SHAPES.onesie)(c);
  const patternId = `pat-${uid}`;
  const shineId = `shine-${uid}`;
  const hasPattern = c.pattern && c.pattern !== 'none';

  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={title} xmlns="http://www.w3.org/2000/svg">
      <defs>
        {hasPattern && <PatternDef id={patternId} pattern={c.pattern} color={c.patternColor} />}
        <linearGradient id={shineId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="0.55" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="189" rx="58" ry="6" fill="#2B2B2B" opacity="0.08" />
      {shape.parts.map((part, i) => (
        <g key={i} transform={part.transform}>
          <path d={part.d} fill={part.fill || c.base} stroke={c.line} strokeWidth="3" strokeLinejoin="round" />
          {part.pattern && hasPattern && <path d={part.d} fill={`url(#${patternId})`} />}
          <path d={part.d} fill={`url(#${shineId})`} />
          {part.extra}
          <path d={part.d} fill="none" stroke={c.line} strokeWidth="3" strokeLinejoin="round" />
        </g>
      ))}
      {shape.details}
    </svg>
  );
}

/**
 * Shows the product photo when `product.image` is set, falling back to the SVG
 * illustration if there is no image or it fails to load.
 */
export default function ProductVisual({ product, className = '' }) {
  const [failed, setFailed] = useState(false);
  if (product.image && !failed) {
    return (
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        draggable={false}
        onError={() => setFailed(true)}
        className={`h-full w-full object-contain ${className}`}
      />
    );
  }
  return <GarmentArt art={product.art} title={product.name} className={`h-full w-full ${className}`} />;
}
