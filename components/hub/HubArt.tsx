import type { CSSProperties } from "react";
import a from "./art.module.css";

export type HubKind =
  | "budgeting"
  | "credit-score"
  | "investing"
  | "loans"
  | "income-tax"
  | "sip"
  | "savings"
  | "retirement"
  | "gold";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");
const SPARK = "M0 -11Q0 0 11 0Q0 0 0 11Q0 0 -11 0Q0 0 0 -11Z";

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 400 340" className={a.svg} aria-hidden="true" focusable="false">
      <circle cx="200" cy="170" r="160" className={a.fTile} />
      {children}
    </svg>
  );
}

/* 50/30/20: a donut that draws itself around a bobbing coin. */
function Budgeting() {
  const seg = [
    { len: 49, rot: 0, c: a.sAcc },
    { len: 29, rot: 180, c: a.sAcc2 },
    { len: 19, rot: 288, c: a.sMid },
  ];
  return (
    <Frame>
      <g transform="rotate(-90 200 170)" className={a.none}>
        <circle cx="200" cy="170" r="96" pathLength="100" strokeWidth="36" className={cx(a.none, a.sSoft)} />
        {seg.map((s, i) => (
          <circle
            key={i}
            cx="200"
            cy="170"
            r="96"
            pathLength="100"
            strokeWidth="36"
            strokeDasharray={`${s.len} 100`}
            transform={`rotate(${s.rot} 200 170)`}
            className={cx(a.none, s.c, a.grow)}
            style={d(0.2 + i * 0.35)}
          />
        ))}
      </g>
      <g className={a.bob}>
        <circle cx="200" cy="170" r="50" className={a.fAcc} />
        <circle cx="200" cy="170" r="36" className={cx(a.none, a.sFg)} strokeWidth="4" opacity=".35" />
        <path d="M184 170h32M200 154v32" className={cx(a.none, a.sFg, a.round)} strokeWidth="6" opacity=".55" />
      </g>
      {[[78, 96, 12, 0.2], [326, 118, 9, 0.9], [318, 270, 13, 1.6], [86, 262, 8, 0.5]].map(([x, y, r, t], i) => (
        <g key={i} className={a.bob} style={d(t)}>
          <circle cx={x} cy={y} r={r} className={a.fAcc} />
        </g>
      ))}
    </Frame>
  );
}

/* A gauge whose needle swings up to a high score. */
function CreditScore() {
  const ticks = Array.from({ length: 9 }, (_, i) => -90 + i * 22.5);
  return (
    <Frame>
      <path d="M82 230A118 118 0 0 1 318 230" strokeWidth="28" className={cx(a.none, a.sSoft, a.round)} />
      <path
        d="M82 230A118 118 0 0 1 318 230"
        pathLength="1"
        strokeWidth="28"
        strokeDasharray="0.78 1"
        className={cx(a.none, a.sAcc, a.round, a.grow)}
        style={d(0.2)}
      />
      {ticks.map((t) => (
        <line key={t} x1="200" y1="76" x2="200" y2="88" strokeWidth="4" transform={`rotate(${t} 200 230)`} className={cx(a.sFg, a.round)} opacity=".5" />
      ))}
      <g className={a.needle}>
        <polygon points="194,236 200,122 206,236" className={a.fFg} />
      </g>
      <circle cx="200" cy="230" r="17" className={a.fFg} />
      <circle cx="200" cy="230" r="7" className={a.fAcc} />
      <path d="M130 282h140" strokeWidth="10" className={cx(a.sSoft, a.round)} />
      <path d="M156 304h88" strokeWidth="10" className={cx(a.sSoft, a.round)} opacity=".6" />
      {[[318, 108, 1.7], [86, 120, 2.1]].map(([x, y, t], i) => (
        <path key={i} d={SPARK} transform={`translate(${x} ${y})`} className={cx(a.fAcc, a.twinkle, a.box)} style={d(t)} />
      ))}
    </Frame>
  );
}

/* Bars climb and a line draws itself through them. */
function Investing() {
  const h = [44, 78, 62, 110, 96, 150];
  const pts: [number, number][] = [[83, 220], [131, 190], [179, 200], [227, 140], [275, 122], [323, 66]];
  return (
    <Frame>
      <path d="M52 286H348" strokeWidth="4" className={cx(a.sSoft, a.round)} />
      {h.map((v, i) => (
        <rect key={i} x={70 + i * 48} y={286 - v} width="26" height={v} rx="8" className={cx(a.fMid, a.base, a.rise)} style={d(0.1 + i * 0.12)} opacity=".55" />
      ))}
      <path
        d="M83 220C110 214 112 192 131 190S160 204 179 200 206 146 227 140 256 128 275 122 306 78 323 66"
        pathLength="1"
        strokeWidth="7"
        className={cx(a.none, a.sAcc, a.round, a.draw)}
        style={d(0.5)}
      />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="8" className={cx(a.fAcc, a.box, a.pop)} style={d(0.9 + i * 0.2)} />
      ))}
      <circle cx="323" cy="66" r="18" className={cx(a.none, a.sAcc, a.box, a.ripple)} strokeWidth="3" style={d(2.4)} />
    </Frame>
  );
}

