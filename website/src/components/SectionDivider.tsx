import React, { useRef } from 'react';
import { motion, useAnimationFrame, useReducedMotion } from 'framer-motion';

export type DividerVariant = 'ribbon' | 'zigzag' | 'beam' | 'ticks';

const MARQUEE_ITEMS = [
  '0 BYTES NEVER UPLOADED',
  '100% LOCAL EXECUTION',
  '9 DOCUMENT FORMATS',
  'FREE & OPEN SOURCE MIT',
  '4 PRIVACY TIERS',
  'OLLAMA READY',
  'HYBRID BM25 + FAISS',
  'LOCAL WI-FI SHARE',
];
const SEP = '\u00A0\u00A0\u00A0\u00A0·\u00A0\u00A0\u00A0\u00A0';
const MARQUEE_CHUNK = MARQUEE_ITEMS.join(SEP) + SEP;

/* 1. Curved Framer/Wix-Style Arch Marquee Ribbon */
const CurvedMarqueeRibbon: React.FC = () => {
  const pathRef = useRef<SVGPathElement>(null);
  const trackARef = useRef<SVGTextPathElement>(null);
  const trackBRef = useRef<SVGTextPathElement>(null);
  const offsetRef = useRef(0);
  const shouldReduceMotion = useReducedMotion();

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion) return;
    const pathEl = pathRef.current;
    const tA = trackARef.current;
    const tB = trackBRef.current;
    if (!pathEl || !tA || !tB) return;

    const pathLen = pathEl.getTotalLength() || 2305;
    const chunkLen = tA.getComputedTextLength() || pathLen;
    const chunkPct = (chunkLen / pathLen) * 100;

    offsetRef.current -= delta * 0.0028;
    if (offsetRef.current <= -chunkPct) {
      offsetRef.current += chunkPct;
    }

    const a = offsetRef.current;
    const b = a + chunkPct;
    tA.setAttribute('startOffset', `${a}%`);
    tB.setAttribute('startOffset', `${b}%`);
  });

  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden bg-[#060709] py-3 select-none"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#060709] to-transparent sm:w-44" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#060709] to-transparent sm:w-44" />

      <svg
        className="h-24 w-full sm:h-28 md:h-32"
        viewBox="0 0 1800 132"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <path ref={pathRef} id="guardragCurvedTextPath" d="M -250,104 Q 900,14 2050,104" />
          <linearGradient id="curvedRibbonTop" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.04)" />
            <stop offset="30%" stopColor="rgba(0,185,30,0.45)" />
            <stop offset="50%" stopColor="rgba(74,222,128,0.75)" />
            <stop offset="70%" stopColor="rgba(0,185,30,0.45)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.04)" />
          </linearGradient>
          <linearGradient id="curvedRibbonBottom" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.02)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.14)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
          </linearGradient>
          <linearGradient id="curvedRibbonFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0b0e14" />
            <stop offset="100%" stopColor="#07090d" />
          </linearGradient>
        </defs>

        <path
          d="M -250,74 Q 900,-16 2050,74 L 2050,126 Q 900,36 -250,126 Z"
          fill="url(#curvedRibbonFill)"
        />
        <path d="M -250,74 Q 900,-16 2050,74" stroke="url(#curvedRibbonTop)" strokeWidth="1.4" />
        <path d="M -250,126 Q 900,36 2050,126" stroke="url(#curvedRibbonBottom)" strokeWidth="1" />

        <text
          fill="#d4d4d8"
          fontSize="14.5"
          fontWeight="600"
          letterSpacing="0.16em"
          fontFamily="'JetBrains Mono', ui-monospace, monospace"
        >
          <textPath ref={trackARef} href="#guardragCurvedTextPath" startOffset="0%">
            {MARQUEE_CHUNK}
          </textPath>
          <textPath ref={trackBRef} href="#guardragCurvedTextPath" startOffset="100%">
            {MARQUEE_CHUNK}
          </textPath>
        </text>
      </svg>
    </div>
  );
};

