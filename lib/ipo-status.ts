// Works out where an IPO stands from its published timetable, in Indian time.
// Kept free of server imports so the client tracker and server pages share it.

export type IpoDates = {
  /** ISO dates (YYYY-MM-DD) from the RHP timetable. */
  open: string;
  close: string;
  allot: string;
  list: string;
};

export type IpoPhase = "Upcoming" | "Open" | "Closed" | "Allotment Out" | "Listed";

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

/** Bidding runs 10:00 to 17:00 IST; shares start trading at 10:00 on listing day. */
export function ipoPhase(dates: IpoDates, now: number): IpoPhase {
  const ist = new Date(now + IST_OFFSET_MS).toISOString();
  const at = (day: string, time: string) => ist.slice(0, 16) >= `${day}T${time}`;
  if (at(dates.list, "10:00")) return "Listed";
  if (ist.slice(0, 10) > dates.allot) return "Allotment Out";
  if (at(dates.close, "17:00")) return "Closed";
  if (at(dates.open, "10:00")) return "Open";
  return "Upcoming";
}

/** "2026-12-28" → "28 Dec" or "28 Dec 2026". */
export function shortDate(iso: string, year = false): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    ...(year ? { year: "numeric" as const } : {}),
    timeZone: "UTC",
  });
}

/**
 * One line that stays true on whichever day the page is read. Listing dates are
 * tentative, so "Listed" is only claimed once a listing price has been recorded.
 */
export function phaseLabel(dates: IpoDates, phase: IpoPhase, listingConfirmed = false): string {
  switch (phase) {
    case "Upcoming":
      return `Opens ${shortDate(dates.open)}`;
    case "Open":
      return `Open now · closes ${shortDate(dates.close)}`;
    case "Closed":
      return `Closed · allotment due ${shortDate(dates.allot)}`;
    case "Allotment Out":
      return `Listing due ${shortDate(dates.list)}`;
    case "Listed":
      return `${listingConfirmed ? "Listed" : "Listing was due"} ${shortDate(dates.list, true)}`;
  }
}