/* An EMI schedule: interest shrinks, principal grows, under a roof. */
function Loans() {
  const bars = Array.from({ length: 8 }, (_, i) => ({ x: 62 + i * 36, p: 150 * (0.12 + 0.11 * i) }));
  return (
    <Frame>
      <path d="M52 134L200 44l148 90" strokeWidth="8" className={cx(a.none, a.sFg, a.round, a.draw)} pathLength="1" style={d(0.1)} />
      <path d="M296 84V58h24v42" strokeWidth="8" className={cx(a.none, a.sFg, a.round)} />
      <path d="M52 290H348" strokeWidth="4" className={cx(a.sSoft, a.round)} />
      {bars.map((b, i) => (
        <g key={i} className={cx(a.base, a.rise)} style={d(0.3 + i * 0.1)}>
          <rect x={b.x} y={290 - 150} width="24" height={150 - b.p} rx="7" className={a.fMid} opacity=".6" />
          <rect x={b.x} y={290 - b.p} width="24" height={b.p} rx="7" className={a.fAcc} />
        </g>
      ))}
    </Frame>
  );
}

/* Tax slabs climb in steps while a coin hops up them. */
function IncomeTax() {
  const steps = Array.from({ length: 5 }, (_, i) => ({ x: 58 + i * 56, h: 40 + i * 38 }));
  return (
    <Frame>
      <path d="M44 290H356" strokeWidth="4" className={cx(a.sSoft, a.round)} />
      {steps.map((s, i) => (
        <rect key={i} x={s.x} y={290 - s.h} width="52" height={s.h} rx="12" className={cx(i === 4 ? a.fAcc : a.fMid, a.up)} opacity={i === 4 ? 1 : 0.55} style={d(0.1 + i * 0.12)} />
      ))}
      <g className={a.hop}>
        <circle cx="84" cy={290 - 40 - 20} r="17" className={a.fAcc} />
        <circle cx="84" cy={290 - 40 - 20} r="10" className={cx(a.none, a.sFg)} strokeWidth="3" opacity=".4" />
      </g>
      <g className={cx(a.up)} style={d(0.9)}>
        <circle cx="296" cy="86" r="7" className={a.fAcc2} />
        <circle cx="324" cy="112" r="7" className={a.fAcc2} />
        <path d="M326 82L294 116" strokeWidth="6" className={cx(a.sAcc2, a.round)} />
      </g>
    </Frame>
  );
}

/* Monthly coins drop into a jar that keeps filling. */
function Sip() {
  return (
    <Frame>
      <clipPath id="hubJar">
        <rect x="122" y="104" width="156" height="196" rx="34" />
      </clipPath>
      <g clipPath="url(#hubJar)">
        <rect x="116" y="104" width="168" height="196" className={a.fWhite} opacity=".1" />
        <g className={a.level}>
          <rect x="116" y="170" width="168" height="140" className={a.fAcc} />
          <path d="M116 170q21-14 42 0t42 0 42 0 42 0V186H116Z" className={a.fAcc} />
        </g>
      </g>
      <rect x="122" y="104" width="156" height="196" rx="34" strokeWidth="7" className={cx(a.none, a.sFg)} />
      <rect x="138" y="78" width="124" height="26" rx="12" className={a.fFg} />
      {[172, 200, 228].map((x, i) => (
        <g key={x} className={a.fall} style={d(i * 0.85)}>
          <circle cx={x} cy="46" r="14" className={a.fAcc} />
          <circle cx={x} cy="46" r="7" className={cx(a.none, a.sFg)} strokeWidth="3" opacity=".4" />
        </g>
      ))}
      <path d="M84 292h232" strokeWidth="4" className={cx(a.sSoft, a.round)} />
      {[[82, 120], [320, 160]].map(([x, y], i) => (
        <path key={i} d={SPARK} transform={`translate(${x} ${y})`} className={cx(a.fAcc, a.twinkle, a.box)} style={d(i * 0.8)} />
      ))}
    </Frame>
  );
}

