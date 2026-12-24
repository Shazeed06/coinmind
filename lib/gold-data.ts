import { connection } from "next/server";

// Per-city gold rate data for programmatic SEO pages.
// adj24K: city-specific addition to the base 24K price (₹ per 10g).
// South/West India typically runs ₹100-300 higher than Delhi.

export type GoldCity = {
  slug: string;
  name: string;
  state: string;
  adj24K: number; // ₹ per 10g added to the API base price
};

export const GOLD_CITIES: GoldCity[] = [
  { slug: "mumbai",            name: "Mumbai",            state: "Maharashtra",    adj24K: 0   },
  { slug: "delhi",             name: "Delhi",             state: "Delhi",          adj24K: 100 },
  { slug: "chennai",           name: "Chennai",           state: "Tamil Nadu",     adj24K: 280 },
  { slug: "kolkata",           name: "Kolkata",           state: "West Bengal",    adj24K: 160 },
  { slug: "bangalore",         name: "Bangalore",         state: "Karnataka",      adj24K: 220 },
  { slug: "hyderabad",         name: "Hyderabad",         state: "Telangana",      adj24K: 190 },
  { slug: "pune",              name: "Pune",              state: "Maharashtra",    adj24K: 50  },
  { slug: "ahmedabad",         name: "Ahmedabad",         state: "Gujarat",        adj24K: 130 },
  { slug: "jaipur",            name: "Jaipur",            state: "Rajasthan",      adj24K: 140 },
  { slug: "lucknow",           name: "Lucknow",           state: "Uttar Pradesh",  adj24K: 180 },
  { slug: "chandigarh",        name: "Chandigarh",        state: "Chandigarh",     adj24K: 110 },
  { slug: "bhopal",            name: "Bhopal",            state: "Madhya Pradesh", adj24K: 150 },
  { slug: "surat",             name: "Surat",             state: "Gujarat",        adj24K: 110 },
  { slug: "nagpur",            name: "Nagpur",            state: "Maharashtra",    adj24K: 100 },
  { slug: "kochi",             name: "Kochi",             state: "Kerala",         adj24K: 270 },
  { slug: "patna",             name: "Patna",             state: "Bihar",          adj24K: 200 },
  { slug: "indore",            name: "Indore",            state: "Madhya Pradesh", adj24K: 140 },
  { slug: "thiruvananthapuram",name: "Thiruvananthapuram",state: "Kerala",         adj24K: 280 },
  { slug: "visakhapatnam",     name: "Visakhapatnam",     state: "Andhra Pradesh", adj24K: 200 },
  { slug: "coimbatore",        name: "Coimbatore",        state: "Tamil Nadu",     adj24K: 290 },
  { slug: "vadodara",          name: "Vadodara",          state: "Gujarat",        adj24K: 120 },
  { slug: "guwahati",          name: "Guwahati",          state: "Assam",          adj24K: 230 },
  { slug: "noida",             name: "Noida",             state: "Uttar Pradesh",  adj24K: 110 },
  { slug: "dehradun",          name: "Dehradun",          state: "Uttarakhand",    adj24K: 160 },
  { slug: "jodhpur",           name: "Jodhpur",           state: "Rajasthan",      adj24K: 150 },
];

export const GOLD_CITY_SLUGS = GOLD_CITIES.map((c) => c.slug);

export function getGoldCity(slug: string): GoldCity | undefined {
  return GOLD_CITIES.find((c) => c.slug === slug);
}

export type GoldRateResult = {
  price24K_10g: number;  // INR per 10g, base before city adj
  usdInr: number;
  silverPerKg?: number;  // INR per 1000g silver
  silver10g?: number;    // INR per 10g silver
  fetchedAt: string;     // ISO string
  source: "live" | "fallback";
};

// Import duty on gold and silver bullion: 10% basic customs duty + 5% AIDC,
// in force since 13 May 2026 (it was 6% before). Domestic prices are landed cost,
// so a wrong rate here misprices every metal page. Re-check after each Budget and
// any CBIC notification.
export const BULLION_IMPORT_DUTY = 0.15;

// Used only when the upstream feed is down and nothing has been fetched yet.
// These are real values for FALLBACK_AS_OF, and pages show that date with them.
const FALLBACK_AS_OF = "2026-12-24T09:30:00.000Z";
const FALLBACK_PRICE_24K_10G = 125700;
const FALLBACK_SILVER_KG = 147650;
const FALLBACK_USD_INR = 92.83;

const CACHE_MS = 60 * 60 * 1000;
let lastGood: { at: number; result: GoldRateResult } | null = null;

async function fetchQuote(symbol: string): Promise<number> {
  const res = await fetch(
    `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1d&range=1d`,
    { headers: { "User-Agent": "Mozilla/5.0" }, cache: "no-store", signal: AbortSignal.timeout(4000) },
  );
  if (!res.ok) throw new Error(`${symbol}: HTTP ${res.status}`);
  const price = (await res.json())?.chart?.result?.[0]?.meta?.regularMarketPrice;
  if (typeof price !== "number" || !(price > 0)) throw new Error(`${symbol}: no price`);
  return price;
}

