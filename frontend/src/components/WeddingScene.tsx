// Lightweight animated wedding scene — pure SVG + CSS (keyframes live in
// index.css under "Wedding hero animation"). No images or video.

const TORAN_COLORS = ['#fbbf24', '#f472b6', '#16a34a', '#ef4444', '#fcd34d'];
const TORAN = Array.from({ length: 11 }, (_, i) => ({ x: 88 + i * 22.4, color: TORAN_COLORS[i % TORAN_COLORS.length] }));

const PETALS = [
  { x: 70, delay: 0, dur: 6.5, drift: 16, color: '#f9a8d4' },
  { x: 120, delay: 2.1, dur: 7.5, drift: -12, color: '#fbbf24' },
  { x: 165, delay: 4, dur: 6, drift: 10, color: '#fb7185' },
  { x: 205, delay: 1, dur: 7, drift: -8, color: '#f472b6' },
  { x: 245, delay: 3.2, dur: 6.8, drift: 14, color: '#fda4af' },
  { x: 290, delay: 5, dur: 7.2, drift: -16, color: '#fbbf24' },
  { x: 330, delay: 1.8, dur: 6.2, drift: 12, color: '#f9a8d4' },
];

const SPARKLES = [
  { x: 64, y: 90 }, { x: 338, y: 86 }, { x: 50, y: 200 },
  { x: 352, y: 210 }, { x: 200, y: 70 }, { x: 110, y: 260 }, { x: 296, y: 256 },
];

function Sparkle({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <path
      className="ws-twinkle"
      style={{ animationDelay: `${delay}s` }}
      d={`M${x} ${y - 6} L${x + 1.6} ${y - 1.6} L${x + 6} ${y} L${x + 1.6} ${y + 1.6} L${x} ${y + 6} L${x - 1.6} ${y + 1.6} L${x - 6} ${y} L${x - 1.6} ${y - 1.6} Z`}
      fill="#fff7ed"
    />
  );
}

