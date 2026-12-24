import { connection } from "next/server";

export type IpoQuote = { price: number; asOf: string };
export type IpoQuotes = Record<string, IpoQuote>;

const CACHE_MS = 15 * 60 * 1000;
const cache = new Map<string, { at: number; quote: IpoQuote }>();

async function fetchOne(symbol: string): Promise<IpoQuote> {
  const res = await fetch(
    `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1d&range=1d`,
    { headers: { "User-Agent": "Mozilla/5.0" }, cache: "no-store", signal: AbortSignal.timeout(1500) },
  );
  if (!res.ok) throw new Error(`${symbol}: HTTP ${res.status}`);
  const meta = (await res.json())?.chart?.result?.[0]?.meta;
  const price = meta?.regularMarketPrice;
  if (typeof price !== "number" || !(price > 0)) throw new Error(`${symbol}: no price`);
  return { price, asOf: new Date((meta.regularMarketTime ?? Date.now() / 1000) * 1000).toISOString() };
}

/**
 * Latest share prices for listed IPOs. A symbol that cannot be fetched is left out,
 * so pages fall back to the listing price instead of showing a wrong number.
 *
 * connection() and the module-memory cache are needed for the same reason as in
 * gold-data.ts: a prerendered page would keep the price from the last deploy.
 */
export async function fetchIpoQuotes(symbols: string[]): Promise<IpoQuotes> {
  await connection();
  const out: IpoQuotes = {};
  await Promise.all(
    symbols.map(async (symbol) => {
      const hit = cache.get(symbol);
      if (hit && Date.now() - hit.at < CACHE_MS) {
        out[symbol] = hit.quote;
        return;
      }
      try {
        const quote = await fetchOne(symbol);
        cache.set(symbol, { at: Date.now(), quote });
        out[symbol] = quote;
      } catch {
        if (hit) out[symbol] = hit.quote;
      }
    }),
  );
  return out;
}

/** "24 Dec" in Indian time. */
export function quoteDate(quote: IpoQuote): string {
  return new Date(quote.asOf).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "Asia/Kolkata",
  });
}
