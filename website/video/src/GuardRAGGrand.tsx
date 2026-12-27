import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import type {TransitionPresentation, TransitionPresentationComponentProps} from '@remotion/transitions';
import {
  BlurText,
  C,
  Caret,
  Cur,
  Cursor,
  DecryptedText,
  DotGrid,
  E,
  GlowBorder,
  INTER,
  MONO,
  Pt,
  ShinyText,
  Spotlight,
  clamp01,
  cursorAt,
  hover,
  lin,
  prog,
  typed,
} from './fx';
import {APP_H, APP_W, Chat, DOC, R, SecurityModal, ShareModal, Shell, Workspace} from './app';

export const GRAND_FPS = 60;
const T = 24; // transition length
export const DURS = [300, 660, 540, 960, 600, 420, 360];
export const GRAND_DURATION = DURS.reduce((a, b) => a + b, 0) - T * (DURS.length - 1);

/* ═══════════════ Magical transitions ═══════════════ */
type IrisProps = {cx: number; cy: number};
const IrisC: React.FC<TransitionPresentationComponentProps<IrisProps>> = ({children, presentationDirection, presentationProgress, passedProps}) => {
  const p = presentationProgress;
  if (presentationDirection === 'exiting') {
    return (
      <AbsoluteFill style={{transform: `scale(${1 + p * 0.06})`, filter: `blur(${p * 12}px) brightness(${1 - p * 0.35})`, opacity: 1 - p * 0.3}}>
        {children}
      </AbsoluteFill>
    );
  }
  const e = Easing.inOut(Easing.cubic)(p);
  const r = e * 1700;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{clipPath: `circle(${r}px at ${passedProps.cx}px ${passedProps.cy}px)`}}>{children}</AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          left: passedProps.cx - r,
          top: passedProps.cy - r,
          width: r * 2,
          height: r * 2,
          borderRadius: '50%',
          border: `${6 * (1 - p) + 1}px solid ${C.soft}`,
          boxShadow: `0 0 90px rgba(74,222,128,0.65), inset 0 0 110px rgba(74,222,128,0.35)`,
          opacity: Math.sin(Math.PI * p) * 0.95,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
const iris = (cx: number, cy: number): TransitionPresentation<IrisProps> => ({component: IrisC, props: {cx, cy}});

const SweepC: React.FC<TransitionPresentationComponentProps<Record<string, never>>> = ({children, presentationDirection, presentationProgress}) => {
  const p = presentationProgress;
  if (presentationDirection === 'exiting') {
    return <AbsoluteFill style={{transform: `translateX(${-p * 140}px) scale(${1 - p * 0.04})`, filter: `blur(${p * 8}px)`, opacity: 1 - p * 0.4}}>{children}</AbsoluteFill>;
  }
  const x = Easing.inOut(Easing.cubic)(p) * 128 - 14;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{clipPath: `polygon(0 0, ${x}% 0, ${x - 12}% 100%, 0 100%)`}}>{children}</AbsoluteFill>
      <AbsoluteFill
        style={{
          clipPath: `polygon(${x - 0.9}% 0, ${x + 0.5}% 0, ${x - 11.5}% 100%, ${x - 12.9}% 100%)`,
          background: `linear-gradient(180deg, #eafff0, ${C.soft})`,
          filter: 'drop-shadow(0 0 22px rgba(74,222,128,0.9))',
          opacity: Math.sin(Math.PI * p),
        }}
      />
    </AbsoluteFill>
  );
};
const sweep = (): TransitionPresentation<Record<string, never>> => ({component: SweepC, props: {}});

/* ═══════════════ Shared page chrome ═══════════════ */
const WIN_S = 1.03;
const WIN = {x: 244, y: 158, w: APP_W * WIN_S, h: APP_H * WIN_S};
export const toPage = (ax: number, ay: number) => ({x: WIN.x + ax * WIN_S, y: WIN.y + ay * WIN_S});

