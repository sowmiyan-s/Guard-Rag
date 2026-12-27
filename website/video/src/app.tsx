import React from 'react';
import {Img, staticFile} from 'remotion';
import {C, Cur, GlowBorder, INTER, MONO, Rect, Spotlight, hover} from './fx';

/* All coordinates below are in the 1389×868 space of the real dashboard screenshots. */
export const APP_W = 1389;
export const APP_H = 868;
export const DOC = 'Q4_Enterprise_Security_Audit.pdf';

/* ── Icons (lucide-style strokes) ────────────────────────── */
const paths: Record<string, string> = {
  shield: 'M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z',
  shieldCheck: 'M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3zM9 12l2 2 4-4',
  shieldAlert: 'M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3zM12 8v4M12 15.5v.01',
  globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  lock: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 017 0v3',
  chip: 'M7 7h10v10H7zM10 10h4v4h-4zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4',
  file: 'M7 3h7l4 4v14H7zM14 3v4h4',
  fileUp: 'M7 3h7l4 4v14H7zM14 3v4h4M12 17v-6M9.5 13l2.5-2.5 2.5 2.5',
  share: 'M18 8a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM6 14.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM18 21a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM8.2 13.2l7.6 4.1M15.8 6.7l-7.6 4.1',
  gear: 'M12 15a3 3 0 100-6 3 3 0 000 6zM19 12l2-1-2-3-2 .6-1.5-1L15 5h-3.5l-.5 2.6-1.5 1L7.5 8 5.500 11l2 1.700v2L5.500 16.500l2 3 2.500-.800 1.500 1 .500 2.300h3l.500-2.300 1.500-1 2.500.800 2-3-2-1.800z',
  trash: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',
  clip: 'M20 11l-8 8a5 5 0 01-7-7l8-8a3.500 3.500 0 015 5l-8 8a2 2 0 01-3-3l7-7',
  send: 'M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z',
  copy: 'M9 9h11v11H9zM5 15V4h11',
  listen: 'M4 10v4h3l5 4V6L7 10H4zM16 9a4 4 0 010 6',
  book: 'M3 5h7a2 2 0 012 2v13a2 2 0 00-2-2H3zM21 5h-7a2 2 0 00-2 2v13a2 2 0 012-2h7z',
  bolt: 'M13 3L5 14h6l-1 7 8-11h-6z',
  x: 'M6 6l12 12M18 6L6 18',
  check: 'M5 12.500l4.500 4.500L19 7',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM5 21a7 7 0 0114 0',
  plus: 'M12 5v14M5 12h14',
  edit: 'M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4',
  chevron: 'M6 9l6 6 6-6',
  panel: 'M15 6l-6 6 6 6',
  refresh: 'M20 11a8 8 0 00-14-4L4 9M4 4v5h5M4 13a8 8 0 0014 4l2-2M20 20v-5h-5',
};
export const Icon: React.FC<{n: string; s?: number; c?: string; w?: number}> = ({n, s = 16, c = 'currentColor', w = 1.8}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{flexShrink: 0}}>
    <path d={paths[n]} />
  </svg>
);

const abs = (r: Rect, extra?: React.CSSProperties): React.CSSProperties => ({
  position: 'absolute',
  left: r.x,
  top: r.y,
  width: r.w,
  height: r.h,
  ...extra,
});

/* ── Hit rectangles (shared with cursor scripts) ─────────── */
export const R = {
  policyPill: {x: 382, y: 13, w: 132, h: 28},
  share: {x: 1249, y: 13, w: 83, h: 28},
  dropzone: {x: 393, y: 441, w: 854, h: 130},
  process: {x: 393, y: 586, w: 165, h: 30},
  tiers: {
    public: {x: 435, y: 225, w: 256, h: 112},
    internal: {x: 698, y: 225, w: 256, h: 112},
    confidential: {x: 435, y: 346, w: 256, h: 112},
    restricted: {x: 698, y: 346, w: 256, h: 112},
  },
  apply: {x: 851, y: 695, w: 103, h: 29},
  input: {x: 357, y: 802, w: 926, h: 50},
  send: {x: 1237, y: 808, w: 36, h: 36},
  citations1: {x: 518, y: 341, w: 84, h: 18},
  shareFields: {
    label: {x: 689, y: 320, w: 236, h: 32},
    access: {x: 689, y: 378, w: 236, h: 32},
    history: {x: 689, y: 437, w: 236, h: 32},
    sync: {x: 689, y: 495, w: 236, h: 32},
    policy: {x: 689, y: 554, w: 236, h: 32},
  },
  generate: {x: 814, y: 628, w: 111, h: 29},
  tabActive: {x: 640, y: 268, w: 110, h: 28},
};

/* ── Shell: sidebar + top bar ─────────────────────────────── */
const Pill: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      height: 28,
      padding: '0 12px',
      borderRadius: 7,
      border: `1px solid ${C.border}`,
      background: 'rgba(255,255,255,0.025)',
      fontSize: 12.5,
      fontWeight: 600,
      color: '#e4e4e7',
      ...style,
    }}
  >
    {children}
  </div>
);

