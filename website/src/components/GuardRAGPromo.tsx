import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';

/* â”€â”€ Self-hosted fonts â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const loadLocalFonts = () => {
  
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
      new FontFace(family, `url(/${file})`, {weight})
        .load()
        .then((f) => document.fonts.add(f)),
    ),
  )
    .then(() => {})
    .catch((e) => {
      console.error(e);
      
    });
};
loadLocalFonts();

const INTER = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif";
const MONO = "'JetBrains Mono', ui-monospace, monospace";

/* â”€â”€ Brand tokens (GuardRAG Obsidian + Emerald) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const BG = '#060709';
const SURFACE = '#0b0d12';
const SURFACE_2 = '#10131a';
const BORDER = 'rgba(255,255,255,0.09)';
const GREEN = '#00b91e';
const GREEN_SOFT = '#4ade80';
const RED = '#ff5d5d';
const TEXT = '#f8fafc';
const MUTED = '#a1a1aa';
const DIM = '#71717a';

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

/* â”€â”€ 60fps Master Timeline (â‰ˆ 59.25 seconds) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
export const PROMO_FPS = 60;
const D = {
  hook: 240,    // 4.0s  â€” Pattern interrupt
  problem: 300, // 5.0s  â€” Loss aversion
  reveal: 300,  // 5.0s  â€” Brand reveal
  upload: 450,  // 7.5s  â€” Step 1: Drop & index locally
  privacy: 480, // 8.0s  â€” Step 2: 4 privacy tiers + live masking
  chat: 540,    // 9.0s  â€” Step 3: Typing, streaming & citations
  models: 330,  // 5.5s  â€” Step 4: Ollama local models
  share: 420,   // 7.0s  â€” Step 5: Office Wi-Fi share & access control
  stats: 270,   // 4.5s  â€” Trust anchor stats wall
  cta: 360,     // 6.0s  â€” Grand finale CTA
};
const T_DUR = 15;

export const PROMO_DURATION =
  D.hook +
  D.problem +
  D.reveal +
  D.upload +
  D.privacy +
  D.chat +
  D.models +
  D.share +
  D.stats +
  D.cta -
  T_DUR * 9;

/* â”€â”€ Motion utilities â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const prog = (frame: number, start: number, dur = 18) =>
  interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE,
  });

const snap = (frame: number, fps: number, delay = 0) =>
  spring({
    frame: frame - delay,
    fps,
    config: {damping: 22, stiffness: 280, mass: 0.75},
  });

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const greenText: React.CSSProperties = {
  background: `linear-gradient(100deg, ${GREEN_SOFT}, ${GREEN} 60%, #86efac)`,
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
};

const Reveal: React.FC<{
  delay?: number;
  dur?: number;
  y?: number;
  x?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({delay = 0, dur = 18, y = 24, x = 0, children, style}) => {
  const frame = useCurrentFrame();
  const p = prog(frame, delay, dur);
  return (
    <div
      style={{
        opacity: p,
        transform: `translate3d(${(1 - p) * x}px, ${(1 - p) * y}px, 0)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/* Clipped editorial headline reveal */
const MaskLine: React.FC<{
  delay?: number;
  dur?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({delay = 0, dur = 18, children, style}) => {
  const frame = useCurrentFrame();
  const p = prog(frame, delay, dur);
  return (
    <div style={{overflow: 'hidden', ...style}}>
      <div
        style={{
          transform: `translate3d(0, ${(1 - p) * 110}%, 0)`,
          opacity: clamp01(p * 3),
        }}
      >
        {children}
      </div>
    </div>
  );
};

/* 21st.dev-inspired Text Shimmer (streaming/status indicator) */
const ShimmerText: React.FC<{
  children: string;
  fontSize?: number;
  speed?: number;
}> = ({children, fontSize = 18, speed = 3.2}) => {
  const frame = useCurrentFrame();
  const pos = (frame * speed) % 240 - 40;
  return (
    <span
      style={{
        fontFamily: INTER,
        fontSize,
        fontWeight: 600,
        backgroundImage: `linear-gradient(90deg, ${DIM} 0%, ${TEXT} ${pos}%, ${GREEN_SOFT} ${pos + 18}%, ${DIM} ${pos + 40}%)`,
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
      }}
    >
      {children}
    </span>
  );
};

/* 21st.dev-inspired Border Beam container (rotating emerald rim light) */
const BorderBeamCard: React.FC<{
  children: React.ReactNode;
  width?: number | string;
  height?: number | string;
  radius?: number;
  active?: boolean;
  speed?: number;
  style?: React.CSSProperties;
}> = ({children, width, height, radius = 22, active = true, speed = 1.6, style}) => {
  const frame = useCurrentFrame();
  const angle = (frame * speed) % 360;
  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        borderRadius: radius,
        padding: 1.5,
        background: active
          ? `conic-gradient(from ${angle}deg at 50% 50%, rgba(255,255,255,0.08) 0deg, rgba(255,255,255,0.08) 250deg, ${GREEN} 310deg, ${GREEN_SOFT} 335deg, rgba(255,255,255,0.08) 360deg)`
          : BORDER,
        boxShadow: active
          ? '0 28px 90px rgba(0,0,0,0.72), 0 0 60px rgba(0,185,30,0.14)'
          : '0 22px 60px rgba(0,0,0,0.55)',
        ...style,
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: radius - 1.5,
          background: SURFACE,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {children}
      </div>
    </div>
  );
};