export function WeddingScene() {
  return (
    <svg
      viewBox="0 0 400 420"
      className="w-full h-auto drop-shadow-2xl"
      role="img"
      aria-label="Animated illustration of a cute wedding couple under a decorated mandap with flowers and lamps"
    >
      <defs>
        <radialGradient id="ws-glow" cx="50%" cy="44%" r="55%">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#fbbf24" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ws-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="45%" stopColor="#fcd34d" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id="ws-arch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a01010" />
          <stop offset="100%" stopColor="#5e0a0a" />
        </linearGradient>
        <linearGradient id="ws-lehenga" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f472b6" />
          <stop offset="100%" stopColor="#9d174d" />
        </linearGradient>
        <linearGradient id="ws-sherwani" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
      </defs>

      {/* Glow */}
      <circle className="ws-glow" cx="200" cy="195" r="185" fill="url(#ws-glow)" />

      {/* Mandap: dome + arch + pillars */}
      <g>
        {/* Kalasha / dome finial */}
        <circle cx="200" cy="30" r="6" fill="#fcd34d" stroke="#d97706" strokeWidth="2" />
        <path d="M188 44 q12 -18 24 0 z" fill="url(#ws-gold)" />
        {/* Arch canopy */}
        <path d="M66 132 Q200 44 334 132 L334 152 Q200 78 66 152 Z" fill="url(#ws-arch)" />
        <path d="M66 132 Q200 44 334 132" fill="none" stroke="#fcd34d" strokeWidth="3" />
        {/* Pillars */}
        <rect x="60" y="130" width="26" height="184" rx="7" fill="url(#ws-gold)" />
        <rect x="314" y="130" width="26" height="184" rx="7" fill="url(#ws-gold)" />
        <rect x="56" y="126" width="34" height="12" rx="4" fill="#d97706" />
        <rect x="310" y="126" width="34" height="12" rx="4" fill="#d97706" />
        {/* Pillar pots */}
        <path d="M58 314 q15 18 30 0 z" fill="#7c2d12" />
        <path d="M312 314 q15 18 30 0 z" fill="#7c2d12" />
      </g>

      {/* Floral toran (gentle sway) */}
      <g className="ws-sway">
        {TORAN.map((t, i) => (
          <g key={i}>
            <line x1={t.x} y1="150" x2={t.x} y2={158 + (i % 3) * 6} stroke="#16a34a" strokeWidth="1.5" />
            <circle cx={t.x} cy={162 + (i % 3) * 6} r="5" fill={t.color} />
            <circle cx={t.x} cy={162 + (i % 3) * 6} r="1.6" fill="#fff7ed" />
          </g>
        ))}
      </g>

      {/* Hanging diyas with flickering flames */}
      {[110, 290].map((dx, i) => (
        <g key={dx}>
          <line x1={dx} y1="152" x2={dx} y2="176" stroke="#d97706" strokeWidth="1.5" />
          <path d={`M${dx - 12} 184 q12 12 24 0 z`} fill="#b45309" />
          <ellipse cx={dx} cy="184" rx="12" ry="4" fill="#fcd34d" />
          <g className="ws-flicker" style={{ animationDelay: `${i * 0.4}s` }}>
            <path d={`M${dx} 166 q6 8 0 16 q-6 -8 0 -16 z`} fill="#f59e0b" />
            <path d={`M${dx} 170 q3 5 0 10 q-3 -5 0 -10 z`} fill="#fef3c7" />
          </g>
        </g>
      ))}

      {/* Floor shadow */}
      <ellipse cx="200" cy="320" rx="118" ry="13" fill="#5e0a0a" opacity="0.18" />

      {/* Couple (gentle float) */}
      <g className="ws-float">
        {/* Beating heart above */}
        <path
          className="ws-beat"
          d="M200 182 c-5 -9 -19 -6 -19 4 c0 8 12 14 19 19 c7 -5 19 -11 19 -19 c0 -10 -14 -13 -19 -4 z"
          fill="#ef4444"
        />

        {/* ── Bride ── */}
        <g>
          {/* Lehenga */}
          <path d="M160 312 L172 250 L192 250 L204 312 Z" fill="url(#ws-lehenga)" />
          <path d="M160 312 L204 312 L201 304 L163 304 Z" fill="#fcd34d" />
          {/* Choli */}
          <rect x="171" y="234" width="22" height="20" rx="6" fill="#be185d" />
          {/* Dupatta over shoulder */}
          <path d="M171 236 q-14 24 4 70" fill="none" stroke="#f9a8d4" strokeWidth="5" strokeLinecap="round" opacity="0.9" />
          {/* Neck + head */}
          <rect x="178" y="226" width="8" height="8" fill="#e8b88f" />
          <circle cx="182" cy="218" r="13" fill="#f3c9a0" />
          {/* Hair + bun */}
          <path d="M169 218 a13 13 0 0 1 26 0 q-6 -10 -13 -10 q-7 0 -13 10 z" fill="#3b2417" />
          <circle cx="171" cy="210" r="6" fill="#3b2417" />
          <circle cx="169" cy="205" r="3.2" fill="#f472b6" />
          {/* Face */}
          <circle cx="178" cy="219" r="1.5" fill="#3b2417" />
          <circle cx="186" cy="219" r="1.5" fill="#3b2417" />
          <path d="M179 224 q3 3 6 0" fill="none" stroke="#9d174d" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="182" cy="211" r="1.6" fill="#dc2626" />
          {/* Maang tikka */}
          <line x1="182" y1="207" x2="182" y2="205" stroke="#fcd34d" strokeWidth="1.2" />
        </g>

        {/* ── Groom ── */}
        <g>
          {/* Churidar legs */}
          <rect x="214" y="290" width="7" height="26" rx="3" fill="#fde68a" />
          <rect x="223" y="290" width="7" height="26" rx="3" fill="#fde68a" />
          {/* Sherwani */}
          <path d="M210 296 L209 248 Q222 240 235 248 L234 296 Z" fill="url(#ws-sherwani)" stroke="#e7c873" strokeWidth="1" />
          <line x1="222" y1="250" x2="222" y2="294" stroke="#e7c873" strokeWidth="1.4" />
          {/* Varmala (garland) */}
          <path d="M213 250 q9 18 18 0" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="2 3" strokeLinecap="round" />
          {/* Neck + head */}
          <rect x="218" y="232" width="8" height="8" fill="#d99a6c" />
          <circle cx="222" cy="224" r="13" fill="#e0a679" />
          {/* Hair */}
          <path d="M210 222 a12 12 0 0 1 24 -2 q-12 -8 -24 2 z" fill="#2b1a10" />
          {/* Turban */}
          <path d="M210 216 q12 -16 24 -2 q-2 -10 -12 -10 q-10 0 -12 12 z" fill="url(#ws-gold)" />
          <circle cx="232" cy="208" r="2.4" fill="#ef4444" stroke="#fcd34d" strokeWidth="0.8" />
          <path d="M233 206 q6 -8 3 -16" fill="none" stroke="#fcd34d" strokeWidth="2" strokeLinecap="round" />
          {/* Face */}
          <circle cx="218" cy="225" r="1.5" fill="#2b1a10" />
          <circle cx="226" cy="225" r="1.5" fill="#2b1a10" />
          <path d="M219 229 q3 3 6 0" fill="none" stroke="#7c2d12" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M220 231 q2 2 4 0" fill="none" stroke="#2b1a10" strokeWidth="1.4" strokeLinecap="round" />
        </g>

        {/* Joined hands */}
        <path d="M196 276 q6 6 12 0" fill="none" stroke="#e8b88f" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Showering petals */}
      {PETALS.map((p, i) => (
        <g
          key={i}
          className="ws-petal"
          style={{ animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s`, ['--drift' as string]: `${p.drift}px` }}
        >
          <ellipse cx={p.x} cy="92" rx="3.6" ry="6.4" fill={p.color} transform={`rotate(${i * 25} ${p.x} 92)`} />
        </g>
      ))}

      {/* Sparkles */}
      {SPARKLES.map((s, i) => (
        <Sparkle key={i} x={s.x} y={s.y} delay={i * 0.45} />
      ))}
    </svg>
  );
}
