import React from 'react';
import {
  Easing,
  continueRender,
  delayRender,
  interpolate,
  random,
  staticFile,
} from 'remotion';

/* ── Self-hosted fonts ───────────────────────────────────── */
const loadFonts = () => {
  const handle = delayRender('fonts');
  const defs: [string, string, string][] = [
    ...['400', '500', '600', '700', '800'].map(
      (w) => ['Inter', `fonts/inter-latin-${w}-normal.woff2`, w] as [string, string, string],
    ),
    ...['500', '600'].map(
      (w) => ['JetBrains Mono', `fonts/jetbrains-mono-latin-${w}-normal.woff2`, w] as [string, string, string],
    ),
  ];
  Promise.all(
    defs.map(([family, file, weight]) =>
      new FontFace(family, `url(${staticFile(file)})`, {weight})
        .load()
        .then((f) => document.fonts.add(f)),
    ),
  )
    .then(() => continueRender(handle))
    .catch(() => continueRender(handle));
};
loadFonts();

export const INTER = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif";
export const MONO = "'JetBrains Mono', ui-monospace, monospace";
export const C = {
  bg: '#060709',
  surface: '#0b0d12',
  s2: '#10131a',
  border: 'rgba(255,255,255,0.09)',
  green: '#00b91e',
  soft: '#4ade80',
  red: '#ff5d5d',
  text: '#f8fafc',
  muted: '#a1a1aa',
  dim: '#71717a',
};

/* ── Easing helpers ──────────────────────────────────────── */
export const E = Easing.bezier(0.16, 1, 0.3, 1);
export const prog = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: E});
export const lin = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/* ── Cursor choreography ─────────────────────────────────── */
export type Pt = {f: number; x: number; y: number; click?: boolean};
export type Cur = {x: number; y: number; press: number; clicks: number[]; frame: number};

const move = Easing.inOut(Easing.cubic);

export const cursorAt = (frame: number, pts: Pt[]): Cur => {
  let x = pts[0].x;
  let y = pts[0].y;
  if (frame >= pts[pts.length - 1].f) {
    x = pts[pts.length - 1].x;
    y = pts[pts.length - 1].y;
  } else {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      if (frame >= a.f && frame < b.f) {
        const t = move((frame - a.f) / (b.f - a.f));
        const dist = Math.hypot(b.x - a.x, b.y - a.y);
        x = a.x + (b.x - a.x) * t;
        // gentle human arc on long moves
        y = a.y + (b.y - a.y) * t - Math.sin(t * Math.PI) * Math.min(26, dist * 0.06);
        break;
      }
    }
  }
  const clicks = pts.filter((p) => p.click).map((p) => p.f);
  let press = 0;
  clicks.forEach((cf) => {
    const d = frame - cf;
    if (d >= 0 && d < 9) press = Math.max(press, d < 3 ? d / 3 : 1 - (d - 3) / 6);
  });
  return {x, y, press, clicks, frame};
};

export const Cursor: React.FC<{cur: Cur}> = ({cur}) => (
  <div style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', zIndex: 80}}>
    {cur.clicks.map((cf) => {
      const d = cur.frame - cf;
      if (d < 0 || d > 34) return null;
      const t = d / 34;
      return (
        <React.Fragment key={cf}>
          <div
            style={{
              position: 'absolute',
              left: cur.x - (10 + d * 2.4),
              top: cur.y - (10 + d * 2.4),
              width: 20 + d * 4.8,
              height: 20 + d * 4.8,
              borderRadius: '50%',
              border: `2px solid ${C.soft}`,
              opacity: (1 - t) * 0.9,
              boxShadow: `0 0 18px rgba(74,222,128,${0.5 * (1 - t)})`,
            }}
          />
          {Array.from({length: 10}).map((_, i) => {
            const a = (i / 10) * Math.PI * 2 + 0.3;
            const r0 = 12 + d * 1.7;
            const len = 12 * (1 - t);
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: cur.x + Math.cos(a) * r0,
                  top: cur.y + Math.sin(a) * r0,
                  width: len,
                  height: 2.5,
                  borderRadius: 2,
                  background: C.soft,
                  opacity: 1 - t,
                  transformOrigin: '0 50%',
                  transform: `rotate(${(a * 180) / Math.PI}deg)`,
                }}
              />
            );
          })}
        </React.Fragment>
      );
    })}
    <svg
      width="30"
      height="30"
      viewBox="0 0 24 24"
      style={{
        position: 'absolute',
        left: cur.x - 3,
        top: cur.y - 2,
        transform: `scale(${1 - cur.press * 0.14})`,
        transformOrigin: '4px 3px',
        filter: 'drop-shadow(0 3px 5px rgba(0,0,0,0.55))',
      }}
    >
      <path d="M5 3L19 12L12 14L9 21L5 3Z" fill="#fff" stroke="#05070a" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  </div>
);

/* ── Hover helpers (cursor proximity → 0..1) ─────────────── */
export type Rect = {x: number; y: number; w: number; h: number};
export const hover = (cur: Cur, r: Rect, margin = 26) => {
  const dx = Math.max(r.x - cur.x, 0, cur.x - (r.x + r.w));
  const dy = Math.max(r.y - cur.y, 0, cur.y - (r.y + r.h));
  const t = clamp01(1 - Math.hypot(dx, dy) / margin);
  return t * t * (3 - 2 * t);
};

