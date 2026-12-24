// Petrol and diesel prices for the city pages, in rupees per litre.
//
// These are checked by hand, not fed live. Every page that shows them must also
// show FuelCity.lastUpdated and the source, and must not say "live".
//
// Sources, both read on 24 Dec 2026:
//  - Delhi, Mumbai, Chennai, Kolkata: PPAC (Ministry of Petroleum), daily
//    retail selling price table for the metro cities.
//  - The other 16 cities: oil company pump prices as listed by Goodreturns.
//    "Kochi" is the Ernakulam district price.
// To refresh: update the numbers AND lastUpdated together.

export type FuelCity = {
  slug: string;
  name: string;
  state: string;
  petrol: number;  // ₹/litre
  diesel: number;  // ₹/litre
  lastUpdated: string; // "YYYY-MM-DD"
};

export const FUEL_CITIES: FuelCity[] = [
  { slug: "delhi",              name: "Delhi",              state: "Delhi",           petrol: 102.12,  diesel: 95.20,  lastUpdated: "2026-12-24" },
  { slug: "mumbai",             name: "Mumbai",             state: "Maharashtra",     petrol: 111.21, diesel: 97.83,  lastUpdated: "2026-12-24" },
  { slug: "chennai",            name: "Chennai",            state: "Tamil Nadu",      petrol: 107.77, diesel: 99.55,  lastUpdated: "2026-12-24" },
  { slug: "kolkata",            name: "Kolkata",            state: "West Bengal",     petrol: 113.51, diesel: 99.82,  lastUpdated: "2026-12-24" },
  { slug: "bangalore",          name: "Bangalore",          state: "Karnataka",       petrol: 111.68, diesel: 99.56,  lastUpdated: "2026-12-24" },
  { slug: "hyderabad",          name: "Hyderabad",          state: "Telangana",       petrol: 116.15, diesel: 104.23,  lastUpdated: "2026-12-24" },
  { slug: "pune",               name: "Pune",               state: "Maharashtra",     petrol: 111.90, diesel: 98.55,  lastUpdated: "2026-12-24" },
  { slug: "ahmedabad",          name: "Ahmedabad",          state: "Gujarat",         petrol: 102.15,  diesel: 98.27,  lastUpdated: "2026-12-24" },
  { slug: "jaipur",             name: "Jaipur",             state: "Rajasthan",       petrol: 113.19, diesel: 98.25,  lastUpdated: "2026-12-24" },
  { slug: "lucknow",            name: "Lucknow",            state: "Uttar Pradesh",   petrol: 102.23,  diesel: 95.71,  lastUpdated: "2026-12-24" },
  { slug: "chandigarh",         name: "Chandigarh",         state: "Chandigarh (UT)",          petrol: 101.54,  diesel: 89.47,  lastUpdated: "2026-12-24" },
  { slug: "bhopal",             name: "Bhopal",             state: "Madhya Pradesh",  petrol: 114.36, diesel: 99.48,  lastUpdated: "2026-12-24" },
  { slug: "surat",              name: "Surat",              state: "Gujarat",         petrol: 101.82,  diesel: 97.95,  lastUpdated: "2026-12-24" },
  { slug: "nagpur",             name: "Nagpur",             state: "Maharashtra",     petrol: 111.72, diesel: 98.38,  lastUpdated: "2026-12-24" },
  { slug: "kochi",              name: "Kochi",              state: "Kerala",          petrol: 113.53, diesel: 102.45,  lastUpdated: "2026-12-24" },
  { slug: "patna",              name: "Patna",              state: "Bihar",           petrol: 113.37, diesel: 99.36,  lastUpdated: "2026-12-24" },
  { slug: "indore",             name: "Indore",             state: "Madhya Pradesh",  petrol: 114.58, diesel: 99.70,  lastUpdated: "2026-12-24" },
  { slug: "visakhapatnam",      name: "Visakhapatnam",      state: "Andhra Pradesh",  petrol: 116.39, diesel: 104.11,  lastUpdated: "2026-12-24" },
  { slug: "coimbatore",         name: "Coimbatore",         state: "Tamil Nadu",      petrol: 108.63, diesel: 100.45,  lastUpdated: "2026-12-24" },
  { slug: "vadodara",           name: "Vadodara",           state: "Gujarat",         petrol: 101.46,  diesel: 97.57,  lastUpdated: "2026-12-24" },
];