type Cam = {f: number; cx: number; cy: number; s: number};
const camAt = (frame: number, keys: Cam[]) => {
  let cx = keys[0].cx;
  let cy = keys[0].cy;
  let s = keys[0].s;
  if (frame >= keys[keys.length - 1].f) {
    const k = keys[keys.length - 1];
    cx = k.cx;
    cy = k.cy;
    s = k.s;
  } else {
    for (let i = 0; i < keys.length - 1; i++) {
      const a = keys[i];
      const b = keys[i + 1];
      if (frame >= a.f && frame < b.f) {
        const t = E((frame - a.f) / (b.f - a.f));
        cx = a.cx + (b.cx - a.cx) * t;
        cy = a.cy + (b.cy - a.cy) * t;
        s = a.s + (b.s - a.s) * t;
        break;
      }
    }
  }
  const tx = Math.max(-(s - 1) * (APP_W / 2), Math.min((s - 1) * (APP_W / 2), -s * (cx - APP_W / 2)));
  const ty = Math.max(-(s - 1) * (APP_H / 2), Math.min((s - 1) * (APP_H / 2), -s * (cy - APP_H / 2)));
  return `translate(${tx}px, ${ty}px) scale(${s})`;
};

const STEPS = ['Drop', 'Protect', 'Ask', 'Share'];
const StepRail: React.FC<{step: number; frame: number}> = ({step, frame}) => (
  <div style={{position: 'absolute', right: 244, top: 62, display: 'flex', alignItems: 'center', gap: 10}}>
    {STEPS.map((s, i) => {
      const active = i === step;
      const done = i < step;
      const appear = prog(frame, 6 + i * 5, 30 + i * 5);
      return (
        <React.Fragment key={s}>
          {i > 0 && (
            <div style={{width: 34, height: 2, borderRadius: 2, background: 'rgba(255,255,255,0.12)', position: 'relative', opacity: appear}}>
              <div style={{position: 'absolute', inset: 0, width: `${(done || active ? (active ? prog(frame, 8, 40) : 1) : 0) * 100}%`, background: C.soft, borderRadius: 2}} />
            </div>
          )}
          <div
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              height: 42,
              padding: '0 18px 0 9px',
              borderRadius: 21,
              border: `1px solid ${active ? 'rgba(74,222,128,0.55)' : C.border}`,
              background: active ? 'rgba(0,185,30,0.14)' : 'rgba(255,255,255,0.02)',
              color: active ? '#fff' : done ? C.soft : C.dim,
              fontSize: 17,
              fontWeight: 600,
              opacity: appear,
              transform: `translateY(${(1 - appear) * -14}px)`,
            }}
          >
            <div style={{width: 26, height: 26, borderRadius: 13, background: active ? C.green : done ? 'rgba(74,222,128,0.2)' : 'rgba(255,255,255,0.07)', color: active ? '#02130a' : 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800}}>
              {done ? '✓' : i + 1}
            </div>
            {s}
            {active && <GlowBorder frame={frame} radius={21} width={1.5} opacity={0.95} glow />}
          </div>
        </React.Fragment>
      );
    })}
  </div>
);

const Page: React.FC<{
  step: number;
  title: string;
  sub: string;
  frame: number;
  cam: Cam[];
  cur: Cur;
  children: React.ReactNode;
}> = ({step, title, sub, frame, cam, cur, children}) => {
  const win = prog(frame, 0, 36);
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: INTER}}>
      <DotGrid frame={frame} />
      <div style={{position: 'absolute', left: 244, top: 38}}>
        <BlurText text={title} frame={frame} start={4} stagger={5} style={{fontSize: 58, fontWeight: 750 as number, letterSpacing: '-0.035em', color: C.text, lineHeight: 1.05}} />
        <div style={{marginTop: 8, fontSize: 21, color: C.muted, opacity: prog(frame, 26, 52), transform: `translateY(${(1 - prog(frame, 26, 52)) * 10}px)`}}>{sub}</div>
      </div>
      <StepRail step={step} frame={frame} />
      <div
        style={{
          position: 'absolute',
          left: WIN.x,
          top: WIN.y,
          width: WIN.w,
          height: WIN.h,
          borderRadius: 18,
          opacity: win,
          transform: `translateY(${(1 - win) * 40}px) scale(${0.97 + win * 0.03})`,
        }}
      >
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, boxShadow: '0 50px 140px rgba(0,0,0,0.75), 0 0 120px rgba(0,185,30,0.10)', border: '1px solid rgba(255,255,255,0.13)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: APP_W, height: APP_H, transform: `scale(${WIN_S})`, transformOrigin: '0 0'}}>
            <div style={{position: 'absolute', inset: 0, transform: camAt(frame, cam), transformOrigin: '50% 50%'}}>
              {children}
              <Cursor cur={cur} />
            </div>
          </div>
        </div>
        <GlowBorder frame={frame} radius={18} width={2} opacity={0.85} speed={1.6} />
      </div>
    </AbsoluteFill>
  );
};

