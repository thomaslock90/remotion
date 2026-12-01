import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

/* ------------------------------------------------------------------ */
/*  sowly.ai brand palette                                             */
/* ------------------------------------------------------------------ */
const PAPER = '#FBFAF5';
const INK = '#0F2A1D';
const DEEP = '#2F6B45';
const SPROUT = '#74BD1F';
const WASH = '#C8E89A';
const CARD = '#FFFFFF';
const BORDER = 'rgba(15,42,29,0.12)';
const FAINT = 'rgba(15,42,29,0.45)';
const STOP = '#C4532F';
const STOP_WASH = '#F7E3DA';

const SANS =
  '"Helvetica Neue", Helvetica, "Liberation Sans", "DejaVu Sans", Arial, sans-serif';
const MONO =
  '"SF Mono", "Liberation Mono", "DejaVu Sans Mono", "Courier New", monospace';

/* ------------------------------------------------------------------ */
/*  Layout (1080 x 1080)                                               */
/* ------------------------------------------------------------------ */
const X = 72;
const GAP = 24;
const COL_W = (1080 - 2 * X - GAP) / 2; // 456
const CARD_TOP = 236;
const CARD_H = 410;
const ROWS_TOP = CARD_TOP + CARD_H + 18;
const CX = COL_W / 2;
const CY = 192; // circle centre inside a card
const R = 136;

/* Loop: starts and ends on the finished visual (all effects zero) */
export const LOOP = 90;

/* Deterministic pseudo-random */
const rand = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/* Option A: 30 customers scattered over 5 segments of the whole market */
const SEGMENTS = 5;
const SEGMENT_NAMES = ['ZORG', 'RETAIL', 'HORECA', 'LOGISTIEK', 'KINDEROPVANG'];
const A_DOTS = new Array(30).fill(0).map((_, i) => {
  const seg = i % SEGMENTS;
  const a0 = (seg / SEGMENTS) * Math.PI * 2 - Math.PI / 2;
  const a = a0 + (0.12 + rand(i) * 0.76) * ((Math.PI * 2) / SEGMENTS);
  // keep a clear band around the segment names (at 0.56 R)
  let r = R * (rand(i + 50) < 0.35 ? 0.18 + 0.22 * rand(i + 90) : 0.72 + 0.2 * rand(i + 90));
  // Move dots off the segment name (label at 0.56 R, ~8.5 px per character)
  const la = ((seg + 0.5) / SEGMENTS) * Math.PI * 2 - Math.PI / 2;
  const lx = CX + Math.cos(la) * R * 0.56;
  const ly = CY + Math.sin(la) * R * 0.56;
  const half = (SEGMENT_NAMES[seg].length * 8.5) / 2 + 10;
  const hits = (rr: number) => Math.abs(CX + Math.cos(a) * rr - lx) < half && Math.abs(CY + Math.sin(a) * rr - ly) < 18;
  if (hits(r)) r = R * 0.9;
  if (hits(r)) r = R * 0.2;
  return {x: CX + Math.cos(a) * r, y: CY + Math.sin(a) * r, seg};
});

/* Option B: 30 customers packed in the SOM (sunflower spiral) */
const SOM_R = 62;
const SOM_CY = CY + R - SOM_R - 6;
const SPIRAL = new Array(30).fill(0).map((_, i) => {
  const r = SOM_R * 0.86 * Math.sqrt((i + 0.5) / 30);
  const a = i * 2.39996;
  return {x: CX + Math.cos(a) * r, y: SOM_CY + Math.sin(a) * r};
});
// Order customers nearest-neighbour from the centre, so the referral chain reads as one calm path
const B_DOTS = (() => {
  const left = [...SPIRAL];
  const out = [left.shift()!];
  while (left.length) {
    const last = out[out.length - 1];
    let best = 0;
    left.forEach((d, i) => {
      if (Math.hypot(d.x - last.x, d.y - last.y) < Math.hypot(left[best].x - last.x, left[best].y - last.y)) best = i;
    });
    out.push(left.splice(best, 1)[0]);
  }
  return out;
})();

const wedge = (seg: number, r: number) => {
  const a0 = (seg / SEGMENTS) * Math.PI * 2 - Math.PI / 2;
  const a1 = ((seg + 1) / SEGMENTS) * Math.PI * 2 - Math.PI / 2;
  return `M${CX},${CY} L${CX + Math.cos(a0) * r},${CY + Math.sin(a0) * r} A${r},${r} 0 0 1 ${CX + Math.cos(a1) * r},${CY + Math.sin(a1) * r} Z`;
};

/* ------------------------------------------------------------------ */