export const FUEL_CITY_SLUGS = FUEL_CITIES.map((c) => c.slug);

export function getFuelCity(slug: string): FuelCity | undefined {
  return FUEL_CITIES.find((c) => c.slug === slug);
}

/** The four cities PPAC publishes an official daily price for. */
const PPAC_METROS = ["delhi", "mumbai", "chennai", "kolkata"];

export const PPAC_PRICE_URL =
  "https://ppac.gov.in/retail-selling-price-rsp-of-petrol-diesel-and-domestic-lpg/rsp-of-petrol-and-diesel-in-metro-cities-since-16-6-2017";

export function fuelSource(slug: string): string {
  return PPAC_METROS.includes(slug)
    ? "the Petroleum Planning & Analysis Cell (PPAC) price table for metro cities"
    : "oil company pump prices as listed by Goodreturns";
}

/** Central excise per litre on unbranded fuel. PPAC tariff table, 27 Mar 2026. */
export const CENTRAL_EXCISE = { petrol: 11.9, diesel: 7.8 };

/** State sales tax/VAT by city state. PPAC table posted 12 Aug 2026. */
export const STATE_VAT: Record<string, { petrol: string; diesel: string }> = {
  "Delhi": { petrol: "19.40% VAT", diesel: "16.75% VAT plus ₹0.25 a litre air ambience charge" },
  "Maharashtra": { petrol: "25% VAT plus ₹5.12 a litre", diesel: "21% VAT" },
  "Tamil Nadu": { petrol: "13% VAT plus ₹11.52 a litre", diesel: "11% VAT plus ₹9.62 a litre" },
  "West Bengal": {
    petrol: "25% sales tax (minimum ₹13.12 a litre) plus ₹1 a litre cess",
    diesel: "17% sales tax (minimum ₹7.70 a litre) plus ₹1 a litre cess",
  },
  "Karnataka": { petrol: "29.84% sales tax", diesel: "21.17% sales tax" },
  "Telangana": { petrol: "35.20% VAT", diesel: "27% VAT" },
  "Gujarat": { petrol: "13.7% VAT plus 4% cess", diesel: "14.9% VAT plus 4% cess" },
  "Rajasthan": { petrol: "29.04% VAT plus ₹1.50 a litre road cess", diesel: "17.30% VAT plus ₹1.75 a litre road cess" },
  "Uttar Pradesh": { petrol: "19.36% VAT (minimum ₹14.85 a litre)", diesel: "17.08% VAT (minimum ₹10.41 a litre)" },
  "Chandigarh (UT)": { petrol: "15.24% VAT (minimum ₹12.42 a litre)", diesel: "6.66% VAT (minimum ₹5.07 a litre)" },
  "Madhya Pradesh": { petrol: "29% VAT plus ₹2.50 a litre and 1% cess", diesel: "19% VAT plus ₹1.50 a litre and 1% cess" },
  "Kerala": {
    petrol: "30.08% sales tax plus ₹1 a litre, 1% cess and ₹2 a litre social security cess",
    diesel: "22.76% sales tax plus ₹1 a litre, 1% cess and ₹2 a litre social security cess",
  },
  "Bihar": { petrol: "23.58% VAT (minimum ₹16.65 a litre) plus a 30% surcharge on that VAT", diesel: "16.37% VAT (minimum ₹12.33 a litre) plus a 30% surcharge on that VAT" },
  "Andhra Pradesh": { petrol: "31% VAT plus ₹4 a litre and ₹1 a litre road cess", diesel: "22.25% VAT plus ₹4 a litre and ₹1 a litre road cess" },
};

export function formatFuelDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** The oldest check date in the table: the honest date for a page listing all cities. */
export const FUEL_CHECKED_ON = FUEL_CITIES.map((c) => c.lastUpdated).sort()[0];