export const Shell: React.FC<{
  cur: Cur;
  frame: number;
  doc?: boolean;
  docActive?: boolean;
  shareGlow?: number;
  policyGlow?: number;
  children?: React.ReactNode;
}> = ({cur, frame, doc, docActive, shareGlow = 0, policyGlow = 0, children}) => {
  const hp = Math.max(hover(cur, R.policyPill), policyGlow);
  const hs = Math.max(hover(cur, R.share), shareGlow);
  return (
    <div style={{position: 'absolute', inset: 0, background: '#060709', fontFamily: INTER, color: C.text, overflow: 'hidden'}}>
      {/* sidebar */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 250, height: APP_H, background: '#08090c', borderRight: `1px solid ${C.border}`}}>
        <Img src={staticFile('assets/wordmark.png')} style={{position: 'absolute', left: 14, top: 18, height: 24, width: 'auto'}} />
        <div style={{position: 'absolute', left: 224, top: 20, color: C.dim}}>
          <Icon n="panel" s={16} />
        </div>
        <div
          style={{
            ...abs({x: 10, y: 72, w: 230, h: 36}),
            border: `1px solid ${C.border}`,
            borderRadius: 9,
            background: 'rgba(255,255,255,0.025)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '0 14px',
            fontSize: 14,
            fontWeight: 500,
            color: '#e4e4e7',
          }}
        >
          <Icon n="plus" s={15} c={C.muted} />
          <span style={{flex: 1}}>New chat</span>
          <Icon n="edit" s={14} c={C.dim} />
        </div>
        <div style={{position: 'absolute', left: 18, top: 134, fontSize: 11.5, fontWeight: 600, letterSpacing: '0.07em', color: C.dim}}>CHAT HISTORY</div>
        <div style={{position: 'absolute', left: 214, top: 133, color: C.dim}}>
          <Icon n="refresh" s={14} />
        </div>
        {doc && (
          <div
            style={{
              ...abs({x: 10, y: 168, w: 230, h: 34}),
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '0 10px',
              fontSize: 13.5,
              color: docActive ? '#fff' : C.muted,
              background: docActive ? 'rgba(0,185,30,0.10)' : 'transparent',
              border: docActive ? '1px solid rgba(0,185,30,0.35)' : '1px solid transparent',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
            }}
          >
            <Icon n="file" s={15} c={docActive ? C.soft : C.dim} />
            <span style={{overflow: 'hidden', textOverflow: 'ellipsis'}}>{DOC}</span>
          </div>
        )}
        <div style={{position: 'absolute', left: 10, top: 806, width: 230, borderTop: `1px solid ${C.border}`}} />
        <div style={{position: 'absolute', left: 36, top: 828, display: 'flex', gap: 12, alignItems: 'center', fontSize: 14, color: C.muted}}>
          <Icon n="gear" s={16} />
          Settings
        </div>
      </div>

      {/* top bar */}
      <div style={{position: 'absolute', left: 251, top: 0, right: 0, height: 55, borderBottom: `1px solid ${C.border}`, background: 'rgba(6,7,9,0.9)', zIndex: 5}}>
        <Img src={staticFile('assets/logo.png')} style={{position: 'absolute', left: 20, top: 14, height: 26, width: 26, objectFit: 'contain'}} />
        <div style={{position: 'absolute', left: 50, top: 17, fontSize: 15, fontWeight: 700}}>GuardRAG</div>
      </div>
      <div style={{...abs(R.policyPill), zIndex: 6}}>
        <Pill style={{width: 132, boxSizing: 'border-box', borderColor: `rgba(0,185,30,${0.12 + hp * 0.6})`, background: `rgba(0,185,30,${hp * 0.1})`, boxShadow: hp > 0.2 ? `0 0 ${22 * hp}px rgba(0,185,30,${0.35 * hp})` : 'none'}}>
          <Icon n="shield" s={14} c={C.soft} />
          <span style={{whiteSpace: 'nowrap'}}>Internal (Med)</span>
          <Icon n="chevron" s={12} c={C.muted} />
        </Pill>
      </div>
      <div style={{...abs({x: 526, y: 13, w: 100, h: 28}), zIndex: 6}}>
        <Pill style={{width: 100, boxSizing: 'border-box'}}>
          <Icon n="chip" s={13} c={C.muted} />
          qwen2.5:3b
        </Pill>
      </div>
      <div style={{...abs({x: 966, y: 13, w: 158, h: 30}), zIndex: 6}}>
        <Pill style={{height: 30, width: 158, boxSizing: 'border-box', padding: '0 6px 0 11px', gap: 7, fontWeight: 500, fontSize: 12, whiteSpace: 'nowrap'}}>
          <span style={{width: 6, height: 6, borderRadius: 6, background: C.soft, boxShadow: `0 0 8px ${C.soft}`}} />
          <span style={{flex: 1}}>Ollama: Online</span>
          <span style={{padding: '3px 10px', borderRadius: 5, border: '1px solid rgba(255,93,93,0.5)', background: 'rgba(255,93,93,0.08)', color: C.red, fontWeight: 600, fontSize: 12}}>Stop</span>
        </Pill>
      </div>
      <div style={{...abs({x: 1136, y: 13, w: 104, h: 28}), zIndex: 6, opacity: 0.5, display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: C.muted, justifyContent: 'center'}}>
        <Icon n="trash" s={14} />
        Clear chat
      </div>
      <div style={{...abs(R.share), zIndex: 6}}>
        <Pill style={{height: 28, width: 83, boxSizing: 'border-box', justifyContent: 'center', color: '#fff', borderColor: `rgba(0,185,30,${0.25 + hs * 0.7})`, background: `rgba(0,185,30,${0.04 + hs * 0.16})`, boxShadow: hs > 0.2 ? `0 0 ${26 * hs}px rgba(0,185,30,${0.4 * hs})` : 'none'}}>
          <Icon n="share" s={14} c={C.soft} />
          Share
        </Pill>
      </div>
      <div style={{position: 'absolute', left: 1355, top: 19, color: C.muted, zIndex: 6}}>
        <Icon n="gear" s={16} />
      </div>

      {/* content canvas */}
      <div style={{position: 'absolute', left: 251, top: 56, right: 0, bottom: 0}}>{children}</div>
      {/* keep frame referenced for subtle ambient motion */}
      <div style={{position: 'absolute', left: 251 + 400, top: 56 + 120, width: 540, height: 360, background: `radial-gradient(ellipse, rgba(0,185,30,${0.06 + 0.012 * Math.sin(frame / 40)}), transparent 70%)`, pointerEvents: 'none'}} />
    </div>
  );
};

