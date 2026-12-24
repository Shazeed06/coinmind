/** Companies that have filed or signalled an IPO but have no confirmed dates. */
export type PipelineIpo = {
  name: string;
  slug?: string;
  business: string;
  stage: string;
  size: string;
  window: string;
};

export const PIPELINE_CHECKED = "24 December 2026";

export const IPO_PIPELINE: PipelineIpo[] = [
  { name: "Razorpay", slug: "razorpay-ipo", business: "Online payments", stage: "SEBI comments received; updated draft filed 3 Dec 2026", size: "₹2,700 Cr fresh + up to 30.64 Cr shares for sale", window: "February 2027" },
  { name: "PhonePe", slug: "phonepe-ipo", business: "UPI payments app", stage: "Paused in March 2026; updated papers expected", size: "Offer for sale of up to 5.07 Cr shares (about ₹12,000 Cr, press estimate)", window: "February–March 2027" },
  { name: "Zepto", slug: "zepto-ipo", business: "Quick commerce", stage: "Cleared by SEBI in May 2026; updated draft filed 8 Jun 2026", size: "₹8,010 Cr fresh + up to 11.35 Cr shares for sale", window: "February–May 2027" },
  { name: "Tata Sons", slug: "tata-sons-ipo", business: "Tata Group holding company", stage: "Listing required by RBI; no draft filed; court case pending", size: "Not decided", window: "June–August 2027" },
  { name: "Acko", slug: "acko-ipo", business: "Digital insurance", stage: "Draft filed 21 Dec 2026", size: "Up to ₹1,250 Cr fresh + up to 1.9 Cr shares for sale", window: "2027, no month given" },
  { name: "Cult.fit", business: "Gyms and fitness", stage: "SEBI comments received in October 2026", size: "Up to ₹950 Cr fresh + up to 17.86 Cr shares for sale", window: "2027, no month given" },
  { name: "Inox Air Products", business: "Industrial and medical gases", stage: "Draft dated 30 Sep 2026", size: "Offer for sale of 7.72 Cr shares", window: "Not announced" },
  { name: "Inox Clean Energy", business: "Renewable power", stage: "Draft stage", size: "₹10,000 Cr (₹8,000 Cr fresh)", window: "Not announced" },
  { name: "Avaada Electro", business: "Solar modules", stage: "Draft stage", size: "₹7,600 Cr (₹1,600 Cr fresh)", window: "Not announced" },
  { name: "JSW One Platforms", business: "Online steel and building materials", stage: "Draft stage", size: "₹3,054 Cr (₹1,300 Cr fresh)", window: "Not announced" },
  { name: "Casagrand Premier Builder", business: "Housing developer", stage: "Draft stage", size: "₹1,220 Cr (₹1,200 Cr fresh)", window: "Not announced" },
  { name: "Hero FinCorp", slug: "hero-fincorp-ipo", business: "Vehicle and personal loans", stage: "SEBI approval lapsed 30 Sep 2026; needs to file again", size: "Not decided", window: "Not announced" },
];