const ToastPill: React.FC<{text: string; p: number}> = ({text, p}) => (
  <div style={{position: 'absolute', left: 694 - 120, top: 760, width: 240, height: 40, borderRadius: 20, background: 'rgba(8,24,14,0.92)', border: '1px solid rgba(74,222,128,0.6)', boxShadow: '0 0 40px rgba(0,185,30,0.3)', color: C.soft, fontFamily: INTER, fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: p, transform: `translateY(${(1 - p) * 18}px)`, zIndex: 30}}>
    <span>✓</span>
    {text}
  </div>
);

/* ═══════════════ Scene 1 — Hook ═══════════════ */
const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const logoP = prog(frame, 0, 44);
  const lineW = prog(frame, 70, 130) * 560;
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: INTER, alignItems: 'center'}}>
      <DotGrid frame={frame} />
      <Img src={staticFile('assets/wordmark.png')} style={{position: 'absolute', top: 84, height: 46, width: 'auto', opacity: prog(frame, 20, 50)}} />
      <div style={{position: 'absolute', top: 230, width: 210, height: 210, borderRadius: 48, background: 'linear-gradient(160deg, #0f131a, #080a0e)', border: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: logoP, transform: `scale(${0.6 + logoP * 0.4}) rotate(${(1 - logoP) * -12}deg)`, filter: `blur(${(1 - logoP) * 14}px)`, boxShadow: '0 30px 90px rgba(0,0,0,0.7), 0 0 90px rgba(0,185,30,0.25)'}}>
        <Img src={staticFile('assets/logo.png')} style={{width: 124, height: 124, objectFit: 'contain'}} />
        <GlowBorder frame={frame} radius={48} width={3} opacity={logoP} speed={2.6} />
      </div>
      <div style={{position: 'absolute', top: 500, fontSize: 132, fontWeight: 800, letterSpacing: '-0.045em', color: C.text, whiteSpace: 'nowrap'}}>
        <DecryptedText text="Your files. Zero cloud." frame={frame} start={34} perChar={3} />
      </div>
      <div style={{position: 'absolute', top: 690, width: lineW, height: 2, background: `linear-gradient(90deg, transparent, ${C.soft}, transparent)`, boxShadow: `0 0 18px ${C.soft}`}} />
      <div style={{position: 'absolute', top: 728, fontSize: 36, fontWeight: 500, opacity: prog(frame, 120, 160), transform: `translateY(${(1 - prog(frame, 120, 160)) * 14}px)`}}>
        <ShinyText text="Private document AI running completely offline." frame={frame} />
      </div>
    </AbsoluteFill>
  );
};

