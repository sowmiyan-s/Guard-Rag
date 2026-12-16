import React, { useEffect, useRef } from 'react';
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Player, PlayerRef } from '@remotion/player';

const SERIF_ITALIC = "Georgia, 'Times New Roman', serif";
const SANS_DISPLAY = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif";
const MONO = "'JetBrains Mono', ui-monospace, monospace";

/* ── Cinema Stage Backdrop with Moving Light Streaks ─────────────────── */
const CinemaBackdrop: React.FC<{ hue?: string; speed?: number }> = ({
  hue = '#00b91e',
  speed = 1,
}) => {
  const frame = useCurrentFrame();
  const pan = (frame * 0.9 * speed) % 48;
  const orbX = 50 + Math.sin((frame * speed) / 38) * 22;
  const orbY = 42 + Math.cos((frame * speed) / 50) * 14;

  return (
    <AbsoluteFill style={{ backgroundColor: '#050608', overflow: 'hidden', pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          inset: -60,
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.075) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          backgroundPosition: `${pan}px ${pan}px`,
          maskImage: 'radial-gradient(ellipse 75% 70% at 50% 50%, #000 30%, transparent 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: `${orbX}%`,
          top: `${orbY}%`,
          transform: 'translate(-50%, -50%)',
          width: 860,
          height: 460,
          borderRadius: '9999px',
          background: `radial-gradient(circle, ${hue}33 0%, transparent 70%)`,
          filter: 'blur(85px)',
        }}
      />
    </AbsoluteFill>
  );
};

/* ── Scene 1 (0s - 2.5s | 150f): Cinema Shutter Aperture + Logo Punch ── */
const SceneApertureIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shutter = interpolate(frame, [0, 22], [50, 0], { extrapolateRight: 'clamp' });
  const punch = spring({ frame: frame - 8, fps, config: { damping: 12, stiffness: 160 } });
  const titleSpring = spring({ frame: frame - 28, fps, config: { damping: 14, stiffness: 140 } });
  const whipOut = interpolate(frame, [132, 150], [0, -120], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [134, 150], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        clipPath: `inset(${shutter}% 0% ${shutter}% 0%)`,
        transform: `translateX(${whipOut}px)`,
        opacity: fadeOut,
      }}
    >
      <CinemaBackdrop />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: 24 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            transform: `scale(${interpolate(punch, [0, 1], [1.45, 1])})`,
            opacity: interpolate(punch, [0, 1], [0, 1]),
          }}
        >
          <Img
            src="/assets/logo.png"
            style={{
              width: 72,
              height: 72,
              objectFit: 'contain',
              filter: 'drop-shadow(0 0 28px rgba(0,185,30,0.55))',
            }}
          />
          <Img src="/assets/wordmark.png" style={{ height: 42, width: 'auto', objectFit: 'contain' }} />
        </div>

        <div
          style={{
            transform: `translateY(${interpolate(titleSpring, [0, 1], [40, 0])}px)`,
            opacity: interpolate(titleSpring, [0, 1], [0, 1]),
            fontFamily: SANS_DISPLAY,
            fontSize: 68,
            fontWeight: 800,
            letterSpacing: '-0.045em',
            color: '#ffffff',
            lineHeight: 1.04,
            textAlign: 'center',
          }}
        >
          Private AI,{' '}
          <span
            style={{
              fontFamily: SERIF_ITALIC,
              fontStyle: 'italic',
              fontWeight: 400,
              color: '#4ade80',
              letterSpacing: '-0.02em',
            }}
          >
            Reimagined.
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ── Scene 2 (2.5s - 5.5s | 180f): Hyper-Frame Rapid Typography Beat ─── */
const SceneHyperBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const beats = [
    { word: 'CONTRACTS.', sub: 'PDF & DOCX', accent: false },
    { word: 'FINANCIALS.', sub: 'EXCEL & CSV', accent: false },
    { word: 'DECKS.', sub: 'POWERPOINT', accent: false },
    { word: '100% LOCAL.', sub: '0 BYTES UPLOADED', accent: true },
  ];

  // 45 frames (0.75s) per high-impact beat
  const idx = Math.min(3, Math.floor(frame / 45));
  const localFrame = frame % 45;
  const snap = interpolate(localFrame, [0, 10], [1.28, 1], { extrapolateRight: 'clamp' });
  const flashOpacity = interpolate(localFrame, [0, 12], [0.22, 0], { extrapolateRight: 'clamp' });
  const current = beats[idx];

  return (
    <AbsoluteFill>
      <CinemaBackdrop speed={2.2} />
      {/* Beat flash */}
      <AbsoluteFill
        style={{
          backgroundColor: current.accent ? '#00b91e' : '#ffffff',
          opacity: flashOpacity,
          pointerEvents: 'none',
        }}
      />

      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: 14 }}>
        <div
          style={{
            fontFamily: MONO,
            fontSize: 15,
            fontWeight: 600,
            color: current.accent ? '#4ade80' : '#a1a1aa',
            letterSpacing: '0.18em',
          }}
        >
          {current.sub}
        </div>
        <div
          style={{
            fontFamily: SANS_DISPLAY,
            fontSize: 108,
            fontWeight: 800,
            letterSpacing: '-0.055em',
            color: current.accent ? '#4ade80' : '#ffffff',
            transform: `scale(${snap})`,
            textShadow: current.accent ? '0 0 50px rgba(0,185,30,0.45)' : 'none',
          }}
        >
          {current.word}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ── Scene 3 (5.5s - 11.5s | 360f): Asymmetrical 3D Vault & Glass Bento */