/* Gold bars drop into a stack and catch the light. */
function Gold() {
  const bar = (x: number, y: number, w: number, h: number) => {
    const s = h * 0.32;
    return `M${x + s} ${y}H${x + w - s}L${x + w} ${y + h}H${x}Z`;
  };
  const bars = [
    { x: 78, y: 226, w: 124, h: 62 },
    { x: 198, y: 226, w: 124, h: 62 },
    { x: 138, y: 156, w: 124, h: 62 },
  ];
  return (
    <Frame>
      <clipPath id="hubBars">
        {bars.map((b, i) => (
          <path key={i} d={bar(b.x, b.y, b.w, b.h)} />
        ))}
      </clipPath>
      <path d="M60 296H340" strokeWidth="4" className={cx(a.sSoft, a.round)} />
      {bars.map((b, i) => (
        <g key={i} className={a.drop} style={d(i === 2 ? 0.7 : i * 0.15)}>
          <path d={bar(b.x, b.y, b.w, b.h)} className={a.fAcc} />
          <path d={bar(b.x + 18, b.y + 10, b.w - 36, 14)} className={a.fWhite} opacity=".35" />
          <path d={bar(b.x, b.y, b.w, b.h)} strokeWidth="3" className={cx(a.none, a.sFg)} opacity=".25" />
        </g>
      ))}
      <g clipPath="url(#hubBars)">
        <rect x="0" y="140" width="46" height="170" className={cx(a.fWhite, a.shine)} opacity=".55" style={d(1.6)} />
      </g>
      {[[96, 120, 0], [312, 142, 0.9], [262, 84, 1.7]].map(([x, y, t], i) => (
        <path key={i} d={SPARK} transform={`translate(${x} ${y})`} className={cx(a.fAcc, a.twinkle, a.box)} style={d(t)} />
      ))}
    </Frame>
  );
}

/* A vault dial turning, with interest rippling out from a coin. */
function Savings() {
  const ticks = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <Frame>
      {[0, 1.2, 2.4].map((t) => (
        <circle key={t} cx="200" cy="170" r="76" strokeWidth="3" className={cx(a.none, a.sAcc, a.box, a.ripple)} style={d(t)} />
      ))}
      <g className={a.spin}>
        <circle cx="200" cy="170" r="124" strokeWidth="8" className={cx(a.none, a.sFg)} opacity=".85" />
        {ticks.map((t) => (
          <line key={t} x1="200" y1="56" x2="200" y2={t % 45 === 0 ? 76 : 68} strokeWidth="4" transform={`rotate(${t} 200 170)`} className={cx(a.sFg, a.round)} opacity=".6" />
        ))}
      </g>
      <circle cx="200" cy="170" r="92" className={a.fAcc2} />
      <g className={a.spinBack}>
        {[0, 120, 240].map((r) => (
          <path key={r} d="M200 170V104" strokeWidth="9" transform={`rotate(${r} 200 170)`} className={cx(a.sAcc, a.round)} />
        ))}
      </g>
      <circle cx="200" cy="170" r="38" className={a.fAcc} />
      <circle cx="200" cy="170" r="26" strokeWidth="4" className={cx(a.none, a.sFg)} opacity=".35" />
    </Frame>
  );
}

/* The sun arcs over hills with a parasol: unhurried, like retirement. */
function Retirement() {
  return (
    <Frame>
      <clipPath id="hubScene">
        <circle cx="200" cy="170" r="160" />
      </clipPath>
      <path d="M60 250Q200 20 340 250" strokeWidth="4" strokeDasharray="2 12" className={cx(a.none, a.sSoft, a.round)} />
      <g className={a.sun}>
        <circle r="48" className={cx(a.fAcc, a.box, a.glow)} opacity=".25" />
        <circle r="26" className={a.fAcc} />
      </g>
      <g clipPath="url(#hubScene)">
        <path d="M0 292Q96 244 196 276T400 262V340H0Z" className={a.fTile2} />
        <path d="M0 318Q128 276 250 308T400 300V340H0Z" className={a.fMid} opacity=".6" />
      </g>
      <g className={a.up} style={d(0.5)}>
        <path d="M268 262V216" strokeWidth="5" className={cx(a.sFg, a.round)} />
        <path d="M232 218a36 30 0 0 1 72 0Z" className={a.fAcc} />
        <path d="M232 218a36 30 0 0 1 72 0Z" strokeWidth="3" className={cx(a.none, a.sFg)} opacity=".3" />
      </g>
      {[[120, 110, 0], [292, 128, 4.5]].map(([x, y, t], i) => (
        <g key={i} className={cx(a.drift)} style={d(t)}>
          <rect x={x} y={y} width="54" height="16" rx="8" className={a.fSoft} />
          <rect x={x + 14} y={y - 10} width="30" height="16" rx="8" className={a.fSoft} />
        </g>
      ))}
    </Frame>
  );
}

const ART: Record<HubKind, () => React.JSX.Element> = {
  budgeting: Budgeting,
  "credit-score": CreditScore,
  investing: Investing,
  loans: Loans,
  "income-tax": IncomeTax,
  sip: Sip,
  savings: Savings,
  retirement: Retirement,
  gold: Gold,
};

export default function HubArt({ kind }: { kind: HubKind }) {
  const Art = ART[kind];
  return <Art />;
}