/* ═══════════════ Scene 2 — Drop (upload + local indexing) ═══════════════ */
const uploadPath: Pt[] = [
  {f: 0, x: 1220, y: 790},
  {f: 78, x: 1000, y: 430},
  {f: 112, x: 830, y: 505},
  {f: 150, x: 830, y: 505},
  {f: 192, x: 476, y: 602},
  {f: 196, x: 476, y: 602, click: true},
  {f: 260, x: 1100, y: 520},
  {f: 440, x: 1100, y: 520},
  {f: 560, x: 449, y: 28},
  {f: 604, x: 449, y: 28, click: true},
  {f: 700, x: 449, y: 28},
];
const SceneUpload: React.FC = () => {
  const frame = useCurrentFrame();
  const cur = cursorAt(frame, uploadPath);
  const dropAt = 112;
  const dropP = prog(frame, dropAt, dropAt + 22);
  const dragging = frame < dropAt ? prog(frame, 70, 96) : 0;
  const rawPct = lin(frame, 204, 452) * 100;
  const pct = Math.min(100, Math.pow(rawPct / 100, 0.92) * 100);
  const stage = frame < 204 ? -1 : pct < 26 ? 0 : pct < 52 ? 1 : pct < 78 ? 2 : pct < 100 ? 3 : 4;
  const done = frame >= 455;
  const cam: Cam[] = [
    {f: 0, cx: 694, cy: 434, s: 1},
    {f: 60, cx: 820, cy: 500, s: 1.55},
    {f: 470, cx: 820, cy: 500, s: 1.55},
    {f: 540, cx: 694, cy: 300, s: 1.0},
    {f: 600, cx: 694, cy: 300, s: 1.0},
  ];
  return (
    <Page step={0} title="Drop any document." sub="PDF, XLSX, PPTX, DOCX and more, indexed on your own machine." frame={frame} cam={cam} cur={cur}>
      <Shell cur={cur} frame={frame} doc={frame >= dropAt + 20} docActive={done}>
        <Workspace
          cur={cur}
          frame={frame}
          dropP={dropP}
          dragging={dragging}
          fileX={cur.x - 12}
          fileY={cur.y - 10}
          fileShow={frame >= 40 && frame < dropAt + 24}
          pct={frame < 204 ? 0 : pct}
          stage={stage}
          done={done}
          processGlow={prog(frame, 186, 196) * (1 - prog(frame, 196, 214))}
        />
      </Shell>
    </Page>
  );
};

/* ═══════════════ Scene 3 — Protect (security policy) ═══════════════ */
const securityPath: Pt[] = [
  {f: 0, x: 449, y: 28},
  {f: 42, x: 560, y: 292},
  {f: 84, x: 560, y: 292},
  {f: 126, x: 560, y: 412},
  {f: 168, x: 560, y: 412},
  {f: 212, x: 830, y: 412},
  {f: 252, x: 830, y: 412},
  {f: 296, x: 830, y: 292},
  {f: 304, x: 830, y: 292, click: true},
  {f: 346, x: 830, y: 292},
  {f: 388, x: 902, y: 710},
  {f: 396, x: 902, y: 710, click: true},
  {f: 470, x: 902, y: 710},
  {f: 520, x: 820, y: 828},
];
const SceneSecurity: React.FC = () => {
  const frame = useCurrentFrame();
  const cur = cursorAt(frame, securityPath);
  const open = prog(frame, 4, 30) * (1 - prog(frame, 402, 428));
  const cam: Cam[] = [
    {f: 0, cx: 694, cy: 300, s: 1.0},
    {f: 34, cx: 694, cy: 434, s: 1.3},
    {f: 410, cx: 694, cy: 434, s: 1.3},
    {f: 460, cx: 694, cy: 300, s: 1.0},
  ];
  const pulse = {internal: prog(frame, 304, 312) * (1 - prog(frame, 312, 330)) * 0.9};
  return (
    <Page step={1} title="Choose how private." sub="Four protection levels keep secrets and personal data away from the model." frame={frame} cam={cam} cur={cur}>
      <Shell cur={{...cur, x: -999, y: -999}} frame={frame} doc docActive policyGlow={prog(frame, 0, 12) * (1 - prog(frame, 12, 40)) + prog(frame, 410, 440) * (1 - prog(frame, 470, 520))}>
        <Workspace cur={cur} frame={frame} dropP={1} dragging={0} fileX={0} fileY={0} fileShow={false} pct={100} stage={4} done processGlow={0} />
      </Shell>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(2,3,5,0.62)', backdropFilter: 'blur(3px)', opacity: open, zIndex: 10}} />
      <div style={{position: 'absolute', inset: 0, opacity: open, transform: `scale(${0.95 + open * 0.05}) translateY(${(1 - open) * 20}px)`, transformOrigin: '694px 434px', zIndex: 11, pointerEvents: 'none'}}>
        <SecurityModal cur={cur} frame={frame} selected="internal" applyGlow={prog(frame, 386, 396)} pulse={pulse} />
      </div>
      <ToastPill text="Policy applied: Internal" p={prog(frame, 408, 428) * (1 - prog(frame, 500, 520))} />
    </Page>
  );
};