/** React Bits "SpotlightCard" – a glow that follows the cursor inside a rect. */
export const Spotlight: React.FC<{cur: Cur; rect: Rect; amt: number; color?: string; size?: number}> = ({
  cur,
  rect,
  amt,
  color = 'rgba(0,185,30,0.24)',
  size = 220,
}) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      borderRadius: 'inherit',
      pointerEvents: 'none',
      opacity: amt,
      background: `radial-gradient(${size}px circle at ${cur.x - rect.x}px ${cur.y - rect.y}px, ${color}, transparent 70%)`,
    }}
  />
);

/** React Bits "StarBorder"-style orbiting light on a border. */
export const GlowBorder: React.FC<{
  frame: number;
  radius: number;
  width?: number;
  opacity?: number;
  speed?: number;
  glow?: boolean;
}> = ({frame, radius, width = 2, opacity = 1, speed = 2.2, glow = true}) => {
  const a = (frame * speed) % 360;
  const grad = `conic-gradient(from ${a}deg, transparent 0 58%, rgba(0,185,30,0.15) 66%, ${C.soft} 86%, #eafff0 91%, transparent 100%)`;
  const mask: React.CSSProperties = {
    padding: width,
    WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
    WebkitMaskComposite: 'xor',
    maskComposite: 'exclude',
  };
  return (
    <>
      {glow && (
        <div
          style={{
            position: 'absolute',
            inset: -width,
            borderRadius: radius + width,
            background: grad,
            filter: 'blur(14px)',
            opacity: opacity * 0.55,
            pointerEvents: 'none',
            ...mask,
            padding: width + 4,
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          inset: -width,
          borderRadius: radius + width,
          background: grad,
          opacity,
          pointerEvents: 'none',
          ...mask,
        }}
      />
    </>
  );
};

/* ── Text effects ────────────────────────────────────────── */
/** React Bits "BlurText": words blur-in with stagger. */
export const BlurText: React.FC<{
  text: string;
  frame: number;
  start?: number;
  stagger?: number;
  style?: React.CSSProperties;
}> = ({text, frame, start = 0, stagger = 5, style}) => (
  <div style={{display: 'flex', flexWrap: 'wrap', columnGap: '0.28em', ...style}}>
    {text.split(' ').map((w, i) => {
      const p = prog(frame, start + i * stagger, start + i * stagger + 26);
      return (
        <span
          key={i}
          style={{
            display: 'inline-block',
            opacity: p,
            transform: `translateY(${(1 - p) * 26}px)`,
            filter: `blur(${(1 - p) * 12}px)`,
          }}
        >
          {w}
        </span>
      );
    })}
  </div>
);

/** React Bits "ShinyText": a light sweep across text. */
export const ShinyText: React.FC<{text: string; frame: number; style?: React.CSSProperties; speed?: number}> = ({
  text,
  frame,
  style,
  speed = 3.2,
}) => {
  const pos = 200 - ((frame * speed) % 300);
  return (
    <span
      style={{
        backgroundImage: 'linear-gradient(110deg, #8b8b95 38%, #ffffff 50%, #8b8b95 62%)',
        backgroundSize: '200% 100%',
        backgroundPosition: `${pos}% 0`,
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
        ...style,
      }}
    >
      {text}
    </span>
  );
};

const SCRAMBLE = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#$%&*+=<>';
/** React Bits "DecryptedText": scrambled characters resolve left → right. */
export const DecryptedText: React.FC<{
  text: string;
  frame: number;
  start?: number;
  perChar?: number;
  style?: React.CSSProperties;
}> = ({text, frame, start = 0, perChar = 2.6, style}) => (
  <span style={style}>
    {text.split('').map((ch, i) => {
      const resolveAt = start + 8 + i * perChar;
      if (ch === ' ') return <span key={i}> </span>;
      if (frame >= resolveAt) return <span key={i}>{ch}</span>;
      if (frame < start) return <span key={i} style={{opacity: 0}}>{ch}</span>;
      const r = random(`dec-${i}-${Math.floor(frame / 2)}`);
      return (
        <span key={i} style={{color: C.soft, opacity: 0.85}}>
          {SCRAMBLE[Math.floor(r * SCRAMBLE.length)]}
        </span>
      );
    })}
  </span>
);

export const typed = (text: string, frame: number, a: number, b: number) =>
  text.slice(0, Math.floor(lin(frame, a, b) * text.length));

export const Caret: React.FC<{frame: number; color?: string; h?: number}> = ({frame, color = C.soft, h = 18}) => (
  <span
    style={{
      display: 'inline-block',
      width: 2,
      height: h,
      marginLeft: 2,
      verticalAlign: 'middle',
      background: color,
      opacity: Math.floor(frame / 16) % 2 === 0 ? 1 : 0.1,
    }}
  />
);

/* ── Background: dot grid with a travelling emerald light ── */
export const DotGrid: React.FC<{frame: number; w?: number; h?: number}> = ({frame, w = 1920, h = 1080}) => {
  const cx = w * (0.5 + 0.34 * Math.sin(frame / 150));
  const cy = h * (0.5 + 0.28 * Math.cos(frame / 190));
  return (
    <div style={{position: 'absolute', inset: 0, background: C.bg, overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.10) 1.3px, transparent 1.7px)',
          backgroundSize: '36px 36px',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `radial-gradient(${C.soft} 1.6px, transparent 2.1px)`,
          backgroundSize: '36px 36px',
          opacity: 0.8,
          WebkitMaskImage: `radial-gradient(420px circle at ${cx}px ${cy}px, #000, transparent 100%)`,
          maskImage: `radial-gradient(420px circle at ${cx}px ${cy}px, #000, transparent 100%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: cx - 520,
          top: cy - 520,
          width: 1040,
          height: 1040,
          background: 'radial-gradient(circle, rgba(0,185,30,0.10), transparent 62%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(0,0,0,0.75) 100%)',
        }}
      />
    </div>
  );
};
