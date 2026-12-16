import s from "../research.module.css";

export type ChartSeries = {
  name: string;
  color?: string;
  points: { label: string; value: number }[];
};

const W = 800;
const H = 300;
const PAD = { l: 44, r: 20, t: 24, b: 40 };

/**
 * Server-rendered step chart. Every point comes from the page's own data
 * arrays; nothing is invented. Points are spaced evenly, in the order given.
 */
export default function RateChart({
  series,
  unit = "%",
  label,
  step = true,
}: {
  series: ChartSeries[];
  unit?: string;
  label: string;
  step?: boolean;
}) {
  const all = series.flatMap((x) => x.points.map((p) => p.value));
  const rawMin = Math.min(...all);
  const rawMax = Math.max(...all);
  const span = rawMax - rawMin || 1;
  const min = Math.max(0, rawMin - span * 0.15);
  const max = rawMax + span * 0.15;
  const n = Math.max(...series.map((x) => x.points.length));
  const x = (i: number, len: number) => PAD.l + (len <= 1 ? 0 : (i / (len - 1)) * (W - PAD.l - PAD.r));
  const y = (v: number) => PAD.t + (1 - (v - min) / (max - min)) * (H - PAD.t - PAD.b);

  const ticks = [0, 1, 2, 3].map((k) => min + ((max - min) * k) / 3);
  const fmt = (v: number) => `${Number.isInteger(v) ? v : v.toFixed(1)}${unit}`;

  const path = (pts: ChartSeries["points"]) => {
    const len = pts.length;
    let d = `M${x(0, len)} ${y(pts[0].value)}`;
    for (let i = 1; i < len; i++) {
      d += step ? ` H${x(i, len)} V${y(pts[i].value)}` : ` L${x(i, len)} ${y(pts[i].value)}`;
    }
    return d;
  };

  const main = series[series.length - 1];
  const mainLen = main.points.length;
  const area = `${path(main.points)} V${H - PAD.b} H${x(0, mainLen)} Z`;
  const first = series.length === 1 ? main.points[0].label : "";
  const last = series.length === 1 ? main.points[mainLen - 1].label : "";
  const hi = main.points.reduce((a, p, i) => (p.value > main.points[a].value ? i : a), 0);

  return (
    <figure className={s.chart}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="rc-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f4b21b" stopOpacity="0.45" />
            <stop offset="1" stopColor="#f4b21b" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} stroke="#0e0e10" strokeOpacity="0.1" strokeDasharray="3 5" />
            <text x={PAD.l - 8} y={y(t) + 4} textAnchor="end" className={s.axis}>{fmt(t)}</text>
          </g>
        ))}
        {series.length === 1 && <path d={area} fill="url(#rc-fill)" className={s.area} />}
        {series.map((sr, idx) => (
          <path
            key={sr.name}
            d={path(sr.points)}
            pathLength={1}
            fill="none"
            stroke={sr.color ?? (idx === series.length - 1 ? "#0e0e10" : "#9a9aa3")}
            strokeWidth={idx === series.length - 1 ? 3.5 : 2.5}
            strokeLinejoin="round"
            strokeLinecap="round"
            className={s.line}
          />
        ))}
        {series.length === 1 && (
          <>
            <circle cx={x(mainLen - 1, mainLen)} cy={y(main.points[mainLen - 1].value)} r="7" fill="#f4b21b" stroke="#0e0e10" strokeWidth="3" className={s.dot} />
            <circle cx={x(hi, mainLen)} cy={y(main.points[hi].value)} r="5" fill="#fff" stroke="#0e0e10" strokeWidth="2.5" className={s.dot} />
            <text x={PAD.l} y={H - 12} className={s.axis}>{first}</text>
            <text x={W - PAD.r} y={H - 12} textAnchor="end" className={s.axis}>{last}</text>
          </>
        )}
        {series.length > 1 && n > 1 && Array.from({ length: n }).map((_, i) => (
          <text key={i} x={x(i, n)} y={H - 12} textAnchor="middle" className={s.axis}>{main.points[i]?.label}</text>
        ))}
      </svg>
    </figure>
  );
}