/* ═══════════════ Scene 4 — Ask (grounded chat) ═══════════════ */
const Q1 = 'Summarize the key compliance findings and any blocked credential risks in Q4.';
const Q2 = 'What happens if someone asks an unrelated question outside the document?';
const chatPath: Pt[] = [
  {f: 0, x: 820, y: 828},
  {f: 34, x: 640, y: 828},
  {f: 44, x: 640, y: 828, click: true},
  {f: 215, x: 700, y: 826},
  {f: 244, x: 1255, y: 826},
  {f: 250, x: 1255, y: 826, click: true},
  {f: 300, x: 440, y: 270},
  {f: 372, x: 440, y: 270},
  {f: 410, x: 440, y: 291},
  {f: 456, x: 440, y: 291},
  {f: 490, x: 440, y: 312},
  {f: 540, x: 440, y: 312},
  {f: 576, x: 560, y: 351},
  {f: 616, x: 560, y: 351},
  {f: 624, x: 560, y: 351, click: true},
  {f: 668, x: 640, y: 828},
  {f: 678, x: 640, y: 828, click: true},
  {f: 836, x: 700, y: 826},
  {f: 862, x: 1255, y: 826},
  {f: 868, x: 1255, y: 826, click: true},
  {f: 940, x: 1290, y: 40},
  {f: 962, x: 1290, y: 30},
];
const SceneChat: React.FC = () => {
  const frame = useCurrentFrame();
  const cur = cursorAt(frame, chatPath);
  const q1Type = typed(Q1, frame, 56, 212);
  const q1Sent = frame >= 252;
  const q2Type = typed(Q2, frame, 690, 832);
  const q2Sent = frame >= 870;
  const input = frame < 252 ? q1Type : frame >= 690 && frame < 870 ? q2Type : '';
  const a1p = lin(frame, 262, 520);
  const a2p = lin(frame, 880, 955);
  const hl: [number, number, number] = [
    hover(cur, {x: 385, y: 260, w: 130, h: 20}, 6) * prog(frame, 340, 360),
    hover(cur, {x: 385, y: 281, w: 130, h: 20}, 6) * prog(frame, 400, 420),
    hover(cur, {x: 385, y: 302, w: 100, h: 20}, 6) * prog(frame, 480, 500),
  ];
  const citeGlow = Math.max(hover(cur, R.citations1, 14), prog(frame, 620, 632) * (1 - prog(frame, 660, 680)) + 0) * prog(frame, 560, 575);
  const cam: Cam[] = [
    {f: 0, cx: 694, cy: 434, s: 1},
    {f: 30, cx: 820, cy: 700, s: 1.4},
    {f: 226, cx: 820, cy: 700, s: 1.4},
    {f: 270, cx: 800, cy: 330, s: 1.24},
    {f: 650, cx: 800, cy: 330, s: 1.24},
    {f: 685, cx: 820, cy: 700, s: 1.4},
    {f: 850, cx: 820, cy: 700, s: 1.4},
    {f: 895, cx: 800, cy: 450, s: 1.18},
    {f: 925, cx: 800, cy: 450, s: 1.18},
    {f: 955, cx: 694, cy: 434, s: 1},
  ];
  const sendGlow = prog(frame, 238, 250) * (1 - prog(frame, 252, 266)) + prog(frame, 858, 868) * (1 - prog(frame, 870, 884));
  return (
    <Page step={2} title="Ask. Verify every source." sub="Grounded answers from your own file, with citations you can check." frame={frame} cam={cam} cur={cur}>
      <Shell cur={cur} frame={frame} doc docActive shareGlow={prog(frame, 935, 958)}>
        <Chat
          cur={cur}
          frame={frame}
          q1={Q1}
          q1Sent={q1Sent}
          a1p={a1p}
          q2={Q2}
          q2Sent={q2Sent}
          a2p={a2p}
          hl={hl}
          citeGlow={clamp01(citeGlow)}
          citeGlow2={0}
          inputTyping={input}
          sendGlow={clamp01(sendGlow)}
        />
      </Shell>
    </Page>
  );
};