export const Beachhead: React.FC = () => {
  const t = useCurrentFrame() / LOOP; // 0 → 1
  const env = Math.sin(Math.PI * t) ** 2; // 0 at both ends
  // A: segments flash one after another
  const segFlash = (s: number) => {
    const c = (s + 0.5) / SEGMENTS;
    return Math.max(0, 1 - Math.abs(t - c) * SEGMENTS * 1.6) * env;
  };
  // B: referral chain lights up customer after customer
  const chain = t * 30;

  return (
    <AbsoluteFill style={{backgroundColor: PAPER, fontFamily: SANS, color: INK}}>
      <AbsoluteFill style={{background: 'radial-gradient(120% 50% at 50% -6%, rgba(200,232,154,0.4), transparent 60%)'}} />

      {/* ---------- Header ---------- */}
      <Img src={staticFile('sowly-logo.png')} style={{position: 'absolute', top: 44, right: X, height: 92}} />
      <div style={{position: 'absolute', top: 54, left: X, right: 230}}>
        <div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 4, color: DEEP, display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12}}>
          <span style={{width: 30, height: 2, background: SPROUT}} />
          TAM · SAM · SOM
        </div>
        <div style={{fontSize: 50, fontWeight: 800, lineHeight: 1.06, letterSpacing: -1.4}}>
          Liever <span style={{background: WASH, padding: '0 10px', borderRadius: 10}}>10% van een niche</span>
          <br />
          dan 0,6% van alles.
        </div>
      </div>
      <div style={{position: 'absolute', top: 198, left: X, right: X, fontSize: 21, color: DEEP, fontWeight: 600, whiteSpace: 'nowrap'}}>
        Voorbeeld: planningssoftware van €20k per klant. Je doel voor 2027 is €600k, dus 30 klanten.
      </div>

      {/* ---------- Option A: whole market ---------- */}
      <OptionCard left={X} tone="stop" badge="OPTIE A · IEDEREEN BENADEREN">
        <svg width={COL_W} height={CARD_H} style={{position: 'absolute', inset: 0}}>
          {new Array(SEGMENTS).fill(0).map((_, s) => {
            const f = segFlash(s);
            return (
              <path
                key={s}
                d={wedge(s, R)}
                fill={`rgba(196,83,47,${0.06 + (s % 2) * 0.05 + f * 0.35})`}
                stroke={CARD}
                strokeWidth={3}
              />
            );
          })}
          <circle cx={CX} cy={CY} r={R} fill="none" stroke={STOP} strokeWidth={2} opacity={0.5} />
          {A_DOTS.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r={5 + segFlash(d.seg) * 2} fill={STOP} />
          ))}
          {SEGMENT_NAMES.map((name, s) => {
            const a = ((s + 0.5) / SEGMENTS) * Math.PI * 2 - Math.PI / 2;
            const f = segFlash(s);
            return (
              <text
                key={name}
                x={CX + Math.cos(a) * R * 0.56}
                y={CY + Math.sin(a) * R * 0.56 + 5}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={(name.length > 9 ? 12 : 14) + f * 3}
                fontWeight={800}
                fill={STOP}
                opacity={0.6 + f * 0.4}
                stroke="#FBEFEA"
                strokeWidth={6}
                strokeLinejoin="round"
                paintOrder="stroke"
              >
                {name}
              </text>
            );
          })}
        </svg>
        <Verdict pct="0,6%" of="van 5.000 organisaties" note="lijkt makkelijk" tone="stop" />
      </OptionCard>

      {/* ---------- Option B: beachhead ---------- */}
      <OptionCard left={X + COL_W + GAP} tone="sprout" badge="OPTIE B · ÉÉN SEGMENT KIEZEN">
        <svg width={COL_W} height={CARD_H} style={{position: 'absolute', inset: 0}}>
          <circle cx={CX} cy={CY} r={R} fill="rgba(200,232,154,0.22)" stroke="rgba(47,107,69,0.25)" strokeWidth={2} />
          <circle cx={CX} cy={CY + R - 108 - 3} r={108} fill="rgba(200,232,154,0.38)" stroke="rgba(47,107,69,0.35)" strokeWidth={2} />
          <circle cx={CX} cy={SOM_CY} r={SOM_R} fill={WASH} stroke={DEEP} strokeWidth={3} />
          {/* referral chain */}
          {B_DOTS.slice(0, -1).map((d, i) => {
            const n = B_DOTS[i + 1];
            const on = Math.max(0, Math.min(1, chain - i)) * env;
            return <line key={i} x1={d.x} y1={d.y} x2={n.x} y2={n.y} stroke={SPROUT} strokeWidth={2.5} opacity={on * 0.9} />;
          })}
          {B_DOTS.map((d, i) => {
            const glow = Math.max(0, 1 - Math.abs(chain - i) / 2) * env;
            return <circle key={i} cx={d.x} cy={d.y} r={5 + glow * 3} fill={glow > 0.3 ? SPROUT : INK} />;
          })}
          <text x={CX} y={CY - R + 30} textAnchor="middle" fontFamily={MONO} fontSize={15} fontWeight={800} fill={FAINT} letterSpacing={1.5}>
            TAM · EUROPA · €1 MRD
          </text>
          <text x={CX} y={CY + R - 216 + 28} textAnchor="middle" fontFamily={MONO} fontSize={15} fontWeight={800} fill={DEEP} letterSpacing={1.5}>
            SAM · NL · €100M
          </text>
        </svg>
        <div
          style={{
            position: 'absolute',
            left: CX + SOM_R + 14,
            top: SOM_CY - 22,
            fontFamily: MONO,
            fontSize: 14,
            fontWeight: 800,
            color: DEEP,
            letterSpacing: 1,
            lineHeight: 1.35,
          }}
        >
          SOM
          <br />
          THUISZORG
        </div>
        <Verdict pct="10%" of="van 300 thuiszorgorganisaties" note="lijkt lastiger" tone="sprout" />
      </OptionCard>

      {/* ---------- What it means ---------- */}
      <Rows
        left={X}
        tone="stop"
        items={['Elk segment vraagt een eigen verhaal', 'Met een klein team doe je alles half', 'Bij elke deal begin je weer opnieuw']}
      />
      <Rows
        left={X + COL_W + GAP}
        tone="sprout"
        items={['Je vertelt overal hetzelfde verhaal', 'Elke klant helpt je de volgende te winnen', 'Sta je hier sterk, dan pak je het volgende']}
      />

      {/* ---------- Footer ---------- */}
      <div style={{position: 'absolute', left: X, right: X, top: 962, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div style={{fontSize: 25, fontWeight: 800, letterSpacing: -0.4, lineHeight: 1.2}}>
          Welk segment is jouw
          <br />
          <span style={{color: DEEP}}>beachhead voor 2027?</span>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <Img src={staticFile('thomas.jpg')} style={{width: 64, height: 64, borderRadius: 32, objectFit: 'cover', boxShadow: `0 0 0 3px ${SPROUT}`}} />
          <div>
            <div style={{fontSize: 21, fontWeight: 800}}>Thomas Lock</div>
            <div style={{fontSize: 16, color: DEEP, fontWeight: 600, marginTop: 2}}>GTM & RevOps architect · Sowly.ai</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */

const OptionCard: React.FC<{left: number; tone: 'stop' | 'sprout'; badge: string; children: React.ReactNode}> = ({left, tone, badge, children}) => (
  <div
    style={{
      position: 'absolute',
      left,
      top: CARD_TOP,
      width: COL_W,
      height: CARD_H,
      borderRadius: 22,
      background: CARD,
      border: `2px solid ${tone === 'sprout' ? SPROUT : 'rgba(196,83,47,0.35)'}`,
      boxShadow: tone === 'sprout' ? '0 16px 40px rgba(47,107,69,0.18)' : '0 10px 26px rgba(15,42,29,0.06)',
      overflow: 'hidden',
    }}
  >
    <div
      style={{
        position: 'absolute',
        top: 16,
        left: 18,
        zIndex: 2,
        fontFamily: MONO,
        fontSize: 14,
        fontWeight: 800,
        letterSpacing: 2,
        padding: '6px 10px',
        borderRadius: 8,
        background: tone === 'sprout' ? INK : STOP_WASH,
        color: tone === 'sprout' ? SPROUT : STOP,
      }}
    >
      {badge}
    </div>
    {children}
  </div>
);

const Verdict: React.FC<{pct: string; of: string; note: string; tone: 'stop' | 'sprout'}> = ({pct, of, note, tone}) => (
  <div style={{position: 'absolute', left: 18, right: 18, bottom: 12, textAlign: 'center'}}>
    <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 10}}>
      <span style={{fontSize: 40, fontWeight: 800, letterSpacing: -1.2, color: tone === 'sprout' ? DEEP : STOP}}>{pct}</span>
      <span style={{fontSize: 20, fontWeight: 800, color: INK}}>nodig</span>
    </div>
    <div style={{fontSize: 16, fontWeight: 600, color: DEEP, marginTop: 2, whiteSpace: 'nowrap'}}>
      {of} <span style={{color: FAINT}}>· {note}</span>
    </div>
  </div>
);

const Rows: React.FC<{left: number; tone: 'stop' | 'sprout'; items: string[]}> = ({left, tone, items}) => (
  <div style={{position: 'absolute', left, top: ROWS_TOP, width: COL_W, display: 'flex', flexDirection: 'column', gap: 8}}>
    <div style={{fontFamily: MONO, fontSize: 14, fontWeight: 800, letterSpacing: 2, color: tone === 'sprout' ? DEEP : STOP, marginBottom: 2}}>
      IN DE PRAKTIJK
    </div>
    {items.map((it) => (
      <div
        key={it}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          height: 64,
          padding: '0 16px',
          borderRadius: 14,
          background: tone === 'sprout' ? 'rgba(200,232,154,0.55)' : STOP_WASH,
          fontSize: 19,
          fontWeight: 700,
          lineHeight: 1.2,
          color: INK,
        }}
      >
        <span style={{fontSize: 20, fontWeight: 800, color: tone === 'sprout' ? DEEP : STOP, flexShrink: 0}}>{tone === 'sprout' ? '✓' : '✕'}</span>
        {it}
      </div>
    ))}
  </div>
);
