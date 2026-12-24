import Link from "next/link";
import { formatPct, formatShare, type LiveIpo } from "@/lib/ipo-live";

/** Cards for a list of IPOs, with status and price taken from live data. */
export default function IpoCardGrid({ ipos }: { ipos: LiveIpo[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {ipos.map((ipo) => (
        <Link
          key={ipo.slug}
          href={`/ipos/${ipo.slug}`}
          className="rounded-[20px] border border-line bg-white p-5 hover:border-line-strong transition-colors block min-w-0"
        >
          <span className="inline-block rounded-full bg-gold-soft text-gold-ink px-2.5 py-0.5 text-[11px] font-bold">
            {ipo.statusText}
          </span>
          <h3 className="font-display text-lg font-semibold text-ink mt-2">{ipo.name}</h3>
          <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
            <div>
              <dt className="text-ink-faint">{ipo.status === "Listed" ? "Issue price" : "Price band"}</dt>
              <dd className="font-semibold text-ink">
                {ipo.status === "Listed" && ipo.upperPrice > 0 ? `₹${ipo.upperPrice.toLocaleString("en-IN")}` : ipo.priceBand}
              </dd>
            </div>
            {ipo.status === "Listed" && ipo.listedAt ? (
              <div>
                <dt className="text-ink-faint">Listed at</dt>
                <dd className="font-semibold text-ink">
                  ₹{ipo.listedAt.toLocaleString("en-IN")} ({formatPct((ipo.listedAt / ipo.upperPrice - 1) * 100)})
                </dd>
              </div>
            ) : (
              <div>
                <dt className="text-ink-faint">Lot size</dt>
                <dd className="font-semibold text-ink">
                  {ipo.lotSize} shares (₹{(ipo.lotSize * ipo.upperPrice).toLocaleString("en-IN")})
                </dd>
              </div>
            )}
            {ipo.live ? (
              <div className="col-span-2">
                <dt className="text-ink-faint">Share price, {ipo.live.date}</dt>
                <dd className="font-semibold text-ink">
                  {formatShare(ipo.live.price)}
                  {ipo.live.changePct !== null && ` (${formatPct(ipo.live.changePct)} from issue price)`}
                </dd>
              </div>
            ) : ipo.subscription ? (
              <div className="col-span-2">
                <dt className="text-ink-faint">Subscription</dt>
                <dd className="font-semibold text-ink">{ipo.subscription}</dd>
              </div>
            ) : ipo.issueSize ? (
              <div className="col-span-2">
                <dt className="text-ink-faint">Issue size</dt>
                <dd className="font-semibold text-ink">{ipo.issueSize}</dd>
              </div>
            ) : null}
          </dl>
        </Link>
      ))}
    </div>
  );
}