/* ═══════════════ Scene 5 — Share ═══════════════ */
const sharePath: Pt[] = [
  {f: 0, x: 1290, y: 30},
  {f: 44, x: 810, y: 336},
  {f: 82, x: 810, y: 336},
  {f: 116, x: 810, y: 394},
  {f: 150, x: 810, y: 394},
  {f: 184, x: 810, y: 453},
  {f: 214, x: 810, y: 453},
  {f: 246, x: 810, y: 511},
  {f: 276, x: 810, y: 511},
  {f: 308, x: 810, y: 569},
  {f: 338, x: 810, y: 569},
  {f: 382, x: 870, y: 643},
  {f: 392, x: 870, y: 643, click: true},
  {f: 470, x: 780, y: 520},
  {f: 560, x: 780, y: 520},
];
const SceneShare: React.FC = () => {
  const frame = useCurrentFrame();
  const cur = cursorAt(frame, sharePath);
  const open = prog(frame, 6, 32);
  const genP = prog(frame, 398, 440);
  const cam: Cam[] = [
    {f: 0, cx: 694, cy: 300, s: 1},
    {f: 36, cx: 694, cy: 434, s: 1.32},
    {f: 420, cx: 694, cy: 434, s: 1.32},
    {f: 470, cx: 694, cy: 330, s: 1.5},
  ];
  return (
    <Page step={3} title="Share on your Wi-Fi." sub="Access-controlled links let teammates chat with your documents locally." frame={frame} cam={cam} cur={cur}>
      <Shell cur={{...cur, x: -999, y: -999}} frame={frame} doc docActive shareGlow={prog(frame, 0, 10) * (1 - prog(frame, 10, 40))}>
        <Chat cur={{...cur, x: -999, y: -999}} frame={frame} q1={Q1} q1Sent a1p={1} q2={Q2} q2Sent a2p={1} hl={[0, 0, 0]} citeGlow={0} citeGlow2={0} inputTyping="" sendGlow={0} />
      </Shell>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(2,3,5,0.62)', backdropFilter: 'blur(3px)', opacity: open, zIndex: 10}} />
      <div style={{position: 'absolute', inset: 0, opacity: open, transform: `scale(${0.95 + open * 0.05}) translateY(${(1 - open) * 20}px)`, transformOrigin: '694px 434px', zIndex: 11, pointerEvents: 'none'}}>
        <ShareModal cur={cur} frame={frame} generated={frame >= 392} genP={genP} fieldFocus="" genGlow={prog(frame, 380, 392) * (1 - prog(frame, 392, 410))} />
      </div>
    </Page>
  );
};