/* 21st.dev-inspired Glowing Stat Card (hairline grid + corner dot) */
const GlowStatCard: React.FC<{
  value: string;
  label: string;
  delay: number;
  accent?: boolean;
}> = ({value, label, delay, accent = false}) => {
  const frame = useCurrentFrame();
  const p = prog(frame, delay, 18);
  const pulse = 0.55 + Math.sin((frame - delay) / 14) * 0.45;
  return (
    <div
      style={{
        flex: 1,
        opacity: p,
        transform: `translate3d(0, ${(1 - p) * 24}px, 0)`,
        position: 'relative',
        borderRadius: 24,
        border: accent ? '1px solid rgba(0,185,30,0.38)' : `1px solid ${BORDER}`,
        background: SURFACE,
        padding: '46px 24px',
        textAlign: 'center',
        overflow: 'hidden',
        boxShadow: accent ? '0 0 44px rgba(0,185,30,0.14)' : '0 20px 50px rgba(0,0,0,0.5)',
      }}
    >
      {/* Internal architectural grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          pointerEvents: 'none',
        }}
      />
      {/* Corner glowing node */}
      <div
        style={{
          position: 'absolute',
          top: 18,
          right: 18,
          width: 8,
          height: 8,
          borderRadius: 99,
          background: accent ? GREEN_SOFT : '#a1a1aa',
          boxShadow: accent ? `0 0 ${10 + pulse * 10}px ${GREEN_SOFT}` : '0 0 8px rgba(255,255,255,0.4)',
        }}
      />
      <div style={{position: 'relative', zIndex: 2}}>
        <div
          style={{
            fontSize: 112,
            fontWeight: 800,
            letterSpacing: '-0.05em',
            lineHeight: 1,
            ...greenText,
          }}
        >
          {value}
        </div>
        <div style={{fontSize: 24, color: MUTED, marginTop: 14, fontWeight: 500}}>{label}</div>
      </div>
    </div>
  );
};

/* Realistic animated cursor with hover glow & click ripple */
const AnimatedCursor: React.FC<{
  x: number;
  y: number;
  clickFrame?: number;
  visible?: boolean;
}> = ({x, y, clickFrame = -999, visible = true}) => {
  const frame = useCurrentFrame();
  if (!visible) return null;
  const dt = frame - clickFrame;
  const clicking = dt >= 0 && dt < 10;
  const rippleProgress = dt >= 0 && dt <= 26 ? dt / 26 : -1;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        pointerEvents: 'none',
        zIndex: 80,
      }}
    >
      {/* Ambient cursor spotlight */}
      <div
        style={{
          position: 'absolute',
          left: -58,
          top: -58,
          width: 116,
          height: 116,
          borderRadius: 99,
          background: 'radial-gradient(circle, rgba(74,222,128,0.16), transparent 70%)',
        }}
      />
      {/* Click ripple ring */}
      {rippleProgress >= 0 && (
        <div
          style={{
            position: 'absolute',
            left: -26 - rippleProgress * 18,
            top: -26 - rippleProgress * 18,
            width: 52 + rippleProgress * 36,
            height: 52 + rippleProgress * 36,
            borderRadius: 99,
            border: `2px solid rgba(74,222,128,${1 - rippleProgress})`,
            background: `rgba(0,185,30,${0.18 * (1 - rippleProgress)})`,
          }}
        />
      )}
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        style={{
          transform: `scale(${clicking ? 0.84 : 1})`,
          filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.65))',
        }}
      >
        <path
          d="M5 3L19 12L12 14L9 21L5 3Z"
          fill="#ffffff"
          stroke="#060709"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

/* Helper for smooth multi-waypoint cursor movement */
function lerpWaypoints(
  frame: number,
  waypoints: Array<{f: number; x: number; y: number}>,
): {x: number; y: number} {
  if (frame <= waypoints[0].f) return {x: waypoints[0].x, y: waypoints[0].y};
  for (let i = 0; i < waypoints.length - 1; i++) {
    const a = waypoints[i];
    const b = waypoints[i + 1];
    if (frame <= b.f) {
      const p = interpolate(frame, [a.f, b.f], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.inOut(Easing.cubic),
      });
      return {
        x: a.x + (b.x - a.x) * p,
        y: a.y + (b.y - a.y) * p,
      };
    }
  }
  const last = waypoints[waypoints.length - 1];
  return {x: last.x, y: last.y};
}