/* 2. Split-Prism Airgap Gate (animated blade draw + converging light pulses + rotating hex halo) */
const PrismAirgapGate: React.FC = () => (
  <div
    aria-hidden="true"
    className="relative flex w-full items-center justify-center overflow-hidden bg-[#060709] py-6 select-none"
  >
    <svg
      className="h-14 w-full max-w-6xl px-6 sm:px-10"
      viewBox="0 0 1200 56"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <linearGradient id="prismBladeL" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
          <stop offset="65%" stopColor="rgba(255,255,255,0.14)" />
          <stop offset="100%" stopColor="rgba(74,222,128,0.75)" />
        </linearGradient>
        <linearGradient id="prismBladeR" x1="100%" y1="0%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
          <stop offset="65%" stopColor="rgba(255,255,255,0.14)" />
          <stop offset="100%" stopColor="rgba(74,222,128,0.75)" />
        </linearGradient>
      </defs>

      {/* Left chamfered prism blade */}
      <motion.path
        d="M 0,28 L 470,28 L 492,16 L 548,16 L 534,28 L 548,40 L 492,40 L 470,28"
        stroke="url(#prismBladeL)"
        strokeWidth="1.2"
        initial={{ pathLength: 0, opacity: 0.25 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M 380,28 L 470,28 L 492,18 L 542,18 L 530,28 L 542,38 L 492,38 Z"
        fill="rgba(0,185,30,0.08)"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Right chamfered prism blade */}
      <motion.path
        d="M 1200,28 L 730,28 L 708,16 L 652,16 L 666,28 L 652,40 L 708,40 L 730,28"
        stroke="url(#prismBladeR)"
        strokeWidth="1.2"
        initial={{ pathLength: 0, opacity: 0.25 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M 820,28 L 730,28 L 708,18 L 658,18 L 670,28 L 658,38 L 708,38 Z"
        fill="rgba(0,185,30,0.08)"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 1.6 }}
      />

      {/* Converging emerald energy pulses */}
      <motion.circle
        cy={28}
        r={2.5}
        fill="#4ade80"
        initial={{ cx: 120, opacity: 0 }}
        animate={{ cx: [120, 534], opacity: [0, 0.95, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.6 }}
      />
      <motion.circle
        cy={28}
        r={2.5}
        fill="#4ade80"
        initial={{ cx: 1080, opacity: 0 }}
        animate={{ cx: [1080, 666], opacity: [0, 0.95, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.6 }}
      />
    </svg>

    {/* Suspended rotating airgap core */}
    <div className="absolute flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-dashed border-[#00b91e]/55"
      />
      <motion.div
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute flex h-5 w-5 rotate-45 items-center justify-center border border-[#4ade80]/75 bg-[#08100a] shadow-[0_0_22px_rgba(0,185,30,0.6)]"
      >
        <span className="h-1.5 w-1.5 bg-[#4ade80]" />
      </motion.div>
    </div>
  </div>
);

/* 3. Braided Harmonic Lattice (animated waveform draw + sweeping pulse + sequential knot glow) */
const HarmonicLatticeSeam: React.FC = () => {
  const nodes = [200, 400, 600, 800, 1000];
  return (
    <div
      aria-hidden="true"
      className="relative flex w-full items-center justify-center overflow-hidden bg-[#060709] py-5 select-none"
    >
      {/* Sweeping light shimmer across the lattice */}
      <motion.div
        animate={{ x: ['-15%', '115%'] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute inset-y-0 left-0 w-56 bg-gradient-to-r from-transparent via-[#00b91e]/[0.12] to-transparent"
      />

      <svg
        className="relative z-10 h-12 w-full"
        viewBox="0 0 1200 48"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="harmonicMain" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(0,185,30,0)" />
            <stop offset="25%" stopColor="rgba(0,185,30,0.45)" />
            <stop offset="50%" stopColor="rgba(74,222,128,0.88)" />
            <stop offset="75%" stopColor="rgba(0,185,30,0.45)" />
            <stop offset="100%" stopColor="rgba(0,185,30,0)" />
          </linearGradient>
          <linearGradient id="harmonicGhost" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.22)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>

        {/* Primary emerald harmonic curve */}
        <motion.path
          d="M 0,24 C 100,6 100,42 200,24 C 300,6 300,42 400,24 C 500,6 500,42 600,24 C 700,6 700,42 800,24 C 900,6 900,42 1000,24 C 1100,6 1100,42 1200,24"
          stroke="url(#harmonicMain)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0, opacity: 0.3 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        />
        {/* Counter-phase translucent glass echo */}
        <motion.path
          d="M 0,24 C 100,42 100,6 200,24 C 300,42 300,6 400,24 C 500,42 500,6 600,24 C 700,42 700,6 800,24 C 900,42 900,6 1000,24 C 1100,42 1100,6 1200,24"
          stroke="url(#harmonicGhost)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0, opacity: 0.2 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.15, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        />
        <line x1="0" y1="24" x2="1200" y2="24" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

        {/* Sequentially pulsing intersection knot nodes */}
        {nodes.map((cx, idx) => (
          <g key={cx}>
            <motion.circle
              cx={cx}
              cy={24}
              r={4}
              fill="#060709"
              stroke="#4ade80"
              strokeWidth="1.3"
              animate={{ scale: [1, 1.35, 1], opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: idx * 0.32, ease: 'easeInOut' }}
            />
            <circle cx={cx} cy={24} r={1.3} fill="#4ade80" />
          </g>
        ))}
      </svg>
    </div>
  );
};

/* 4. Perspective Cipher Horizon (animated arc draw + sequential aperture pulse) */
const CipherHorizon: React.FC = () => {
  const rays = [-540, -390, -260, -150, -60, 0, 60, 150, 260, 390, 540];
  return (
    <div
      aria-hidden="true"
      className="relative flex w-full items-center justify-center overflow-hidden bg-[#060709] py-6 select-none"
    >
      <motion.div
        animate={{ x: ['-20%', '120%'] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-transparent via-[#00b91e]/[0.1] to-transparent"
      />

      <svg
        className="relative z-10 h-14 w-full max-w-6xl px-6 sm:px-10"
        viewBox="0 0 1200 56"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="horizonFade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="50%" stopColor="rgba(0,185,30,0.65)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>

        {rays.map((offset, idx) => (
          <motion.line
            key={offset}
            x1={600 + offset * 0.28}
            y1={6}
            x2={600 + offset}
            y2={50}
            stroke="rgba(255,255,255,0.11)"
            strokeWidth="1"
            initial={{ opacity: 0.15 }}
            animate={{ opacity: [0.18, 0.55, 0.18] }}
            transition={{ duration: 3.6, repeat: Infinity, delay: idx * 0.15, ease: 'easeInOut' }}
          />
        ))}

        <motion.path
          d="M 80,28 Q 600,12 1120,28"
          stroke="url(#horizonFade)"
          strokeWidth="1.3"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M 80,28 Q 600,44 1120,28"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>

      {/* Center cipher aperture with sequential heartbeat */}
      <div className="absolute z-20 flex items-center gap-1.5 rounded-full border border-[#00b91e]/40 bg-[#070a0e] px-3 py-1 shadow-[0_0_24px_rgba(0,185,30,0.28)]">
        {[0, 1, 2].map((dot) => (
          <motion.span
            key={dot}
            animate={{ scale: [0.85, 1.25, 0.85], opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: dot * 0.28, ease: 'easeInOut' }}
            className={
              dot === 1
                ? 'h-2 w-2 rounded-full bg-[#4ade80] shadow-[0_0_10px_#4ade80]'
                : 'h-1.5 w-1.5 rounded-full bg-[#00b91e]/75'
            }
          />
        ))}
      </div>
    </div>
  );
};

export const SectionDivider: React.FC<{ variant?: DividerVariant }> = ({
  variant = 'beam',
}) => {
  if (variant === 'ribbon') return <CurvedMarqueeRibbon />;
  if (variant === 'zigzag') return <HarmonicLatticeSeam />;
  if (variant === 'ticks') return <CipherHorizon />;
  return <PrismAirgapGate />;
};

export default SectionDivider;
