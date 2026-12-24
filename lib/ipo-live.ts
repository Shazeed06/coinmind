import { connection } from "next/server";
import { ALL_IPOS, type IpoItem } from "./ipo-data";
import { fetchIpoQuotes, quoteDate } from "./ipo-quotes";
import { ipoPhase, phaseLabel, shortDate } from "./ipo-status";

export type LiveIpo = IpoItem & {
  /** Status line for the badge, e.g. "Open now · closes 30 Dec". */
  statusText: string;
  /** Live share price for listed companies, when the feed answered. */
  live?: { price: number; date: string; changePct: number | null };
};

const RANK: Record<IpoItem["status"], number> = {
  Open: 0,
  Upcoming: 1,
  Closed: 2,
  "Allotment Out": 3,
  Listed: 5,
};

/** Every tracked IPO with today's status and, for listed ones, the latest price. */
export async function getLiveIpos(): Promise<LiveIpo[]> {
  await connection();
  const now = Date.now();
  const quotes = await fetchIpoQuotes(ALL_IPOS.flatMap((i) => (i.symbol ? [i.symbol] : [])));

  const rows = ALL_IPOS.map((item): LiveIpo => {
    const status = item.dates ? ipoPhase(item.dates, now) : item.status;
    const statusText = item.dates
      ? phaseLabel(item.dates, status, item.listedAt !== undefined)
      : status === "Listed"
        ? `Listed ${item.listingDate ?? item.openDate}`
        : item.openDate;
    const quote = status === "Listed" && item.symbol ? quotes[item.symbol] : undefined;
    return {
      ...item,
      status,
      statusText,
      live: quote && {
        price: quote.price,
        date: quoteDate(quote),
        changePct: item.upperPrice > 0 ? (quote.price / item.upperPrice - 1) * 100 : null,
      },
    };
  });

  // Issues with a timetable come before the undated pipeline.
  const rank = (i: LiveIpo) => (i.status === "Upcoming" && !i.dates ? 4 : RANK[i.status]);
  const newest = (i: LiveIpo) => i.dates?.list ?? "";
  return rows.sort((a, b) => rank(a) - rank(b) || newest(b).localeCompare(newest(a)));
}

export function formatPct(pct: number): string {
  return `${pct >= 0 ? "+" : "−"}${Math.abs(pct).toFixed(1)}%`;
}

export function formatShare(price: number): string {
  return `₹${price.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export type IpoGroups = {
  open: LiveIpo[];
  upcoming: LiveIpo[];
  awaiting: LiveIpo[];
  listed: LiveIpo[];
};

export function groupIpos(ipos: LiveIpo[]): IpoGroups {
  return {
    open: ipos.filter((i) => i.status === "Open"),
    upcoming: ipos.filter((i) => i.status === "Upcoming" && i.dates),
    awaiting: ipos.filter((i) => i.status === "Closed" || i.status === "Allotment Out"),
    listed: ipos.filter((i) => i.status === "Listed"),
  };
}

/** One plain sentence on what can be applied for now and what opens next. */
export function describeCalendar({ open, upcoming }: IpoGroups): string {
  const names = (list: LiveIpo[], date: "open" | "close") =>
    list.map((i) => `${i.name} (${i.priceBand}, ${date === "open" ? "opens" : "closes"} ${shortDate(i.dates![date])})`).join(", ");
  const now = open.length
    ? `Open for bids now: ${names(open, "close")}.`
    : "None of the mainboard IPOs we track is open for bids right now.";
  const next = upcoming.length ? ` Opening next: ${names(upcoming, "open")}.` : " No other tracked issue has confirmed dates yet.";
  return now + next;
}