/**
 * Indicative India bullion price from the international spot price.
 *
 * connection() keeps callers out of the prerender. The deployed incremental cache
 * is read-only static assets, so `revalidate` can never refresh a prerendered page
 * and the price would stay frozen at the last deploy. For the same reason the
 * one-hour cache lives in module memory rather than in the fetch cache.
 */
export async function fetchGoldRate(): Promise<GoldRateResult> {
  await connection();

  if (lastGood && Date.now() - lastGood.at < CACHE_MS) return lastGood.result;

  try {
    const [goldUsdOz, silverUsdOz, usdInr] = await Promise.all([
      fetchQuote("GC=F"),
      fetchQuote("SI=F"),
      fetchQuote("INR=X"),
    ]);

    // 1 troy oz = 31.1035 grams.
    const landedPerGram = (usdOz: number) =>
      (usdOz / 31.1035) * usdInr * (1 + BULLION_IMPORT_DUTY);
    const silverPerKg = Math.round(landedPerGram(silverUsdOz) * 1000);

    const result: GoldRateResult = {
      price24K_10g: Math.round(landedPerGram(goldUsdOz) * 10),
      usdInr: Math.round(usdInr * 100) / 100,
      silverPerKg,
      silver10g: Math.round(silverPerKg / 100),
      fetchedAt: new Date().toISOString(),
      source: "live",
    };
    lastGood = { at: Date.now(), result };
    return result;
  } catch {
    // An older real price, shown with its own timestamp, beats a hard-coded one.
    if (lastGood) return lastGood.result;
    return {
      price24K_10g: FALLBACK_PRICE_24K_10G,
      usdInr: FALLBACK_USD_INR,
      silverPerKg: FALLBACK_SILVER_KG,
      silver10g: Math.round(FALLBACK_SILVER_KG / 100),
      fetchedAt: FALLBACK_AS_OF,
      source: "fallback",
    };
  }
}

/** Date the price was actually fetched, in IST (the Worker runs in UTC). */
export function formatRateDate(iso: string, weekday = false): string {
  return new Date(iso).toLocaleDateString("en-IN", {
    ...(weekday ? { weekday: "long" as const } : {}),
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

export function computeCityRates(base24K_10g: number, adj24K: number) {
  const p24K_10g = base24K_10g + adj24K;
  const p22K_10g = Math.round(p24K_10g * (22 / 24));
  const p18K_10g = Math.round(p24K_10g * (18 / 24));

  const perGram = (p: number) => Math.round(p / 10);
  const for5g = (p: number) => Math.round(p / 2);
  const for8g = (p: number) => Math.round((p / 10) * 8);
  const for100g = (p: number) => p * 10;
  const withGst = (p: number) => Math.round(p * 1.03);

  return {
    "24K": {
      "1g":   { base: perGram(p24K_10g), gst: withGst(perGram(p24K_10g)) },
      "5g":   { base: for5g(p24K_10g),   gst: withGst(for5g(p24K_10g))   },
      "8g":   { base: for8g(p24K_10g),   gst: withGst(for8g(p24K_10g))   },
      "10g":  { base: p24K_10g,           gst: withGst(p24K_10g)           },
      "100g": { base: for100g(p24K_10g),  gst: withGst(for100g(p24K_10g)) },
    },
    "22K": {
      "1g":   { base: perGram(p22K_10g), gst: withGst(perGram(p22K_10g)) },
      "5g":   { base: for5g(p22K_10g),   gst: withGst(for5g(p22K_10g))   },
      "8g":   { base: for8g(p22K_10g),   gst: withGst(for8g(p22K_10g))   },
      "10g":  { base: p22K_10g,           gst: withGst(p22K_10g)           },
      "100g": { base: for100g(p22K_10g),  gst: withGst(for100g(p22K_10g)) },
    },
    "18K": {
      "1g":   { base: perGram(p18K_10g), gst: withGst(perGram(p18K_10g)) },
      "5g":   { base: for5g(p18K_10g),   gst: withGst(for5g(p18K_10g))   },
      "8g":   { base: for8g(p18K_10g),   gst: withGst(for8g(p18K_10g))   },
      "10g":  { base: p18K_10g,           gst: withGst(p18K_10g)           },
      "100g": { base: for100g(p18K_10g),  gst: withGst(for100g(p18K_10g)) },
    },
  };
}

export function computeSilverRates(baseSilverPerKg: number) {
  const per1000g = baseSilverPerKg;
  const per100g = Math.round(per1000g / 10);
  const per10g = Math.round(per1000g / 100);
  const per1g = Math.round(per1000g / 1000);
  const withGst = (p: number) => Math.round(p * 1.03);

  return {
    "1g": { base: per1g, gst: withGst(per1g) },
    "10g": { base: per10g, gst: withGst(per10g) },
    "100g": { base: per100g, gst: withGst(per100g) },
    "1kg": { base: per1000g, gst: withGst(per1000g) },
  };
}
