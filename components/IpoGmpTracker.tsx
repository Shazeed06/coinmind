"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ShieldCheck, ExternalLink, ArrowUpRight, Clock } from "lucide-react";

import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import type { LiveIpo } from "@/lib/ipo-live";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const NO_FIGURE: Partial<Record<LiveIpo["status"], string>> = {
  Upcoming: "Not open yet",
  Open: "Bidding in progress",
};
const isLive = (i: LiveIpo) => i.status === "Open" || i.status === "Closed" || i.status === "Allotment Out";

type FilterTab = "ALL" | "OPEN" | "UPCOMING" | "LISTED" | "QUOTED";

export default function IpoGmpTracker({ ipos }: { ipos: LiveIpo[] }) {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<FilterTab>("ALL");

  const counts = useMemo(
    () => ({
      all: ipos.length,
      open: ipos.filter(isLive).length,
      upcoming: ipos.filter((i) => i.status === "Upcoming").length,
      listed: ipos.filter((i) => i.status === "Listed").length,
      quoted: ipos.filter((i) => i.status !== "Listed" && i.upperPrice > 0).length,
    }),
    [ipos]
  );

  const filteredIpos = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ipos.filter((item) => {
      if (q && !`${item.name} ${item.ticker ?? ""} ${item.description ?? ""}`.toLowerCase().includes(q)) {
        return false;
      }
      if (filterType === "OPEN") return isLive(item);
      if (filterType === "UPCOMING") return item.status === "Upcoming";
      if (filterType === "LISTED") return item.status === "Listed";
      if (filterType === "QUOTED") return item.status !== "Listed" && item.upperPrice > 0;
      return true;
    });
  }, [ipos, search, filterType]);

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
            aria-label="Search IPOs"
            placeholder="Search an IPO, e.g. Oswal Cables, OYO, Jio"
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
            Open / awaiting listing ({counts.open})
          </button>
          <button type="button" onClick={() => setFilterType("UPCOMING")} className={tabClass(filterType === "UPCOMING")}>
            Upcoming ({counts.upcoming})
          </button>
          <button type="button" onClick={() => setFilterType("LISTED")} className={tabClass(filterType === "LISTED")}>
            Listed ({counts.listed})
          </button>
          <button type="button" onClick={() => setFilterType("QUOTED")} className={tabClass(filterType === "QUOTED")}>
            <Clock className="h-3.5 w-3.5" /> Price band set ({counts.quoted})
          </button>
        </div>
      </div>

      {/* Main IPO Table */}
      <div className="overflow-x-auto rounded-[24px] border border-line bg-white">
        <table className="w-full min-w-[780px] text-sm text-left">
          <thead>
            <tr className="bg-paper-2 border-b border-line text-[11px] text-ink-soft uppercase tracking-wider font-semibold">
              <th className="px-4 py-3.5">Company and issue</th>
              <th className="px-4 py-3.5">Price band</th>
              <th className="px-4 py-3.5">Subscription / listing price</th>
              <th className="px-4 py-3.5">Issue / share price</th>
              <th className="px-4 py-3.5">Status and dates</th>
              <th className="px-4 py-3.5 text-right">Guide</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {filteredIpos.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-sm text-ink-soft">
                  No IPO matches that filter. Clear the search, or see current issues on{" "}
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

                return (
                  <tr key={ipo.slug ?? idx} className="hover:bg-paper-2/50 transition-colors">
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

                    <td className="px-4 py-4">
                      {isListed ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-paper-2 border border-line text-ink font-semibold text-xs whitespace-nowrap">
                          {ipo.listingPrice ? `Listed at ${ipo.listingPrice}` : "Listing price not added yet"}
                        </span>
                      ) : (
                        <span className="text-xs text-ink-soft">
                          {ipo.subscription ?? NO_FIGURE[ipo.status] ?? "Bidding closed"}
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-4 whitespace-nowrap">
                      {ipo.live ? (
                        <>
                          <span className="font-bold text-ink">{inr(ipo.live.price)}</span>
                          <span className="block text-[11px] text-ink-faint">
                            {ipo.live.changePct !== null &&
                              `${ipo.live.changePct >= 0 ? "+" : "−"}${Math.abs(ipo.live.changePct).toFixed(1)}% vs issue · `}
                            {ipo.live.date}
                          </span>
                        </>
                      ) : hasPrice ? (
                        <>
                          <span className="font-bold text-ink">{inr(ipo.upperPrice)}</span>
                          <span className="block text-[11px] text-ink-faint">{ipo.listedAt ? "Issue price" : "Upper band"}</span>
                        </>
                      ) : (
                        <span className="text-xs text-ink-faint">Not announced</span>
                      )}
                    </td>

                    <td className="px-4 py-4 whitespace-nowrap">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          ipo.status === "Open"
                            ? "bg-gold text-ink"
                            : ipo.status === "Allotment Out" || ipo.status === "Closed"
                            ? "bg-gold-soft text-gold-ink border border-gold/40"
                            : isListed
                            ? "bg-ink text-white"
                            : "bg-paper-2 text-ink-soft border border-line"
                        }`}
                      >
                        {ipo.status === "Upcoming" && !ipo.dates ? "No date yet" : ipo.statusText}
                      </span>
                      <span className="block text-xs text-ink-faint mt-1">
                        {ipo.dates ? `Bids: ${ipo.openDate} – ${ipo.closeDate}` : isListed ? "" : ipo.openDate}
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

      {/* Official allotment pages */}
      <div className="bg-ink rounded-[24px] p-6 sm:p-7 text-white border border-line-strong/20">
        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck className="h-5 w-5 text-gold" />
          <h3 className="font-display text-base sm:text-lg font-semibold text-white">
            Official pages for IPO allotment and bid status
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-white/70 mb-5 leading-relaxed max-w-[68ch]">
          Check allotment on the website of the registrar named in the red herring prospectus, or on BSE or NSE. Do not enter your PAN on pages reached through adverts or forwarded messages.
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
            <span>KFintech</span>
            <ExternalLink className="h-3.5 w-3.5 text-gold shrink-0" />
          </a>
          <a
            href={OFFICIAL_REGISTRARS.bse.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 transition-all text-xs font-semibold text-white group"
          >
            <span>BSE application status</span>
            <ExternalLink className="h-3.5 w-3.5 text-gold shrink-0" />
          </a>
          <a
            href={OFFICIAL_REGISTRARS.nse.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 transition-all text-xs font-semibold text-white group"
          >
            <span>NSE bid status</span>
            <ExternalLink className="h-3.5 w-3.5 text-gold shrink-0" />
          </a>
        </div>
      </div>
    </div>
  );
}
