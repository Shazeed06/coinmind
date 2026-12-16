import s from "./board.module.css";

type Point = { name: string; value: number };

/**
 * One line that shows where a city sits between the cheapest and dearest
 * city. Real numbers only: every dot is a city from the data on the page.
 */
export default function Spread({
  points,
  current,
  format,
}: {
  points: Point[];
  current: string;
  format: (n: number) => string;
}) {
  const lo = Math.min(...points.map((p) => p.value));
  const hi = Math.max(...points.map((p) => p.value));
  const span = hi - lo || 1;
  const at = (v: number) => 4 + ((v - lo) / span) * 92;
  const me = points.find((p) => p.name === current);
  const cheapest = points.find((p) => p.value === lo);
  const dearest = points.find((p) => p.value === hi);
  return (
    <div className={s.spread} aria-hidden="true">
      <div className={s.track}>
        {points.map((p) => (
          <i key={p.name} className={p.name === current ? s.me : s.dot} style={{ ["--p" as string]: at(p.value) }} />
        ))}
        {me && (
          <b className={s.pin} style={{ ["--p" as string]: at(me.value) }}>
            {me.name} {format(me.value)}
          </b>
        )}
      </div>
      <div className={s.ends}>
        <span>{cheapest?.name} {format(lo)}</span>
        <span>{dearest?.name} {format(hi)}</span>
      </div>
    </div>
  );
}