/* â”€â”€ Persistent background (dot matrix + emerald light) â”€â”€â”€â”€â”€ */
const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const dx = Math.sin(frame / 180) * 14;
  const dy = Math.cos(frame / 210) * 10;
  return (
    <AbsoluteFill style={{background: BG}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(1000px 640px at ${22 + dx}% ${22 + dy}%, rgba(0,185,30,0.16), transparent 68%), radial-gradient(900px 600px at ${80 - dx}% ${80 - dy}%, rgba(0,185,30,0.09), transparent 68%)`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.085) 1px, transparent 1px)',
          backgroundSize: '34px 34px',
          backgroundPosition: `0px ${(frame * 0.35) % 34}px`,
          WebkitMaskImage: 'radial-gradient(ellipse 80% 72% at 50% 50%, black 25%, transparent 100%)',
          maskImage: 'radial-gradient(ellipse 80% 72% at 50% 50%, black 25%, transparent 100%)',
          opacity: 0.45,
        }}
      />
    </AbsoluteFill>
  );
};

/* Minimal chrome progress bar along bottom edge */
const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        bottom: 0,
        height: 4,
        width: `${Math.min(100, (frame / PROMO_DURATION) * 100)}%`,
        background: `linear-gradient(90deg, ${GREEN}, ${GREEN_SOFT})`,
        boxShadow: '0 0 16px rgba(0,185,30,0.65)',
        zIndex: 100,
      }}
    />
  );
};

/* Reusable App Window Header */
const AppWindowBar: React.FC<{title: string; badge?: string}> = ({title, badge}) => (
  <div
    style={{
      height: 46,
      padding: '0 20px',
      borderBottom: `1px solid ${BORDER}`,
      background: '#0e1016',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}
  >
    <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
      <span style={{width: 11, height: 11, borderRadius: 99, background: '#2d3139'}} />
      <span style={{width: 11, height: 11, borderRadius: 99, background: '#2d3139'}} />
      <span style={{width: 11, height: 11, borderRadius: 99, background: '#2d3139'}} />
      <span style={{width: 10}} />
      <Img src={'/assets/logo.png'} style={{width: 20, height: 20, objectFit: 'contain'}} />
      <span style={{fontSize: 15, fontWeight: 600, color: '#d4d4d8', fontFamily: INTER}}>{title}</span>
    </div>
    {badge ? (
      <div
        style={{
          fontFamily: MONO,
          fontSize: 12,
          fontWeight: 600,
          color: GREEN_SOFT,
          padding: '4px 12px',
          borderRadius: 99,
          background: 'rgba(0,185,30,0.12)',
          border: '1px solid rgba(0,185,30,0.35)',
        }}
      >
        {badge}
      </div>
    ) : (
      <div />
    )}
  </div>
);

/* Reusable Editorial Copy Column */
const CopyCol: React.FC<{
  step: string;
  title: React.ReactNode;
  sub: string;
  points: string[];
}> = ({step, title, sub, points}) => (
  <div style={{flex: '0 0 540px', fontFamily: INTER}}>
    <Reveal delay={4} dur={14} y={14}>
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          fontFamily: MONO,
          fontSize: 16,
          fontWeight: 600,
          color: GREEN_SOFT,
          marginBottom: 22,
          letterSpacing: '0.08em',
        }}
      >
        <span style={{width: 28, height: 2, background: GREEN, display: 'inline-block'}} />
        {step}
      </div>
    </Reveal>
    <MaskLine delay={8} dur={18}>
      <div
        style={{
          fontSize: 66,
          fontWeight: 800,
          letterSpacing: '-0.04em',
          lineHeight: 1.06,
          color: TEXT,
        }}
      >
        {title}
      </div>
    </MaskLine>
    <Reveal delay={20} dur={16} y={14} style={{marginTop: 22}}>
      <div style={{fontSize: 25, lineHeight: 1.5, color: MUTED, fontWeight: 400}}>{sub}</div>
    </Reveal>
    <div style={{marginTop: 32, display: 'flex', flexDirection: 'column', gap: 14}}>
      {points.map((pt, i) => (
        <Reveal key={pt} delay={34 + i * 8} dur={14} y={12}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, fontSize: 22, fontWeight: 600, color: '#e4e4e7'}}>
            <span
              style={{
                width: 26,
                height: 26,
                borderRadius: 99,
                background: 'rgba(0,185,30,0.16)',
                border: '1px solid rgba(0,185,30,0.45)',
                color: GREEN_SOFT,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 14,
                flexShrink: 0,
              }}
            >
              âœ“
            </span>
            {pt}
          </div>
        </Reveal>
      ))}
    </div>
  </div>
);

/* â”€â”€ Scene 1: Hook â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const lineW = prog(frame, 68, 28) * 320;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily: INTER}}>
      <AbsoluteFill style={{opacity: 0.28}}>
        <Img
          src={'/assets/hero-gradient.jpg'}
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      </AbsoluteFill>
      <div style={{textAlign: 'center', position: 'relative', zIndex: 2}}>
        <MaskLine delay={8} dur={18}>
          <div style={{fontSize: 144, fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 1.03, color: TEXT}}>
            Your files.
          </div>
        </MaskLine>
        <MaskLine delay={26} dur={18}>
          <div style={{fontSize: 144, fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 1.03, color: TEXT}}>
            Your AI.
          </div>
        </MaskLine>
        <MaskLine delay={46} dur={20}>
          <div style={{fontSize: 144, fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 1.03, ...greenText}}>
            Zero cloud.
          </div>
        </MaskLine>
        <div
          style={{
            height: 3,
            width: lineW,
            margin: '38px auto 28px',
            borderRadius: 99,
            background: `linear-gradient(90deg, transparent, ${GREEN}, transparent)`,
          }}
        />
        <Reveal delay={76} dur={18} y={14}>
          <div style={{fontSize: 34, fontWeight: 500, color: MUTED}}>
            Private document AI that runs completely on your own computer.
          </div>
        </Reveal>
      </div>
    </AbsoluteFill>
  );
};

/* â”€â”€ Scene 2: Problem (Loss Aversion Contrast) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const items = [
    {label: 'API keys & tokens', tag: 'LEAK RISK'},
    {label: 'Client names & emails', tag: 'PII'},
    {label: 'Private contracts', tag: 'LEGAL'},
    {label: 'Internal finance sheets', tag: 'SECRET'},
  ];
  return (
    <AbsoluteFill
      style={{
        fontFamily: INTER,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 110px',
        gap: 90,
      }}
    >
      <div style={{flex: '0 0 680px'}}>
        <MaskLine delay={6} dur={18}>
          <div style={{fontSize: 84, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.06, color: TEXT}}>
            Cloud AI sees
          </div>
        </MaskLine>
        <MaskLine delay={18} dur={18}>
          <div style={{fontSize: 84, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.06, color: TEXT}}>
            every file you upload.
          </div>
        </MaskLine>
        <Reveal delay={40} dur={18} y={16} style={{marginTop: 26}}>
          <div style={{fontSize: 32, lineHeight: 1.5, color: MUTED}}>
            Once a sensitive document leaves your device, you lose control over where it goes or how it is stored.
          </div>
        </Reveal>
        <Reveal delay={138} dur={18} y={14} style={{marginTop: 34}}>
          <div style={{fontSize: 36, fontWeight: 700, color: RED}}>
            One upload. Zero control.
          </div>
        </Reveal>
      </div>

      <div style={{flex: '0 0 640px', display: 'flex', flexDirection: 'column', gap: 18}}>
        {items.map((it, i) => {
          const s = snap(frame, fps, 36 + i * 12);
          const hot = prog(frame, 112 + i * 10, 14);
          return (
            <div
              key={it.label}
              style={{
                opacity: s,
                transform: `translate3d(${(1 - s) * 44}px, 0, 0)`,
                padding: '24px 28px',
                borderRadius: 18,
                background: `rgba(255,93,93,${0.04 + hot * 0.1})`,
                border: `1px solid rgba(255,93,93,${0.16 + hot * 0.55})`,
                boxShadow: hot > 0.1 ? `0 0 ${hot * 30}px rgba(255,93,93,${hot * 0.22})` : 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <span style={{width: 12, height: 12, borderRadius: 99, background: RED}} />
                <span style={{fontSize: 28, fontWeight: 600, color: TEXT}}>{it.label}</span>
              </div>
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: 14,
                  fontWeight: 600,
                  color: hot > 0.3 ? RED : MUTED,
                  padding: '5px 12px',
                  borderRadius: 8,
                  border: `1px solid rgba(255,93,93,${0.25 + hot * 0.4})`,
                }}
              >
                {it.tag}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* â”€â”€ Scene 3: Brand Reveal â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const RevealScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const badge = snap(frame, fps, 6);
  const pills = ['100% Offline', '4 Privacy Tiers', 'Free & Open Source'];

  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily: INTER, gap: 36}}>
      <div
        style={{
          opacity: badge,
          transform: `translate3d(0, ${(1 - badge) * 26}px, 0)`,
        }}
      >
        <BorderBeamCard width={148} height={148} radius={38} speed={2.2}>
          <div style={{width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Img src={'/assets/logo.png'} style={{width: 92, height: 92, objectFit: 'contain'}} />
          </div>
        </BorderBeamCard>
      </div>

      <Reveal delay={20} dur={18} y={16}>
        <Img src={'/assets/wordmark.png'} style={{height: 76, width: 'auto', objectFit: 'contain'}} />
      </Reveal>

      <MaskLine delay={38} dur={20}>
        <div style={{fontSize: 94, fontWeight: 800, letterSpacing: '-0.045em', color: TEXT, textAlign: 'center'}}>
          Keep your files. <span style={greenText}>Keep your AI.</span>
        </div>
      </MaskLine>

      <Reveal delay={64} dur={16} y={14}>
        <div style={{fontSize: 32, color: MUTED, fontWeight: 500}}>
          A local document workspace built for real privacy.
        </div>
      </Reveal>

      <div style={{display: 'flex', gap: 18, marginTop: 10}}>
        {pills.map((p, i) => (
          <Reveal key={p} delay={92 + i * 10} dur={16} y={12}>
            <div
              style={{
                fontFamily: MONO,
                fontSize: 18,
                fontWeight: 600,
                color: GREEN_SOFT,
                padding: '10px 22px',
                borderRadius: 99,
                background: 'rgba(0,185,30,0.10)',
                border: '1px solid rgba(0,185,30,0.38)',
              }}
            >
              {p}
            </div>
          </Reveal>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* â”€â”€ Scene 4: Step 1 â€” Interactive Upload & Indexing UI â”€â”€â”€â”€â”€ */
const UploadDemoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const dropped = frame >= 120;
  const processing = frame >= 198;
  const done = frame >= 375;
  const pct = Math.round(
    interpolate(frame, [205, 370], [0, 100], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    }),
  );
  const stageLabel = done
    ? 'Ready â€” 142 chunks indexed locally'
    : pct < 28
      ? 'Parsing PDF, Excel & slides...'
      : pct < 56
        ? 'Scanning for prompt injections...'
        : pct < 82
          ? 'Masking PII & API credentials...'
          : 'Building local FAISS vector index...';

  const cursor = lerpWaypoints(frame, [
    {f: 20, x: 960, y: 540},
    {f: 105, x: 560, y: 245},
    {f: 140, x: 560, y: 245},
    {f: 185, x: 240, y: 470},
    {f: 220, x: 240, y: 470},
    {f: 390, x: 760, y: 500},
  ]);

  const files = ['Q4_Security_Audit.pdf', 'Budget_2026.xlsx', 'Board_Deck.pptx'];

  return (
    <AbsoluteFill
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        padding: '0 84px',
        gap: 64,
      }}
    >
      <CopyCol
        step="STEP 01 Â· UPLOAD"
        title={
          <>
            Drop any file.
            <br />
            <span style={greenText}>Indexed locally.</span>
          </>
        }
        sub="Drag in PDFs, spreadsheets, slides, or docs. Nothing ever leaves your computer."
        points={[
          '9 formats supported offline',
          'Auto-masks secrets during ingest',
          'Zero cloud upload fees',
        ]}
      />

      <div style={{flex: 1, display: 'flex', justifyContent: 'center'}}>
        <Reveal delay={14} dur={20} x={40} y={0} style={{width: '100%'}}>
          <BorderBeamCard width={1140} height={660} radius={22}>
            <AppWindowBar title="GuardRAG Workspace" badge="100% Offline" />
            <div style={{padding: '44px 54px', fontFamily: INTER, position: 'relative', height: '100%'}}>
              <div style={{fontSize: 30, fontWeight: 700, color: TEXT, textAlign: 'center', marginBottom: 28}}>
                How can I help with your documents today?
              </div>

              {/* Dropzone */}
              <div
                style={{
                  border: dropped
                    ? '2px dashed rgba(0,185,30,0.65)'
                    : '2px dashed rgba(255,255,255,0.16)',
                  background: dropped ? 'rgba(0,185,30,0.06)' : SURFACE_2,
                  borderRadius: 18,
                  padding: '44px 28px',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    width: 54,
                    height: 54,
                    margin: '0 auto 16px',
                    borderRadius: 14,
                    background: 'rgba(0,185,30,0.14)',
                    border: '1px solid rgba(0,185,30,0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 24,
                    color: GREEN_SOFT,
                  }}
                >
                  â†‘
                </div>
                <div style={{fontSize: 22, fontWeight: 600, color: TEXT}}>
                  Drop documents here or <span style={{color: GREEN_SOFT}}>browse files</span>
                </div>
                <div style={{fontSize: 15, color: DIM, marginTop: 8, fontFamily: MONO}}>
                  PDF Â· XLSX Â· PPTX Â· DOCX Â· HTML Â· TXT Â· MD Â· CSV Â· JSON
                </div>
              </div>

              {/* Dropped file chips */}
              <div style={{display: 'flex', gap: 12, marginTop: 22, minHeight: 42}}>
                {dropped &&
                  files.map((f, i) => {
                    const p = prog(frame, 122 + i * 8, 12);
                    return (
                      <div
                        key={f}
                        style={{
                          opacity: p,
                          transform: `translate3d(0, ${(1 - p) * 14}px, 0)`,
                          padding: '9px 14px',
                          borderRadius: 10,
                          background: SURFACE_2,
                          border: `1px solid ${BORDER}`,
                          fontFamily: MONO,
                          fontSize: 14,
                          color: '#e4e4e7',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                        }}
                      >
                        <span style={{color: GREEN_SOFT, fontWeight: 700}}>{f.split('.').pop()?.toUpperCase()}</span>
                        {f}
                      </div>
                    );
                  })}
              </div>

              {/* Process button & progress bar */}
              <div style={{marginTop: 26, display: 'flex', alignItems: 'center', gap: 20}}>
                <div
                  style={{
                    padding: '14px 32px',
                    borderRadius: 12,
                    fontSize: 18,
                    fontWeight: 700,
                    background: done ? 'rgba(0,185,30,0.18)' : processing ? '#135c20' : GREEN,
                    color: done ? GREEN_SOFT : processing ? TEXT : '#041206',
                    border: done ? '1px solid rgba(0,185,30,0.5)' : 'none',
                    boxShadow: !processing && dropped ? '0 0 28px rgba(0,185,30,0.45)' : 'none',
                  }}
                >
                  {done ? 'Indexed âœ“' : processing ? 'Processing...' : 'Process Files'}
                </div>

                {processing && (
                  <div style={{flex: 1}}>
                    <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 8}}>
                      {done ? (
                        <span style={{fontSize: 16, fontWeight: 600, color: GREEN_SOFT}}>{stageLabel}</span>
                      ) : (
                        <ShimmerText fontSize={16}>{stageLabel}</ShimmerText>
                      )}
                      <span style={{fontFamily: MONO, fontSize: 16, fontWeight: 600, color: GREEN_SOFT}}>
                        {pct}%
                      </span>
                    </div>
                    <div style={{height: 10, borderRadius: 99, background: '#171a22', overflow: 'hidden'}}>
                      <div
                        style={{
                          width: `${pct}%`,
                          height: '100%',
                          background: `linear-gradient(90deg, ${GREEN}, ${GREEN_SOFT})`,
                          borderRadius: 99,
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <AnimatedCursor
                x={cursor.x}
                y={cursor.y}
                clickFrame={frame >= 180 ? 196 : 118}
              />
            </div>
          </BorderBeamCard>
        </Reveal>
      </div>
    </AbsoluteFill>
  );
};

/* â”€â”€ Scene 5: Step 2 â€” Privacy Tiers + Live Masking â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const PrivacyDemoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const tiers = [
    {name: 'Public', desc: 'Blocks prompt injections and jailbreaks.'},
    {name: 'Internal', desc: 'Blocks API keys, passwords, and tokens.'},
    {name: 'Confidential', desc: 'Masks names, emails, phones, and SSNs.'},
    {name: 'Restricted', desc: 'Strict lock for legal and medical files.'},
  ];
  const selected = frame < 155 ? 1 : frame < 285 ? 2 : 3;
  const masked = frame >= 168;

  const cursor = lerpWaypoints(frame, [
    {f: 40, x: 520, y: 120},
    {f: 140, x: 320, y: 292},
    {f: 185, x: 320, y: 292},
    {f: 270, x: 320, y: 392},
    {f: 330, x: 320, y: 392},
  ]);

  return (
    <AbsoluteFill
      style={{
        flexDirection: 'row-reverse',
        alignItems: 'center',
        padding: '0 84px',
        gap: 64,
      }}
    >
      <CopyCol
        step="STEP 02 Â· PRIVACY"
        title={
          <>
            Hide secrets
            <br />
            <span style={greenText}>before AI reads.</span>
          </>
        }
        sub="Switch between four protection levels anytime with live automatic redaction."
        points={[
          'Blocks leaked API keys instantly',
          'Replaces personal names & emails',
          'Custom rules per team or file',
        ]}
      />

      <div style={{flex: 1, display: 'flex', justifyContent: 'center'}}>
        <Reveal delay={12} dur={20} x={-40} y={0} style={{width: '100%'}}>
          <BorderBeamCard width={1140} height={660} radius={22}>
            <AppWindowBar title="Security & Privacy Controls" badge={`Policy: ${tiers[selected].name}`} />
            <div style={{padding: '32px 42px', fontFamily: INTER, position: 'relative', height: '100%'}}>
              <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
                {tiers.map((t, i) => {
                  const isActive = i === selected;
                  return (
                    <div
                      key={t.name}
                      style={{
                        padding: '18px 24px',
                        borderRadius: 14,
                        background: isActive ? 'rgba(0,185,30,0.11)' : SURFACE_2,
                        border: isActive ? '1.5px solid rgba(0,185,30,0.62)' : `1px solid ${BORDER}`,
                        boxShadow: isActive ? '0 0 28px rgba(0,185,30,0.16)' : 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                        <div
                          style={{
                            width: 16,
                            height: 16,
                            borderRadius: 99,
                            background: isActive ? GREEN_SOFT : 'transparent',
                            border: isActive ? `2px solid ${GREEN_SOFT}` : '2px solid #52525b',
                            boxShadow: isActive ? `0 0 12px ${GREEN}` : 'none',
                          }}
                        />
                        <div>
                          <div style={{fontSize: 22, fontWeight: 700, color: isActive ? GREEN_SOFT : TEXT}}>
                            {t.name}
                          </div>
                          <div style={{fontSize: 16, color: MUTED, marginTop: 3}}>{t.desc}</div>
                        </div>
                      </div>
                      {isActive && (
                        <div
                          style={{
                            fontFamily: MONO,
                            fontSize: 13,
                            fontWeight: 700,
                            color: GREEN_SOFT,
                            padding: '5px 12px',
                            borderRadius: 8,
                            background: 'rgba(0,185,30,0.16)',
                          }}
                        >
                          ACTIVE
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Live Redaction Preview Strip */}
              <div
                style={{
                  marginTop: 22,
                  padding: '18px 22px',
                  borderRadius: 14,
                  background: '#07090d',
                  border: `1px solid ${BORDER}`,
                  fontFamily: MONO,
                  fontSize: 16,
                  lineHeight: 1.7,
                  color: '#d4d4d8',
                }}
              >
                <div style={{fontSize: 12, color: DIM, marginBottom: 6, letterSpacing: '0.08em'}}>
                  LIVE REDACTION PREVIEW
                </div>
                <div>
                  Owner:{' '}
                  <span style={{color: masked ? GREEN_SOFT : '#fca5a5', fontWeight: 600}}>
                    {masked ? '[PERSON_1]' : 'Jane Miller'}
                  </span>
                  {'   '}Â·{'   '}Key:{' '}
                  <span style={{color: masked ? GREEN_SOFT : '#fca5a5', fontWeight: 600}}>
                    {masked ? '[REDACTED_API_KEY]' : 'sk-live-94a2f8b1...'}
                  </span>
                </div>
              </div>

              <AnimatedCursor
                x={cursor.x}
                y={cursor.y}
                clickFrame={frame >= 260 ? 284 : 154}
              />
            </div>
          </BorderBeamCard>
        </Reveal>
      </div>
    </AbsoluteFill>
  );
};

/* â”€â”€ Scene 6: Step 3 â€” Typing, Streaming & Citation Click â”€â”€â”€ */
const ChatDemoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const question = 'What are the main Q4 security risks?';
  const typedLen = Math.floor(
    interpolate(frame, [46, 150], [0, question.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );
  const sent = frame >= 186;
  const searching = frame >= 190 && frame < 245;
  const answer =
    'Two risks are highlighted in Q4_Security_Audit.pdf: unrotated API tokens in legacy builds and missing access limits on shared LAN links.';
  const streamLen = Math.floor(
    interpolate(frame, [245, 365], [0, answer.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );
  const citeOpen = frame >= 412;

  const cursor = lerpWaypoints(frame, [
    {f: 10, x: 760, y: 400},
    {f: 40, x: 260, y: 540},
    {f: 155, x: 260, y: 540},
    {f: 178, x: 1020, y: 540},
    {f: 210, x: 1020, y: 540},
    {f: 398, x: 220, y: 318},
    {f: 430, x: 220, y: 318},
  ]);

  return (
    <AbsoluteFill
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        padding: '0 84px',
        gap: 64,
      }}
    >
      <CopyCol
        step="STEP 03 Â· ANSWERS"
        title={
          <>
            Verified answers.
            <br />
            <span style={greenText}>Every source cited.</span>
          </>
        }
        sub="Strict document-only retrieval blocks off-topic guesses and shows exact page proof."
        points={[
          'Real-time streaming replies',
          'Exact page & score citations',
          'Built-in offline audio summary',
        ]}
      />

      <div style={{flex: 1, display: 'flex', justifyContent: 'center'}}>
        <Reveal delay={12} dur={20} x={40} y={0} style={{width: '100%'}}>
          <BorderBeamCard width={1140} height={660} radius={22}>
            <AppWindowBar title="Q4_Security_Audit.pdf" badge="Strict RAG Active" />
            <div style={{padding: '32px 42px', fontFamily: INTER, position: 'relative', height: 614, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
              {/* Messages */}
              <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
                {sent && (
                  <Reveal delay={186} dur={12} y={14} style={{alignSelf: 'flex-end'}}>
                    <div
                      style={{
                        background: '#161b26',
                        border: `1px solid ${BORDER}`,
                        padding: '15px 22px',
                        borderRadius: '16px 16px 4px 16px',
                        fontSize: 21,
                        color: TEXT,
                        maxWidth: 680,
                      }}
                    >
                      {question}
                    </div>
                  </Reveal>
                )}

                {searching && (
                  <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '8px 4px'}}>
                    <Img src={'/assets/logo.png'} style={{width: 28, height: 28, objectFit: 'contain'}} />
                    <ShimmerText fontSize={20}>Searching verified document chunks...</ShimmerText>
                  </div>
                )}

                {frame >= 245 && (
                  <div style={{display: 'flex', alignItems: 'flex-start', gap: 16}}>
                    <Img src={'/assets/logo.png'} style={{width: 30, height: 30, objectFit: 'contain', marginTop: 4}} />
                    <div style={{flex: 1}}>
                      <div style={{fontSize: 22, lineHeight: 1.55, color: '#e4e4e7'}}>
                        {answer.slice(0, streamLen)}
                        {streamLen < answer.length && (
                          <span style={{color: GREEN_SOFT}}>â–Œ</span>
                        )}
                      </div>

                      {streamLen >= answer.length && (
                        <Reveal delay={368} dur={14} y={10} style={{marginTop: 18, display: 'flex', gap: 12}}>
                          <div
                            style={{
                              padding: '8px 14px',
                              borderRadius: 10,
                              background: citeOpen ? 'rgba(0,185,30,0.18)' : 'rgba(0,185,30,0.09)',
                              border: `1px solid rgba(0,185,30,${citeOpen ? '0.7' : '0.35'})`,
                              fontFamily: MONO,
                              fontSize: 14,
                              fontWeight: 600,
                              color: GREEN_SOFT,
                            }}
                          >
                            [1] Q4_Security_Audit.pdf Â· Page 4 Â· 94%
                          </div>
                          <div
                            style={{
                              padding: '8px 14px',
                              borderRadius: 10,
                              background: SURFACE_2,
                              border: `1px solid ${BORDER}`,
                              fontFamily: MONO,
                              fontSize: 14,
                              color: MUTED,
                            }}
                          >
                            [2] Page 9 Â· 88%
                          </div>
                        </Reveal>
                      )}

                      {citeOpen && (
                        <Reveal delay={412} dur={16} y={12} style={{marginTop: 16}}>
                          <div
                            style={{
                              padding: '16px 20px',
                              borderRadius: 12,
                              background: '#08100a',
                              border: '1px solid rgba(0,185,30,0.38)',
                              fontSize: 16,
                              lineHeight: 1.5,
                              color: '#d4d4d8',
                            }}
                          >
                            <div style={{fontFamily: MONO, fontSize: 12, color: GREEN_SOFT, marginBottom: 6}}>
                              SOURCE EXCERPT Â· PAGE 4
                            </div>
                            â€œLegacy build runners retain long-lived API tokens without scheduled rotation, increasing exposure risk...â€
                          </div>
                        </Reveal>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Input bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '12px 14px 12px 22px',
                  borderRadius: 16,
                  background: SURFACE_2,
                  border: frame >= 40 && !sent ? '1px solid rgba(0,185,30,0.55)' : `1px solid ${BORDER}`,
                }}
              >
                <div style={{flex: 1, fontSize: 20, color: sent ? DIM : TEXT}}>
                  {sent
                    ? 'Ask a follow-up about your document...'
                    : typedLen > 0
                      ? question.slice(0, typedLen)
                      : 'Ask anything about Q4_Security_Audit.pdf...'}
                  {!sent && frame >= 40 && Math.floor(frame / 16) % 2 === 0 && (
                    <span style={{color: GREEN_SOFT}}>|</span>
                  )}
                </div>
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 12,
                    background: GREEN,
                    color: '#041206',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 22,
                    fontWeight: 800,
                    boxShadow: '0 0 22px rgba(0,185,30,0.45)',
                  }}
                >
                  â†‘
                </div>
              </div>

              <AnimatedCursor
                x={cursor.x}
                y={cursor.y}
                clickFrame={frame >= 380 ? 410 : frame >= 170 ? 185 : 44}
              />
            </div>
          </BorderBeamCard>
        </Reveal>
      </div>
    </AbsoluteFill>
  );
};

/* â”€â”€ Scene 7: Step 4 â€” Local Models (Ollama Grid) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const ModelsDemoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const models = [
    {name: 'qwen2.5:3b', role: 'Fast everyday RAG', size: '1.9 GB'},
    {name: 'llama3.2:3b', role: 'Balanced reasoning', size: '2.0 GB'},
    {name: 'gemma3:4b', role: 'Sharp summaries', size: '3.3 GB'},
    {name: 'mistral:7b', role: 'Deep document analysis', size: '4.1 GB'},
  ];
  const activeIdx = frame < 150 ? 0 : frame < 235 ? 1 : 3;

  const cursor = lerpWaypoints(frame, [
    {f: 20, x: 400, y: 120},
    {f: 140, x: 760, y: 200},
    {f: 170, x: 760, y: 200},
    {f: 225, x: 760, y: 400},
    {f: 265, x: 760, y: 400},
  ]);

  return (
    <AbsoluteFill
      style={{
        flexDirection: 'row-reverse',
        alignItems: 'center',
        padding: '0 84px',
        gap: 64,
      }}
    >
      <CopyCol
        step="STEP 04 Â· MODELS"
        title={
          <>
            Pick any
            <br />
            <span style={greenText}>Ollama model.</span>
          </>
        }
        sub="Swap between lightweight speed or deep reasoning directly inside the app."
        points={[
          'Live Ollama online indicator',
          'Works completely air-gapped',
          'Zero vendor lock-in ever',
        ]}
      />

      <div style={{flex: 1, display: 'flex', justifyContent: 'center'}}>
        <Reveal delay={12} dur={20} x={-40} y={0} style={{width: '100%'}}>
          <BorderBeamCard width={1140} height={600} radius={22}>
            <AppWindowBar title="Compute & Local LLM" badge="â— Ollama: Online" />
            <div style={{padding: '44px', fontFamily: INTER, position: 'relative', height: '100%'}}>
              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22}}>
                {models.map((m, i) => {
                  const isSelected = i === activeIdx;
                  return (
                    <div
                      key={m.name}
                      style={{
                        padding: '32px 28px',
                        borderRadius: 18,
                        background: isSelected ? 'rgba(0,185,30,0.10)' : SURFACE_2,
                        border: isSelected ? '1.5px solid rgba(0,185,30,0.65)' : `1px solid ${BORDER}`,
                        boxShadow: isSelected ? '0 0 36px rgba(0,185,30,0.18)' : 'none',
                      }}
                    >
                      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                        <span style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: isSelected ? GREEN_SOFT : TEXT}}>
                          {m.name}
                        </span>
                        <span style={{fontFamily: MONO, fontSize: 14, color: DIM}}>{m.size}</span>
                      </div>
                      <div style={{fontSize: 19, color: MUTED, marginTop: 14}}>{m.role}</div>
                      <div
                        style={{
                          marginTop: 22,
                          fontFamily: MONO,
                          fontSize: 13,
                          fontWeight: 700,
                          color: isSelected ? GREEN_SOFT : DIM,
                        }}
                      >
                        {isSelected ? 'âœ“ ACTIVE MODEL' : 'READY LOCALLY'}
                      </div>
                    </div>
                  );
                })}
              </div>

              <AnimatedCursor
                x={cursor.x}
                y={cursor.y}
                clickFrame={frame >= 210 ? 234 : 149}
              />
            </div>
          </BorderBeamCard>
        </Reveal>
      </div>
    </AbsoluteFill>
  );
};

/* â”€â”€ Scene 8: Step 5 â€” Office Wi-Fi Sharing â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const ShareDemoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const generated = frame >= 165;
  const copied = frame >= 292;
  const url = 'http://192.168.1.24:8000/?share=a9f3k2';
  const typedUrl = Math.floor(
    interpolate(frame, [168, 224], [0, url.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );

  const cursor = lerpWaypoints(frame, [
    {f: 25, x: 400, y: 200},
    {f: 152, x: 890, y: 405},
    {f: 185, x: 890, y: 405},
    {f: 280, x: 960, y: 515},
    {f: 330, x: 960, y: 515},
  ]);

  const controls = [
    {label: 'CHAT PERMISSION', value: 'Interactive (Allow Chatting)'},
    {label: 'PAST HISTORY', value: 'Clean Slate (Hidden)'},
    {label: 'SYNC MODE', value: 'Isolated Guest Thread'},
    {label: 'PRIVACY POLICY', value: 'Confidential Â· Locked'},
  ];

  return (
    <AbsoluteFill
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        padding: '0 84px',
        gap: 64,
      }}
    >
      <CopyCol
        step="STEP 05 Â· SHARE"
        title={
          <>
            Share across
            <br />
            <span style={greenText}>office Wi-Fi.</span>
          </>
        }
        sub="Let teammates chat with your documents safely â€” without uploading to any cloud."
        points={[
          'View-only or live guest chat',
          'Host locks privacy policy',
          'Revoke access in one click',
        ]}
      />

      <div style={{flex: 1, display: 'flex', justifyContent: 'center'}}>
        <Reveal delay={12} dur={20} x={40} y={0} style={{width: '100%'}}>
          <BorderBeamCard width={1140} height={630} radius={22}>
            <AppWindowBar title="Host Sharing & Access Control" badge="LAN Only" />
            <div style={{padding: '38px 46px', fontFamily: INTER, position: 'relative', height: '100%'}}>
              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18}}>
                {controls.map((c) => (
                  <div
                    key={c.label}
                    style={{
                      padding: '18px 22px',
                      borderRadius: 14,
                      background: SURFACE_2,
                      border: `1px solid ${BORDER}`,
                    }}
                  >
                    <div style={{fontFamily: MONO, fontSize: 12, color: DIM, letterSpacing: '0.08em'}}>
                      {c.label}
                    </div>
                    <div style={{fontSize: 20, fontWeight: 600, color: TEXT, marginTop: 8}}>
                      {c.value}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{marginTop: 28, display: 'flex', justifyContent: 'flex-end'}}>
                <div
                  style={{
                    padding: '15px 34px',
                    borderRadius: 12,
                    background: GREEN,
                    color: '#041206',
                    fontSize: 19,
                    fontWeight: 700,
                    boxShadow: '0 0 28px rgba(0,185,30,0.45)',
                  }}
                >
                  Generate Share Link
                </div>
              </div>

              {generated && (
                <Reveal delay={165} dur={16} y={14} style={{marginTop: 28}}>
                  <div
                    style={{
                      padding: '16px 20px',
                      borderRadius: 14,
                      background: '#070a0e',
                      border: '1px solid rgba(0,185,30,0.45)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 16,
                    }}
                  >
                    <span style={{fontFamily: MONO, fontSize: 20, color: GREEN_SOFT}}>
                      {url.slice(0, typedUrl)}
                    </span>
                    <div
                      style={{
                        padding: '10px 24px',
                        borderRadius: 10,
                        background: copied ? 'rgba(0,185,30,0.22)' : 'rgba(255,255,255,0.08)',
                        border: copied ? '1px solid rgba(0,185,30,0.6)' : `1px solid ${BORDER}`,
                        fontSize: 17,
                        fontWeight: 700,
                        color: copied ? GREEN_SOFT : TEXT,
                      }}
                    >
                      {copied ? 'Copied âœ“' : 'Copy'}
                    </div>
                  </div>
                </Reveal>
              )}

              <AnimatedCursor
                x={cursor.x}
                y={cursor.y}
                clickFrame={frame >= 260 ? 291 : 164}
              />
            </div>
          </BorderBeamCard>
        </Reveal>
      </div>
    </AbsoluteFill>
  );
};

/* â”€â”€ Scene 9: Proof Wall (21st.dev Glowing Cards) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const StatsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const count = (to: number, start: number) =>
    Math.round(
      interpolate(frame, [start, start + 34], [0, to], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: EASE,
      }),
    );

  const formats = ['PDF', 'XLSX', 'PPTX', 'DOCX', 'HTML', 'TXT', 'MD', 'CSV', 'JSON'];

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: INTER,
        padding: '0 88px',
        gap: 54,
      }}
    >
      <MaskLine delay={4} dur={18}>
        <div style={{fontSize: 82, fontWeight: 800, letterSpacing: '-0.04em', color: TEXT}}>
          Built for <span style={greenText}>real privacy.</span>
        </div>
      </MaskLine>

      <div style={{display: 'flex', gap: 26, width: '100%'}}>
        <GlowStatCard value="0" label="bytes sent to cloud" delay={14} accent />
        <GlowStatCard value={String(count(4, 22))} label="privacy tiers" delay={22} />
        <GlowStatCard value={String(count(9, 30))} label="file formats" delay={30} />
        <GlowStatCard value={`${count(100, 38)}%`} label="free & open source" delay={38} accent />
      </div>

      <div style={{display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center'}}>
        {formats.map((f, i) => (
          <Reveal key={f} delay={56 + i * 4} dur={14} y={10}>
            <div
              style={{
                fontFamily: MONO,
                fontSize: 22,
                fontWeight: 600,
                color: '#e4e4e7',
                padding: '10px 20px',
                borderRadius: 10,
                background: SURFACE_2,
                border: `1px solid ${BORDER}`,
              }}
            >
              {f}
            </div>
          </Reveal>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* â”€â”€ Scene 10: Grand Finale CTA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const cmd = 'pip install guard-rag && guard-rag';
  const typedLen = Math.floor(
    interpolate(frame, [62, 152], [0, cmd.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );
  const cursorOn = Math.floor(frame / 18) % 2 === 0 || typedLen < cmd.length;

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: INTER,
        gap: 34,
      }}
    >
      <AbsoluteFill style={{opacity: 0.25}}>
        <Img
          src={'/assets/hero-gradient.jpg'}
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      </AbsoluteFill>

      <Reveal delay={6} dur={18} y={20} style={{position: 'relative', zIndex: 2}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
          <BorderBeamCard width={104} height={104} radius={28} speed={2.5}>
            <div style={{width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Img src={'/assets/logo.png'} style={{width: 66, height: 66, objectFit: 'contain'}} />
            </div>
          </BorderBeamCard>
          <Img src={'/assets/wordmark.png'} style={{height: 70, width: 'auto', objectFit: 'contain'}} />
        </div>
      </Reveal>

      <MaskLine delay={22} dur={20} style={{position: 'relative', zIndex: 2}}>
        <div style={{fontSize: 96, fontWeight: 800, letterSpacing: '-0.045em', color: TEXT, textAlign: 'center'}}>
          Private AI, <span style={greenText}>built to stay yours.</span>
        </div>
      </MaskLine>

      <Reveal delay={46} dur={18} y={16} style={{position: 'relative', zIndex: 2}}>
        <BorderBeamCard radius={18} speed={2.0}>
          <div
            style={{
              padding: '24px 44px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 18,
              fontFamily: MONO,
              fontSize: 38,
              fontWeight: 600,
              background: '#0a0c11',
            }}
          >
            <span style={{color: GREEN}}>$</span>
            <span style={{color: TEXT, minWidth: 800, textAlign: 'left'}}>
              {cmd.slice(0, typedLen)}
              <span style={{color: GREEN_SOFT, opacity: cursorOn ? 1 : 0}}>â–Œ</span>
            </span>
          </div>
        </BorderBeamCard>
      </Reveal>

      <Reveal delay={165} dur={18} y={10} style={{position: 'relative', zIndex: 2}}>
        <div style={{fontFamily: MONO, fontSize: 24, color: MUTED, fontWeight: 500}}>
          github.com/sowmiyan-s &nbsp;Â·&nbsp; sowmiyan.me
        </div>
      </Reveal>
    </AbsoluteFill>
  );
};

/* â”€â”€ Master 1-Minute Launch Film â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
export const GuardRAGPromo: React.FC = () => {
  const t = linearTiming({durationInFrames: T_DUR});
  return (
    <AbsoluteFill style={{background: BG}}>
      <Backdrop />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={D.hook}>
          <HookScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={t} />

        <TransitionSeries.Sequence durationInFrames={D.problem}>
          <ProblemScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={t} />

        <TransitionSeries.Sequence durationInFrames={D.reveal}>
          <RevealScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={t} />

        <TransitionSeries.Sequence durationInFrames={D.upload}>
          <UploadDemoScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={t} />

        <TransitionSeries.Sequence durationInFrames={D.privacy}>
          <PrivacyDemoScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({direction: 'from-left'})} timing={t} />

        <TransitionSeries.Sequence durationInFrames={D.chat}>
          <ChatDemoScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={t} />

        <TransitionSeries.Sequence durationInFrames={D.models}>
          <ModelsDemoScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({direction: 'from-left'})} timing={t} />

        <TransitionSeries.Sequence durationInFrames={D.share}>
          <ShareDemoScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={t} />

        <TransitionSeries.Sequence durationInFrames={D.stats}>
          <StatsScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={t} />

        <TransitionSeries.Sequence durationInFrames={D.cta}>
          <CTAScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      <ProgressBar />
    </AbsoluteFill>
  );
};

