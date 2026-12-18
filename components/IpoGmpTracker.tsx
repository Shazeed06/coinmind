"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, TrendingUp, ShieldCheck, ExternalLink, ArrowUpRight, Clock } from "lucide-react";

import { ALL_IPOS, OFFICIAL_REGISTRARS, type IpoItem } from "@/lib/ipo-data";

export type { IpoItem };
export const LIVE_IPOS: IpoItem[] = ALL_IPOS;

type FilterTab = "ALL" | "OPEN" | "UPCOMING" | "LISTED" | "QUOTED";

export default function IpoGmpTracker() {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<FilterTab>("ALL");

  const counts = useMemo(
    () => ({
      all: LIVE_IPOS.length,
      open: LIVE_IPOS.filter((i) => i.status === "Open" || i.status === "Allotment Out").length,
      upcoming: LIVE_IPOS.filter((i) => i.status === "Upcoming").length,
      listed: LIVE_IPOS.filter((i) => i.status === "Listed").length,
      quoted: LIVE_IPOS.filter((i) => i.status !== "Listed" && i.upperPrice > 0).length,
    }),
    []
  );

  const filteredIpos = useMemo(() => {
    const q = search.trim().toLowerCase();
    return LIVE_IPOS.filter((item) => {
      if (q && !`${item.name} ${item.ticker ?? ""} ${item.description ?? ""}`.toLowerCase().includes(q)) {
        return false;
      }
      if (filterType === "OPEN") return item.status === "Open" || item.status === "Allotment Out";
      if (filterType === "UPCOMING") return item.status === "Upcoming";
      if (filterType === "LISTED") return item.status === "Listed";
      if (filterType === "QUOTED") return item.status !== "Listed" && item.upperPrice > 0;
      return true;
    });
  }, [search, filterType]);

  const tabClass = (active: boolean, gold?: boolean) =>
    `shrink-0 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
      active
        ? gold
          ? "bg-gold text-ink"
          : "bg-ink text-white"
        : gold
        ? "bg-gold-soft text-gold-ink border border-gold/40 hover:bg-gold/25"
        : "bg-paper-2 text-ink-soft hover:text-ink border border-line"
    }`;

  return (
    <div className="space-y-6">
      {/* Search and Filters Bar */}
      <div className="flex flex-col lg:flex-row gap-3 justify-between items-stretch lg:items-center bg-white p-4 rounded-[22px] border border-line">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-faint" />
          <input
            type="text"
            placeholder="Search IPO (e.g. Carlsberg, Anjali, Sagar, Jio, NSE)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-line bg-paper-2/60 focus:bg-white focus:border-ink focus:outline-none focus:ring-2 focus:ring-gold/40 transition-all text-ink placeholder:text-ink-faint"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          <button type="button" onClick={() => setFilterType("ALL")} className={tabClass(filterType === "ALL")}>
            All ({counts.all})
          </button>
          <button type="button" onClick={() => setFilterType("OPEN")} className={tabClass(filterType === "OPEN", true)}>
            Open / Allotment ({counts.open})
          </button>
          <button type="button" onClick={() => setFilterType("UPCOMING")} className={tabClass(filterType === "UPCOMING")}>
            Upcoming ({counts.upcoming})
          </button>
          <button type="button" onClick={() => setFilterType("LISTED")} className={tabClass(filterType === "LISTED")}>
            Listed ({counts.listed})
          </button>
          <button type="button" onClick={() => setFilterType("QUOTED")} className={tabClass(filterType === "QUOTED")}>
            <Clock className="h-3.5 w-3.5" /> Confirmed Price Band ({counts.quoted})
          </button>
        </div>
      </div>

      {/* Main IPO Table */}
      <div className="overflow-x-auto rounded-[24px] border border-line bg-white">
        <table className="w-full min-w-[780px] text-sm text-left">
          <thead>
            <tr className="bg-paper-2 border-b border-line text-[11px] text-ink-soft uppercase tracking-wider font-semibold">
              <th className="px-4 py-3.5">Company &amp; Issue</th>
              <th className="px-4 py-3.5">Price Band</th>
              <th className="px-4 py-3.5">GMP / Listing Perf.</th>
              <th className="px-4 py-3.5">Indicative / Current Price</th>
              <th className="px-4 py-3.5">Dates &amp; Status</th>
              <th className="px-4 py-3.5 text-right">Guide</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {filteredIpos.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-sm text-ink-soft">
                  No matching IPOs for that filter. Clear search or verify live bids on{" "}
                  <a
                    href="https://www.bseindia.com/publicissue.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold-ink font-semibold underline"
                  >
                    BSE India
                  </a>
                  .
                </td>
              </tr>
            ) : (
              filteredIpos.map((ipo, idx) => {
                const isListed = ipo.status === "Listed";
                const hasPrice = ipo.upperPrice > 0;
                const impliedListing = hasPrice ? ipo.upperPrice + ipo.gmp : 0;
                const gainPct = hasPrice && ipo.gmp > 0 ? ((ipo.gmp / ipo.upperPrice) * 100).toFixed(1) : null;
                const estProfit = hasPrice && ipo.lotSize > 0 && ipo.gmp > 0 ? ipo.lotSize * ipo.gmp : 0;

                return (
                  <tr key={idx} className="hover:bg-paper-2/50 transition-colors">
                    <td className="px-4 py-4">
                      <div className="font-semibold text-ink flex items-center gap-2 flex-wrap">
                        <Link
                          href={ipo.slug ? `/ipos/${ipo.slug}` : "/ipos"}
                          className="hover:text-gold-ink hover:underline underline-offset-2"
                        >
                          {ipo.name}
                        </Link>
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-paper-2 text-ink-soft border border-line">
                          {ipo.type}
                        </span>
                      </div>
                      <p className="text-xs text-ink-faint mt-0.5">
                        {ipo.issueSize ? `Issue: ${ipo.issueSize}` : ""}
                        {ipo.ticker ? ` · ${ipo.ticker}` : ""}
                      </p>
                    </td>

                    <td className="px-4 py-4 whitespace-nowrap font-semibold text-ink">
                      {ipo.priceBand}
                      {ipo.lotSize > 0 && (
                        <span className="block text-xs font-normal text-ink-faint">
                          Lot: {ipo.lotSize.toLocaleString("en-IN")} shares
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-4 whitespace-nowrap">
                      {isListed ? (
                        <div>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-paper-2 border border-line text-ink font-semibold text-xs">
                            Listed {ipo.listingPrice ?? "on Exchange"}
                          </span>
                        </div>
                      ) : hasPrice && ipo.gmp > 0 ? (
                        <div className="space-y-0.5">
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gold-soft border border-gold/40 text-gold-ink font-bold text-xs">
                            <TrendingUp className="h-3.5 w-3.5 text-ink" />
                            +₹{ipo.gmp} ({gainPct}%)
                          </div>
                          {estProfit > 0 && (
                            <span className="block text-[11px] text-ink-faint">
                              ~₹{estProfit.toLocaleString("en-IN")} / lot (unofficial)
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs text-ink-faint">{ipo.gmpNote ?? "RHP / GMP awaited"}</span>
                      )}
                    </td>

                    <td className="px-4 py-4 whitespace-nowrap">
                      {isListed ? (
                        <>
                          <span className="font-bold text-ink">{ipo.currentPrice ?? ipo.listingPrice ?? "Trading Live"}</span>
                          <span className="block text-[11px] text-ink-faint">Mid-Dec 2026 range</span>
                        </>
                      ) : hasPrice ? (
                        <>
                          <span className="font-bold text-ink">
                            {ipo.gmp > 0 ? `₹${impliedListing}` : `₹${ipo.upperPrice} (Issue)`}
                          </span>
                          <span className="block text-[11px] text-gold-ink font-medium">
                            {ipo.gmp > 0 ? `Implied (+${gainPct}%)` : ipo.gmpNote ?? "Flat / pre-open"}
                          </span>
                        </>
                      ) : (
                        <span className="text-xs text-ink-faint">Awaited</span>
                      )}
                    </td>

                    <td className="px-4 py-4 whitespace-nowrap">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          ipo.status === "Open"
                            ? "bg-gold text-ink"
                            : ipo.status === "Allotment Out"
                            ? "bg-gold-soft text-gold-ink border border-gold/40"
                            : ipo.status === "Listed"
                            ? "bg-ink text-white"
                            : "bg-paper-2 text-ink-soft border border-line"
                        }`}
                      >
                        {ipo.status === "Open"
                          ? "Open Now"
                          : ipo.status === "Allotment Out"
                          ? "Listing 18 Dec"
                          : ipo.status}
                      </span>
                      <span className="block text-xs text-ink-faint mt-1">
                        {isListed
                          ? `Listed: ${ipo.listingDate ?? ipo.openDate}`
                          : ipo.closeDate && ipo.closeDate !== "RHP Awaited" && !ipo.closeDate.includes("Awaited") && !ipo.closeDate.includes("DRHP") && !ipo.closeDate.includes("Addendum") && !ipo.closeDate.includes("Expired")
                          ? `${ipo.openDate} – ${ipo.closeDate}`
                          : ipo.openDate}
                      </span>
                    </td>

                    <td className="px-4 py-4 whitespace-nowrap text-right">
                      <Link
                        href={ipo.slug ? `/ipos/${ipo.slug}` : "/ipos/ipo-allotment-status"}
                        className="inline-flex items-center gap-1 rounded-full bg-paper-2 border border-line px-3 py-1.5 text-xs font-semibold text-ink hover:border-line-strong hover:text-gold-ink transition-colors"
                      >
                        Details <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* 1-Click Official Allotment Portals Hub */}
      <div className="bg-ink rounded-[24px] p-6 sm:p-7 text-white border border-line-strong/20">
        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck className="h-5 w-5 text-gold" />
          <h3 className="font-display text-base sm:text-lg font-semibold text-white">
            Direct Official IPO Allotment &amp; Bid Status Portals
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-white/70 mb-5 leading-relaxed max-w-[68ch]">
          Always verify allotment using your PAN strictly on the official registrar named in the RHP or BSE/NSE exchange websites. Never share PAN details on unverified third-party ad links.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          <a
            href={OFFICIAL_REGISTRARS.linkintime.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 transition-all text-xs font-semibold text-white group"
          >
            <span>MUFG Intime (Link Intime)</span>
            <ExternalLink className="h-3.5 w-3.5 text-gold shrink-0" />
          </a>
          <a
            href={OFFICIAL_REGISTRARS.kfintech.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 transition-all text-xs font-semibold text-white group"
          >
            <span>KFintech Portal</span>
            <ExternalLink className="h-3.5 w-3.5 text-gold shrink-0" />
          </a>
          <a
            href={OFFICIAL_REGISTRARS.bse.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 transition-all text-xs font-semibold text-white group"
          >
            <span>BSE India Allotment</span>
            <ExternalLink className="h-3.5 w-3.5 text-gold shrink-0" />
          </a>
          <a
            href={OFFICIAL_REGISTRARS.nse.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 transition-all text-xs font-semibold text-white group"
          >
            <span>NSE Bid Status</span>
            <ExternalLink className="h-3.5 w-3.5 text-gold shrink-0" />
          </a>
        </div>
      </div>
    </div>
  );
}