/* ═══════════════ Scene 6 — Feature gallery ═══════════════ */
const FEATURES = [
  {img: 'feature-offline.jpg', label: 'Offline and air-gapped'},
  {img: 'feature-ollama.jpg', label: 'Local models with Ollama'},
  {img: 'feature-confidentiality.jpg', label: 'Custom confidentiality tiers'},
  {img: 'feature-lan.jpg', label: 'Sharing over local Wi-Fi'},
  {img: 'feature-access.jpg', label: 'Client access control'},
];
const CARD = {w: 540, h: 304};
const cardPos = (i: number) => (i < 3 ? {x: 120 + i * (CARD.w + 30), y: 232} : {x: 405 + (i - 3) * (CARD.w + 30), y: 232 + CARD.h + 52});
const featPath: Pt[] = [
  {f: 0, x: 1500, y: 1000},
  {f: 110, x: 390, y: 400},
  {f: 140, x: 390, y: 400},
  {f: 180, x: 960, y: 400},
  {f: 210, x: 960, y: 400},
  {f: 250, x: 1530, y: 400},
  {f: 280, x: 1530, y: 400},
  {f: 320, x: 675, y: 756},
  {f: 346, x: 675, y: 756},
  {f: 384, x: 1245, y: 756},
  {f: 392, x: 1245, y: 756, click: true},
  {f: 420, x: 1245, y: 756},
];
const SceneFeatures: React.FC = () => {
  const frame = useCurrentFrame();
  const cur = cursorAt(frame, featPath);
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: INTER}}>
      <DotGrid frame={frame} />
      <div style={{position: 'absolute', left: 120, top: 52}}>
        <BlurText text="Built to stay offline." frame={frame} start={2} stagger={6} style={{fontSize: 62, fontWeight: 750 as number, letterSpacing: '-0.035em', color: C.text}} />
        <div style={{marginTop: 8, fontSize: 22, color: C.muted, opacity: prog(frame, 28, 54)}}>Everything runs on your hardware. Nothing leaves the building.</div>
      </div>
      <div style={{position: 'absolute', inset: 0, perspective: 1600}}>
        {FEATURES.map((f, i) => {
          const pos = cardPos(i);
          const p = prog(frame, 16 + i * 10, 62 + i * 10);
          const h = hover(cur, {x: pos.x, y: pos.y, w: CARD.w, h: CARD.h}, 0);
          return (
            <div
              key={f.img}
              style={{
                position: 'absolute',
                left: pos.x,
                top: pos.y,
                width: CARD.w,
                height: CARD.h,
                borderRadius: 20,
                opacity: p,
                transform: `rotateY(${(1 - p) * -38}deg) translateY(${(1 - p) * 70 - h * 8}px) scale(${1 + h * 0.025})`,
                filter: `blur(${(1 - p) * 10}px)`,
                boxShadow: `0 30px 80px rgba(0,0,0,0.65), 0 0 ${60 * h}px rgba(0,185,30,${0.35 * h})`,
              }}
            >
              <div style={{position: 'absolute', inset: 0, borderRadius: 20, overflow: 'hidden', border: `1px solid rgba(255,255,255,${0.1 + h * 0.2})`}}>
                <Img src={staticFile(`assets/${f.img}`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 120, background: 'linear-gradient(180deg, transparent, rgba(4,6,8,0.92))'}} />
                <Spotlight cur={{...cur, x: cur.x - pos.x, y: cur.y - pos.y}} rect={{x: pos.x, y: pos.y, w: CARD.w, h: CARD.h}} amt={h} size={300} color="rgba(74,222,128,0.20)" />
                <div style={{position: 'absolute', left: 24, bottom: 20, fontSize: 25, fontWeight: 700, letterSpacing: '-0.02em', color: '#fff'}}>{f.label}</div>
              </div>
              <GlowBorder frame={frame + i * 40} radius={20} width={2.5} opacity={clamp01(0.25 + h * 0.75)} speed={h > 0.3 ? 3 : 1.2} glow={h > 0.2} />
            </div>
          );
        })}
      </div>
      <Cursor cur={cur} />
    </AbsoluteFill>
  );
};

