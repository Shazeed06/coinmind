import { formatCurrency } from "./format";
import { computeInHand } from "./pseo-inhand";

const TEN_LPA = computeInHand(10);

// Home page questions. Salary figures come from the same code as the calculator.
export const FAQS = [
  { q: "What is the in-hand salary on a 10 LPA CTC?", a: `About ${formatCurrency(TEN_LPA.monthly)} a month in FY 2026-27 under the new tax regime. This assumes basic pay is 50% of CTC and PF is paid on the full basic. Income tax is zero at this level, so the gap between CTC and in-hand pay is mostly PF and gratuity.` },
  { q: "How much salary is tax-free in FY 2026-27?", a: "Salary up to ₹12.75 lakh a year is tax-free under the new regime. The ₹75,000 standard deduction brings it down to ₹12 lakh, and the Section 87A rebate makes the tax on that zero. Income taxed at special rates, such as capital gains on shares, is not covered by the rebate." },
  { q: "How much SIP do I need for ₹1 crore?", a: "About ₹10,000 a month for 20 years if returns average 12% a year. For 15 years it is about ₹20,000 a month. Mutual fund returns are not guaranteed, so try a lower rate as well." },
  { q: "How is a loan EMI calculated?", a: "EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where P is the loan amount, r is the monthly interest rate and n is the number of months. A ₹50 lakh loan at 8.5% for 20 years has an EMI of about ₹43,391." },
  { q: "Are the calculators free?", a: "Yes. Every calculator on CoinMind is free and works without an account. The site may earn from ads and from partner links, which are marked." },
  { q: "Do you store the numbers I type in?", a: "No. The calculators run in your browser, so your salary, loan and savings figures are not sent to us. We do use analytics to see which pages people visit. Questions you type to the AI assistant are sent to an AI service to get an answer." },
  { q: "How accurate are the results?", a: "The maths follows the published formula or tax rule, but the result is an estimate. Your employer, bank or fund may round differently or use other terms. Check your payslip, loan letter or official statement before you decide." },
  { q: "Does CoinMind give financial advice?", a: "No. CoinMind explains how money rules and formulas work. It does not recommend any fund, share, loan or insurance plan. For personal advice, speak to a SEBI-registered investment adviser or a chartered accountant." },
];
