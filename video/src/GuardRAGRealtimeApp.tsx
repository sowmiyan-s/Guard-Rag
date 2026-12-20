import React, { useEffect, useRef, useState } from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
} from 'remotion';
import { Player, PlayerRef } from '@remotion/player';

const FONT = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif";
const MONO = "'JetBrains Mono', ui-monospace, monospace";

/* â”€â”€ Shared Animated Cursor â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const CursorPointer: React.FC<{ x: number; y: number; clicking?: boolean }> = ({
  x,
  y,
  clicking = false,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `scale(${clicking ? 0.85 : 1})`,
      pointerEvents: 'none',
      zIndex: 50,
    }}
  >
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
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

/* â”€â”€ Real-Time Simulated GuardRAG App Shell â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
export const GuardRAGRealtimeApp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timeline (1200 frames @ 60fps = 20s):
  // 0 - 300   (0-5s):   Workspace Upload -> Drop PDF -> Progress 0..100%
  // 300 - 600 (5-10s):  Security Policy Modal -> Switch Internal -> Confidential
  // 600 - 1050 (10-17.5s): Chat View -> Type question -> Stream answer + Citations
  // 1050 - 1200 (17.5-20s): Share Modal -> Generate LAN Link

  const phase = frame < 300 ? 'upload' : frame < 600 ? 'security' : frame < 1050 ? 'chat' : 'share';

  // Phase 1: Upload
  const fileDropped = frame >= 65;
  const uploadPct = Math.round(
    interpolate(frame, [105, 255], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );

  // Phase 2: Security Policy
  const selectedTier = frame < 395 ? 'Internal' : frame < 480 ? 'Confidential' : 'Restricted';
  const modalSpring = spring({ frame: frame - 300, fps, config: { damping: 20, stiffness: 150 } });

  // Phase 3: Chat Typing & Streaming
  const questionText = 'Summarize the Q4 security audit findings.';
  const typedChars = Math.floor(
    interpolate(frame, [620, 710], [0, questionText.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const sent = frame >= 730;
  const answerText =
    'All Q4 infrastructure controls passed offline verification. Two staging credentials were automatically masked under policy with zero external network egress.';
  const streamedChars = Math.floor(
    interpolate(frame, [755, 920], [0, answerText.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const showCitations = frame >= 925;

  // Phase 4: Share Modal
  const shareGenerated = frame >= 1110;
  const shareSpring = spring({ frame: frame - 1050, fps, config: { damping: 20, stiffness: 150 } });

  // Cursor path across the 1280x720 canvas
  let cursorX = 640;
  let cursorY = 360;
  let clicking = false;

  if (phase === 'upload') {
    cursorX = interpolate(frame, [0, 55, 100, 260], [920, 640, 420, 420], {
      extrapolateRight: 'clamp',
    });
    cursorY = interpolate(frame, [0, 55, 100, 260], [520, 340, 485, 485], {
      extrapolateRight: 'clamp',
    });
    clicking = (frame >= 55 && frame <= 64) || (frame >= 98 && frame <= 107);
  } else if (phase === 'security') {
    cursorX = interpolate(frame, [300, 385, 470, 555], [340, 480, 760, 810], {
      extrapolateRight: 'clamp',
    });
    cursorY = interpolate(frame, [300, 385, 470, 555], [140, 405, 405, 555], {
      extrapolateRight: 'clamp',
    });
    clicking =
      (frame >= 388 && frame <= 396) ||
      (frame >= 473 && frame <= 481) ||
      (frame >= 555 && frame <= 565);
  } else if (phase === 'chat') {
    cursorX = interpolate(frame, [600, 725, 930], [720, 1095, 520], {
      extrapolateRight: 'clamp',
    });
    cursorY = interpolate(frame, [600, 725, 930], [655, 655, 420], {
      extrapolateRight: 'clamp',
    });
    clicking = frame >= 725 && frame <= 733;
  } else {
    cursorX = interpolate(frame, [1050, 1105], [1140, 810], { extrapolateRight: 'clamp' });
    cursorY = interpolate(frame, [1050, 1105], [40, 530], { extrapolateRight: 'clamp' });
    clicking = frame >= 1105 && frame <= 1114;
  }

  // Subtle 3D camera drift across the live UI simulation
  const camScale = interpolate(frame, [0, 30, 300, 330, 600, 630, 1050, 1080], [0.97, 1, 1, 1.015, 1.015, 1, 1, 1.02], {
    extrapolateRight: 'clamp',
  });
  const camRotY = Math.sin(frame / 140) * 1.4;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#060709',
        fontFamily: FONT,
        color: '#f4f4f5',
        display: 'flex',
        flexDirection: 'row',
        perspective: 1400,
        transform: `scale(${camScale}) rotateY(${camRotY}deg)`,
      }}
    >
      {/* Left Sidebar */}
      <div
        style={{
          width: 240,
          backgroundColor: '#08090c',
          borderRight: '1px solid rgba(255,255,255,0.07)',
          padding: 16,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingBottom: 18 }}>
            <Img src={staticFile('assets/wordmark.png')} style={{ height: 20, width: 'auto', objectFit: 'contain' }} />
          </div>

          <div
            style={{
              padding: '8px 12px',
              borderRadius: 8,
              border: '1px solid rgba(255,255,255,0.08)',
              backgroundColor: 'rgba(255,255,255,0.03)',
              fontSize: 13,
              fontWeight: 500,
              color: '#e4e4e7',
              marginBottom: 20,
            }}
          >
            + New chat
          </div>

          <div style={{ fontSize: 11, fontWeight: 600, color: '#71717a', letterSpacing: '0.06em', marginBottom: 8 }}>
            CHAT HISTORY
          </div>

          {fileDropped && (
            <div
              style={{
                padding: '8px 10px',
                borderRadius: 7,
                backgroundColor: phase === 'chat' ? 'rgba(0,185,30,0.12)' : 'rgba(255,255,255,0.04)',
                border:
                  phase === 'chat'
                    ? '1px solid rgba(0,185,30,0.35)'
                    : '1px solid rgba(255,255,255,0.06)',
                fontSize: 12,
                color: '#f4f4f5',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              Q4_Security_Audit.pdf
            </div>
          )}
        </div>

        <div style={{ fontSize: 12, color: '#a1a1aa', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 12 }}>
          Settings
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {/* Top Header */}
        <div
          style={{
            height: 54,
            borderBottom: '1px solid rgba(255,255,255,0.07)',
            padding: '0 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Img src={staticFile('assets/logo.png')} style={{ width: 22, height: 22, objectFit: 'contain' }} />
            <span style={{ fontSize: 14, fontWeight: 700 }}>GuardRAG</span>
            <span
              style={{
                fontSize: 12,
                padding: '4px 10px',
                borderRadius: 7,
                border: '1px solid rgba(255,255,255,0.09)',
                backgroundColor: 'rgba(255,255,255,0.03)',
                color: '#e4e4e7',
              }}
            >
              {selectedTier}
            </span>
            <span
              style={{
                fontSize: 12,
                fontFamily: MONO,
                padding: '4px 10px',
                borderRadius: 7,
                border: '1px solid rgba(255,255,255,0.09)',
                backgroundColor: 'rgba(255,255,255,0.03)',
                color: '#a1a1aa',
              }}
            >
              qwen2.5:3b
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                fontSize: 12,
                padding: '4px 10px',
                borderRadius: 7,
                border: '1px solid rgba(255,255,255,0.08)',
                color: '#4ade80',
              }}
            >
              â— Ollama: Online
            </span>
            <span
              style={{
                fontSize: 12,
                padding: '4px 12px',
                borderRadius: 7,
                border: '1px solid rgba(255,255,255,0.1)',
                backgroundColor: 'rgba(255,255,255,0.04)',
              }}
            >
              Share
            </span>
          </div>
        </div>

        {/* Workspace / Chat Canvas */}
        <div style={{ flex: 1, padding: '32px 48px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {phase !== 'chat' && phase !== 'share' ? (
            <div style={{ maxWidth: 680, width: '100%', margin: '0 auto', textAlign: 'center' }}>
              <Img src={staticFile('assets/logo.png')} style={{ width: 42, height: 42, margin: '0 auto 14px auto' }} />
              <div style={{ fontSize: 26, fontWeight: 600, letterSpacing: '-0.02em', marginBottom: 22 }}>
                How can I help with your documents today?
              </div>

              <div
                style={{
                  borderRadius: 14,
                  border: '1px solid rgba(255,255,255,0.09)',
                  backgroundColor: '#0a0b0f',
                  padding: 18,
                  textAlign: 'left',
                }}
              >
                <div
                  style={{
                    border: fileDropped
                      ? '1px solid rgba(0,185,30,0.45)'
                      : '1px dashed rgba(255,255,255,0.14)',
                    borderRadius: 10,
                    padding: '28px 16px',
                    textAlign: 'center',
                    backgroundColor: fileDropped ? 'rgba(0,185,30,0.04)' : 'rgba(255,255,255,0.015)',
                  }}
                >
                  <div style={{ fontSize: 14, fontWeight: 600 }}>
                    {fileDropped ? 'Q4_Security_Audit.pdf ready' : 'Drop documents here or browse files'}
                  </div>
                  <div style={{ fontSize: 12, color: '#71717a', marginTop: 6 }}>
                    PDF Â· XLSX Â· PPTX Â· DOCX Â· MD Â· CSV Â· JSON
                  </div>
                </div>

                {frame >= 100 && (
                  <div style={{ marginTop: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                      <span style={{ color: '#e4e4e7' }}>
                        {uploadPct < 100 ? 'Indexing document chunks...' : 'âœ“ Indexed 1 document'}
                      </span>
                      <span style={{ fontFamily: MONO, color: '#4ade80' }}>{uploadPct}%</span>
                    </div>
                    <div style={{ height: 4, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                      <div style={{ width: `${uploadPct}%`, height: '100%', backgroundColor: '#00b91e' }} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div style={{ maxWidth: 760, width: '100%', margin: '0 auto', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div
                  style={{
                    padding: '8px 14px',
                    borderRadius: 8,
                    border: '1px solid rgba(255,255,255,0.08)',
                    backgroundColor: 'rgba(255,255,255,0.025)',
                    fontSize: 12,
                    color: '#a1a1aa',
                    alignSelf: 'flex-start',
                  }}
                >
                  Source: <strong style={{ color: '#fff' }}>Q4_Security_Audit.pdf</strong>
                </div>

                {sent && (
                  <div
                    style={{
                      alignSelf: 'flex-end',
                      backgroundColor: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      padding: '10px 16px',
                      borderRadius: 12,
                      fontSize: 14,
                    }}
                  >
                    {questionText}
                  </div>
                )}

                {frame >= 750 && (
                  <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                    <Img src={staticFile('assets/logo.png')} style={{ width: 24, height: 24, marginTop: 2 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 15, lineHeight: 1.6, color: '#e4e4e7' }}>
                        {answerText.slice(0, streamedChars)}
                      </div>
                      {showCitations && (
                        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                          {['Page 2 Â· 89% Match', 'Page 4 Â· 84% Match'].map((c) => (
                            <span
                              key={c}
                              style={{
                                fontFamily: MONO,
                                fontSize: 11,
                                color: '#4ade80',
                                backgroundColor: 'rgba(0,185,30,0.1)',
                                border: '1px solid rgba(0,185,30,0.28)',
                                borderRadius: 6,
                                padding: '3px 9px',
                              }}
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Prompt Composer */}
              <div
                style={{
                  borderRadius: 14,
                  border: '1px solid rgba(0,185,30,0.4)',
                  backgroundColor: '#0c0e13',
                  padding: '10px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ fontSize: 14, color: sent ? '#71717a' : '#f4f4f5' }}>
                  {sent ? 'Ask anything about Q4_Security_Audit.pdf...' : questionText.slice(0, typedChars)}
                </span>
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 8,
                    backgroundColor: '#00b91e',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#040905',
                    fontWeight: 700,
                    fontSize: 14,
                  }}
                >
                  â†‘
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Security Policy Modal Overlay */}
        {phase === 'security' && (
          <AbsoluteFill
            style={{
              backgroundColor: 'rgba(0,0,0,0.65)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: 520,
                borderRadius: 14,
                border: '1px solid rgba(255,255,255,0.12)',
                backgroundColor: '#0b0d12',
                padding: 20,
                transform: `scale(${interpolate(modalSpring, [0, 1], [0.95, 1])})`,
              }}
            >
              <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 14 }}>Security Policy</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {[
                  { name: 'Public', desc: 'Jailbreak defense only' },
                  { name: 'Internal', desc: 'Blocks API keys & secrets' },
                  { name: 'Confidential', desc: 'Full PII & card masking' },
                  { name: 'Restricted', desc: 'HIPAA & financial lock' },
                ].map((tier) => {
                  const active = tier.name === selectedTier;
                  return (
                    <div
                      key={tier.name}
                      style={{
                        padding: 14,
                        borderRadius: 10,
                        border: active
                          ? '1px solid rgba(0,185,30,0.55)'
                          : '1px solid rgba(255,255,255,0.08)',
                        backgroundColor: active ? 'rgba(0,185,30,0.08)' : 'rgba(255,255,255,0.02)',
                      }}
                    >
                      <div style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>{tier.name}</div>
                      <div style={{ fontSize: 12, color: '#a1a1aa', marginTop: 4 }}>{tier.desc}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </AbsoluteFill>
        )}

        {/* Share Session Modal Overlay */}
        {phase === 'share' && (
          <AbsoluteFill
            style={{
              backgroundColor: 'rgba(0,0,0,0.65)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: 480,
                borderRadius: 14,
                border: '1px solid rgba(255,255,255,0.12)',
                backgroundColor: '#0b0d12',
                padding: 20,
                transform: `scale(${interpolate(shareSpring, [0, 1], [0.95, 1])})`,
              }}
            >
              <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>Share Session (LAN)</div>
              <div style={{ fontSize: 13, color: '#a1a1aa', marginBottom: 14 }}>
                Access: <strong style={{ color: '#fff' }}>Read-Only</strong> Â· Policy:{' '}
                <strong style={{ color: '#4ade80' }}>Restricted</strong>
              </div>
              {shareGenerated ? (
                <div
                  style={{
                    padding: '10px 12px',
                    borderRadius: 8,
                    border: '1px solid rgba(0,185,30,0.35)',
                    backgroundColor: 'rgba(0,185,30,0.08)',
                    fontFamily: MONO,
                    fontSize: 12,
                    color: '#4ade80',
                  }}
                >
                  http://192.168.1.24:8000/?share=a8f91c2e
                </div>
              ) : (
                <div
                  style={{
                    padding: '9px 14px',
                    borderRadius: 8,
                    backgroundColor: '#00b91e',
                    color: '#040905',
                    fontWeight: 600,
                    fontSize: 13,
                    textAlign: 'center',
                  }}
                >
                  Generate Share Link
                </div>
              )}
            </div>
          </AbsoluteFill>
        )}
      </div>

      <CursorPointer x={cursorX} y={cursorY} clicking={clicking} />

      {/* Subtle Kinetic Phase Pill Overlay (top-right HUD) */}
      <div
        style={{
          position: 'absolute',
          bottom: 18,
          left: 260,
          fontFamily: MONO,
          fontSize: 11,
          color: '#4ade80',
          backgroundColor: 'rgba(6,7,9,0.85)',
          border: '1px solid rgba(0,185,30,0.3)',
          borderRadius: 999,
          padding: '4px 12px',
          letterSpacing: '0.06em',
        }}
      >
        {phase === 'upload' && '01 Â· LOCAL DOCUMENT INGESTION'}
        {phase === 'security' && '02 Â· 4-TIER GUARDRAILS'}
        {phase === 'chat' && '03 Â· GROUNDED Q&A & CITATIONS'}
        {phase === 'share' && '04 Â· LAN WIFI SHARING'}
      </div>
    </AbsoluteFill>
  );
};

export const GuardRAGMotionDemo: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<PlayerRef>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!paused) playerRef.current?.play();
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !paused) {
            playerRef.current?.play();
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [paused]);

  const togglePlayback = () => {
    if (paused) {
      playerRef.current?.play();
      setPaused(false);
    } else {
      playerRef.current?.pause();
      setPaused(true);
    }
  };

  return (
    <div ref={containerRef} className="relative h-full w-full overflow-hidden bg-[#060709] select-none">
      <div className="h-full w-full pointer-events-none">
        <Player
          ref={playerRef}
          component={GuardRAGRealtimeApp}
          durationInFrames={1200}
          compositionWidth={1280}
          compositionHeight={720}
          fps={60}
          autoPlay
          loop
          initiallyMuted
          acknowledgeRemotionLicense
          controls={false}
          clickToPlay={false}
          style={{
            width: '100%',
            height: '100%',
          }}
        />
      </div>

      {/* WCAG 2.2.2 accessible Pause/Play control */}
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={paused ? 'Play product walkthrough' : 'Pause product walkthrough'}
        className="absolute bottom-3 right-3 z-20 rounded-md border border-white/[0.12] bg-[#0a0b0f]/85 px-2.5 py-1 text-[11px] font-medium text-zinc-300 backdrop-blur-md transition-colors hover:border-white/[0.25] hover:text-white"
      >
        {paused ? 'Play' : 'Pause'}
      </button>
    </div>
  );
};

export default GuardRAGMotionDemo;

