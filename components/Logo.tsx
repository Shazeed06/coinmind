export default function Logo({ className = "", onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-9 w-9 shrink-0" onDark={onDark} />
      <span className="font-display text-[1.4rem] font-bold tracking-tight lowercase leading-none">
        <span className={onDark ? "text-white" : "text-ink"}>coin</span>
        <span className="text-[#f4b21b]">mind</span>
      </span>
    </span>
  );
}

/**
 * CoinMind "Wise Owl" geometric mark: M-shaped brow + two gold coin eyes + beak.
 * Uses Ink Black brow & beak on light backgrounds, and Cream brow + Gold beak on dark backgrounds.
 */
export function LogoMark({ className = "", onDark = false }: { className?: string; onDark?: boolean }) {
  const browStroke = onDark ? "#fdf1d3" : "#0e0e10";
  const beakFill = onDark ? "#f4b21b" : "#0e0e10";

  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" fill="none">
      <path
        d="M 19.8 37.3 L 34.7 26.8 L 50 37.3 L 65.3 26.8 L 80.2 37.3"
        stroke={browStroke}
        strokeWidth="6.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="34.7" cy="53.5" r="15.25" fill="#f4b21b" />
      <circle cx="34.7" cy="53.5" r="10.8" stroke="#fdf1d3" strokeWidth="1.35" />
      <circle cx="34.7" cy="53.5" r="5.4" fill="#0e0e10" />
      <circle cx="65.3" cy="53.5" r="15.25" fill="#f4b21b" />
      <circle cx="65.3" cy="53.5" r="10.8" stroke="#fdf1d3" strokeWidth="1.35" />
      <circle cx="65.3" cy="53.5" r="5.4" fill="#0e0e10" />
      <polygon points="43.8,68.1 56.2,68.1 50,77.2" fill={beakFill} />
    </svg>
  );
}