/* ── Workspace (dropzone) ─────────────────────────────────── */
export const Workspace: React.FC<{
  cur: Cur;
  frame: number;
  dropP: number; // 0..1 file landed in zone
  dragging: number; // 0..1 file hovering above zone
  fileX: number;
  fileY: number;
  fileShow: boolean;
  pct: number; // 0..100
  stage: number; // -1 none, 0..3
  done: boolean;
  processGlow: number;
}> = ({cur, frame, dropP, dragging, fileX, fileY, fileShow, pct, stage, done, processGlow}) => {
  const hz = Math.max(hover(cur, R.dropzone, 0) * 0, dragging);
  const hp = Math.max(hover(cur, R.process), processGlow);
  const stages = ['Parsing document', 'Sanitizing content', 'Masking PII and secrets', 'Embedding locally'];
  const ox = 251;
  const oy = 56;
  const busy = stage >= 0;
  return (
    <>
      <Img src={staticFile('assets/logo.png')} style={{position: 'absolute', left: 805 - ox, top: 318 - oy, width: 30, height: 34, objectFit: 'contain'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 368 - oy, textAlign: 'center', fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', paddingLeft: 0, width: APP_W - ox, marginLeft: -0}}>
        How can I help with your documents today?
      </div>
      {/* card */}
      <div style={{...abs({x: 377 - ox, y: 425 - oy, w: 886, h: 206}), borderRadius: 14, border: `1px solid ${C.border}`, background: '#0a0b0f'}} />
      {/* dashed zone */}
      <div
        style={{
          ...abs({x: R.dropzone.x - ox, y: R.dropzone.y - oy, w: R.dropzone.w, h: R.dropzone.h}),
          borderRadius: 10,
          border: `1.5px dashed ${hz > 0.1 ? C.soft : 'rgba(255,255,255,0.16)'}`,
          background: `rgba(0,185,30,${0.02 + hz * 0.1})`,
          boxShadow: hz > 0.1 ? `0 0 ${40 * hz}px rgba(0,185,30,${0.25 * hz}), inset 0 0 ${30 * hz}px rgba(0,185,30,0.08)` : 'none',
          overflow: 'hidden',
        }}
      >
        {!busy && !done && (
          <div style={{position: 'absolute', inset: 0, opacity: 1 - dropP}}>
            <div style={{position: 'absolute', left: 385, top: 21, width: 42, height: 42, borderRadius: 11, background: 'rgba(0,185,30,0.12)', border: '1px solid rgba(0,185,30,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Icon n="fileUp" s={20} c={C.soft} />
            </div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 73, textAlign: 'center', fontSize: 14, fontWeight: 600}}>
              Drop documents here or <span style={{color: C.soft}}>browse files</span>
            </div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center', fontSize: 12, color: C.dim, letterSpacing: '0.04em'}}>
              PDF · XLSX · PPTX · DOCX · HTML · TXT · MD · CSV · JSON
            </div>
          </div>
        )}
        {(dropP > 0.01 || busy || done) && (
          <div style={{position: 'absolute', inset: 0, opacity: busy || done ? 1 : dropP, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 34px', gap: 11}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <div style={{width: 34, height: 34, borderRadius: 9, background: 'rgba(0,185,30,0.12)', border: '1px solid rgba(0,185,30,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Icon n="file" s={17} c={C.soft} />
              </div>
              <div style={{fontSize: 15, fontWeight: 600, flex: 1}}>{DOC}</div>
              <div style={{fontSize: 13, fontWeight: 600, color: done ? C.soft : C.muted, fontFamily: MONO}}>
                {done ? '100% indexed' : busy ? `${Math.round(pct)}%` : 'Ready'}
              </div>
            </div>
            <div style={{height: 7, borderRadius: 7, background: 'rgba(255,255,255,0.07)', overflow: 'hidden', position: 'relative'}}>
              <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${busy || done ? pct : 0}%`, borderRadius: 7, background: `linear-gradient(90deg, ${C.green}, ${C.soft})`, boxShadow: `0 0 16px rgba(74,222,128,0.7)`}} />
              {busy && !done && <div style={{position: 'absolute', top: 0, bottom: 0, width: 90, left: `${((frame * 3) % 130) - 15}%`, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)'}} />}
            </div>
            <div style={{display: 'flex', gap: 22, fontSize: 12.5}}>
              {stages.map((s, i) => {
                const on = done || stage > i;
                const cur2 = !done && stage === i;
                return (
                  <div key={s} style={{display: 'flex', alignItems: 'center', gap: 6, color: on ? C.soft : cur2 ? '#fff' : C.dim, fontWeight: cur2 ? 600 : 500}}>
                    {on ? <Icon n="check" s={13} c={C.soft} w={2.4} /> : <span style={{width: 8, height: 8, borderRadius: 8, background: cur2 ? C.soft : 'rgba(255,255,255,0.18)', boxShadow: cur2 ? `0 0 10px ${C.soft}` : 'none'}} />}
                    {s}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
      {/* process button */}
      <div
        style={{
          ...abs({x: R.process.x - ox, y: R.process.y - oy, w: R.process.w, h: R.process.h}),
          borderRadius: 8,
          background: `linear-gradient(180deg, ${C.green}, #009a18)`,
          color: '#02130a',
          fontWeight: 700,
          fontSize: 13,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 7,
          opacity: 0.62 + hp * 0.38,
          transform: `scale(${1 + hp * 0.04})`,
          boxShadow: `0 0 ${30 * hp}px rgba(0,185,30,${0.55 * hp})`,
        }}
      >
        <Icon n="bolt" s={14} c="#02130a" />
        Process Documents
      </div>
      <div style={{position: 'absolute', left: 990 - ox, top: 594 - oy, fontSize: 12.5, color: C.dim}}>Active Policy</div>
      <div style={{...abs({x: 1072 - ox, y: 587 - oy, w: 175, h: 28}), whiteSpace: 'nowrap', borderRadius: 7, border: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', gap: 7, padding: '0 10px', fontSize: 12, color: '#e4e4e7'}}>
        <Icon n="shield" s={13} c={C.soft} />
        Internal (Med)
        <span style={{color: C.soft, fontWeight: 700, fontSize: 11.5, marginLeft: 2}}>Change</span>
      </div>

      {/* dragged file ghost */}
      {fileShow && (
        <div
          style={{
            position: 'absolute',
            left: fileX - ox,
            top: fileY - oy,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '9px 14px',
            borderRadius: 10,
            background: '#12151c',
            border: `1px solid rgba(74,222,128,${0.3 + dragging * 0.6})`,
            boxShadow: `0 16px 40px rgba(0,0,0,0.6), 0 0 ${24 * dragging}px rgba(74,222,128,0.4)`,
            fontSize: 13.5,
            fontWeight: 600,
            transform: `rotate(${-3 * (1 - dropP)}deg)`,
            opacity: 1 - dropP,
            zIndex: 20,
          }}
        >
          <Icon n="file" s={16} c={C.soft} />
          {DOC}
        </div>
      )}
    </>
  );
};

/* ── Security Policy modal ────────────────────────────────── */
const TIERS: {k: keyof typeof R.tiers; icon: string; name: string; desc: string}[] = [
  {k: 'public', icon: 'globe', name: 'Public', desc: 'Jailbreak & prompt-injection defense. No data masking.'},
  {k: 'internal', icon: 'shieldCheck', name: 'Internal', desc: 'Blocks API keys, passwords, and secrets; names stay readable.'},
  {k: 'confidential', icon: 'lock', name: 'Confidential', desc: 'Full PII redaction: names, emails, phones, SSNs, cards.'},
  {k: 'restricted', icon: 'shieldAlert', name: 'Restricted', desc: 'Strict compliance lockdown for medical, legal & finance.'},
];

export const SecurityModal: React.FC<{cur: Cur; frame: number; selected: keyof typeof R.tiers; applyGlow: number; pulse: Record<string, number>}> = ({cur, frame, selected, applyGlow, pulse}) => {
  const mx = 415;
  const my = 131;
  const ha = Math.max(hover(cur, R.apply), applyGlow);
  return (
    <div style={{position: 'absolute', left: mx, top: my, width: 558, height: 606, borderRadius: 16, background: '#0b0c10', border: `1px solid rgba(255,255,255,0.12)`, boxShadow: '0 40px 120px rgba(0,0,0,0.8)', fontFamily: INTER, color: C.text, overflow: 'hidden'}}>
      <div style={{height: 56, borderBottom: `1px solid ${C.border}`, background: 'linear-gradient(180deg, rgba(0,185,30,0.07), transparent)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', fontSize: 15.5, fontWeight: 700}}>
        Security Policy
        <Icon n="x" s={15} c={C.muted} />
      </div>
      <div style={{position: 'absolute', left: 20, top: 69, fontSize: 12.5, color: C.dim, fontWeight: 500}}>Protection Level</div>
      {TIERS.map((t) => {
        const r = R.tiers[t.k];
        const sel = selected === t.k;
        const h = hover(cur, r, 0) + (pulse[t.k] || 0);
        const ring = Math.min(1, h);
        return (
          <div
            key={t.k}
            style={{
              ...abs({x: r.x - mx, y: r.y - my, w: r.w, h: r.h}),
              borderRadius: 11,
              border: `1.5px solid ${sel ? C.green : `rgba(255,255,255,${0.09 + ring * 0.22})`}`,
              background: sel ? 'rgba(0,185,30,0.08)' : '#0e1015',
              padding: '14px 14px',
              boxSizing: 'border-box',
              boxShadow: sel ? '0 0 30px rgba(0,185,30,0.2)' : ring > 0.1 ? `0 0 ${20 * ring}px rgba(255,255,255,${0.05 * ring})` : 'none',
              transform: `translateY(${-3 * ring}px)`,
              overflow: 'hidden',
            }}
          >
            <Spotlight cur={{...cur, x: cur.x - mx, y: cur.y - my}} rect={{x: r.x - mx, y: r.y - my, w: r.w, h: r.h}} amt={hover(cur, r, 0)} />
            <div style={{display: 'flex', alignItems: 'center', gap: 8, position: 'relative'}}>
              <div style={{width: 28, height: 28, borderRadius: 7, background: sel ? 'rgba(0,185,30,0.15)' : 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Icon n={t.icon} s={15} c={sel ? C.soft : C.muted} />
              </div>
              <div style={{width: 16, height: 16, borderRadius: 16, border: `1.5px solid ${sel ? C.soft : 'rgba(255,255,255,0.25)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                {sel && <div style={{width: 8, height: 8, borderRadius: 8, background: C.soft}} />}
              </div>
            </div>
            <div style={{fontSize: 15, fontWeight: 700, marginTop: 12, position: 'relative'}}>{t.name}</div>
            <div style={{fontSize: 12, color: ring > 0.5 || sel ? '#b4b4bd' : C.dim, lineHeight: 1.33, marginTop: 3, position: 'relative'}}>{t.desc}</div>
            {sel && <GlowBorder frame={frame} radius={11} width={1.5} opacity={0.9} glow={false} />}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 20, top: 349, fontSize: 12.5, color: C.dim, fontWeight: 500}}>Custom Profiles</div>
      <div style={{...abs({x: 863 - mx, y: 475 - my, w: 91, h: 27}), borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>+ New Profile</div>
      <div style={{...abs({x: 435 - mx, y: 507 - my, w: 519, h: 157}), borderRadius: 10, border: `1px solid ${C.border}`, overflow: 'hidden', background: '#0d0e13'}}>
        {[
          ['Balanced (Default)', 'INTERNAL', 'Optimized for general reading & balanced safety.', true],
          ['Strict Privacy', 'RESTRICTED', 'Strict compliance: blocks PII, medical & financial references.', false],
          ['Fast Summarizer', 'PUBLIC', 'Fast summary for short documents.', false],
        ].map(([n, b, d, a], i) => (
          <div key={n as string} style={{height: 52, borderTop: i ? `1px solid ${C.border}` : 'none', padding: '8px 14px', background: a ? 'rgba(255,255,255,0.035)' : 'transparent', position: 'relative'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 7, fontSize: 13.5, fontWeight: 700}}>
              {n}
              <span style={{fontSize: 10, fontWeight: 600, color: C.muted, background: 'rgba(255,255,255,0.07)', padding: '2px 6px', borderRadius: 4, letterSpacing: '0.03em'}}>{b}</span>
            </div>
            <div style={{fontSize: 12.5, color: C.dim, marginTop: 2}}>{d}</div>
            {a && (
              <div style={{position: 'absolute', right: 14, top: 10, color: C.soft, fontSize: 11.5, fontWeight: 700, display: 'flex', gap: 4, alignItems: 'center'}}>
                <Icon n="check" s={12} c={C.soft} w={2.4} /> ACTIVE
              </div>
            )}
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 552, borderTop: `1px solid ${C.border}`}} />
      <div style={{...abs({x: 769 - mx, y: 695 - my, w: 70, h: 29}), borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 13, fontWeight: 600, color: C.muted, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Cancel</div>
      <div style={{...abs({x: R.apply.x - mx, y: R.apply.y - my, w: R.apply.w, h: R.apply.h}), borderRadius: 7, background: `linear-gradient(180deg, #00d022, ${C.green})`, color: '#02130a', fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + ha * 0.05})`, boxShadow: `0 0 ${28 * ha}px rgba(0,185,30,${0.6 * ha})`}}>Apply Policy</div>
    </div>
  );
};

/* ── Chat ─────────────────────────────────────────────────── */
const Bold: React.FC<{children: React.ReactNode; hl?: number}> = ({children, hl = 0}) => (
  <b style={{fontWeight: 700, color: '#fff', position: 'relative', whiteSpace: 'nowrap'}}>
    <span style={{position: 'absolute', left: -3, right: -3, top: 1, bottom: -1, borderRadius: 4, background: `rgba(0,185,30,${0.22 * hl})`, boxShadow: hl > 0.05 ? `0 0 0 ${1 * hl}px rgba(74,222,128,${0.6 * hl})` : 'none'}} />
    <span style={{position: 'relative'}}>{children}</span>
  </b>
);

const ActionRow: React.FC<{y: number; cites: string; glow: number; frame: number}> = ({y, cites, glow, frame}) => (
  <div style={{position: 'absolute', left: 392, top: y, display: 'flex', gap: 22, fontSize: 12, color: C.dim, alignItems: 'center'}}>
    <span style={{display: 'flex', gap: 6, alignItems: 'center'}}><Icon n="copy" s={12} />Copy</span>
    <span style={{display: 'flex', gap: 6, alignItems: 'center'}}><Icon n="listen" s={12} />Listen</span>
    <span style={{display: 'flex', gap: 6, alignItems: 'center', position: 'relative', color: glow > 0.1 ? C.soft : C.dim, fontWeight: glow > 0.1 ? 600 : 400, padding: '2px 6px', margin: '-2px -6px', borderRadius: 6}}>
      <Icon n="book" s={12} />{cites}
      {glow > 0.02 && <GlowBorder frame={frame} radius={6} width={1.5} opacity={glow} glow />}
    </span>
    <Icon n="trash" s={12} />
  </div>
);

export const Chat: React.FC<{
  cur: Cur;
  frame: number;
  q1: string;
  q1Sent: boolean;
  a1p: number; // 0..1 streamed portion of answer 1
  q2: string;
  q2Sent: boolean;
  a2p: number;
  hl: [number, number, number];
  citeGlow: number;
  citeGlow2: number;
  inputTyping: string;
  sendGlow: number;
}> = ({cur, frame, q1Sent, q2Sent, a1p, a2p, q1, q2, hl, citeGlow, citeGlow2, inputTyping, sendGlow}) => {
  const ox = 251;
  const oy = 56;
  const intro = 'Based on ';
  const l1 = ['Zero External Egress', ': All document indexing and inference executed offline on host hardware with zero outbound API calls.'];
  const l2 = ['Credential Hygiene', ': Two legacy staging keys were automatically masked under the ', 'Internal', ' privacy policy before model processing.'];
  const l3 = ['Access Control', ': LAN guest sessions operated in read-only mode with host upload permissions locked.'];
  const a2 = 'Per Section 3.2 of the audit report, GuardRAG enforces a strict document-only relevance gate before invoking the model, returning a grounded refusal for any off-topic or general-knowledge query.';
  const show = (p: number, a: number, b: number) => Math.max(0, Math.min(1, (p - a) / (b - a)));
  const hs = Math.max(hover(cur, R.send), sendGlow);
  const bubble = (txt: string, y: number, right: number): React.ReactNode => (
    <div style={{position: 'absolute', right: 91 + right, top: y - oy}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{padding: '12px 17px', borderRadius: 18, background: '#26272c', border: `1px solid ${C.border}`, fontSize: 15, color: '#f1f1f4', whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,0.4)'}}>{txt}</div>
        <div style={{width: 32, height: 32, borderRadius: 32, background: '#26272c', border: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.muted}}>
          <Icon n="user" s={15} />
        </div>
      </div>
    </div>
  );
  const A = (p: number) => ({opacity: p > 0 ? 1 : 0});
  return (
    <>
      {/* source bar */}
      <div style={{...abs({x: 342 - ox, y: 72 - oy, w: 956, h: 40}), borderRadius: 10, border: `1px solid ${C.border}`, background: 'rgba(255,255,255,0.02)', display: 'flex', alignItems: 'center', padding: '0 14px', gap: 11, fontSize: 14, fontWeight: 600}}>
        <Icon n="file" s={14} c={C.soft} />
        <span style={{fontSize: 10.5, fontWeight: 700, color: C.soft, border: '1px solid rgba(0,185,30,0.55)', background: 'rgba(0,185,30,0.12)', padding: '2px 7px', borderRadius: 4, letterSpacing: '0.04em'}}>SOURCE</span>
        <span style={{flex: 1}}>{DOC}</span>
        <span style={{display: 'flex', gap: 7, alignItems: 'center', border: `1px solid ${C.border}`, borderRadius: 7, padding: '6px 11px', fontSize: 12.5}}><Icon n="listen" s={13} />Audio Overview</span>
      </div>

      {q1Sent && bubble(q1, 134, 0)}
      {a1p > 0 && (
        <div style={{...A(a1p)}}>
          <Img src={staticFile('assets/logo.png')} style={{position: 'absolute', left: 345 - ox, top: 222 - oy, width: 24, height: 28, objectFit: 'contain'}} />
          <div style={{position: 'absolute', left: 385 - ox, top: 230 - oy, width: 900, fontSize: 14, lineHeight: '21px', color: '#d4d4d8'}}>
            <div style={{opacity: show(a1p, 0, 0.12)}}>
              {intro}
              <Bold>{DOC}</Bold>, all core infrastructure controls passed local verification with two action items:
            </div>
            <div style={{marginTop: 7, display: 'flex', flexDirection: 'column', gap: 0}}>
              <div style={{opacity: show(a1p, 0.2, 0.34), paddingLeft: 16, position: 'relative'}}><span style={{position: 'absolute', left: 2}}>•</span><Bold hl={hl[0]}>{l1[0]}</Bold>{l1[1]}</div>
              <div style={{opacity: show(a1p, 0.42, 0.58), paddingLeft: 16, position: 'relative'}}><span style={{position: 'absolute', left: 2}}>•</span><Bold hl={hl[1]}>{l2[0]}</Bold>{l2[1]}<Bold>{l2[2]}</Bold>{l2[3]}</div>
              <div style={{opacity: show(a1p, 0.66, 0.82), paddingLeft: 16, position: 'relative'}}><span style={{position: 'absolute', left: 2}}>•</span><Bold hl={hl[2]}>{l3[0]}</Bold>{l3[1]}</div>
            </div>
          </div>
          <div style={{opacity: show(a1p, 0.88, 1)}}>
            <ActionRow y={341 - oy} cites="3 Citations" glow={citeGlow} frame={frame} />
          </div>
        </div>
      )}

      {q2Sent && bubble(q2, 377, 0)}
      {a2p > 0 && (
        <div>
          <Img src={staticFile('assets/logo.png')} style={{position: 'absolute', left: 345 - ox, top: 463 - oy, width: 24, height: 28, objectFit: 'contain'}} />
          <div style={{position: 'absolute', left: 385 - ox, top: 473 - oy, width: 880, fontSize: 14, lineHeight: '22px', color: '#d4d4d8'}}>
            {a2.slice(0, Math.floor(a2p * a2.length)).split(/(Section 3\.2)/).map((seg, i) => (seg === 'Section 3.2' ? <Bold key={i}>{seg}</Bold> : <span key={i}>{seg}</span>))}
          </div>
          <div style={{opacity: show(a2p, 0.95, 1)}}>
            <ActionRow y={534 - oy} cites="1 Citations" glow={citeGlow2} frame={frame} />
          </div>
        </div>
      )}

      {/* input */}
      <div style={{...abs({x: R.input.x - ox, y: R.input.y - oy, w: R.input.w, h: R.input.h}), borderRadius: 14, border: `1px solid rgba(255,255,255,${0.1 + (inputTyping ? 0.12 : 0)})`, background: '#0c0d11', boxShadow: inputTyping ? '0 0 0 1px rgba(0,185,30,0.4), 0 0 36px rgba(0,185,30,0.12)' : 'none', display: 'flex', alignItems: 'center', padding: '0 14px', gap: 14}}>
        <Icon n="clip" s={16} c={C.muted} />
        <div style={{flex: 1, fontSize: 14.5, color: inputTyping ? '#f4f4f5' : C.dim, whiteSpace: 'nowrap', overflow: 'hidden'}}>
          {inputTyping || `Ask anything about ${DOC}...`}
          {inputTyping && <span style={{display: 'inline-block', width: 2, height: 17, background: C.soft, marginLeft: 2, verticalAlign: 'middle', opacity: Math.floor(frame / 16) % 2 === 0 ? 1 : 0.1}} />}
        </div>
        <span style={{fontSize: 11, color: C.dim, display: 'flex', gap: 6, alignItems: 'center'}}>
          <span style={{padding: '2px 6px', borderRadius: 4, border: `1px solid ${C.border}`, fontFamily: MONO, fontSize: 10.5}}>Enter</span>to send
        </span>
        <div style={{width: 36, height: 36, borderRadius: 9, background: `linear-gradient(180deg, #00d022, ${C.green})`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + hs * 0.08})`, boxShadow: `0 0 ${26 * hs}px rgba(0,185,30,${0.7 * hs})`}}>
          <Icon n="send" s={16} c="#02130a" w={2.2} />
        </div>
      </div>
    </>
  );
};

/* ── Share Session modal ─────────────────────────────────── */
export const ShareModal: React.FC<{cur: Cur; frame: number; generated: boolean; genP: number; fieldFocus: string; genGlow: number}> = ({cur, frame, generated, genP, fieldFocus, genGlow}) => {
  const mx = 444;
  const my = 198;
  const rows: [string, string, keyof typeof R.shareFields][] = [
    ['Link Label', 'Public Guest Access', 'label'],
    ['Chat Access', 'Interactive (Allow Chat)', 'access'],
    ['History', 'Show Past History', 'history'],
    ['Sync Mode', 'Live Sync with Host', 'sync'],
    ['Privacy Policy', 'Internal (Credentials)', 'policy'],
  ];
  const hg = Math.max(hover(cur, R.generate), genGlow);
  const url = 'http://192.168.1.x:8000/?share=…';
  return (
    <div style={{position: 'absolute', left: mx, top: my, width: 500, height: 471, borderRadius: 16, background: '#0b0c10', border: '1px solid rgba(255,255,255,0.12)', boxShadow: '0 40px 120px rgba(0,0,0,0.8)', fontFamily: INTER, color: C.text, overflow: 'hidden'}}>
      <div style={{height: 56, borderBottom: `1px solid ${C.border}`, background: 'linear-gradient(180deg, rgba(0,185,30,0.07), transparent)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', fontSize: 15.5, fontWeight: 700}}>
        Share Session
        <Icon n="x" s={15} c={C.muted} />
      </div>
      <div style={{...abs({x: 464 - mx, y: 266 - my, w: 460, h: 34}), borderRadius: 9, border: `1px solid ${C.border}`, background: '#0d0e13'}}>
        {['Create Link', `Active Links (${generated ? 1 : 0})`, 'Guest Chats (0)'].map((t, i) => {
          const active = generated && genP > 0.5 ? i === 1 : i === 0;
          return (
            <div key={t} style={{position: 'absolute', left: 4 + i * 152, top: 3, width: 150, height: 26, borderRadius: 6, background: active ? C.green : 'transparent', color: active ? '#02130a' : C.dim, fontSize: 12.5, fontWeight: active ? 700 : 600, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              {t}
            </div>
          );
        })}
      </div>
      {!(generated && genP > 0.5) &&
        rows.map(([label, val, k], i) => {
          const r = R.shareFields[k];
          const h = Math.max(hover(cur, r, 14), fieldFocus === k ? 1 : 0);
          return (
            <div key={k}>
              <div style={{position: 'absolute', left: 20, top: 328 - my + i * 58.4 - 2, fontSize: 13.5, fontWeight: 600}}>{label}</div>
              <div
                style={{
                  ...abs({x: r.x - mx, y: r.y - my, w: r.w, h: r.h}),
                  borderRadius: 7,
                  border: `1px solid ${h > 0.1 ? C.soft : 'rgba(255,255,255,0.16)'}`,
                  background: `rgba(0,185,30,${h * 0.08})`,
                  boxShadow: h > 0.1 ? `0 0 ${18 * h}px rgba(74,222,128,${0.3 * h})` : 'none',
                  padding: '0 10px',
                  display: 'flex',
                  alignItems: 'center',
                  fontSize: 12.5,
                  fontWeight: 500,
                  overflow: 'hidden',
                }}
              >
                <Spotlight cur={{...cur, x: cur.x - mx, y: cur.y - my}} rect={{x: r.x - mx, y: r.y - my, w: r.w, h: r.h}} amt={h} size={120} />
                <span style={{position: 'relative'}}>{val}</span>
              </div>
              <div style={{position: 'absolute', left: 20, right: 20, top: 328 - my + i * 58.4 + 30, borderTop: `1px solid ${C.border}`, opacity: 0.6}} />
            </div>
          );
        })}
      {generated && genP > 0.5 && (
        <div style={{position: 'absolute', left: 20, top: 100, width: 460, opacity: Math.min(1, (genP - 0.5) * 2.4), transform: `translateY(${(1 - Math.min(1, (genP - 0.5) * 2.4)) * 14}px)`}}>
          <div style={{borderRadius: 11, border: `1px solid rgba(0,185,30,0.45)`, background: 'rgba(0,185,30,0.06)', padding: '16px 16px', position: 'relative'}}>
            <div style={{fontSize: 14, fontWeight: 700}}>Public Guest Access</div>
            <div style={{fontSize: 12, color: C.dim, marginTop: 3}}>Interactive (Allow Chat) · Internal (Credentials)</div>
            <div style={{marginTop: 12, borderRadius: 8, border: `1px solid ${C.border}`, background: '#08090c', padding: '10px 12px', fontFamily: MONO, fontSize: 12.5, color: C.soft, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              {url}
              <span style={{display: 'flex', alignItems: 'center', gap: 5, fontFamily: INTER, fontWeight: 700, fontSize: 12, color: '#02130a', background: C.soft, padding: '3px 9px', borderRadius: 6}}>
                <Icon n="check" s={12} c="#02130a" w={2.6} />
                Copied
              </span>
            </div>
            <GlowBorder frame={frame} radius={11} width={1.5} opacity={0.9} glow />
          </div>
        </div>
      )}
      <div style={{position: 'absolute', left: 0, right: 0, top: 417, borderTop: `1px solid ${C.border}`}} />
      <div style={{...abs({x: 740 - mx, y: 628 - my, w: 62, h: 29}), borderRadius: 7, border: `1px solid ${C.border}`, fontSize: 13, fontWeight: 600, color: C.muted, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Close</div>
      <div style={{...abs({x: R.generate.x - mx, y: R.generate.y - my, w: R.generate.w, h: R.generate.h}), borderRadius: 7, background: `linear-gradient(180deg, #00d022, ${C.green})`, color: '#02130a', fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + hg * 0.05})`, boxShadow: `0 0 ${28 * hg}px rgba(0,185,30,${0.6 * hg})`}}>Generate Link</div>
    </div>
  );
};