/* ═══════════════ Scene 7 — Outro ═══════════════ */
const outroPath: Pt[] = [
  {f: 0, x: 1300, y: 900},
  {f: 160, x: 1300, y: 900},
  {f: 214, x: 1168, y: 728},
  {f: 222, x: 1168, y: 728, click: true},
  {f: 360, x: 1168, y: 728},
];
const SceneOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const cur = cursorAt(frame, outroPath);
  const cmd = 'pip install guard-rag';
  const t = typed(cmd, frame, 100, 162);
  const copied = frame >= 222;
  const out = 1 - prog(frame, 336, 360);
  const logoP = prog(frame, 0, 40);
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: INTER, alignItems: 'center', opacity: out}}>
      <DotGrid frame={frame + 200} />
      <div style={{position: 'absolute', top: 150, display: 'flex', alignItems: 'center', gap: 26, opacity: logoP, transform: `translateY(${(1 - logoP) * 24}px) scale(${0.9 + logoP * 0.1})`}}>
        <div style={{position: 'relative', width: 120, height: 120, borderRadius: 30, background: '#0b0e13', border: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 80px rgba(0,185,30,0.25)'}}>
          <Img src={staticFile('assets/logo.png')} style={{width: 74, height: 74, objectFit: 'contain'}} />
          <GlowBorder frame={frame} radius={30} width={2.5} opacity={1} speed={2.4} />
        </div>
        <Img src={staticFile('assets/wordmark.png')} style={{height: 74, width: 'auto'}} />
      </div>
      <div style={{position: 'absolute', top: 370, width: 1500}}>
        <BlurText text="Private AI, built to stay yours." frame={frame} start={30} stagger={7} style={{fontSize: 96, fontWeight: 800, letterSpacing: '-0.045em', color: C.text, justifyContent: 'center', lineHeight: 1.08}} />
      </div>
      <div style={{position: 'absolute', top: 700, display: 'flex', alignItems: 'center', gap: 18, height: 76, padding: '0 22px 0 30px', borderRadius: 18, background: '#0b0e13', border: `1px solid ${copied ? 'rgba(74,222,128,0.6)' : C.border}`, boxShadow: `0 20px 60px rgba(0,0,0,0.6), 0 0 ${copied ? 60 : 20}px rgba(0,185,30,${copied ? 0.3 : 0.1})`, opacity: prog(frame, 80, 104), transform: `translateY(${(1 - prog(frame, 80, 104)) * 20}px)`, fontFamily: MONO, fontSize: 34, fontWeight: 600}}>
        <span style={{color: C.dim}}>$</span>
        <span style={{color: '#fff', minWidth: 400}}>
          {t}
          {t.length < cmd.length && <Caret frame={frame} h={34} />}
        </span>
        <div style={{display: 'flex', alignItems: 'center', gap: 8, padding: '9px 16px', borderRadius: 11, background: copied ? C.soft : 'rgba(255,255,255,0.07)', color: copied ? '#02130a' : C.muted, fontFamily: INTER, fontSize: 19, fontWeight: 700, minWidth: 108, justifyContent: 'center'}}>
          {copied ? '✓ Copied' : 'Copy'}
        </div>
        {frame > 160 && <GlowBorder frame={frame} radius={18} width={2} opacity={prog(frame, 160, 190)} speed={2.2} />}
      </div>
      <Cursor cur={cur} />
    </AbsoluteFill>
  );
};

/* ═══════════════ Composition ═══════════════ */
export const GuardRAGGrand: React.FC = () => {
  const scenes = [SceneHook, SceneUpload, SceneSecurity, SceneChat, SceneShare, SceneFeatures, SceneOutro];
  const trans: TransitionPresentation<any>[] = [
    iris(960, 540),
    iris(toPage(449, 28).x, toPage(449, 28).y),
    iris(toPage(902, 710).x, toPage(902, 710).y),
    iris(toPage(1290, 30).x, toPage(1290, 30).y),
    sweep(),
    iris(960, 540),
  ];
  const children: React.ReactElement[] = [];
  scenes.forEach((S, i) => {
    children.push(
      <TransitionSeries.Sequence key={`s${i}`} durationInFrames={DURS[i]}>
        <S />
      </TransitionSeries.Sequence>,
    );
    if (i < scenes.length - 1) {
      children.push(
        <TransitionSeries.Transition key={`t${i}`} presentation={trans[i]} timing={linearTiming({durationInFrames: T})} />,
      );
    }
  });
  // keep interpolate import used for subtle global fade-in
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{background: C.bg, opacity: fadeIn}}><TransitionSeries>{children}</TransitionSeries></AbsoluteFill>;
};