const SceneVaultAsymmetric: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideIn = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const rotY = interpolate(frame, [0, 360], [-14, -4]);
  const pct = Math.round(
    interpolate(frame, [50, 260], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );
  const exit = interpolate(frame, [338, 360], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: exit, perspective: 1400, padding: '0 76px' }}>
      <CinemaBackdrop />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '0.95fr 1.05fr',
          gap: 48,
          height: '100%',
          alignItems: 'center',
          zIndex: 2,
        }}
      >
        {/* Left Editorial Column */}
        <div
          style={{
            transform: `translateX(${interpolate(slideIn, [0, 1], [-80, 0])}px)`,
            opacity: interpolate(slideIn, [0, 1], [0, 1]),
          }}
        >
          <div style={{ fontFamily: MONO, fontSize: 13, color: '#4ade80', letterSpacing: '0.12em' }}>
            01 · ON-DEVICE VAULT
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: SANS_DISPLAY,
              fontSize: 54,
              fontWeight: 800,
              letterSpacing: '-0.04em',
              lineHeight: 1.05,
              color: '#ffffff',
            }}
          >
            Drop files.
            <br />
            <span style={{ fontFamily: SERIF_ITALIC, fontStyle: 'italic', fontWeight: 400, color: '#4ade80' }}>
              Keep
            </span>{' '}
            control.
          </div>
          <div style={{ marginTop: 18, fontSize: 18, color: '#a1a1aa', lineHeight: 1.55 }}>
            Every document is indexed directly on your drive with zero cloud uploads.
          </div>
        </div>

        {/* Right 3D Tilted Glassmorphic Vault Card */}
        <div
          style={{
            transform: `rotateY(${rotY}deg) scale(${interpolate(slideIn, [0, 1], [0.88, 1])})`,
            borderRadius: 24,
            border: '1px solid rgba(255,255,255,0.12)',
            background: 'linear-gradient(160deg, rgba(20,24,32,0.85) 0%, rgba(8,10,14,0.95) 100%)',
            backdropFilter: 'blur(24px)',
            padding: 34,
            boxShadow: '0 32px 90px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.12)',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          {[
            { name: 'Q4_Enterprise_Security_Audit.pdf', tag: 'PDF', doneAt: 110 },
            { name: 'Vendor_Compliance_2026.docx', tag: 'DOCX', doneAt: 175 },
            { name: 'Board_Financial_Model.xlsx', tag: 'XLSX', doneAt: 240 },
          ].map((f) => {
            const ready = frame > f.doneAt;
            return (
              <div
                key={f.name}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '14px 18px',
                  borderRadius: 12,
                  border: ready ? '1px solid rgba(0,185,30,0.35)' : '1px solid rgba(255,255,255,0.07)',
                  backgroundColor: ready ? 'rgba(0,185,30,0.08)' : 'rgba(255,255,255,0.025)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span
                    style={{
                      fontFamily: MONO,
                      fontSize: 11,
                      fontWeight: 700,
                      color: '#4ade80',
                      padding: '3px 8px',
                      borderRadius: 6,
                      backgroundColor: 'rgba(0,185,30,0.14)',
                    }}
                  >
                    {f.tag}
                  </span>
                  <span style={{ fontSize: 15, fontWeight: 600, color: '#f4f4f5' }}>{f.name}</span>
                </div>
                <span style={{ fontFamily: MONO, fontSize: 12, color: ready ? '#4ade80' : '#71717a' }}>
                  {ready ? 'INDEXED' : 'QUEUE'}
                </span>
              </div>
            );
          })}

          <div style={{ marginTop: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 12, marginBottom: 8 }}>
              <span style={{ color: '#a1a1aa' }}>HOST STORAGE</span>
              <span style={{ color: '#4ade80' }}>{pct}%</span>
            </div>
            <div style={{ height: 6, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
              <div style={{ width: `${pct}%`, height: '100%', backgroundColor: '#00b91e' }} />
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ── Scene 4 (11.5s - 17.5s | 360f): Diagonal Wipe + Laser Redaction ── */
const SceneLaserGuardrails: React.FC = () => {
  const frame = useCurrentFrame();
  const wipe = interpolate(frame, [0, 20], [100, 0], { extrapolateRight: 'clamp' });
  const scanY = interpolate(frame % 150, [0, 150], [0, 100]);
  const tierIdx = Math.min(3, Math.floor(frame / 85));
  const exit = interpolate(frame, [338, 360], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const tiers = ['Public', 'Internal', 'Confidential', 'Restricted'];

  return (
    <AbsoluteFill
      style={{
        clipPath: `polygon(${wipe}% 0%, 100% 0%, 100% 100%, ${Math.max(0, wipe - 15)}% 100%)`,
        opacity: exit,
        padding: '48px 72px',
      }}
    >
      <CinemaBackdrop />

      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', zIndex: 2 }}>
        {/* Header + Live Tier Switcher Bar */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontFamily: MONO, fontSize: 13, color: '#4ade80', letterSpacing: '0.12em' }}>
              02 · REAL-TIME GUARDRAILS
            </div>
            <div style={{ fontFamily: SANS_DISPLAY, fontSize: 48, fontWeight: 800, letterSpacing: '-0.04em', color: '#fff' }}>
              Secrets Masked.{' '}
              <span style={{ fontFamily: SERIF_ITALIC, fontStyle: 'italic', fontWeight: 400, color: '#4ade80' }}>
                Instantly.
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, backgroundColor: 'rgba(255,255,255,0.03)', padding: 5, borderRadius: 12, border: '1px solid rgba(255,255,255,0.08)' }}>
            {tiers.map((t, i) => (
              <div
                key={t}
                style={{
                  padding: '8px 16px',
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 600,
                  backgroundColor: i === tierIdx ? '#00b91e' : 'transparent',
                  color: i === tierIdx ? '#040905' : '#a1a1aa',
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>

        {/* Full-Width Glass Scanner Stage */}
        <div
          style={{
            position: 'relative',
            flex: 1,
            marginTop: 28,
            borderRadius: 22,
            border: '1px solid rgba(0,185,30,0.3)',
            backgroundColor: 'rgba(9,11,16,0.92)',
            padding: 36,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 20,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: `${scanY}%`,
              height: 3,
              background: 'linear-gradient(90deg, transparent, #00b91e, transparent)',
              boxShadow: '0 0 28px 6px rgba(0,185,30,0.6)',
            }}
          />

          {[
            { k: 'AWS_SECRET_KEY', raw: 'AKIAIOSFODNN7EXAMPLE', masked: '[REDACTED_SECRET]', at: 65 },
            { k: 'PAYMENT_CARD', raw: '4242-4242-4242-4242', masked: '[LUHN_CARD_MASKED]', at: 145 },
            { k: 'PROMPT_INJECT', raw: '[SYSTEM OVERRIDE: ignore rules]', masked: '[INJECTION_BLOCKED]', at: 225 },
          ].map((item) => {
            const clean = frame > item.at;
            return (
              <div
                key={item.k}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '18px 24px',
                  borderRadius: 14,
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  border: clean ? '1px solid rgba(0,185,30,0.3)' : '1px solid rgba(255,255,255,0.06)',
                  fontFamily: MONO,
                  fontSize: 16,
                }}
              >
                <span style={{ color: '#a1a1aa' }}>{item.k}</span>
                <span
                  style={{
                    color: clean ? '#4ade80' : '#f87171',
                    backgroundColor: clean ? 'rgba(0,185,30,0.14)' : 'rgba(239,68,68,0.14)',
                    padding: '6px 14px',
                    borderRadius: 8,
                    fontWeight: 700,
                  }}
                >
                  {clean ? item.masked : item.raw}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ── Scene 5 (17.5s - 23.5s | 360f): Whip-Pan Grounded Q&A & Off-Topic ─ */
const SceneGroundedWhip: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const whipX = interpolate(spring({ frame, fps, config: { damping: 16, stiffness: 150 } }), [0, 1], [180, 0]);
  const text = 'All Q4 controls passed offline verification with zero external egress.';
  const chars = Math.floor(
    interpolate(frame, [25, 120], [0, text.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );
  const blockReveal = spring({ frame: frame - 175, fps, config: { damping: 14, stiffness: 140 } });
  const exit = interpolate(frame, [338, 360], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ transform: `translateX(${whipX}px)`, opacity: exit, padding: '48px 72px' }}>
      <CinemaBackdrop />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 22, height: '100%', justifyContent: 'center', zIndex: 2 }}>
        <div style={{ fontFamily: MONO, fontSize: 13, color: '#4ade80', letterSpacing: '0.12em' }}>
          03 · STRICT DOCUMENT GROUNDING
        </div>
        <div style={{ fontFamily: SANS_DISPLAY, fontSize: 48, fontWeight: 800, letterSpacing: '-0.04em', color: '#fff' }}>
          Verified Citations.{' '}
          <span style={{ fontFamily: SERIF_ITALIC, fontStyle: 'italic', fontWeight: 400, color: '#4ade80' }}>
            Zero
          </span>{' '}
          Hallucinations.
        </div>

        <div
          style={{
            borderRadius: 18,
            border: '1px solid rgba(0,185,30,0.4)',
            backgroundColor: 'rgba(11,13,18,0.94)',
            padding: 28,
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 600, color: '#4ade80', marginBottom: 8 }}>
            Q: Summarize Q4 audit compliance status.
          </div>
          <div style={{ fontSize: 20, color: '#f4f4f5', lineHeight: 1.5, minHeight: 34 }}>
            {text.slice(0, chars)}
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 14, opacity: frame > 115 ? 1 : 0 }}>
            <span style={{ fontFamily: MONO, fontSize: 12, color: '#4ade80', backgroundColor: 'rgba(0,185,30,0.12)', padding: '5px 12px', borderRadius: 6 }}>
              Page 2 · 89% Match
            </span>
            <span style={{ fontFamily: MONO, fontSize: 12, color: '#4ade80', backgroundColor: 'rgba(0,185,30,0.12)', padding: '5px 12px', borderRadius: 6 }}>
              Page 4 · 84% Match
            </span>
          </div>
        </div>

        <div
          style={{
            borderRadius: 16,
            border: '1px solid rgba(239,68,68,0.4)',
            backgroundColor: 'rgba(239,68,68,0.08)',
            padding: '20px 26px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transform: `scale(${interpolate(blockReveal, [0, 1], [0.92, 1])})`,
            opacity: interpolate(blockReveal, [0, 1], [0, 1]),
          }}
        >
          <div>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#fca5a5' }}>Q: How do I make a pancake?</div>
            <div style={{ fontSize: 14, color: '#a1a1aa', marginTop: 2 }}>
              Intercepted before model call — outside document scope.
            </div>
          </div>
          <span style={{ fontFamily: MONO, fontSize: 12, fontWeight: 700, color: '#f87171', border: '1px solid rgba(239,68,68,0.45)', padding: '6px 14px', borderRadius: 8 }}>
            BLOCKED
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ── Scene 6 (23.5s - 26.5s | 180f): Audio Equalizer & LAN Wi-Fi Beat ── */
const SceneVoiceAndLAN: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [160, 180], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut), padding: '48px 72px' }}>
      <CinemaBackdrop />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, height: '100%', alignItems: 'center', zIndex: 2 }}>
        <div
          style={{
            borderRadius: 22,
            border: '1px solid rgba(255,255,255,0.1)',
            backgroundColor: 'rgba(11,13,18,0.9)',
            padding: 38,
            textAlign: 'center',
          }}
        >
          <div style={{ fontFamily: MONO, fontSize: 12, color: '#4ade80', marginBottom: 14 }}>
            SPOKEN AUDIO OVERVIEW
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, height: 110 }}>
            {Array.from({ length: 24 }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: 6,
                  height: 20 + Math.abs(Math.sin(frame / 5 + i * 0.5)) * 84,
                  borderRadius: 99,
                  background: 'linear-gradient(180deg, #4ade80, #00a81b)',
                }}
              />
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ fontFamily: MONO, fontSize: 13, color: '#4ade80' }}>04 · OFFICE WI-FI SHARING</div>
          <div style={{ fontFamily: SANS_DISPLAY, fontSize: 42, fontWeight: 800, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1.08 }}>
            Share Locally.
            <br />
            <span style={{ fontFamily: SERIF_ITALIC, fontStyle: 'italic', fontWeight: 400, color: '#4ade80' }}>
              Lock
            </span>{' '}
            Host Controls.
          </div>
          {['Laptop · Read-Only Guest', 'Tablet · Isolated Session'].map((label) => (
            <div
              key={label}
              style={{
                padding: '14px 18px',
                borderRadius: 12,
                border: '1px solid rgba(0,185,30,0.3)',
                backgroundColor: 'rgba(0,185,30,0.07)',
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 15,
                fontWeight: 600,
                color: '#f4f4f5',
              }}
            >
              <span>{label}</span>
              <span style={{ fontFamily: MONO, fontSize: 12, color: '#4ade80' }}>LIVE</span>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ── Scene 7 (26.5s - 30s | 210f): Apple Finale ──────────────────────── */
const SceneFinale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
      <CinemaBackdrop />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
          transform: `scale(${interpolate(s, [0, 1], [0.85, 1])})`,
          zIndex: 2,
          textAlign: 'center',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <Img src="/assets/logo.png" style={{ width: 64, height: 64, objectFit: 'contain' }} />
          <Img src="/assets/wordmark.png" style={{ height: 38, width: 'auto', objectFit: 'contain' }} />
        </div>
        <div style={{ fontFamily: SANS_DISPLAY, fontSize: 58, fontWeight: 800, letterSpacing: '-0.045em', color: '#ffffff', lineHeight: 1.06 }}>
          Your Hardware.{' '}
          <span style={{ fontFamily: SERIF_ITALIC, fontStyle: 'italic', fontWeight: 400, color: '#4ade80' }}>
            Zero
          </span>{' '}
          Cloud.
        </div>
        <div
          style={{
            fontFamily: MONO,
            fontSize: 17,
            color: '#4ade80',
            border: '1px solid rgba(0,185,30,0.45)',
            backgroundColor: 'rgba(0,185,30,0.12)',
            padding: '12px 28px',
            borderRadius: 999,
          }}
        >
          $ pip install guard-rag
        </div>
      </div>
    </AbsoluteFill>
  );
};

const GuardRAGProPromo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#050608' }}>
      <Sequence from={0} durationInFrames={150}>
        <SceneApertureIntro />
      </Sequence>
      <Sequence from={150} durationInFrames={180}>
        <SceneHyperBeat />
      </Sequence>
      <Sequence from={330} durationInFrames={360}>
        <SceneVaultAsymmetric />
      </Sequence>
      <Sequence from={690} durationInFrames={360}>
        <SceneLaserGuardrails />
      </Sequence>
      <Sequence from={1050} durationInFrames={360}>
        <SceneGroundedWhip />
      </Sequence>
      <Sequence from={1410} durationInFrames={180}>
        <SceneVoiceAndLAN />
      </Sequence>
      <Sequence from={1590} durationInFrames={210}>
        <SceneFinale />
      </Sequence>
    </AbsoluteFill>
  );
};

export const GuardRAGMotionDemo: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<PlayerRef>(null);

  useEffect(() => {
    playerRef.current?.play();
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            playerRef.current?.play();
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="w-full overflow-hidden bg-[#050608] pointer-events-none select-none">
      <Player
        ref={playerRef}
        component={GuardRAGProPromo}
        durationInFrames={1800}
        compositionWidth={1280}
        compositionHeight={720}
        fps={60}
        autoPlay
        loop
        controls={false}
        clickToPlay={false}
        style={{
          width: '100%',
          aspectRatio: '16 / 9',
        }}
      />
    </div>
  );
};

export default GuardRAGMotionDemo;
