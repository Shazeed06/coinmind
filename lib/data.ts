// Shared content data. In production, news/blog can come from a CMS or API;
// kept here as typed data so pages stay clean and the site works offline.

import { morePosts } from "./morePosts";
import { aiGuides } from "./aiGuides";
import { aiComparisons } from "./aiComparisons";
import { fdGuide } from "./fdGuide";
import { investingGuide } from "./investingGuide";
import { itrGuide } from "./itrGuide";
import { itrSeasonGuide } from "./itrSeasonGuide";
import { augPosts } from "./augPosts";
import { trafficPosts1 } from "./trafficPosts1";
import { trafficPosts2 } from "./trafficPosts2";
import { trafficPosts3 } from "./trafficPosts3";
import { trafficPosts4 } from "./trafficPosts4";
import { trafficPosts5 } from "./trafficPosts5";
import { trafficPosts6 } from "./trafficPosts6";
import { trafficPosts7 } from "./trafficPosts7";
import { trafficPosts8 } from "./trafficPosts8";
import { trafficPosts9 } from "./trafficPosts9";
import { trafficPosts10 } from "./trafficPosts10";
import { trafficPosts11 } from "./trafficPosts11";
import { cryptoPosts } from "./cryptoPosts";
import { howToPosts } from "./howToPosts";
import { comparisonPosts } from "./comparisonPosts";
import { decPosts } from "./decPosts";

export type Calculator = {
  slug: string;
  title: string;
  short: string;
  blurb: string;
  category: "Investing" | "Loans" | "Tax" | "Savings" | "Utility" | "Health";
  region: "IN" | "Global";
  live: boolean; // whether an interactive page exists yet
  keywords: string[];
};

export const calculators: Calculator[] = [
  {
    slug: "sip",
    title: "SIP Calculator",
    short: "Grow wealth monthly",
    blurb:
      "See how a monthly SIP compounds over time. Adjust amount, return and duration to project your mutual fund corpus.",
    category: "Investing",
    region: "IN",
    live: true,
    keywords: ["sip calculator", "mutual fund calculator", "sip return calculator"],
  },
  {
    slug: "emi",
    title: "EMI Calculator",
    short: "Home, car & personal loans",
    blurb:
      "Work out your monthly EMI, total interest and full amortisation for any loan amount, rate and tenure.",
    category: "Loans",
    region: "Global",
    live: true,
    keywords: ["emi calculator", "loan calculator", "home loan emi"],
  },
  {
    slug: "income-tax",
    title: "Income Tax Calculator",
    short: "New vs old regime (India)",
    blurb:
      "Estimate your income tax under India's new and old regimes for FY 2026-27 and see which saves you more.",
    category: "Tax",
    region: "IN",
    live: true,
    keywords: ["income tax calculator", "new vs old regime", "tax calculator india"],
  },
  {
    slug: "fd",
    title: "FD Calculator",
    short: "Fixed deposit maturity",
    blurb:
      "Calculate maturity value and interest earned on a fixed deposit with quarterly compounding.",
    category: "Savings",
    region: "IN",
    live: true,
    keywords: ["fd calculator", "fixed deposit calculator", "fd maturity"],
  },
  {
    slug: "lumpsum",
    title: "Lumpsum Calculator",
    short: "One-time investment growth",
    blurb:
      "Project the future value of a one-time investment. Enter an amount, expected return and duration to see how it compounds.",
    category: "Investing",
    region: "Global",
    live: true,
    keywords: ["lumpsum calculator", "one time investment"],
  },
  {
    slug: "compound-interest",
    title: "Compound Interest Calculator",
    short: "The 8th wonder of the world",
    blurb:
      "See how compound interest snowballs your money over time with any principal, rate, duration and compounding frequency.",
    category: "Savings",
    region: "Global",
    live: true,
    keywords: ["compound interest calculator", "compounding"],
  },
  {
    slug: "ppf",
    title: "PPF Calculator",
    short: "15-year tax-free savings",
    blurb:
      "Estimate your PPF maturity with yearly contributions and government-set compounding - a tax-free favourite in India.",
    category: "Savings",
    region: "IN",
    live: true,
    keywords: ["ppf calculator", "public provident fund"],
  },
  {
    slug: "retirement",
    title: "Retirement Calculator",
    short: "How much you'll need",
    blurb:
      "Find the corpus you need to retire comfortably and the monthly investment required to get there in time.",
    category: "Investing",
    region: "Global",
    live: true,
    keywords: ["retirement calculator", "retirement corpus", "retirement planning"],
  },
  {
    slug: "gratuity",
    title: "Gratuity Calculator",
    short: "End-of-service payout",
    blurb:
      "Calculate the gratuity you're owed based on your last drawn salary and total years of service.",
    category: "Savings",
    region: "IN",
    live: true,
    keywords: ["gratuity calculator", "gratuity formula"],
  },
  {
    slug: "gst",
    title: "GST Calculator",
    short: "Add or remove GST",
    blurb:
      "Add GST to a base price or extract GST from an inclusive amount, at any rate, including the current 5%, 18% and 40% slabs.",
    category: "Tax",
    region: "IN",
    live: true,
    keywords: ["gst calculator", "gst india", "add gst"],
  },
  {
    slug: "goal-sip",
    title: "Goal SIP Calculator",
    short: "Reach ₹1 crore",
    blurb:
      "Reverse SIP: enter a target like ₹1 crore and see the exact monthly SIP needed to reach it. The crorepati calculator.",
    category: "Investing",
    region: "Global",
    live: true,
    keywords: ["goal sip calculator", "crorepati calculator", "how much sip for 1 crore"],
  },
  {
    slug: "take-home-salary",
    title: "In-Hand Salary Calculator",
    short: "CTC to in-hand",
    blurb:
      "Turn your annual CTC into monthly in-hand pay after PF, gratuity, professional tax and income tax.",
    category: "Tax",
    region: "IN",
    live: true,
    keywords: ["take home salary calculator", "ctc to in hand", "in hand salary calculator india"],
  },
  {
    slug: "8th-pay-commission",
    title: "8th Pay Commission Calculator",
    short: "Estimate your revised pay",
    blurb:
      "Estimate your revised basic pay, HRA and salary hike under the 8th Pay Commission using the expected fitment factor.",
    category: "Tax",
    region: "IN",
    live: true,
    keywords: [
      "8th pay commission calculator",
      "8th pay commission salary calculator",
      "8th pay commission fitment factor",
      "8th pay commission salary hike",
      "central government salary 2026",
      "8th pay commission pay matrix",
    ],
  },
  {
    slug: "currency-converter",
    title: "Currency Converter",
    short: "Live exchange rates",
    blurb:
      "Convert between 20+ currencies (USD, INR, EUR, GBP and more) at live exchange rates - free and instant.",
    category: "Utility",
    region: "Global",
    live: true,
    keywords: ["currency converter", "usd to inr", "exchange rate calculator"],
  },
  {
    slug: "age-calculator",
    title: "Age Calculator",
    short: "Exact age, instantly",
    blurb:
      "Find your exact age in years, months and days, plus total weeks, days and hours and a countdown to your next birthday.",
    category: "Utility",
    region: "Global",
    live: true,
    keywords: ["age calculator", "how old am i", "date of birth calculator"],
  },
  {
    slug: "percentage-calculator",
    title: "Percentage Calculator",
    short: "Percentages made easy",
    blurb:
      "Find X% of a number, what percent one value is of another, and percentage increase or decrease - instantly and free.",
    category: "Utility",
    region: "Global",
    live: true,
    keywords: ["percentage calculator", "percent calculator", "percentage increase calculator"],
  },
  {
    slug: "tip-calculator",
    title: "Tip Calculator",
    short: "Split the bill fairly",
    blurb:
      "Enter your bill, pick a tip %, and split it any number of ways. See the tip, total and per-person share instantly.",
    category: "Utility",
    region: "Global",
    live: true,
    keywords: ["tip calculator", "tip percentage calculator", "bill split calculator"],
  },
  {
    slug: "date-difference-calculator",
    title: "Date Difference Calculator",
    short: "Days between dates",
    blurb:
      "Count days, weeks, months and years between two dates, or add and subtract time from any date.",
    category: "Utility",
    region: "Global",
    live: true,
    keywords: ["date calculator", "days between dates", "date difference calculator"],
  },
  {
    slug: "swp",
    title: "SWP Calculator",
    short: "Systematic withdrawal",
    blurb: "Plan a monthly income from your investments while the balance keeps growing.",
    category: "Investing",
    region: "IN",
    live: true,
    keywords: ["swp calculator", "systematic withdrawal plan"],
  },
  {
    slug: "hra",
    title: "HRA Calculator",
    short: "House rent allowance exemption",
    blurb: "Work out how much of your HRA is tax-exempt under Indian income tax rules.",
    category: "Tax",
    region: "IN",
    live: true,
    keywords: ["hra calculator", "hra exemption"],
  },
  {
    slug: "nps",
    title: "NPS Calculator",
    short: "Pension & corpus estimate",
    blurb:
      "Project your NPS retirement corpus, tax-free lump sum and the monthly pension your annuity can buy at 60.",
    category: "Investing",
    region: "IN",
    live: true,
    keywords: ["nps calculator", "national pension scheme calculator", "nps pension calculator"],
  },
  {
    slug: "epf",
    title: "EPF Calculator",
    short: "Provident fund growth",
    blurb:
      "Project your Employee Provident Fund corpus at retirement from your salary, contribution rate and EPF interest.",
    category: "Savings",
    region: "IN",
    live: true,
    keywords: ["epf calculator", "pf calculator", "employee provident fund calculator"],
  },
  {
    slug: "epf-wage-ceiling",
    title: "EPF Wage Ceiling Calculator",
    short: "₹25,000 PF limit",
    blurb:
      "See how the new ₹25,000 EPF wage ceiling changes your PF deduction and monthly take-home pay.",
    category: "Savings",
    region: "IN",
    live: true,
    keywords: ["epf wage ceiling", "pf limit 25000", "epf 25000 limit take home salary"],
  },
  {
    slug: "home-loan-eligibility",
    title: "Home Loan Eligibility Calculator",
    short: "Home loan you can get",
    blurb:
      "Estimate how much home loan you qualify for from your income, existing EMIs and lender FOIR limits.",
    category: "Loans",
    region: "Global",
    live: true,
    keywords: ["home loan eligibility calculator", "how much home loan can i get", "loan eligibility calculator"],
  },
  {
    slug: "step-up-sip",
    title: "Step-up SIP Calculator",
    short: "Top-up SIP returns",
    blurb:
      "See how raising your monthly SIP each year grows your corpus, and the extra you earn versus a flat SIP.",
    category: "Investing",
    region: "Global",
    live: true,
    keywords: ["step up sip calculator", "top up sip calculator", "step up sip returns"],
  },
  {
    slug: "cagr",
    title: "CAGR Calculator",
    short: "Annual growth rate",
    blurb:
      "Turn an investment's start and end value into a smoothed annual growth rate, plus absolute return and total gain.",
    category: "Investing",
    region: "Global",
    live: true,
    keywords: ["cagr calculator", "compound annual growth rate calculator", "cagr formula"],
  },
  {
    slug: "inflation",
    title: "Inflation Calculator",
    short: "Future value of money",
    blurb:
      "See what today's money will cost in future and how inflation erodes your savings' buying power over time.",
    category: "Savings",
    region: "Global",
    live: true,
    keywords: ["inflation calculator", "future value of money calculator", "purchasing power calculator"],
  },
  {
    slug: "simple-interest",
    title: "Simple Interest Calculator",
    short: "Interest & total amount",
    blurb:
      "Work out interest and total repayment with the SI formula, and see how it compares with compound interest.",
    category: "Savings",
    region: "Global",
    live: true,
    keywords: ["simple interest calculator", "simple interest formula", "si calculator"],
  },
  {
    slug: "rent-vs-buy",
    title: "Rent vs Buy Calculator",
    short: "Rent or buy a home",
    blurb:
      "Compare buying a home against renting and investing the difference to see which leaves you wealthier.",
    category: "Loans",
    region: "Global",
    live: true,
    keywords: ["rent vs buy calculator", "should i rent or buy a house", "rent or buy calculator"],
  },
  {
    slug: "bmi",
    title: "BMI Calculator",
    short: "Body mass index",
    blurb:
      "Find your body mass index from height and weight (metric or imperial), your category, and the healthy weight range for your height.",
    category: "Health",
    region: "Global",
    live: false,
    keywords: ["bmi calculator", "body mass index calculator", "bmi chart"],
  },
  {
    slug: "ideal-weight",
    title: "Ideal Weight Calculator",
    short: "Healthy weight by height",
    blurb:
      "Estimate a healthy body weight for your height and sex using the Robinson, Miller, Devine and Hamwi formulas.",
    category: "Health",
    region: "Global",
    live: false,
    keywords: ["ideal weight calculator", "ideal body weight", "healthy weight for height"],
  },
  {
    slug: "calorie",
    title: "Calorie Calculator",
    short: "Daily calories (TDEE)",
    blurb:
      "Estimate your daily maintenance calories (TDEE) with the Mifflin-St Jeor equation, plus targets for losing or gaining weight.",
    category: "Health",
    region: "Global",
    live: false,
    keywords: ["calorie calculator", "tdee calculator", "maintenance calories", "bmr calculator"],
  },
  {
    slug: "pregnancy-due-date",
    title: "Pregnancy Due Date Calculator",
    short: "Estimate your due date",
    blurb:
      "Estimate your due date from your last period or conception date, and see how many weeks pregnant you are.",
    category: "Health",
    region: "Global",
    live: false,
    keywords: ["pregnancy due date calculator", "due date calculator", "how many weeks pregnant"],
  },
  {
    slug: "rd",
    title: "RD Calculator",
    short: "Recurring deposit maturity",
    blurb:
      "Find your recurring deposit maturity value and total interest with quarterly compounding - for bank and post office RD plans.",
    category: "Savings",
    region: "IN",
    live: true,
    keywords: ["rd calculator", "recurring deposit calculator", "rd maturity calculator", "post office rd calculator"],
  },
  {
    slug: "sukanya-samriddhi",
    title: "Sukanya Samriddhi Yojana Calculator",
    short: "SSY tax-free girl-child corpus",
    blurb:
      "Estimate the tax-free SSY maturity value for a girl child from yearly deposits, compounded annually to year 21.",
    category: "Savings",
    region: "IN",
    live: true,
    keywords: ["sukanya samriddhi yojana calculator", "ssy calculator", "sukanya samriddhi calculator", "ssy maturity calculator"],
  },
  {
    slug: "mutual-fund-returns",
    title: "Mutual Fund Returns Calculator",
    short: "Lumpsum growth & CAGR",
    blurb:
      "Project the future value, total return and CAGR of a one-time lumpsum mutual fund investment from your amount, expected return and duration.",
    category: "Investing",
    region: "IN",
    live: true,
    keywords: ["mutual fund returns calculator", "mutual fund calculator", "mf return calculator", "mutual fund calculator india"],
  },
  {
    slug: "mortgage",
    title: "Mortgage Calculator",
    short: "Monthly payment & interest",
    blurb:
      "Estimate your monthly home loan payment, total interest and total paid from the home price, down payment, term and interest rate.",
    category: "Loans",
    region: "Global",
    live: true,
    keywords: ["mortgage calculator", "home loan calculator", "mortgage payment calculator", "monthly mortgage calculator"],
  },
  {
    slug: "tds",
    title: "TDS Calculator",
    short: "Tax deducted at source",
    blurb:
      "Estimate TDS on interest, professional fees, rent, contractor and commission payments, and see the net amount after deduction.",
    category: "Tax",
    region: "IN",
    live: true,
    keywords: ["tds calculator", "tds calculator online", "tds on salary calculator", "tds on interest calculator"],
  },
  {
    slug: "capital-gains",
    title: "Capital Gains Tax Calculator",
    short: "LTCG & STCG on your assets",
    blurb:
      "Work out short-term and long-term capital gains tax on equity, mutual funds, property and gold under FY 2026-27 rules.",
    category: "Tax",
    region: "IN",
    live: true,
    keywords: ["capital gains tax calculator", "ltcg calculator", "capital gains calculator india", "stcg calculator"],
  },
  {
    slug: "nsc",
    title: "NSC Calculator",
    short: "National Savings Certificate",
    blurb:
      "Find your National Savings Certificate maturity value & total interest over the fixed 5-year term at the current government rate.",
    category: "Savings",
    region: "IN",
    live: true,
    keywords: ["nsc calculator", "national savings certificate calculator", "nsc interest calculator", "nsc maturity calculator"],
  },
  {
    slug: "scss",
    title: "SCSS Calculator",
    short: "Senior Citizen Savings Scheme",
    blurb:
      "Work out the quarterly payout, annual income & total interest from the Senior Citizen Savings Scheme over its 5-year term.",
    category: "Savings",
    region: "IN",
    live: true,
    keywords: ["scss calculator", "senior citizen savings scheme calculator", "scss interest calculator"],
  },
  {
    slug: "post-office-mis",
    title: "Post Office MIS Calculator",
    short: "Monthly Income Scheme",
    blurb:
      "See the fixed monthly income, annual income & total interest from the Post Office Monthly Income Scheme over 5 years.",
    category: "Savings",
    region: "IN",
    live: true,
    keywords: ["post office mis calculator", "monthly income scheme calculator", "mis calculator post office", "post office monthly income scheme"],
  },
  {
    slug: "car-loan-emi",
    title: "Car Loan EMI Calculator",
    short: "Monthly car loan EMI",
    blurb:
      "Work out your monthly car loan EMI, total interest & total cost for any car price, rate and 5-7 year tenure.",
    category: "Loans",
    region: "IN",
    live: true,
    keywords: ["car loan emi calculator", "car loan calculator", "auto loan emi"],
  },
  {
    slug: "personal-loan-emi",
    title: "Personal Loan EMI Calculator",
    short: "Monthly personal loan EMI",
    blurb:
      "Find your monthly EMI, total interest & total payment on an unsecured personal loan at 11-18% over 1-5 years.",
    category: "Loans",
    region: "IN",
    live: true,
    keywords: ["personal loan emi calculator", "personal loan calculator", "personal loan emi"],
  },
  {
    slug: "education-loan-emi",
    title: "Education Loan EMI Calculator",
    short: "Monthly student loan EMI",
    blurb:
      "Estimate your student loan EMI, total interest & payment, and plan repayment around the moratorium period.",
    category: "Loans",
    region: "IN",
    live: true,
    keywords: ["education loan emi calculator", "student loan emi calculator", "education loan calculator"],
  },
  {
    slug: "discount",
    title: "Discount Calculator",
    short: "Sale price & savings",
    blurb:
      "Enter an original price and percentage off to see the final sale price and exactly how much you save.",
    category: "Utility",
    region: "Global",
    live: true,
    keywords: ["discount calculator", "percent off calculator", "sale price calculator", "how much will i save"],
  },
  {
    slug: "sales-tax",
    title: "Sales Tax & VAT Calculator",
    short: "Add or remove tax",
    blurb:
      "Add sales tax or VAT to a net price, or extract the tax from a gross total, at any rate.",
    category: "Utility",
    region: "Global",
    live: true,
    keywords: ["sales tax calculator", "vat calculator", "add tax calculator", "tax rate calculator"],
  },
  {
    slug: "hourly-to-salary",
    title: "Hourly to Salary Calculator",
    short: "Wage to annual pay",
    blurb:
      "Convert an hourly wage into annual, monthly, weekly and daily pay from your hours and weeks worked.",
    category: "Utility",
    region: "Global",
    live: true,
    keywords: ["hourly to salary calculator", "hourly to annual salary", "wage calculator", "salary calculator"],
  },
  {
    slug: "crypto-tax",
    title: "Crypto Tax Calculator",
    short: "Calculate crypto gains tax",
    blurb:
      "Calculate your cryptocurrency tax liability under India's 30% flat tax on VDA gains. Enter buy and sell prices to see your profit, tax, TDS credit, and net return.",
    category: "Tax",
    region: "IN",
    live: true,
    keywords: ["crypto tax calculator", "cryptocurrency tax india", "bitcoin tax calculator", "crypto profit calculator", "vda tax calculator"],
  },
  {
    slug: "net-worth",
    title: "Net Worth Calculator",
    short: "Know your financial position",
    blurb:
      "Calculate your net worth instantly - add your assets and liabilities to see your true financial picture today.",
    category: "Utility",
    region: "IN",
    live: true,
    keywords: ["net worth calculator", "net worth calculator india", "how to calculate net worth", "assets liabilities calculator"],
  },
  {
    slug: "fire",
    title: "FIRE Calculator",
    short: "When can you retire early?",
    blurb:
      "Find your FIRE number (25× annual expenses) and the monthly investment needed to achieve financial independence and retire early.",
    category: "Investing",
    region: "IN",
    live: true,
    keywords: ["fire calculator", "financial independence calculator", "retire early calculator", "fire number calculator india"],
  },
  {
    slug: "goal",
    title: "Financial Goal Calculator",
    short: "SIP for any goal",
    blurb:
      "Calculate the monthly SIP needed to reach any financial goal - ₹1 crore, child education, home down payment - adjusted for inflation.",
    category: "Investing",
    region: "IN",
    live: true,
    keywords: ["goal calculator", "financial goal calculator", "sip for goal", "1 crore sip calculator", "goal based investing calculator"],
  },
  {
    slug: "financial-health",
    title: "Financial Health Score Calculator",
    short: "Free financial checkup",
    blurb:
      "Get an instant A - D financial health score across 5 dimensions: savings rate, emergency fund, debt, investments, and insurance - with actionable recommendations.",
    category: "Utility",
    region: "IN",
    live: true,
    keywords: ["financial health score", "financial health calculator", "personal finance checkup", "financial health check india"],
  },
  {
    slug: "goal-child-education",
    title: "Child Education Planning Calculator",
    short: "Save for college fees",
    blurb:
      "Calculate the monthly SIP needed to fund your child's higher education - accounting for 8-10% education inflation over 10-18 years.",
    category: "Investing",
    region: "IN",
    live: true,
    keywords: ["child education planning calculator", "education fund calculator", "college fees sip calculator", "child education savings india"],
  },
  {
    slug: "goal-marriage",
    title: "Marriage Planning Calculator",
    short: "Save for a wedding",
    blurb:
      "Find the monthly SIP needed to save for a wedding in India - whether it's ₹10 lakh or ₹50 lakh, adjusted for inflation.",
    category: "Investing",
    region: "IN",
    live: true,
    keywords: ["marriage planning calculator", "wedding fund calculator", "wedding savings sip", "marriage savings calculator india"],
  },
  {
    slug: "goal-car",
    title: "Car Savings Calculator",
    short: "Buy a car without a loan",
    blurb:
      "Calculate the monthly investment needed to buy a car without a loan in India and save on interest costs.",
    category: "Savings",
    region: "IN",
    live: true,
    keywords: ["car savings calculator", "car fund calculator", "save for car india", "buy car without loan calculator"],
  },
  {
    slug: "goal-house-down-payment",
    title: "House Down Payment Calculator",
    short: "Save the 20% down payment",
    blurb:
      "Plan the monthly SIP to save for a house down payment in India - typically 20-25% of property value plus stamp duty.",
    category: "Savings",
    region: "IN",
    live: true,
    keywords: ["house down payment calculator", "home down payment calculator", "down payment savings india", "home buying savings calculator"],
  },
  {
    slug: "goal-emergency-fund",
    title: "Emergency Fund Calculator",
    short: "3-6 months expenses buffer",
    blurb:
      "Calculate your ideal emergency fund size and the monthly savings needed to build it in 6-12 months.",
    category: "Savings",
    region: "IN",
    live: true,
    keywords: ["emergency fund calculator", "emergency fund india", "how much emergency fund", "emergency savings calculator"],
  },
  {
    slug: "what-if-simulator",
    title: "What-If Financial Simulator",
    short: "See how small changes compound",
    blurb:
      "See how saving more, spending less, or improving returns affects your FIRE timeline and retirement corpus - in real time.",
    category: "Investing",
    region: "IN",
    live: true,
    keywords: ["what if financial simulator", "financial scenario planner", "fire calculator india", "retirement corpus calculator", "savings impact calculator"],
  },
  {
    slug: "youtube-earnings",
    title: "YouTube Earnings Calculator",
    short: "Views to ₹ and AdSense RPM",
    blurb:
      "Calculate how much money YouTube pays per 1,000, 100,000, and 1 Million views in India across Long-form videos and Shorts.",
    category: "Utility",
    region: "IN",
    live: true,
    keywords: ["youtube earnings calculator", "youtube money calculator", "youtube earnings per million views india", "youtube views to money", "youtube rpm calculator india"],
  },
  {
    slug: "zero-tax-salary",
    title: "Zero Tax Salary Calculator",
    short: "Pay ₹0 tax on ₹10L - ₹12L CTC",
    blurb:
      "Check whether your salary is tax-free in FY 2026-27: up to ₹12.75 lakh in the new regime, compared with the old regime.",
    category: "Tax",
    region: "IN",
    live: true,
    keywords: ["0 tax on 10 lakh salary", "zero tax on 12 lakh salary", "pay zero tax on 10 lakh", "zero tax calculator india", "save tax on 10 lakh salary"],
  },
  {
    slug: "crorepati-calculator",
    title: "Crorepati SIP Calculator",
    short: "₹1 Crore in 10 years roadmap",
    blurb:
      "Find out the exact monthly SIP needed to build a ₹1 Crore corpus in 5, 10, or 15 years with compounding and step-up boost.",
    category: "Investing",
    region: "IN",
    live: true,
    keywords: ["how to make 1 crore in 10 years", "crorepati sip calculator", "1 crore in 10 years sip", "1 crore mutual fund calculator", "crorepati calculator"],
  },
];

export type Region = "USA" | "China" | "India";

export type AiTool = {
  name: string;
  maker: string;
  region: Region;
  category: string;
  tagline: string;
  benefits: string[];
  pricing: string; // human-readable price line (indicative)
  tier: "Free" | "Freemium" | "Paid";
  rating: number; // out of 5
  keywords: string[];
};

// Pricing is indicative (approx. as of 2026) and can change. Always confirm on
// the official site. Grouped by the region of the company that makes each tool.
export const aiTools: AiTool[] = [
  /* ------------------------------- USA ------------------------------- */
  {
    name: "ChatGPT",
    maker: "OpenAI",
    region: "USA",
    category: "All-round Assistant",
    tagline: "The most widely used AI assistant for everyday questions, drafting and brainstorming.",
    benefits: [
      "Huge ecosystem of custom GPTs and plugins",
      "Voice, image and file understanding built in",
      "Great free tier for casual use",
    ],
    pricing: "Free · Plus $20/mo · Pro $200/mo",
    tier: "Freemium",
    rating: 4.7,
    keywords: ["chatgpt", "openai", "ai assistant"],
  },
  {
    name: "Claude",
    maker: "Anthropic",
    region: "USA",
    category: "Writing & Analysis",
    tagline: "Thoughtful long-form writing, analysis and coding with a very large context window.",
    benefits: [
      "Best-in-class for nuanced writing and reasoning",
      "Handles long documents and big codebases",
      "Strong at spreadsheets, research and coding",
    ],
    pricing: "Free · Pro $20/mo · Max from $100/mo",
    tier: "Freemium",
    rating: 4.8,
    keywords: ["claude ai", "anthropic", "best ai for writing"],
  },
  {
    name: "Gemini",
    maker: "Google",
    region: "USA",
    category: "Multimodal Assistant",
    tagline: "Google's assistant, deeply tied into Search, Android, Gmail and Workspace.",
    benefits: [
      "Excellent multimodal (text, image, video) understanding",
      "Built into Google apps you already use",
      "Generous free access on mobile",
    ],
    pricing: "Free · Google AI Pro ~$20/mo",
    tier: "Freemium",
    rating: 4.6,
    keywords: ["google gemini", "ai assistant"],
  },
  {
    name: "Perplexity",
    maker: "Perplexity AI",
    region: "USA",
    category: "AI Search",
    tagline: "Answers with live web sources and citations - research you can actually verify.",
    benefits: [
      "Every answer is backed by cited sources",
      "Great for up-to-date research",
      "Focus modes for academic, finance and more",
    ],
    pricing: "Free · Pro $20/mo",
    tier: "Freemium",
    rating: 4.6,
    keywords: ["perplexity ai", "ai search engine"],
  },
  {
    name: "Microsoft Copilot",
    maker: "Microsoft",
    region: "USA",
    category: "Productivity",
    tagline: "AI woven into Windows and Office - draft in Word, analyse in Excel, summarise in Outlook.",
    benefits: [
      "Works right inside Word, Excel, PowerPoint & Teams",
      "Enterprise-grade data protection",
      "Free tier in Windows and the web",
    ],
    pricing: "Free · Copilot Pro $20/mo",
    tier: "Freemium",
    rating: 4.4,
    keywords: ["microsoft copilot", "office ai"],
  },
  {
    name: "GitHub Copilot",
    maker: "GitHub / Microsoft",
    region: "USA",
    category: "Coding",
    tagline: "Suggests lines and whole functions inside your code editor as you type.",
    benefits: [
      "Works in VS Code, JetBrains and more",
      "Free tier for individual developers",
      "Chat and agent modes for bigger tasks",
    ],
    pricing: "Free · Pro $10/mo · Pro+ $39/mo",
    tier: "Freemium",
    rating: 4.6,
    keywords: ["github copilot", "ai coding assistant"],
  },
  {
    name: "Cursor",
    maker: "Anysphere",
    region: "USA",
    category: "Coding",
    tagline: "An AI-first code editor that understands your whole project, not just one file.",
    benefits: [
      "Edits across your entire codebase",
      "Agent mode can build features end to end",
      "Free Hobby tier to try it",
    ],
    pricing: "Free · Pro $20/mo",
    tier: "Freemium",
    rating: 4.6,
    keywords: ["cursor ai", "ai code editor"],
  },
  {
    name: "Midjourney",
    maker: "Midjourney",
    region: "USA",
    category: "Image Generation",
    tagline: "Creates artistic images from text prompts, with strong control over style.",
    benefits: [
      "Unmatched aesthetic quality",
      "Powerful style and reference controls",
      "Active community for inspiration",
    ],
    pricing: "Basic $10/mo · Standard $30/mo",
    tier: "Paid",
    rating: 4.5,
    keywords: ["midjourney", "ai image generator"],
  },
  {
    name: "ElevenLabs",
    maker: "ElevenLabs",
    region: "USA",
    category: "Voice & Audio",
    tagline: "Turns text into natural-sounding speech, with voice cloning for videos and podcasts.",
    benefits: [
      "Most natural-sounding AI speech available",
      "Clone a voice from a short sample",
      "Supports 30+ languages including Hindi",
    ],
    pricing: "Free · Starter $5/mo · Creator $22/mo",
    tier: "Freemium",
    rating: 4.5,
    keywords: ["elevenlabs", "ai voice generator"],
  },
  {
    name: "Runway",
    maker: "Runway",
    region: "USA",
    category: "Video Generation",
    tagline: "Makes and edits short video clips from text, images or existing footage.",
    benefits: [
      "Generate video clips from text or images",
      "Pro-grade editing and motion tools",
      "Free tier with starter credits",
    ],
    pricing: "Free · Standard $15/mo",
    tier: "Freemium",
    rating: 4.4,
    keywords: ["runway ai", "ai video generator"],
  },
  {
    name: "Grok",
    maker: "xAI",
    region: "USA",
    category: "Assistant",
    tagline: "Elon Musk's assistant with real-time access to posts on X and a casual tone.",
    benefits: [
      "Live awareness of trending topics on X",
      "Fewer content restrictions than rivals",
      "Image generation included",
    ],
    pricing: "Free (limited) · SuperGrok ~$30/mo",
    tier: "Freemium",
    rating: 4.3,
    keywords: ["grok ai", "xai"],
  },

  /* ------------------------------ CHINA ------------------------------ */
  {
    name: "DeepSeek",
    maker: "DeepSeek",
    region: "China",
    category: "Reasoning & Coding",
    tagline: "A free chat app and open models, often used for coding, maths and reasoning.",
    benefits: [
      "Top-tier maths, coding and reasoning",
      "Free to use on web and app",
      "Open weights and ultra-cheap API",
    ],
    pricing: "Free app · very low-cost API",
    tier: "Freemium",
    rating: 4.6,
    keywords: ["deepseek", "open source ai"],
  },
  {
    name: "Qwen (Tongyi)",
    maker: "Alibaba",
    region: "China",
    category: "Multimodal & Open Models",
    tagline: "Alibaba's powerful family of open models covering text, image, audio and video.",
    benefits: [
      "Strong open-source models you can self-host",
      "Excellent multilingual support",
      "Free to use, permissive licensing",
    ],
    pricing: "Free · open-source · pay-as-you-go API",
    tier: "Free",
    rating: 4.5,
    keywords: ["qwen", "alibaba ai", "tongyi"],
  },
  {
    name: "Doubao",
    maker: "ByteDance",
    region: "China",
    category: "Assistant",
    tagline: "TikTok-maker ByteDance's assistant - one of China's most-used AI apps.",
    benefits: [
      "Fast, friendly everyday assistant",
      "Very low API pricing at scale",
      "Deep integration with ByteDance apps",
    ],
    pricing: "Free · low-cost API",
    tier: "Free",
    rating: 4.3,
    keywords: ["doubao", "bytedance ai"],
  },
  {
    name: "Kimi",
    maker: "Moonshot AI",
    region: "China",
    category: "Long-context Chat",
    tagline: "Moonshot AI's assistant, known for reading long documents and reports.",
    benefits: [
      "Extremely long context window",
      "Great for document and file analysis",
      "Free to use",
    ],
    pricing: "Free",
    tier: "Free",
    rating: 4.4,
    keywords: ["kimi ai", "moonshot ai"],
  },
  {
    name: "Ernie Bot",
    maker: "Baidu",
    region: "China",
    category: "Assistant",
    tagline: "Baidu's flagship assistant, tightly linked to China's biggest search engine.",
    benefits: [
      "Strong Chinese-language performance",
      "Built-in image generation",
      "Free tier available",
    ],
    pricing: "Free tier · paid plans",
    tier: "Freemium",
    rating: 4.1,
    keywords: ["ernie bot", "baidu ai"],
  },
  {
    name: "Hunyuan",
    maker: "Tencent",
    region: "China",
    category: "Assistant & Image",
    tagline: "Tencent's model powering assistants, image and 3D generation across WeChat's ecosystem.",
    benefits: [
      "Text, image and 3D generation",
      "Open-source variants available",
      "Free to use",
    ],
    pricing: "Free · open-source options",
    tier: "Free",
    rating: 4.1,
    keywords: ["hunyuan", "tencent ai"],
  },
  {
    name: "GLM (Z.ai)",
    maker: "Zhipu AI",
    region: "China",
    category: "Assistant & Agents",
    tagline: "A capable model family strong at coding and autonomous agent workflows.",
    benefits: [
      "Solid coding and agent abilities",
      "Open models developers can build on",
      "Affordable API",
    ],
    pricing: "Free tier · low-cost API",
    tier: "Freemium",
    rating: 4.3,
    keywords: ["glm", "zhipu ai", "chatglm"],
  },
  {
    name: "MiniMax (Hailuo)",
    maker: "MiniMax",
    region: "China",
    category: "Video, Voice & Chat",
    tagline: "Best known for Hailuo, its AI video generator.",
    benefits: [
      "High-quality text-to-video (Hailuo)",
      "Realistic voice generation",
      "Free credits to start",
    ],
    pricing: "Free credits · paid plans",
    tier: "Freemium",
    rating: 4.3,
    keywords: ["minimax", "hailuo ai", "ai video"],
  },

  /* ------------------------------ INDIA ------------------------------ */
  {
    name: "Krutrim",
    maker: "Ola Krutrim",
    region: "India",
    category: "Indian Multilingual Assistant",
    tagline: "India's own assistant, built to understand and speak many Indian languages.",
    benefits: [
      "Strong support for Indian languages",
      "Made for Indian context and use-cases",
      "Free to use",
    ],
    pricing: "Free",
    tier: "Free",
    rating: 3.9,
    keywords: ["krutrim", "ola ai", "indian ai"],
  },
  {
    name: "Sarvam AI",
    maker: "Sarvam",
    region: "India",
    category: "Indic Language Models",
    tagline: "India-first models and voice AI for building apps in Indian languages.",
    benefits: [
      "Purpose-built for Indic languages and voice",
      "Open models for developers",
      "Backs India's sovereign AI push",
    ],
    pricing: "API / enterprise · open models",
    tier: "Paid",
    rating: 4.0,
    keywords: ["sarvam ai", "indic llm"],
  },
  {
    name: "BharatGPT",
    maker: "CoRover",
    region: "India",
    category: "Enterprise Conversational AI",
    tagline: "Enterprise-grade Indian conversational AI used by large public and private services.",
    benefits: [
      "Voice, video and text in 14+ Indian languages",
      "Trusted by big Indian enterprises",
      "On-premise / sovereign deployment",
    ],
    pricing: "Enterprise pricing",
    tier: "Paid",
    rating: 3.9,
    keywords: ["bharatgpt", "corover", "indian ai"],
  },
  {
    name: "Hanooman",
    maker: "SML / BharatGPT group",
    region: "India",
    category: "Indic Multilingual",
    tagline: "An Indian multilingual AI aimed at everyday users across dozens of Indian languages.",
    benefits: [
      "Covers a very wide range of Indian languages",
      "Free consumer app",
      "Focus on education and healthcare use-cases",
    ],
    pricing: "Free app",
    tier: "Free",
    rating: 3.8,
    keywords: ["hanooman ai", "indian ai"],
  },
];

export type NewsItem = {
  title: string;
  summary: string;
  category: "Finance" | "AI";
  source: string;
  minutesAgo: number;
  tag: string;
};

// Evergreen, original plain-English explainers on finance & AI topics.
// Add new items here when publishing. There is no live auto-fetch pipeline,
// so the page is written to present these honestly (no "updated today" claims).
export const news: NewsItem[] = [
  {
    title: "What an RBI repo-rate pause means for your EMIs and FDs",
    summary:
      "When the RBI leaves its repo rate unchanged, floating-rate home-loan EMIs usually hold steady and fresh fixed-deposit rates tend to plateau. A plain-English explainer on how a rate pause filters through to your borrowing and saving.",
    category: "Finance",
    source: "Market wire",
    minutesAgo: 42,
    tag: "Rates",
  },
  {
    title: "New AI model raises the bar on reasoning benchmarks",
    summary:
      "A newly released frontier model posts state-of-the-art scores on math and coding evaluations, intensifying competition among the major AI labs and pushing prices down for developers.",
    category: "AI",
    source: "Tech desk",
    minutesAgo: 88,
    tag: "Models",
  },
  {
    title: "Why the Nifty and Sensex move - and what it means for your SIPs",
    summary:
      "The headline indices rise and fall with corporate earnings, global cues and bond yields. For most SIP investors, day-to-day swings matter far less than staying invested. Here's how to think about the noise.",
    category: "Finance",
    source: "Market wire",
    minutesAgo: 120,
    tag: "Markets",
  },
  {
    title: "AI agents move from demos to real workplace deployments",
    summary:
      "Enterprises are shifting from experimenting with chatbots to deploying task-completing AI agents in support, finance and operations, with measurable productivity gains reported.",
    category: "AI",
    source: "Tech desk",
    minutesAgo: 150,
    tag: "Agents",
  },
  {
    title: "Should gold be part of your portfolio? How to think about it",
    summary:
      "Gold often holds its value when currencies wobble or markets turn uncertain, which is why advisors suggest a small allocation for diversification rather than trying to time the metal. Here's how to weigh it up.",
    category: "Finance",
    source: "Commodities",
    minutesAgo: 190,
    tag: "Commodities",
  },
  {
    title: "Open-source AI tools narrow the gap with paid options",
    summary:
      "The latest open models bring capable, free alternatives for writing, coding and image tasks, a meaningful shift for creators and small businesses watching their budgets.",
    category: "AI",
    source: "Tech desk",
    minutesAgo: 240,
    tag: "Open source",
  },
];

import type { CoverVariant, CoverPalette } from "@/components/CoverArt";

export type Post = {
  slug: string;
  title: string;
  metaTitle?: string;
  excerpt: string;
  category: string;
  readMinutes: number;
  date: string;
  // Last real content change. Drives dateModified and the visible byline date.
  updated?: string;
  keywords: string[];
  art: { variant: CoverVariant; palette: CoverPalette };
  // Newer posts store their body as markdown (rendered by ArticleMarkdown).
  // Older posts use the hand-written JSX in the blog [slug] `bodies` record.
  bodyMarkdown?: string;
  faq?: { q: string; a: string }[];
  // Optional "Key Takeaways" bullets shown in a callout at the top of the
  // article. When omitted, the callout is not rendered.
  keyTakeaways?: string[];
};

const ALL_POSTS: Post[] = [
  {
    slug: "nps-vatsalya-scheme-guide",
    title: "NPS Vatsalya: Rules, Withdrawal Limits and Tax for Parents",
    metaTitle: "NPS Vatsalya Scheme 2026: Rules, Withdrawal and Tax",
    excerpt:
      "NPS Vatsalya is a pension account for a child under 18. It opens with ₹250, allows 25% partial withdrawal after 3 years, and can be closed after age 18.",
    category: "Retirement",
    readMinutes: 3,
    date: "Oct 25, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "NPS Vatsalya",
      "NPS Vatsalya scheme",
      "NPS Vatsalya account opening",
      "NPS Vatsalya contribution",
      "NPS Vatsalya returns",
      "NPS for child India",
      "pension scheme for minors",
    ],
    art: { variant: "piggy", palette: "forest" },
    bodyMarkdown: `NPS Vatsalya is a National Pension System account that a parent or guardian opens for a child under 18. It needs ₹250 to open and ₹250 a year, with no upper limit. Up to 25% of the money you put in can be taken out after three years for education, serious illness or disability. After 18, the child can continue, switch to regular NPS or exit.

The rules below follow the [NPS Trust FAQ on NPS Vatsalya](https://npstrust.org.in/sites/default/files/inline-files/FAQs_NPS_Vatsalya_updated_16_06_2026.pdf) dated 16 June 2026.

## Who can open an NPS Vatsalya account

Any Indian citizen below 18 can have an NPS Vatsalya account, including children who are NRIs or OCIs. The account is in the child's name and the guardian runs it. Each child can have only one account. You need the child's proof of date of birth and the guardian's KYC documents. Accounts are opened through the eNPS website, banks, post offices and other points of presence.

| Rule | NPS Vatsalya |
| --- | --- |
| Age at opening | Below 18 |
| Minimum to open | ₹250 |
| Minimum each year | ₹250 |
| Maximum | No limit |
| Accounts per child | One |
| Partial withdrawal | After 3 years, up to 25% of contributions |

## Where NPS Vatsalya money is invested

NPS Vatsalya money goes into the pension fund you choose, which invests in shares, government securities, corporate debt and money market instruments. The equity share can go up to 75% in the standard pattern, and a fund may offer an allocation with up to 100% equity. Returns are linked to the market and are not guaranteed, unlike [Sukanya Samriddhi Yojana](/blog/sukanya-samriddhi-yojana-guide) or PPF.

As an illustration only, ₹1,000 a month for 18 years adds up to ₹2.16 lakh of deposits. At an assumed 8% a year it would grow to about ₹4.83 lakh, and at 10% to about ₹6.06 lakh. You can test other amounts on the [SIP calculator](/calculators/sip).

## NPS Vatsalya withdrawal rules before 18

Partial withdrawal is allowed after three years, for the child's education, a specified illness or a disability of more than 75%. The limit is 25% of the contributions made, not counting returns. It can be used twice before the child turns 18, and twice more between 18 and 21.

If ₹1,20,000 has been contributed and the account is worth ₹1,60,000, the most you can take is 25% of ₹1,20,000, which is ₹30,000.

## What happens when the child turns 18

After fresh KYC in their own name, the child has until age 21 to pick one of three options:

- **Continue** the NPS Vatsalya account until 21.
- **Move to regular NPS**, usually the All Citizen model, and keep saving for retirement.
- **Exit.** Up to 80% can be taken as a lump sum and at least 20% buys an annuity. If the total is ₹8 lakh or less, the full amount can be withdrawn.

If no choice is made by 21, the account moves to regular NPS automatically. Our [guide to NPS](/blog/nps-explained) covers how the regular account works.

## NPS Vatsalya tax benefit for parents

A parent's contribution gets the same extra deduction as NPS, up to ₹50,000 a year, but only in the old tax regime. In the new regime there is no deduction for it. The ₹50,000 limit is shared with your own additional NPS contribution. Check which regime suits you with the [income tax calculator](/calculators/income-tax) before counting on this benefit.

## NPS Vatsalya charges

The NPS Trust FAQ lists an onboarding charge of ₹200 at a point of presence, a yearly charge of up to 0.20% of assets there, and a pension fund fee of about 0.04% to 0.12% a year. Small record-keeping charges also apply.

## When NPS Vatsalya is a poor fit

NPS Vatsalya is built for retirement, so most of the money is hard to reach before the child is an adult. If the goal is college fees at 18, look at the 25% limit first and compare it with a plain mutual fund SIP, PPF or, for a daughter, Sukanya Samriddhi. The [child education goal calculator](/calculators/goal-child-education) shows how much you need for that goal.`,
    faq: [
      { q: "What happens if I miss the ₹250 yearly contribution?", a: "Nothing until the child turns 18. The NPS Trust FAQ says a missed year does not freeze or close the account." },
      { q: "Who gets the money if the child dies?", a: "The full balance is paid to the guardian, who is the nominee by default." },
      { q: "Can both parents open an NPS Vatsalya account for the same child?", a: "No. A child can have only one account, run by one guardian, although anyone can give money towards it." },
    ],
    keyTakeaways: [
      "NPS Vatsalya opens with ₹250, needs ₹250 a year and has no upper limit.",
      "Partial withdrawal is limited to 25% of contributions after three years, for education, illness or disability.",
      "After 18 the child can continue till 21, move to regular NPS, or exit with up to 80% as a lump sum.",
    ],
  },
  {
    slug: "gold-loan-guide-india",
    title: "Gold Loan in India: How Much You Can Borrow and What It Costs",
    metaTitle: "Gold Loan in India: LTV Limits, Interest and RBI Rules",
    excerpt:
      "RBI lets lenders give 85% of gold value on loans up to ₹2.5 lakh, 80% up to ₹5 lakh and 75% above that. See how valuation, interest and auctions work.",
    category: "Loans",
    readMinutes: 3,
    date: "Oct 25, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "gold loan",
      "gold loan interest rate",
      "gold loan per gram",
      "gold loan eligibility",
      "gold loan vs personal loan",
      "gold loan India 2026",
      "how gold loan works",
    ],
    art: { variant: "card", palette: "brass" },
    bodyMarkdown: `A gold loan gives you cash against gold jewellery or coins that the lender keeps until you repay. Under RBI rules in force since 1 April 2026, you can borrow up to 85% of the gold's value for loans up to ₹2.5 lakh, 80% for loans above ₹2.5 lakh and up to ₹5 lakh, and 75% above ₹5 lakh.

The rules here come from the [RBI directions on lending against gold and silver collateral](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12859).

## How much gold loan can you get

The loan-to-value (LTV) limit depends on the total gold loan you have with that lender for personal use.

| Total loan per borrower | Maximum LTV | Loan on gold worth the amount shown |
| --- | --- | --- |
| Up to ₹2.5 lakh | 85% | ₹2,00,000 of gold: up to ₹1,70,000 |
| Above ₹2.5 lakh, up to ₹5 lakh | 80% | ₹4,00,000 of gold: up to ₹3,20,000 |
| Above ₹5 lakh | 75% | ₹8,00,000 of gold: up to ₹6,00,000 |

These are ceilings. A lender can offer less.

If you choose a bullet loan, where you pay everything at the end, the limit applies to the amount due at maturity, not the cash you receive. On gold worth ₹3,00,000 at 85%, the total due can be ₹2,55,000. At 12% simple interest for a year, that means about ₹2,27,679 in hand.

## How lenders value your gold

Only the gold content counts. Making charges, stones and gems are left out. The lender uses the lower of the 30-day average price and the previous day's closing price for that purity, as published by the India Bullion and Jewellers Association or a commodity exchange regulated by SEBI. You can check the current [gold rate today](/gold-rate) for 22K and 18K before you visit.

A borrower can pledge up to 1 kg of gold ornaments and up to 50 grams of gold coins. Gold bars and gold ETFs are not accepted as security.

## Documents and eligibility for a gold loan

Lenders ask for proof of identity and address, such as Aadhaar, and your PAN. You also sign a declaration that the gold is yours. Income proof is usually needed only for larger loans. You should be present when the gold is tested, and get a certificate showing its weight, purity and value.

## Gold loan repayment options

- **Bullet repayment:** interest and principal are paid together at the end. The term for a personal-use bullet loan is capped at 12 months.
- **Interest only:** you pay interest every month and the principal at the end.
- **EMI:** you repay both each month, so total interest is lower. The [EMI calculator](/calculators/emi) shows the monthly amount.

On ₹2,00,000 at 12% a year, interest is ₹2,000 a month if you pay only interest. Over 12 months that is ₹24,000.

## What a gold loan costs

Interest rates differ widely between banks and gold-loan companies, and they change often. Ask for the annual percentage rate (APR) in the Key Facts Statement, which includes processing and valuation charges. Compare that one number rather than the monthly rate in an advertisement. Also ask about the penal charge for late payment.

## What happens if you cannot repay

If you miss repayment, the lender can auction the gold after giving you notice. The reserve price must be at least 90% of the current value, and can drop to 85% only after two failed auctions. Any amount left after clearing your dues must be returned to you.

Once you repay in full, the lender must return your gold on the same day or within seven working days. If the delay is the lender's fault, it owes you ₹5,000 for each day of delay.

## Gold loan or personal loan

A gold loan suits someone who owns gold and is sure of repaying within months. A personal loan needs no security but depends more on your income and credit score. Missing payments hurts your [credit score](/blog/how-to-improve-credit-score) in both cases, but only a gold loan can cost you the jewellery. For the unsecured route, compare a [personal loan with a credit card](/blog/personal-loan-vs-credit-card).`,
    faq: [
      { q: "Does a gold loan need a credit score?", a: "Lenders may check it, but loans up to ₹2.5 lakh do not need the detailed credit assessment that RBI requires above that amount." },
      { q: "Can I take a gold loan to buy gold?", a: "No. RBI does not allow lenders to finance the purchase of gold in any form, including jewellery, coins and gold ETFs." },
    ],
    keyTakeaways: [
      "The loan-to-value limit is 85% up to ₹2.5 lakh, 80% up to ₹5 lakh and 75% above that.",
      "Only gold content is valued. Stones and making charges are not counted.",
      "Lenders must return the gold within seven working days of full repayment or pay ₹5,000 a day.",
    ],
  },
  {
    slug: "hra-exemption-calculator-india",
    title: "HRA Metro Cities List: Which 8 Cities Get the 50% Limit",
    metaTitle: "HRA Metro Cities List FY 2026-27: 8 Cities With 50% Limit",
    excerpt: "From FY 2026-27 eight cities get the 50% HRA limit: Delhi, Mumbai, Kolkata, Chennai, Bengaluru, Hyderabad, Pune and Ahmedabad. All others stay at 40%.",
    category: "Tax",
    readMinutes: 3,
    keyTakeaways: [
      "Delhi, Mumbai, Kolkata, Chennai, Bengaluru, Hyderabad, Pune and Ahmedabad have the 50% HRA limit from FY 2026-27.",
      "The city of your rented home counts, not the city of your office.",
      "The new tax regime gives no HRA exemption in any city.",
    ],
    date: "Oct 22, 2026",
    updated: "Dec 24, 2026",
    keywords: ["hra metro cities list", "50% hra cities", "hra metro or non metro", "bangalore metro for hra", "hra exemption fy 2026-27", "hra 40% or 50%"],
    art: { variant: "chart", palette: "forest" },
    bodyMarkdown: `Eight cities count for the 50% HRA limit from FY 2026-27: Delhi, Mumbai, Kolkata, Chennai, Bengaluru, Hyderabad, Pune and Ahmedabad. Everywhere else the limit is 40% of salary. The last four were added by the Income-tax Rules, 2026, so for FY 2025-26 and earlier they still use 40%. HRA exemption is available only in the old tax regime.

## HRA cities: 50% or 40%

| City where you live on rent | FY 2025-26 | FY 2026-27 |
| --- | --- | --- |
| Delhi, Mumbai, Kolkata, Chennai | 50% | 50% |
| Bengaluru, Hyderabad, Pune, Ahmedabad | 40% | 50% |
| Any other city or town | 40% | 40% |

What matters is where the rented home is, not where your office is. Noida, Gurugram, Ghaziabad and Faridabad are outside Delhi, so they use 40%. Navi Mumbai and Thane are also separate cities from Mumbai. If your address is on a boundary, ask your payroll team which city it uses.

## How the 50% limit changes your exemption

The HRA exemption is the lowest of three amounts:

1. The HRA you received.
2. Rent paid minus 10% of salary.
3. 50% of salary in the eight cities, or 40% elsewhere.

Salary here means basic pay plus dearness allowance that counts for retirement benefits.

Take a Bengaluru employee with a basic salary of ₹50,000 a month, HRA of ₹25,000 and rent of ₹30,000.

| Yearly amount | FY 2025-26 (40%) | FY 2026-27 (50%) |
| --- | --- | --- |
| HRA received | ₹3,00,000 | ₹3,00,000 |
| Rent minus 10% of salary | ₹3,00,000 | ₹3,00,000 |
| City limit | ₹2,40,000 | ₹3,00,000 |
| **Exempt HRA** | **₹2,40,000** | **₹3,00,000** |

The extra ₹60,000 of exemption saves ₹18,720 a year at the 30% rate with 4% cess. Put your own figures into the [HRA calculator](/calculators/hra).

## When the city limit makes no difference

The city limit helps only when it is the lowest of the three amounts. If the same person pays ₹22,000 a month, rent minus 10% of salary is ₹2,04,000. That is already below both city limits, so the exemption stays at ₹2,04,000 in either year. Our guide to the [HRA exemption formula](/blog/hra-exemption-calculation) has more worked examples.

## What to give your employer for FY 2026-27

Form 124 replaces Form 12BB for declaring rent to your employer. It asks for the rent, the landlord's name and address, and your relationship with the landlord. The landlord's PAN is needed when rent is more than ₹1 lakh a year. The [steps to claim HRA](/blog/how-to-claim-hra-exemption) cover receipts and rent paid to parents.

## Check the tax regime first

The new tax regime is the default and gives no HRA exemption, whatever your city. A large HRA claim can still make the old regime cheaper. Compare both with the [old vs new regime guide](/blog/old-vs-new-tax-regime-comparison) before you submit proofs.`,
    faq: [
      { q: "I moved from Pune to Nashik during the year. Which limit applies?", a: "Work it out month by month: 50% for the months you rented in Pune and 40% for the months in Nashik." },
      { q: "Which limit should I use in a return for FY 2025-26?", a: "Use the old list. Only Delhi, Mumbai, Kolkata and Chennai get 50% for FY 2025-26, including in a revised return. A belated return cannot use the old regime, so it cannot claim HRA at all." },
    ],
  },
  {
    slug: "chatgpt-vs-deepseek-india",
    title: "ChatGPT vs DeepSeek for Indian Users: Price, Privacy, Use",
    metaTitle: "ChatGPT vs DeepSeek: Price, Privacy and Uses in India",
    excerpt:
      "DeepSeek's chat app is free. ChatGPT has a free plan and paid plans from ₹399 a month. Compare features, data storage, coding and when to pick each one.",
    category: "AI Tools",
    readMinutes: 3,
    keyTakeaways: [
      "DeepSeek's chat app is free. ChatGPT has a free plan and paid plans from ₹399 a month.",
      "DeepSeek stores personal data in China, as its own policy says.",
      "Test both on your own work, because results change with each update.",
    ],
    faq: [
      { q: "Can I use DeepSeek without sending data to China?", a: "Yes, if you run one of its open models on your own computer or use it through another provider whose data terms you accept. The official app and website send data to DeepSeek." },
      { q: "Is ChatGPT Go worth ₹399 for a student?", a: "Only if you often hit the free limits on uploads, images or voice. Use the free plan for two weeks first and note when it stops you." },
    ],
    date: "Aug 3, 2026",
    updated: "Dec 24, 2026",
    keywords: ["chatgpt vs deepseek", "deepseek vs chatgpt", "best ai for india", "deepseek india", "chatgpt india price", "deepseek hindi"],
    art: { variant: "nodes", palette: "deep" },
    bodyMarkdown: `Choose ChatGPT if you want voice, images, file work and one app for most tasks. Choose DeepSeek if you want a free chat tool for coding, maths and reasoning and are comfortable with your data being stored in China. ChatGPT has a free plan and paid plans from ₹399 a month in India. DeepSeek's chat app has no paid plan.

## ChatGPT vs DeepSeek compared

| Point | ChatGPT | DeepSeek |
| --- | --- | --- |
| Company | OpenAI, United States | DeepSeek, China |
| Free use | Yes, with limits on uploads, images and voice | Yes |
| Paid plans in India | Go ₹399, Plus ₹1,999, Pro from ₹10,699 a month | None for the chat app |
| Image creation | Yes | Not the main use |
| Voice chat | Yes | Limited |
| Open models you can run yourself | A few | Yes, a main feature |
| Data stored in | Depends on plan and region | China, as its policy says |

ChatGPT prices are from its [pricing page](https://chatgpt.com/pricing/), checked on 24 December 2026. The page also says the Go plan may include ads.

## Privacy: the biggest difference

DeepSeek's [privacy policy](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html), updated on 10 February 2026, says it collects, processes and stores personal data in China and uses it to train its models. You can opt out of training by request. ChatGPT also uses chats from personal plans to improve its models unless you turn that off in the settings.

In early 2025, India's finance ministry told its staff not to use AI tools such as ChatGPT and DeepSeek on office devices. Follow your own employer's rule. With either tool, do not paste client files, ID numbers or bank details.

## Which is better for each task

| Task | A sensible first choice |
| --- | --- |
| Coding and maths steps | Try both on the same problem |
| Work with images or voice | ChatGPT |
| Hindi and other Indian languages | Test with your own text; quality varies by language |
| Running a model on your own computer | DeepSeek's open models |
| Work documents | The tool your company has approved |
| Questions on Indian law or tax | Neither without checking the source |

## Test them yourself in 10 minutes

We have not run a scored test, and results change with each model update. Use your own work:

1. Pick three real tasks, such as an email, a sum and a summary.
2. Give both tools the same prompt.
3. Check facts, the number of corrections you need and the time taken.
4. Repeat in the Indian language you use most.

## Questions both can get wrong

Both can give old tax slabs or invent a section number. If you ask about money, give the current figures and check the result on a calculator, such as the [income tax calculator](/calculators/income-tax). See [how to use AI for personal finance](/blog/best-ai-tools-for-personal-finance).

For other free choices, read [free ChatGPT alternatives](/blog/chatgpt-alternatives-free-2026) or browse the [AI tools directory](/ai-tools).`,
  },
  {
    slug: "ai-prompt-engineering-guide",
    title: "How to Write AI Prompts: 4 Rules and 50 Examples to Copy",
    metaTitle: "AI Prompt Guide: 4 Rules and 50 Prompts to Copy",
    excerpt:
      "A good AI prompt states the task, context, limits and output format. Learn the four rules, then copy 50 prompts for work, study, money and daily life.",
    category: "AI Tools",
    readMinutes: 10,
    keyTakeaways: [
      "State the task, the background, the limits and the format.",
      "Paste the facts the tool needs instead of letting it guess.",
      "Check every number, rate and link before you use the answer.",
    ],
    faq: [
      { q: "Does a longer prompt give a better answer?", a: "Not by itself. Useful details help and extra words do not. If the answer misses the point, add the missing fact rather than more instructions." },
      { q: "Do the same prompts work in ChatGPT, Claude and Gemini?", a: "Yes. They are plain instructions, so any general assistant can follow them. The style and length of the answers will differ." },
      { q: "Should I give the AI a role, such as 'you are an expert'?", a: "It can set the tone and level of detail. It does not make the facts more accurate, so background and limits matter more." },
    ],
    date: "Aug 3, 2026",
    updated: "Dec 24, 2026",
    keywords: ["ai prompt engineering", "best chatgpt prompts", "how to write ai prompts", "prompt engineering guide", "chatgpt prompts for work", "ai prompts for productivity"],
    art: { variant: "spark", palette: "brass" },
    bodyMarkdown: `A good AI prompt tells the tool four things: the task, the background, the limits and the format you want back. "Write about PPF" gives a general answer. "Explain PPF to a first-time saver in 150 words, with one example of ₹5,000 a month" gives one you can use. The 50 prompts below follow this pattern.

## The 4 rules of a good prompt

1. **State the task and the reader.** Say what you want and who it is for.
2. **Give the background.** Paste the text, numbers or rules the tool needs. It cannot guess them.
3. **Set limits.** Word count, tone, what to leave out, and what to do when unsure.
4. **Show the format.** Ask for a table, steps or an example you paste in.

Then improve the answer with short follow-ups: "Shorter." "Use simpler words." "Which parts are you unsure about?"

## Weak prompt vs better prompt

| Weak | Better |
| --- | --- |
| "Write an email to my boss" | "Write a 70-word email asking my manager for leave on 12 and 13 January. Say that Priya will cover my calls." |
| "Is this loan good?" | "List every fee in this loan offer and the total I would repay. Quote the line for each." |
| "Summarise this" | "Summarise this in five points for someone who has not read it. Keep all dates and amounts." |

## 50 prompts by task

Replace the words in square brackets with your own.

### Writing and communication

1. 'You are a professional email writer. Draft a polite follow-up email to a client who has not responded in 7 days. The original email was about a project proposal. Keep it under 100 words. Do not sound desperate.'

2. 'Summarise this article in exactly 3 bullet points. Each bullet point must be under 30 words. Focus on actionable takeaways, not background.' [Paste article]

3. 'Rewrite this paragraph in a more professional tone. Remove filler words. Keep the meaning but make it sound like a business memo.' [Paste text]

4. 'You are a LinkedIn ghostwriter. Write a 5-line LinkedIn post about [topic]. Start with a hook. End with a question to drive comments. No hashtags.'

5. 'Proofread this text. Fix grammar, spelling, and punctuation. List the changes you made at the end. Do not change the meaning or style.' [Paste text]

### Coding and development

6. 'You are a senior Python developer. Write a Python function that [describe task]. Include error handling, type hints, and a docstring with an example. Explain each major section with inline comments.'

7. 'Debug this code. It is supposed to [describe intended behaviour], but instead it [describe actual behaviour]. Explain the bug before showing the fix.' [Paste code]

8. 'Write unit tests for this function using pytest. Cover edge cases: empty input, maximum values, and typical usage. Include test descriptions.' [Paste function]

9. 'Explain this code to a junior developer who has 3 months of Python experience. Walk through line by line. Do not assume prior knowledge of [specific library].' [Paste code]

10. 'Convert this JavaScript function to Python. Maintain the exact behaviour. Add type hints. Explain any differences between the two implementations.' [Paste code]

### Research and learning

11. 'Explain [concept] to me as if I am 15 years old. Use an analogy from everyday life. Keep it under 300 words.'

12. 'I am researching [topic]. Give me the 3 most important things to understand, the biggest areas of disagreement among experts, and 5 specific questions I should investigate next.'

13. 'Compare [A] and [B]. Create a table with 5 dimensions. For each dimension, state which is better and in exactly one sentence, why.'

14. 'I read [book/paper]. Give me a 5-point summary, the strongest argument, the weakest argument, and one thing the author probably got wrong.'

15. 'What are the 3 most common misconceptions about [topic]? For each one, explain why it is wrong and what the correct understanding is. Cite sources where possible.'

### Personal finance

16. 'Explain concepts and do not recommend products. A 28-year-old earning ₹12 LPA asks: where should my first ₹10,000 of monthly savings go? Explain the priority order (emergency fund, insurance, investments) in plain language. Mention EPF, PPF and index funds.'

17. 'Calculate the future value of a ₹10,000 monthly SIP at 12% for 20 years. Show the formula, the inputs, and the final figure. Then show what happens at 10% and 14% for the same inputs. Present as a table.'

18. 'Explain the new vs old tax regime for FY 2026-27 to someone earning ₹15 lakh with ₹2 lakh in 80C deductions. Which regime saves more? Show the step-by-step calculation. Explicitly note that this is illustrative and they should use a calculator for exact figures.'

19. 'A 30-year-old couple with a 2-year-old daughter wants to plan for her education (estimated ₹50 lakh in 16 years) and their retirement (₹3 crore in 30 years). Break down what they need to invest monthly for each goal at 10% and 12% returns. Show the SIP amounts separately for each goal. Note the assumptions.'

20. 'I have the following monthly expenses: [list]. Help me create a 50/30/20 budget. Categorise each expense as Needs, Wants, or Savings/Investment. Tell me if any category is over or under the target percentage and what to adjust.'

### Job search and career

21. 'You are a resume writer. Improve this resume bullet point to be more outcome-focused. Use only facts I give you, and ask me for numbers that are missing. Do not invent any. Rewrite: [paste bullet].'

22. 'I have an interview for [role] at [company]. Give me 10 likely interview questions, the key points I should cover in each answer, and one question I should ask the interviewer.'

23. 'Write a cover letter for [role] at [company]. The job description is: [paste]. My experience is: [paste]. Keep it under 250 words. Do not use cliches like 'I am a hard worker' or 'I am passionate.' Be specific about what I can do for them.'

24. 'I want to transition from [current role] to [target role]. What skills gaps exist? What is the most efficient way to bridge them: courses, projects, or internal moves? Be specific and practical.'

25. 'Negotiation script: I have an offer for [current salary]. The market range for my role is [range]. The company's initial offer is [amount]. Write exactly what I should say in a salary negotiation call. Keep it professional and data-driven.'

### Business and marketing

26. 'You are a marketing strategist. Write 10 headline variations for a Facebook ad selling [product]. Each headline must be under 40 characters, include a benefit, and avoid clickbait. Label which ones are curiosity-driven, benefit-driven, and urgency-driven.'

27. 'I am launching a [type of business]. Give me a 30-day launch plan with specific tasks for each week. Focus on the first 10 paying customers. Be realistic about what a solo founder can accomplish.'

28. 'Analyse this competitor's homepage and tell me: what is their unique selling proposition, who is their target audience, and what is the ONE thing they do better than anyone else. If you cannot identify a clear USP, say so.' [Paste URL or copy]

29. 'Write a welcome email sequence for new subscribers to a [type of business] newsletter. Email 1: introduction and value proposition. Email 2: best content. Email 3: soft pitch. Keep each under 150 words. Subject lines included.'

30. 'I have these customer complaints: [paste 5-10 complaints]. Identify the top 3 root causes. For each one, suggest a specific fix. Say which complaints support each one.'

### Content creation

31. 'You are a YouTube scriptwriter. Write a 3-minute video script about [topic]. Include: a hook in the first 5 seconds, the main content in 3 clear sections, and a call to action at the end. Mark where B-roll, text overlays, and screen recordings should appear.'

32. 'Generate 5 Instagram caption ideas for a post about [topic]. Each caption should be a different style: educational, story-driven, controversial, relatable, and list-based. Include 3-5 relevant hashtags with each.'

33. 'Turn this blog post into a thread of 8 posts for X. The first tweet must hook. The last tweet must conclude with a question. Each middle tweet should cover one point. No tweet should be longer than 280 characters.' [Paste blog]

34. 'Generate 20 blog post ideas for a personal finance website targeting Indian millennials. For each idea, give the primary keyword, the angle, and the reader question it answers.'

35. 'Write an SEO-optimised meta description (150-160 characters) for a blog post titled '[title].' The post covers: [one-line summary]. Include the primary keyword naturally. Make it compelling enough to click.'

### Data and analysis

36. 'I will paste a table of data below. Identify the 3 most important trends in the data. For each trend, write a one-sentence observation and a one-sentence recommendation. Format as a table.' [Paste data]

37. 'Analyse this dataset for outliers. Define what constitutes an outlier in this context. List the outliers, explain why each might be an outlier, and recommend whether to keep, investigate, or remove it.' [Paste data]

38. 'I have monthly sales data for 24 months. Forecast the next 6 months using a simple method you can explain in plain English. State your assumptions. Show the forecast and say what could make it wrong.'

39. 'Compare these two datasets and find correlations. List the 3 strongest relationships you find. For each one, state whether it is likely causation, correlation, or coincidence, and explain your reasoning.'

40. 'Convert this messy data into a clean CSV format. Identify and fix: missing values, inconsistent date formats, and duplicate entries. Explain each fix you made.' [Paste data]

### Everyday life

41. 'Plan 5 healthy dinner meals for a family of 4 in India. Each meal should cost under ₹300 total, take under 30 minutes to prepare, and use ingredients available at a regular kirana store. Include a grocery list.'

42. 'Create a 4-week workout plan for a beginner who can exercise 3 days a week for 30 minutes at home with no equipment. Include warm-up, main workout, and cool-down for each day. Focus on full-body strength and cardio.'

43. 'I am travelling from Delhi to Manali for 4 days. Create a detailed itinerary: where to stay, what to do each day, where to eat (budget-friendly), and practical tips for first-time visitors. Budget: ₹15,000 per person.'

44. 'Suggest 10 productivity techniques for someone who works from home and struggles with focus. For each technique: what it is, how to implement it today, and who it works best for. Rank by ease of implementation.'

45. 'I need to learn [skill] in 30 days with 1 hour of daily practice. Create a day-by-day learning plan. For each week, state the goal, the resource to use, and the deliverable to produce. Be realistic about what is achievable.'

### Advanced and creative

46. 'You are a critical thinking partner. I will present an argument. Your job is to find the weakest point, present the strongest counter-argument, and ask one question that makes me reconsider my position. Do not agree with me just to be agreeable.'

47. 'Act as a debate opponent. I will take position A on [topic]. Take position B. Argue with facts, not rhetoric. After 3 exchanges, switch sides: argue for position A and I will take position B.'

48. 'I am making a difficult decision between [option A] and [option B]. Help me think through it. Do not tell me what to choose. Instead: list the criteria that should matter, ask me 5 questions I have not considered, and identify the hidden trade-offs.'

49. 'Generate 10 completely original business ideas for the Indian market in 2026. For each one: the problem it solves, the target customer, the simplest version that could be launched in 2 weeks, and the hardest part of making it work. Avoid ideas already covered to death (D2C, edtech, food delivery).'

50. 'Teach me [complex topic] using the Feynman technique: explain it as if I am 12, then identify the gaps in that explanation, then fill those gaps. End with a simple analogy and a test question to check my understanding.'

## How to check an AI answer

- **Numbers:** redo the sum on a calculator. For money, use the [SIP](/calculators/sip), [EMI](/calculators/emi) or [income tax](/calculators/income-tax) calculator.
- **Facts:** ask for the source and open it. A link in an answer can be wrong or made up.
- **Rules and rates:** ask "As of what date?" An AI tool may be using old information.
- **Your own work:** read it aloud and change anything you would not say.

Never paste passwords, OTPs, full ID numbers or a client's private files.

For money prompts by topic, open the [finance prompts library](/finance-prompts). To pick a tool, see the [AI tools directory](/ai-tools) or [best AI for writing](/blog/best-ai-for-writing).`,
  },
  {
    slug: "best-ai-for-students-india",
    title: "Best AI Tools for Students in India, by Study Task",
    metaTitle: "Best AI Tools for Students in India, by Study Task",
    excerpt:
      "Pick an AI study tool by task: NotebookLM for your own notes, a chat assistant for doubts, Perplexity for sources. See free options and honest-use rules.",
    category: "AI Tools",
    readMinutes: 3,
    keyTakeaways: [
      "Use NotebookLM for your own notes and a chat assistant for doubts.",
      "Solve first, then ask AI to find your mistake.",
      "Follow your college's rule on AI in assignments.",
    ],
    faq: [
      { q: "Can I use AI in an exam?", a: "No, unless the exam rules say so. In most Indian exams, phones and online tools are banned and using them can cancel your result." },
      { q: "Can AI solve a handwritten question from a photo?", a: "Many assistants can read a clear photo. Check that it copied the numbers and signs correctly before trusting the answer." },
    ],
    date: "Aug 3, 2026",
    updated: "Dec 24, 2026",
    keywords: ["best ai tools for students", "ai for students india", "free ai study tools", "ai for exam preparation", "ai note taking tools", "chatgpt for students"],
    art: { variant: "spark", palette: "berry" },
    bodyMarkdown: `The best AI tool for a student depends on the task. Use NotebookLM to ask questions from your own notes, a chat assistant such as ChatGPT, Gemini or Claude to clear doubts, and Perplexity to find sources. All have free plans. Use them to test yourself and explain mistakes. Copying answers will not help you in the exam hall.

## AI study tools by task

| Task | Tool to try | Free plan | Watch out for |
| --- | --- | --- | --- |
| Ask questions from your notes and PDFs | Google NotebookLM | Yes | It knows only what you upload |
| Clear a doubt step by step | ChatGPT, Gemini or Claude | Yes, with limits | Wrong steps that sound right |
| Find papers and articles | Perplexity, Google Scholar | Yes | Open each source yourself |
| Exact maths | Wolfram Alpha | Yes, basic answers | Steps may need a paid plan |
| Flashcards | Quizlet, Anki | Yes | Check cards made by AI |
| Fix grammar | Grammarly | Yes, basic checks | It can change your meaning |
| Slides and posters | Canva | Yes | Too much decoration |

Student offers change often. Check the tool's own page, and ask whether your college already gives you access.

## How to use AI for exam preparation

**For JEE and NEET:** solve the problem first. Then paste your steps and ask, "Where is my first mistake? Do not solve the rest." Compare with NCERT or your coaching material.

**For UPSC and state exams:** ask for the points for and against a topic, then confirm each fact in a standard book or an official site. AI can be wrong on dates and recent schemes.

**For board exams:** upload a chapter to NotebookLM and ask for 10 short questions with page numbers. Answer without looking, then check.

## Prompts for study

- "Explain [topic] in simple English with one example from daily life in India. Then ask me two questions."
- "I will explain [topic]. Tell me what I got wrong or left out."
- "Make a seven-day revision plan for these chapters. I have two hours a day."
- "Explain this in Hindi, but keep the technical words in English."

You can find more in the [AI prompt guide](/blog/ai-prompt-engineering-guide).

## Honest use in assignments

Read your college's rule first. Many allow AI for ideas and grammar but not for writing the answer. If you used it, say so in the way your teacher asks. AI detectors make mistakes, so keep your drafts and notes to show how you worked.

Do not cite an AI answer as a source. Find the paper or book it came from.

## Privacy for students

Do not upload Aadhaar, mark sheets with your roll number, or a friend's work. Turn off the setting that uses your chats for training if the tool has one. Younger students should check the age limit and use tools with a parent.

## AI for college costs and jobs

AI can also explain a loan letter, but check the sums. Use the [education loan EMI calculator](/calculators/education-loan-emi) and read the [education loan guide](/blog/education-loan-india-guide). When you start applying, see [AI for resumes](/blog/best-ai-for-resume) and make one free on the [resume builder](/resume-builder).`,
  },
  {
    slug: "ai-video-generators-2026",
    title: "AI Video Generators: Free Limits, Prices and Uses",
    metaTitle: "Best AI Video Generators: Free Limits and Prices",
    excerpt:
      "OpenAI closed Sora in 2026. Compare Google Flow, Runway, Kling, Pika and Canva by free credits, price and use, and see what a short clip really costs.",
    category: "AI Tools",
    readMinutes: 3,
    keyTakeaways: [
      "OpenAI closed the Sora app on 26 April 2026.",
      "Google Flow gives 50 free credits a day. Runway gives 125 once.",
      "Compare tools by cost per usable second, not by plan price.",
    ],
    faq: [
      { q: "Do I need a powerful computer?", a: "No. These tools run in the browser on the company's servers. You need a stable internet connection." },
      { q: "Can AI video tools make a voice in Hindi?", a: "Some can create speech, but quality in Indian languages varies. Test a short line first. You can also add your own recorded voice in an editor." },
    ],
    date: "Aug 3, 2026",
    updated: "Dec 24, 2026",
    keywords: ["ai video generator", "best ai video tools", "runway ai", "openai sora", "text to video ai", "ai video creation"],
    art: { variant: "nodes", palette: "deep" },
    bodyMarkdown: `For a free start, Google Flow gives 50 credits a day, which can make a few short clips. Runway gives 125 credits once and is made for people who want more control. Kling and Pika also have free allowances, and Canva suits social posts. OpenAI's Sora is no longer an option: the app closed on 26 April 2026 and OpenAI set 24 September 2026 as the end of its API.

## AI video generators compared

| Tool | Free allowance | Paid plans from | Suits |
| --- | --- | --- | --- |
| Google Flow (Veo) | 50 credits a day | Google AI plans | Short realistic clips |
| Runway | 125 credits, once | US$15 a month | Editing and camera control |
| Kling | Yes; check the current limit | Varies | Movement of people and objects |
| Pika | Yes; check the current limit | Varies | Quick effects and social clips |
| Canva | Limited | Canva paid plan | Posts, ads and slides with text |
| Sora | Closed | Closed | Not available |

Sources: [Google Flow help](https://support.google.com/flow/answer/16526234), [Runway pricing](https://runway.com/pricing) and [OpenAI's notice on Sora](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation), checked on 24 December 2026. Google says free users may be unable to make videos at busy hours, about 7:30 pm to 10:30 pm in India.

If you are choosing between Kling and MiniMax's model, this [Hailuo AI review](https://www.flowjam.com/blog/hailuo-ai-review-2026) covers the second one.

## What a clip really costs

Prices are in credits, so work out the cost per usable second.

Example: Runway's Standard plan is US$15 for 625 credits a month. If a model uses 12 credits a second, 625 credits make about 52 seconds. If you keep one clip out of three, that is about 17 usable seconds for US$15. Check the credits per second of the model you choose, as each one differs.

In Google Flow, a short 720p clip on Veo 3.1 Lite costs 10 credits, so 50 daily credits make up to five.

## Which one to pick

| You want | Start with |
| --- | --- |
| To try AI video free | Google Flow |
| Control over camera and edits | Runway |
| Social posts with text and logo | Canva |
| To animate a product photo | Test the same photo in two tools |
| A long video | A normal editor, using AI clips for single shots |

## How to write a video prompt

Name the subject, action, place, camera and light. For example: "Steam rises from a cup of tea on a wooden table, morning light from the left, slow push in, no people, no text." One action per clip works better than a story. Add text later in an editor, because AI often spells it wrong.

## Rights and labels

- Read the plan's terms on commercial use and watermarks before client work. Free and paid plans can differ.
- Do not copy a real person's face or voice without consent.
- YouTube asks you to label realistic altered or synthetic video. India's IT rules also require labels on AI-made video that looks real.
- YouTube does not pay for mass-produced or repetitive videos. See [how YouTube pays in India](/blog/youtube-channel-earn-money-india).

Browse other tools in the [AI tools directory](/ai-tools), or read [how to make money with AI](/blog/how-to-make-money-with-ai).`,
  },
  {
    slug: "ai-for-small-business-india",
    title: "AI for Small Business in India: 7 Jobs to Start With",
    metaTitle: "AI for Small Business in India: 7 Jobs to Start With",
    excerpt:
      "Start with jobs that repeat every week: replies, posts, invoices and reports. See what AI can do, what it costs, how to test it for 2 weeks and the risks.",
    category: "AI Tools",
    readMinutes: 3,
    keyTakeaways: [
      "Start with one task that repeats every week.",
      "Test it free for two weeks and measure the time saved.",
      "Keep a person in charge of prices, tax and refunds.",
    ],
    faq: [
      { q: "Do I need a website to use AI in my business?", a: "No. A phone is enough for replies, captions and reports. A website helps customers find you but is a separate decision." },
      { q: "Can AI replace my accountant?", a: "No. It can prepare questions and sort bills. Your accountant or CA is still needed for returns, notices and audits." },
    ],
    date: "Aug 3, 2026",
    updated: "Dec 24, 2026",
    keywords: ["ai for small business india", "ai tools for business", "ai accounting india", "ai customer support", "small business ai tools", "ai for shop owners"],
    art: { variant: "coins", palette: "brass" },
    bodyMarkdown: `A small business should start with AI on one job that repeats every week, such as replying to common questions, writing product text or summing up sales. A free chat assistant is enough to test this. Measure the time saved for two weeks before you pay for anything. Keep a person in charge of prices, tax, refunds and anything that goes to a customer.

## Seven jobs AI can help with

| Job | What AI does | A person must check |
| --- | --- | --- |
| Customer replies | Drafts answers to common questions | Price, stock and promises |
| Product descriptions | Writes text from your details | Size, material and claims |
| Social posts | Gives captions and ideas | Offers and dates |
| Reviews | Groups complaints by cause | What to change |
| Sales reports | Finds trends in a sheet | Totals against your books |
| Payment reminders | Writes polite messages | Amount and invoice number |
| Hiring | Drafts a job post | Fairness and pay |

## Example: is it worth paying for?

A shop owner spends 40 minutes a day on repeat questions. With saved replies written by AI, this falls to 15 minutes. That is 25 minutes a day, or about 11 hours over 26 working days. If an hour of the owner's time is worth ₹200, the gain is about ₹2,200 a month. A tool that costs ₹1,500 leaves only ₹700, so test the free way first.

## How to start in two weeks

1. Write down every task you did for three days.
2. Pick one that repeats, takes time and does little harm if wrong.
3. Write a prompt with your shop's facts: timings, delivery area, return rule.
4. Use it for two weeks and note the time and mistakes.
5. Keep, change or drop it. Then try the next job.

A prompt to copy: "You answer customers of a [type] shop in [city]. Use only these facts: [paste]. If the answer is not here, say that the owner will call back. Reply in under 40 words in the customer's language."

## WhatsApp, accounts and GST

**WhatsApp:** the free WhatsApp Business app has quick replies and away messages. Automatic replies through the Business Platform are a paid service, so check the message charges.

**Accounts:** use proper accounting software for books and GST returns. AI can explain a notice or an entry, but do not let it choose the GST rate. The main rates are now 5%, 18% and 40%. Check a bill on the [GST calculator](/calculators/gst), and see [how GST registration works](/blog/gst-registration-process-india).

**Invoices:** the [free invoice generator](/tools/invoice-generator) makes a bill without any AI.

## Risks to manage

- **Customer data.** Remove names and phone numbers before pasting. The Digital Personal Data Protection Act places duties on businesses that handle personal data.
- **Wrong promises.** A wrong price in a chat can cost you a customer. Approve replies before they go out.
- **Copyright.** Do not ask for a logo "like" a known brand.
- **Lock-in.** Keep your customer list and product data in your own files.

For writing jobs, compare tools in [best AI for writing](/blog/best-ai-for-writing). For sheets, see [best AI for Excel](/blog/best-ai-for-excel). More options are in the [AI tools directory](/ai-tools).`,
  },
  {
    slug: "what-is-generative-ai",
    title: "What is Generative AI? A Simple Guide with Real Examples (2026)",
    excerpt:
      "ChatGPT, Midjourney, Sora - they all use generative AI. But what does that actually mean? A plain-English explanation of how generative AI works, what it can and cannot do, and what it means for your job.",
    category: "AI Tools",
    readMinutes: 8,
    date: "Aug 3, 2026",
    keywords: ["what is generative ai", "generative ai explained", "how ai generates text", "ai for beginners", "generative ai examples", "how does chatgpt work"],
    art: { variant: "spark", palette: "deep" },
    bodyMarkdown: "You have heard the term a thousand times. Generative AI. It powers ChatGPT, creates images in Midjourney, and generates video in Sora. But what does 'generative' actually mean, and how does it work under the hood? This guide explains it in plain English, no computer science degree required.\n\n## What 'generative' means\n\nTraditional AI was 'discriminative'; it classified things. Show it a photo, it tells you whether it is a cat or a dog. Show it an email, it tells you whether it is spam or not. The AI's job was to recognise patterns and put things into categories.\n\nGenerative AI does the opposite. Instead of classifying existing content, it creates new content. Give it a text prompt, 'a cat wearing a tiny space helmet', and it generates an image of exactly that. Give it a question, 'explain black holes simply', and it generates an answer. The AI is not retrieving a pre-written answer. It is creating one, word by word, from scratch.\n\n## How it works - the one paragraph version\n\nGenerative AI models are trained on enormous datasets: billions of web pages, books, images, and videos. During training, the model learns statistical patterns: which words tend to follow which words, what a face looks like, how light falls on a surface. When you give it a prompt, it does not 'understand' your request in a human sense. It predicts the most likely next word (or pixel), given your prompt and what it learned from its training data.\n\nFor text: given 'The capital of France is ____,' the model predicts 'Paris' because it saw that pattern millions of times in training.\n\nFor images: given 'a sunset over mountains,' the model generates pixels that match the statistical pattern of 'sunset' and 'mountains' from its training images.\n\nThis is why AI can 'hallucinate', when the statistical pattern suggests a word that is plausible but factually wrong. The model is not lying. It is predicting, and sometimes the highest-probability prediction is incorrect.\n\n## Types of generative AI\n\n### Text generation (ChatGPT, Claude, Gemini, DeepSeek)\nLarge Language Models (LLMs) trained on text. They predict the next token (roughly a word or part of a word) based on the preceding text. They can write essays, answer questions, summarise documents, translate languages, and write code.\n\n### Image generation (Midjourney, DALL-E, Stable Diffusion)\nTrained on billions of images with text descriptions. Given a text prompt, they generate an image by starting with random noise and gradually refining it to match the description. The technical process is called 'diffusion'; it is the visual equivalent of starting with TV static and slowly shaping it into an image.\n\n### Video generation (Runway, Sora, Pika)\nAn extension of image generation applied across time. The model generates not one image but a sequence of images (frames) that are consistent with each other. The challenge is maintaining object permanence: a character's face should look the same in frame 30 as it did in frame 1. This is harder than it sounds.\n\n### Audio and voice generation (ElevenLabs, Suno)\nGenerates realistic speech from text, clones voices, and composes music. You can type a sentence and hear it spoken in a voice that sounds indistinguishable from a real human.\n\n### Code generation (GitHub Copilot, Cursor, Claude)\nSpecialised LLMs trained on code repositories. They can write functions, debug errors, explain complex code, and translate between programming languages.\n\n## What generative AI can do (today)\n\n- Write a competent first draft of almost any document: email, report, article, contract.\n- Summarise a 50-page document in seconds.\n- Generate product images, social media graphics, and concept art.\n- Translate between dozens of languages with near-professional quality.\n- Write basic to intermediate code in most programming languages.\n- Answer factual questions by synthesising information from its training data.\n- Brainstorm ideas: business names, marketing angles, product features.\n\n## What generative AI cannot do (and may never do)\n\n- **Know what is true.** It predicts likely words, not facts. It can be confidently, convincingly wrong.\n- **Reason from first principles.** It can pattern-match arguments it has seen in training, but it cannot derive genuinely novel insights.\n- **Understand context the way humans do.** It does not know you, your history, your emotional state, or the unspoken dynamics of your situation.\n- **Take responsibility.** If an AI gives you bad advice and you act on it, you bear the consequence, not the AI.\n- **Replace human judgement.** In medicine, law, finance, and any field where a wrong answer has real-world harm, AI can assist but should not be the final authority.\n\n## What this means for you\n\nGenerative AI is a tool, the most powerful information-processing tool since the internet. Like the internet, it will change how we work, learn, and create. Also like the internet, it will not replace humans. It will replace humans who refuse to use it with humans who do.\n\nThe skill that matters most going forward is not 'knowing things'; AI knows more facts than any human ever will. The skill is: knowing what to ask, evaluating the answer critically, and applying judgement to the output.\n\n## Frequently Asked Questions\n\n### Is generative AI the same as AGI?\nNo. AGI (Artificial General Intelligence) is a hypothetical AI that can perform any intellectual task a human can. Generative AI is narrow; it can generate text, images, or code within its training domain, but it cannot plan, set goals, or understand the world. We do not have AGI, and most researchers believe it is years or decades away.\n\n### Does generative AI copy from its training data?\nIt does not copy-paste. It learns statistical patterns and generates new output based on those patterns. However, in rare cases, a model may reproduce training data nearly verbatim; this is called 'memorisation' and is considered a bug rather than intended behaviour.\n\n### Can I trust what generative AI tells me?\nTreat it like a very knowledgeable but occasionally overconfident intern: use it for drafts, ideas, and first passes. Verify anything important against a primary source. For financial, legal, or medical questions, AI output is a starting point, not a final answer.\n\n### Will generative AI take my job?\nIt will change most jobs. Routine writing, basic coding, simple design, and first-line customer support are already being augmented or partially automated. But jobs requiring human judgement, physical presence, genuine creativity, and emotional intelligence are not going anywhere. The safest career move: learn to use AI better than your peers.\n\n## Disclaimer\n\nThis article is for educational purposes. AI is a fast-moving field; capabilities and limitations described here may evolve.",
  },
  {
    slug: "ai-hallucinations-explained",
    title: "AI Hallucinations Explained: Why AI Makes Things Up and How to Spot Fake Information",
    excerpt:
      "AI confidently told someone the Taj Mahal was completed in 1632. It was 1653. It also cited a research paper that does not exist. Here is why AI hallucinates, the 5 types of hallucination, and how to catch them before you share them.",
    category: "AI Tools",
    readMinutes: 8,
    date: "Aug 3, 2026",
    keywords: ["ai hallucinations", "why ai makes things up", "ai fake information", "chatgpt wrong answers", "how to spot ai hallucinations", "ai accuracy"],
    art: { variant: "nodes", palette: "berry" },
    bodyMarkdown: "A lawyer submitted a court filing written by ChatGPT. It cited six previous cases, all of them fabricated. The AI had invented case names, citations, and rulings that sounded perfectly real. The lawyer did not check. The judge was not amused. This is not a hypothetical; it happened in New York in 2023, and it is the most famous example of AI hallucination. But smaller versions of this happen millions of times every day. Here is why AI makes things up, and how to catch it.\n\n## What hallucination actually is\n\nIn AI terms, hallucination means: the model generates content that is factually incorrect, nonsensical, or unfaithful to the provided input, but presents it with the same confidence as correct information.\n\nThe AI is not lying. Lying requires intent, knowing the truth and choosing to say otherwise. The AI has no concept of truth. It is predicting the most statistically likely next word, given its training data and your prompt. Sometimes the most statistically likely word is factually wrong, and the AI says it anyway, with complete confidence.\n\n## The 5 types of AI hallucination\n\n### 1. Factual hallucination\n\nThe AI states a 'fact' that is incorrect. 'The Taj Mahal was completed in 1632.' It was 1653. 'India's population is 1.2 billion.' It crossed 1.4 billion years ago. The numbers are close. They sound right, but they are wrong.\n\n**How to catch it:** Any factual claim (a date, a number, a statistic, a name) should be cross-checked. If the AI does not provide a source, assume it may be wrong until verified.\n\n### 2. Source fabrication\n\nThe AI cites a book, paper, or study that does not exist. 'According to a 2022 McKinsey report on AI productivity...' The report sounds real, the year is plausible, McKinsey does publish such things. But this specific report was invented by the AI.\n\n**How to catch it:** If an AI cites a source, search for that exact source. If the first page of Google results does not find it, it probably does not exist. AI-fabricated sources often have plausible-sounding titles that return zero real search results.\n\n### 3. Arithmetic and logic errors\n\nAI can explain complex mathematical concepts beautifully, and then get the actual calculation wrong. It can produce a logically structured argument where the conclusion does not follow from the premises. The words are right; the reasoning is broken.\n\n**How to catch it:** Run the numbers yourself. Follow the logic step by step. If the AI says 'This proves X,' ask: does the evidence it presented actually support X, or is the conclusion just statistically associated with those kinds of words?\n\n### 4. Over-generalisation\n\nThe AI takes a specific fact and applies it broadly. 'The Indian government's 2026 Budget increased infrastructure spending.' True for certain ministries, not for others. The AI flattens nuance into a generalisation that is partially wrong.\n\n**How to catch it:** Look for qualifying words. If the AI says 'always', 'never', 'all', or 'every', it is probably over-generalising. The real world has exceptions. AI tends to smooth them out.\n\n### 5. Temporal hallucination\n\nThe AI gives information that was true at some point but is no longer current. 'The PPF interest rate is 7.1%.' True for Q1 FY 2026-27. But if you are reading this beyond that quarter, the rate may have changed. The AI does not know what it does not know.\n\n**How to catch it:** Any time-sensitive claim (interest rates, tax slabs, deadlines, prices, product availability) should be verified against a current source. Add 'as of [date]' to your prompt to force the AI to qualify temporal claims.\n\n## Why hallucination happens\n\nHallucination is not a bug; it is a property of how these models work. They are trained to predict the next word, not to verify facts. Three specific reasons:\n\n1. **Training data contains errors.** The internet is full of wrong information. The model learned from it.\n2. **The model has no fact-checking mechanism.** When you ask a human a question, they can pause, think, and say 'I am not sure.' The AI cannot. It must generate the next word, and it will always generate something, even if that something is wrong.\n3. **Confidence and correctness are uncorrelated.** The AI can be 99% confident and 0% correct. The fluency of its output says nothing about its accuracy.\n\n## How to reduce hallucinations in your own use\n\n1. **Ask for sources.** Add to your prompt: 'Cite your sources. If you are unsure about a fact, say so rather than guessing.'\n2. **Constrain the AI.** 'Answer based only on the information I provided below. Do not add external knowledge.' For research tasks, upload the document and ask the AI to work from that document only.\n3. **Use AI for what it is good at.** Drafting, brainstorming, summarising, explaining, tasks where you review and edit the output. Do NOT use AI as a final authority for facts, especially in finance, law, or medicine.\n4. **The two-AI check.** Ask the same factual question to two different AI models (ChatGPT and Claude, for example). If they agree, the answer is more likely (but not guaranteed) to be correct. If they disagree, one or both are wrong.\n\n## Frequently Asked Questions\n\n### Do all AI models hallucinate?\nYes. Every large language model hallucinates: ChatGPT, Claude, Gemini, DeepSeek. The rate varies by model and by topic, but no model is hallucination-free. The best models hallucinate less, not never.\n\n### Can hallucinations be fixed?\nPartially. Techniques like RAG (Retrieval-Augmented Generation), where the AI searches a trusted database before answering, reduce hallucination significantly. But fundamentally, probabilistic text generation will always have some error rate. Zero hallucination would require a fundamentally different approach to AI.\n\n### How often does ChatGPT hallucinate?\nEstimates vary widely, from 3% to 27% depending on the topic and how hallucination is measured. On factual questions in domains well-covered in training data, hallucination rates are low (under 5%). On niche, technical, or very recent topics, hallucination rates are significantly higher.\n\n### Is AI hallucination dangerous?\nIt can be. If you make a financial decision, a legal filing, or a medical choice based on hallucinated information, the consequences are real. The danger is not the hallucination itself; it is the human tendency to trust fluent, confident-sounding output.\n\n### How do I know if an AI output is hallucinated?\nThe only reliable method: verify against a trusted primary source. If the AI says 'the SCSS interest rate is 8.2%,' check the India Post website. If it cites a study, search for that study. If it gives a statistic, find the original data. There is no shortcut.\n\n## Disclaimer\n\nThis article is for educational purposes. AI output should always be verified before use in any consequential context.",
  },
  {
    slug: "best-ai-for-excel-spreadsheets",
    title: "AI Prompts for Excel Formulas: 12 Examples With Checks",
    metaTitle: "AI Prompts for Excel Formulas: 12 Examples to Copy",
    excerpt:
      "Copy 12 AI prompts for Excel and see the formula each should return, from XLOOKUP to PMT. Learn how to describe your sheet and test the answer in 1 minute.",
    category: "AI Tools",
    readMinutes: 3,
    keyTakeaways: [
      "Give AI your column letters, a sample row and your Excel version.",
      "Test each formula on a few rows you can add by hand.",
      "Microsoft removed the =COPILOT() function in September 2026.",
    ],
    faq: [
      { q: "Can AI write a VBA macro?", a: "Yes. Describe each step and ask for comments in the code. Save a copy of the file first, because a macro's changes often cannot be undone." },
      { q: "Is it safe to paste company data into a chat tool?", a: "Not without permission. The column names and two made-up rows are usually enough to get the right formula." },
    ],
    date: "Aug 3, 2026",
    updated: "Dec 24, 2026",
    keywords: ["ai for excel", "ai spreadsheet tools", "chatgpt for excel", "ai excel formula generator", "microsoft copilot excel", "best ai for spreadsheets"],
    art: { variant: "chart", palette: "forest" },
    bodyMarkdown: `To get a correct Excel formula from AI, tell it your column letters, one sample row, the result you want and your Excel version. For example: "Column A has dates, B has city, C has sales. Give a formula for total sales in Delhi. I use Excel 2021." The answer should be =SUMIFS(C:C, B:B, "Delhi"). Then test it on a few rows you can add by hand.

## 12 prompts and the formula to expect

| What to ask | Formula to expect |
| --- | --- |
| "Total of C where B is Delhi" | =SUMIFS(C:C, B:B, "Delhi") |
| "Count rows where D is Pending" | =COUNTIFS(D:D, "Pending") |
| "Average of C where B is Delhi" | =AVERAGEIFS(C:C, B:B, "Delhi") |
| "Find the price of the item in A2 from Sheet2" | =XLOOKUP(A2, Sheet2!A:A, Sheet2!B:B, "Not found") |
| "Same, but for Excel 2016" | =IFERROR(VLOOKUP(A2, Sheet2!A:B, 2, FALSE), "Not found") |
| "List unique cities" | =UNIQUE(B2:B500) |
| "Show only Delhi rows" | =FILTER(A2:C500, B2:B500="Delhi") |
| "First word of A2" | =TEXTBEFORE(A2, " ") |
| "Remove extra spaces" | =TRIM(A2) |
| "Days between two dates" | =B2-A2 |
| "Working days between two dates" | =NETWORKDAYS(A2, B2) |
| "EMI on ₹10 lakh, 9%, 20 years" | =PMT(9%/12, 240, -1000000) |

XLOOKUP, UNIQUE and FILTER need Excel 2021 or Microsoft 365. TEXTBEFORE needs Excel 2024 or Microsoft 365. The last formula gives ₹8,997, which you can confirm on the [EMI calculator](/calculators/emi).

## How to describe your sheet to AI

Use this pattern:

"I use [Excel version or Google Sheets]. My data is in rows 2 to [last row]. Column A is [what], B is [what], C is [what]. A sample row is: [values]. I want [result] in cell [cell]. Explain the formula in one line."

If you get an error, paste the exact formula and the error name, such as #N/A or #SPILL!, and ask for the cause before the fix.

## How to test a formula in one minute

1. Filter the sheet and add up a small group by hand. Compare.
2. Try a value that does not exist. You should see "Not found", not a wrong number.
3. Test an empty cell and a zero.
4. Check that ranges with $ signs stay fixed when you copy down.

## Common mistakes in AI formulas

- **Commas or semicolons.** Some regional settings use ; between parts.
- **Numbers stored as text.** Ask, "How do I check if column C is text?"
- **Functions your version lacks.** The cell shows #NAME?.
- **The old COPILOT function.** Microsoft [removed =COPILOT() from Excel](https://support.microsoft.com/en-us/Excel/functions/copilot-function) from 14 September 2026, so older guides that use it no longer work.

## When to use something else

For charts, pivot tables and questions about a whole file, use an assistant built into the sheet. Our guide to the [best AI for Excel](/blog/best-ai-for-excel) compares Copilot, Gemini and chat tools. For other tasks, see the [AI prompt guide](/blog/ai-prompt-engineering-guide), and for money sums the [finance prompts library](/finance-prompts).`,
  },
  {
    slug: "ai-for-job-search-resume-interview",
    title: "How to Use AI for Job Search in 2026: Resume, Cover Letter & Interview Prep",
    excerpt:
      "AI can tailor your resume for each job listing, write cover letters in minutes, generate interview questions, and even run mock interviews. Here are the exact prompts and tools that get results - without making your application sound AI-generated.",
    category: "AI Tools",
    readMinutes: 9,
    date: "Aug 3, 2026",
    keywords: ["ai for job search", "ai resume builder", "ai cover letter", "ai interview preparation", "chatgpt for job search", "ai career tools"],
    art: { variant: "spark", palette: "forest" },
    bodyMarkdown: "Recruiters are using AI to screen resumes. You should be using AI to write yours. The key is doing it in a way that passes both the AI screening AND the human reading, because a resume that sounds AI-generated is almost as bad as one that is poorly written. Here is how to use AI at every stage of your job search, with the exact prompts that work.\n\n## 1. Resume tailoring - the highest-ROI use of AI\n\nGeneric resumes get rejected. The single most effective thing you can do is tailor your resume to each job description, using the exact keywords the listing uses, highlighting the experience most relevant to that role, and formatting achievements the way the employer expects.\n\n**The prompt:**\n'I am applying for [job title] at [company]. Here is the job description: [paste JD]. Here is my current resume: [paste resume]. Tailor my resume for this specific role. Use the keywords from the job description where they genuinely match my experience. Reorder my bullet points so the most relevant experience appears first. Rewrite any weak bullet points to be more outcome-focused (use numbers and results). Keep the same overall length. Flag any significant gaps between my experience and the job requirements so I can address them.'\n\n**What you get:** A tailored resume with the right keywords, prioritised experience, and stronger bullet points, plus a gap analysis.\n\n**The rule:** Always review and personalise. AI will improve your phrasing, but it does not know your actual achievements. Add specifics (revenue numbers, team sizes, project names) that AI cannot invent.\n\n## 2. Cover letter generation\n\nA cover letter should do one thing: connect your experience to the company's specific needs. Most people write generic cover letters that say nothing. AI can fix this.\n\n**The prompt:**\n'Write a cover letter for [role] at [company]. The job description highlights these needs: [paste 3-5 key requirements]. My most relevant experience is: [paste 3-5 bullet points that directly address those needs]. The company's recent news or priorities include: [paste anything you know: a product launch, funding, expansion]. Keep it under 250 words. Do not use phrases like \"I am excited to apply\" or \"I believe I am a great fit.\" Be specific about what I can do for them. Mention the company priority and connect my experience to it.'\n\n**Why this works:** It forces AI to be specific rather than generic. The mention of the company's recent news shows you did research, and AI can frame that connection smoothly.\n\n## 3. LinkedIn profile optimisation\n\n**The prompt:**\n'Optimise my LinkedIn profile for [target role] in [industry]. Here is my current About section: [paste]. Here are 3 roles I am targeting: [list]. Rewrite my About section to be: under 200 words, keyword-rich (naturally, not stuffed), outcome-focused, and written in first person. Then suggest 5 skills I should add or prioritise based on the job descriptions I am targeting. Finally, write a new headline that communicates what I do, not just my current job title.'\n\n## 4. Interview question prediction and preparation\n\n**The prompt:**\n'I have an interview for [role] at [company]. The job description is: [paste]. The company is in [industry] and is [size, stage: startup, public, etc.]. Generate 15 likely interview questions across four categories: technical (skills assessment), behavioural (past experience), situational (hypothetical scenarios), and company-specific (why this company, this role). For each question: write the key points I should cover in my answer, and identify the ONE thing the interviewer is actually trying to assess with this question (the hidden question behind the question).'\n\n**Why this is powerful:** Interviewers rarely ask questions at face value. 'Tell me about a time you failed' is not about failure. It is about accountability, learning, and resilience. AI helps decode the real question.\n\n## 5. Mock interview practice\n\nUse ChatGPT's voice mode (ChatGPT Plus) for a simulated interview. Set it up:\n\n**The setup prompt:** 'You are a hiring manager at [company] interviewing me for [role]. Ask me one question at a time. After I answer, give brief feedback: one thing I did well, and one thing I could improve. Do not move to the next question until I indicate I am ready. Start with a common opening question.'\n\nThe voice mode makes this feel like a real conversation, and the feedback loop helps you improve in real time.\n\n## 6. Salary research and negotiation preparation\n\n**The prompt:**\n'I have an offer for [role] at [company] in [city]. The offered salary is [amount]. Based on what you know of market salaries for this role in this location in 2026, is this offer in the typical range? What is a reasonable counter-offer number? Write a script for a salary negotiation call, professional, data-driven, and collaborative. Do not make me sound aggressive or entitled. Include specific language for how to bring up market data without sounding demanding.'\n\n## 7. Follow-up emails and thank-you notes\n\n**The prompt:**\n'Write a thank-you email to [interviewer name], [title] at [company], following my interview for [role] yesterday. The interview covered: [2-3 specific topics discussed]. Reference one specific thing we discussed that genuinely interested me. Keep it under 100 words. Professional, warm, not desperate.'\n\n## The golden rule - do not sound like AI\n\nRecruiters are increasingly familiar with AI-generated text. The tells: perfect grammar with no personal voice, generic phrases like 'I am passionate about', overly formal language, and the complete absence of specific personal details.\n\nTo avoid this:\n- **Add specific, personal details:** 'I led a team of 4 engineers' vs 'I led cross-functional teams.'\n- **Break the perfect rhythm:** Use a short sentence. Then a longer one. Vary the structure.\n- **Read it aloud:** If it sounds like a corporate brochure, rewrite it to sound like you.\n- **Use AI as a starting point, not the final product:** AI creates the structure and improves weak phrasing. You add the personality, specific results, and genuine voice.\n\n## Frequently Asked Questions\n\n### Will recruiters know I used AI to write my resume?\nIf you use AI output verbatim without editing, yes, probably. The solution is not to avoid AI. It is to use AI for structure and phrasing, then personalise the output with your specific experience, voice, and details. A well-edited AI-assisted resume is indistinguishable from a well-written human-only resume, and often better.\n\n### Is using AI for job applications cheating?\nNo. Using AI is a skill, not cheating, just like using spell-check, templates, or a career coach. Recruiters use AI to screen candidates. Using AI to present yourself effectively is levelling the playing field.\n\n### Can AI write my technical assessment?\nIf the assessment is a take-home coding test: using AI to write the entire solution without understanding it is unethical and will be exposed in the technical interview. Use AI to explain the problem, suggest approaches, and review your code, not to bypass the learning.\n\n### What is the best free AI tool for job search?\nChatGPT (free tier) handles resume tailoring, cover letters, interview questions, and follow-up emails. For mock interviews, ChatGPT Plus (approximately Rs 1,700/month) with voice mode is worth it for the realistic conversation practice.\n\n## Disclaimer\n\nThis article is for educational purposes. The prompts are templates. Adapt them to your specific situation. AI output should always be reviewed and personalised.",
  },
  {
    slug: "open-source-vs-closed-ai-models",
    title: "Open Source vs Closed AI Models 2026: DeepSeek, Llama, GPT - Which Should You Use?",
    excerpt:
      "Open-source AI models like DeepSeek and Llama are closing the gap with GPT and Claude. Here is what 'open source' actually means in AI, the real differences in quality, cost, and privacy - and what it means for you.",
    category: "AI Tools",
    readMinutes: 9,
    date: "Aug 3, 2026",
    keywords: ["open source ai vs closed", "deepseek vs gpt", "llama vs chatgpt", "best open source ai", "closed vs open ai models", "ai model comparison"],
    art: { variant: "nodes", palette: "deep" },
    bodyMarkdown: "Two years ago, the gap between proprietary AI (ChatGPT, Claude) and open-source AI was a chasm. Today, it is a crack, and closing fast. DeepSeek, Llama 4, and Mistral are delivering frontier-level performance that you can download and run on your own hardware. But 'open source' in AI does not mean what it means in software. Here is the honest comparison, and what actually matters for you.\n\n## What 'open source' actually means in AI\n\nIn traditional software, open source means: you can see the source code, modify it, and redistribute it. In AI, things are messier. Most AI companies release the model 'weights' (the trained parameters) but NOT the training data, the training code, or the methodology. This is sometimes called 'open weights' rather than open source.\n\n**Truly open:** You get the model weights, the training code, the dataset description, and a licence that allows commercial use, modification, and redistribution. Example: some versions of Llama under a permissive licence.\n\n**Open weights:** You get the model (the trained file) and can run it, but the training data and methodology are not disclosed. You cannot recreate the model from scratch. Example: DeepSeek R1, which released model weights but not the full training pipeline.\n\n**Closed:** You access the model only through an API or app. You cannot download, inspect, or modify anything. Example: ChatGPT (GPT-4o), Claude, Gemini Pro.\n\n## The 5 dimensions that actually matter\n\n### 1. Quality - how good is the output?\n\nClosed models (GPT-4o, Claude) still hold a small lead on nuanced tasks: creative writing, long-form reasoning, handling ambiguity, and maintaining context over very long conversations. The gap is small and shrinking.\n\nOpen models (DeepSeek R1, Llama 4) have reached parity or near-parity on structured tasks: coding benchmarks, mathematical reasoning, factual question-answering, and translation. On some technical benchmarks, DeepSeek R1 matches GPT-4o.\n\n**Winner:** Closed models, by a small margin that may disappear within 12-18 months.\n\n### 2. Cost - how much you pay\n\nClosed models charge per token (roughly per word) for API access. ChatGPT Plus costs approximately Rs 1,700/month for unlimited consumer use. API costs for business use add up with volume.\n\nOpen models are free to download and run. You pay only for the hardware to run them. A capable open-source model can run on a single high-end GPU (cloud cost: approximately Rs 50-200/hour) or even on a powerful laptop for smaller models. For a business processing millions of tokens per day, self-hosting an open model can be 10-50x cheaper than API costs.\n\n**Winner:** Open models, overwhelmingly, for high-volume use. For casual individual use, the free ChatGPT tier makes closed models competitive.\n\n### 3. Privacy - where your data goes\n\nWhen you use ChatGPT or Claude, your input is sent to OpenAI's or Anthropic's servers. Your data may be used for training (unless you opt out in settings). For sensitive financial, legal, or personal data, this is a legitimate concern.\n\nWith open models, everything runs on your hardware. Your data never leaves your machine. For businesses handling customer data, medical records, legal documents, or proprietary code, this is a game-changer.\n\n**Winner:** Open models for privacy-sensitive use cases. Closed models are fine for non-sensitive queries.\n\n### 4. Control and customisation\n\nClosed models: you get what the company gives you. You cannot fine-tune the model on your own data (except through expensive enterprise agreements). You cannot modify the safety filters. If the model refuses to answer a legitimate question, you cannot override it.\n\nOpen models: you can fine-tune on your company's data, your industry's terminology, your writing style. You can adjust or remove safety filters (with the understanding that you are responsible for the output). You own the modified model.\n\n**Winner:** Open models for businesses that need customisation. For individual users who just want an assistant, closed models are fine.\n\n### 5. Reliability and support\n\nClosed models: 99.9% uptime SLAs, dedicated support, guaranteed performance, and continuous updates. If ChatGPT goes down, OpenAI fixes it.\n\nOpen models: you are the support team. If the model has a bug, you debug it. If it is slow, you upgrade your hardware. If the community stops maintaining the model, you are on your own.\n\n**Winner:** Closed models for reliability.\n\n## Which should you use?\n\n| User type | Best choice | Why |\n|---|---|---|\n| Individual, free | DeepSeek (open) or ChatGPT Free | Zero cost, good enough for everyday use |\n| Individual, can pay | ChatGPT Plus + Claude (closed) | Best quality, no setup, works everywhere |\n| Developer / tech user | DeepSeek + Llama (open) | Free, customisable, private |\n| Small business, low volume | ChatGPT / Claude (closed) | Simpler than self-hosting |\n| Business, high volume / sensitive data | Self-hosted Llama or DeepSeek (open) | Privacy, 10-50x cost savings at scale |\n| Indian language / context focus | ChatGPT (closed) | Best Indian language and context support |\n\nFor most Indian users today: the free tier of a closed model (ChatGPT) for everyday tasks, supplemented by DeepSeek for coding and technical work. If privacy matters or you are processing sensitive data, move to an open model.\n\n## Frequently Asked Questions\n\n### Is DeepSeek really open source?\nDeepSeek released model weights under a permissive licence, which allows commercial use and modification. The training data and pipeline are not fully open, so technically it is 'open weights,' not fully open source. But for practical purposes (downloading, running, and customising), it is open.\n\n### Can I run an open-source AI on my laptop?\nSmaller models (7B-13B parameters) run on laptops with 16GB+ RAM and a decent GPU. Larger models (70B+) need cloud GPUs. Quantised versions (compressed models) can run with lower hardware requirements. For non-technical users, running open models requires some setup; it is not as simple as installing an app.\n\n### Will open-source AI overtake ChatGPT?\nThe trend is clear: open models are closing the quality gap while being dramatically cheaper. It is not a question of 'if' but 'when' the top open models match the top closed models. When that happens, the closed models will need to compete on convenience, ecosystem, and integration rather than raw quality.\n\n### Is my data safe with open-source AI?\nIf you run the model on your own hardware: yes, your data stays with you. If you use an open model through a third-party hosting service (like Together AI or Groq): your data goes through their servers, and their privacy policy applies. Self-hosting is the only way to guarantee data stays local.\n\n## Disclaimer\n\nThis article is for educational and comparative purposes. Model capabilities, licensing, and availability change rapidly. Verify current information before making decisions.",
  },
  {
    slug: "elss-vs-ppf-vs-nps",
    title: "ELSS vs PPF vs NPS: Lock-In, Returns and Tax Compared",
    metaTitle: "ELSS vs PPF vs NPS: Lock-In, Returns and Tax (2026-27)",
    excerpt:
      "ELSS locks money for 3 years, PPF for 15 and NPS until 60. Compare returns, risk and tax on ₹1.5 lakh a year, and see when none of them saves you tax.",
    category: "Investing",
    readMinutes: 3,
    keyTakeaways: [
      "ELSS locks each instalment for 3 years, PPF runs 15 years and NPS stays mostly locked until 60.",
      "Only PPF has a declared, tax-free return: 7.1% for October to December 2026.",
      "Your own contributions save tax only in the old regime.",
    ],
    faq: [

    ],
    date: "Aug 3, 2026",
    updated: "Dec 24, 2026",
    keywords: ["elss vs ppf vs nps", "best 80c investment", "which is better elss or ppf", "nps vs elss", "tax saving investments comparison"],
    art: { variant: "chart", palette: "forest" },
    bodyMarkdown: `ELSS is an equity mutual fund with a 3-year lock-in and no fixed return. PPF is a government scheme paying 7.1% tax-free with a 15-year term. NPS is a pension account that mostly stays locked until 60 and offers an extra ₹50,000 deduction. All three save tax on your own contributions only if you choose the old tax regime.

## ELSS, PPF and NPS side by side

| Feature | ELSS | PPF | NPS Tier 1 |
| --- | --- | --- | --- |
| Lock-in | 3 years for each instalment | 15 years, partial access from year 7 | Until 60, with limited early access |
| Return | Market-linked | 7.1% for October to December 2026 | Market-linked |
| Can the value fall | Yes | No | Yes |
| Old-regime deduction | Within ₹1.5 lakh (80C) | Within ₹1.5 lakh (80C) | Within ₹1.5 lakh, plus ₹50,000 extra |
| Tax on the way out | 12.5% on yearly equity gains above ₹1.25 lakh | None | 60% of the corpus is tax-free; pension is taxed |
| Yearly limit | No cap on investment | ₹1.5 lakh | No cap on contribution |

Under the Income-tax Act, 2025, section 80C is section 123 and the NPS deduction is in section 124. The limits did not change.

## What ₹1.5 lakh a year could become in 15 years

You would invest ₹22.5 lakh in total. The PPF figure uses today's 7.1% throughout, although the government reviews the rate every quarter. The ELSS figures are assumptions, not forecasts.

| Option | Value after 15 years | After tax |
| --- | --- | --- |
| PPF at 7.1% | ₹40.68 lakh | ₹40.68 lakh |
| ELSS at 10% | ₹52.42 lakh | ₹48.70 lakh |
| ELSS at 12% | ₹62.63 lakh | ₹57.58 lakh |

The ELSS tax assumes everything is sold in one year with no other gains. Try your own figures on the [PPF calculator](/calculators/ppf) and [SIP calculator](/calculators/sip).

## ELSS: shortest lock-in, highest swings

Each ELSS instalment is locked for three years from its own date, so a monthly SIP unlocks month by month. ELSS funds hold at least 80% in shares, so three years is a legal minimum, not a safe holding period. Our [ELSS vs regular mutual fund SIP](/blog/elss-vs-mutual-fund-sip) guide covers when ELSS makes no sense.

## PPF: fixed rate and tax-free

PPF suits money that must not fall in value. You can deposit ₹500 to ₹1.5 lakh a year. Partial withdrawal is allowed from the seventh year, and the account can be extended in blocks of five years after 15 years.

## NPS: extra deduction, longest lock

NPS gives an additional ₹50,000 deduction beyond the ₹1.5 lakh limit in the old regime. Since December 2025, non-government subscribers can take up to 80% of the corpus as a lump sum at normal exit and must use at least 20% for an annuity. The tax exemption still covers 60% of the corpus. We found no official clarification that the remaining 20% of the lump sum is tax-free, so plan as if it is taxable.

## In the new tax regime, only employer NPS helps

The new regime gives no deduction for ELSS, PPF or your own NPS contribution. It does allow a deduction for your employer's NPS contribution, up to 14% of basic pay plus DA. If you are in the new regime, choose between these products on lock-in, risk and return, not on tax. The [old vs new regime comparison](/blog/old-vs-new-tax-regime-comparison) shows where the old regime still costs less.

## How to choose between ELSS, PPF and NPS

- Money needed in 3 to 5 years: none of these is a natural fit, since ELSS can be down when you need it.
- A fixed, tax-free return: PPF.
- Long-term growth with access after three years: ELSS.
- Retirement money you do not want to touch: NPS.

Many people use more than one. If you are deciding between the last two for retirement, read [NPS vs PPF](/blog/nps-vs-ppf-retirement).`,
  },
  {
    slug: "home-loan-tax-benefit",
    title: "Home Loan Tax Benefit: Interest and Principal Deduction Limits",
    metaTitle: "Home Loan Tax Benefit FY 2026-27: Limits in Both Regimes",
    excerpt:
      "In the old regime a home loan can cut taxable income by ₹3.5 lakh a year: ₹2 lakh for interest and ₹1.5 lakh for principal. The new regime allows neither.",
    category: "Tax",
    readMinutes: 3,
    keyTakeaways: [
      "In the old regime, a home you live in allows up to ₹2 lakh for interest and ₹1.5 lakh for principal.",
      "In the new regime, a self-occupied home gets no deduction.",
      "Co-owners who are also co-borrowers can each claim based on what they pay.",
    ],
    faq: [
      { q: "Can I claim both HRA and home loan benefits?", a: "Yes, if you own one house and genuinely live on rent in another, for example because you work in a different city. Both claims need the old tax regime." },
      { q: "Does prepaying the loan give a tax deduction?", a: "Yes. A part prepayment counts as principal, so it falls within the same ₹1.5 lakh limit in the old regime." },
    ],
    date: "Aug 3, 2026",
    updated: "Dec 24, 2026",
    keywords: ["home loan tax benefit", "section 24 home loan", "home loan interest deduction", "80c home loan principal", "tax saving on home loan"],
    art: { variant: "card", palette: "brass" },
    bodyMarkdown: `A home loan on a house you live in can reduce your taxable income by up to ₹3.5 lakh a year in the old tax regime: ₹2 lakh for interest and up to ₹1.5 lakh for principal. In the new regime, a self-occupied home gets no deduction at all. A rented-out home can still claim interest against its rent in both regimes.

## Home loan deduction limits for FY 2026-27

| Part of the loan | Old regime | New regime |
| --- | --- | --- |
| Interest, self-occupied home | Up to ₹2 lakh a year | Not allowed |
| Principal, stamp duty, registration | Within the ₹1.5 lakh 80C limit | Not allowed |
| Interest, rented-out home | Full interest against rent; up to ₹2 lakh of loss set off against other income | Against rent only; the loss cannot reduce salary income |

The interest deduction was section 24(b) of the 1961 Act and is now section 22 of the Income-tax Act, 2025. Section 80C is now section 123.

## How much tax a home loan saves: an example

Take a ₹50 lakh loan at 8.5% for 25 years. The EMI is ₹40,261. In the first year you pay about ₹4,22,681 of interest and ₹60,455 of principal.

You can claim ₹2,00,000 of interest and ₹60,455 of principal, a total of ₹2,60,455. At the 30% rate with cess, that saves about ₹81,262. The other ₹2,22,681 of interest gives no benefit on a self-occupied home. See the split for your own loan on the [EMI calculator](/calculators/emi).

## Interest paid before possession

Interest paid while the house is being built can be claimed in five equal yearly parts, starting from the year construction is completed. For a self-occupied home, this amount sits inside the ₹2 lakh yearly limit. It is not an extra deduction. The house must also be completed within five years from the end of the year in which you took the loan, or the limit falls to ₹30,000.

## Joint home loan

Two co-owners who are also co-borrowers can each claim up to ₹2 lakh of interest and ₹1.5 lakh of principal, based on what each one pays. Being only a co-borrower is not enough. You must own a share in the property.

## If you sell within five years

If you sell the house within five years from the end of the year you got possession, the principal deductions you claimed earlier are added back to your income in the year of sale. The interest deduction is not reversed.

## Loans from 2019 to 2022 may get more

First-time buyers with a loan sanctioned between 1 April 2019 and 31 March 2022 could qualify for up to ₹1.5 lakh of extra interest deduction under section 80EEA, if the stamp value was ₹45 lakh or less and they owned no other home on the sanction date. It continues until the loan is repaid, but new loans do not qualify.

## Is the old regime worth it for a home loan

Home loan deductions alone rarely make the old regime cheaper. At a salary of ₹18 lakh, you need about ₹6.92 lakh of old-regime deductions, including the ₹50,000 standard deduction, to match the new regime. Our [break-even table](/tax-regime-break-even) gives the figure for each salary. Work out both on the [income tax calculator](/calculators/income-tax) before you decide, and see [home loan or rent](/blog/home-loan-vs-rent) if you have not bought yet.`,
  },
  {
    slug: "epf-withdrawal-online-2026",
    title: "EPF Withdrawal Online: Rules, Limits and Steps in 2026",
    metaTitle: "EPF Withdrawal Online 2026: New Rules, Limits and Tax",
    excerpt:
      "After 12 months in EPF you can withdraw up to 75% of the balance online. Full withdrawal needs 12 months without a job. See the steps, limits and tax.",
    category: "Investing",
    readMinutes: 3,
    keyTakeaways: [
      "You can withdraw up to 75% of your EPF balance after 12 months of membership.",
      "Full withdrawal after leaving a job needs 12 continuous months out of covered work.",
      "Withdrawals before five years of service are taxable, with 10% TDS at ₹50,000 or more.",
    ],
    faq: [
      { q: "Can I withdraw PF while still working?", a: "Yes, after 12 months of membership, up to 75% of your balance. You do not have to resign." },
      { q: "Can I withdraw PF through UPI or an ATM?", a: "Not generally yet. EPFO has been testing both, but online claims to your bank account remain the normal route as of December 2026." },
    ],
    date: "Aug 3, 2026",
    updated: "Dec 24, 2026",
    keywords: ["epf withdrawal online", "how to withdraw pf online", "pf withdrawal process", "epf advance form 31", "epf final settlement", "pf withdrawal tax"],
    art: { variant: "coins", palette: "brass" },
    bodyMarkdown: `Under the EPF Scheme, 2026, you can withdraw up to 75% of your PF balance after 12 months of membership, because 25% must stay in the account. The full balance is paid at retirement after 55, or after 12 months in a row without EPF-covered work. Claims are filed on the EPFO member portal or the UMANG app.

The new scheme replaced the 1952 scheme in 2026, so older articles that mention a two-month wait or 90% advances are out of date.

## EPF withdrawal rules at a glance

| Reason | When | Limit |
| --- | --- | --- |
| Illness | After 12 months of membership | No limit on the number of claims |
| Education | After 12 months of membership | Up to 10 times |
| Marriage | After 12 months of membership | Up to 5 times |
| Buying, building or repairing a home | After 12 months of membership | Up to 5 times |
| Special circumstances | After 12 months of membership | Up to 2 times in a financial year |
| Full withdrawal | Retirement after 55, permanent disability, retrenchment, VRS or moving abroad for good | 100% at once |
| Full withdrawal after leaving a job | 12 continuous months out of covered employment | 100% |

Each partial claim can cover up to the whole eligible balance, which is your balance minus the 25% that must remain. The minimum claim is ₹1,000. If your PF balance is ₹4,00,000, you can withdraw up to ₹3,00,000 and ₹1,00,000 stays invested.

## A change that is approved but not in force

On 19 November 2026 the EPFO's Central Board approved lowering the minimum balance from 25% to 10% and cutting the wait for full withdrawal from 12 months to 2. These changes had not been notified when we checked on 24 December 2026, so claims still follow the limits above.

## How to withdraw EPF online

1. Check that your UAN is active and linked to your Aadhaar, PAN and bank account, with KYC approved by your employer.
2. Log in to the [EPFO member portal](https://unifiedportal-mem.epfindia.gov.in/memberinterface/) with your UAN, or open EPFO services on UMANG.
3. Go to the online claim section, confirm your bank account and choose the type of claim.
4. Enter the reason and the amount, then verify with the Aadhaar OTP.
5. Note the claim number and follow it under claim status.

Claims up to ₹5 lakh can be settled automatically when your KYC details match. Others are checked by the regional office. Mismatched names, dates of birth or a missing exit date are common reasons for rejection.

## Tax on EPF withdrawal

EPF withdrawal is tax-free after five years of continuous service, counting time with earlier employers if you transferred the balance. Before five years, the withdrawal is taxable and 10% TDS applies when it is ₹50,000 or more. If your total income is below the taxable limit, Form 121 (which replaced Forms 15G and 15H from April 2026) can stop the TDS.

## Your EPS pension money is separate

Part of your employer's contribution goes to the pension scheme (EPS), and the 75% rule does not apply to it. With 10 years or more of service you get a pension from 58, or a reduced one from 50. With less than 10 years you can claim a withdrawal benefit, but the EPS 2026 scheme makes you wait 36 months after your last contribution fell due if you have not joined another covered employer.

## Transfer instead of withdrawing

When you change jobs, moving the old balance to the new account keeps your five-year count and your interest running. Taking out ₹1 lakh also has a cost: at the 8.25% rate for FY 2025-26, ₹1 lakh left for 20 years would grow to about ₹4.88 lakh. See the effect on your own balance with the [EPF calculator](/calculators/epf), and read [NPS vs EPF](/comparisons/nps-vs-epf) if you are planning retirement money. If you need the cash for an emergency, an [emergency fund](/blog/emergency-fund-guide) protects your PF next time.`,
  },
  {
    slug: "cagr-vs-xirr-vs-absolute-return",
    title: "CAGR vs XIRR vs Absolute Return: Which One to Use",
    metaTitle: "CAGR vs XIRR vs Absolute Return: Which One to Use",
    excerpt:
      "Use CAGR for a single investment, XIRR for a SIP and absolute return for periods under a year. See all three worked out on the same ₹4.5 lakh portfolio.",
    category: "Investing",
    readMinutes: 3,
    keyTakeaways: [
      "Use CAGR for one investment and XIRR for many, such as a SIP.",
      "Use absolute return only for periods below one year.",
      "XIRR over a few months can look far higher or lower than the real trend.",
    ],
    faq: [
      { q: "Is XIRR the same as IRR?", a: "Almost. IRR assumes equal gaps between cash flows, while XIRR uses the actual date of each one." },
      { q: "Why is my SIP's XIRR negative when I have a small gain in one fund?", a: "Apps often show XIRR for the whole portfolio. If other funds are below cost, the combined XIRR can be negative even when one fund is in profit." },
    ],
    date: "Aug 3, 2026",
    updated: "Dec 24, 2026",
    keywords: ["cagr vs xirr", "cagr meaning", "xirr meaning", "absolute return vs cagr", "how is sip return calculated", "mutual fund return calculation"],
    art: { variant: "chart", palette: "deep" },
    bodyMarkdown: `Use CAGR when you invested once, XIRR when you invested on several dates (such as a SIP), and absolute return for periods shorter than a year. CAGR and XIRR both give a yearly rate. Absolute return only shows the total gain and ignores how long it took, so it cannot be compared across different periods.

## CAGR, XIRR and absolute return compared

| Measure | Best for | Counts time? | Counts each instalment date? |
| --- | --- | --- | --- |
| Absolute return | Holdings under one year | No | No |
| CAGR | One lump sum, one end value | Yes | No |
| XIRR | SIPs, top-ups, withdrawals | Yes | Yes |

## Absolute return: total gain only

Absolute return is (current value minus amount invested) divided by amount invested. If ₹1,00,000 becomes ₹1,50,000, the absolute return is 50%. That is excellent in two years and ordinary in eight, and the number does not tell you which one it was.

## CAGR: yearly growth of one investment

CAGR, the compound annual growth rate, is (end value ÷ start value) raised to 1 ÷ years, minus 1. If ₹1,00,000 becomes ₹2,00,000 in five years, the CAGR is 14.87%. It smooths the path: the investment may have fallen in some years and jumped in others. The [CAGR calculator](/calculators/cagr) does this for any start and end value.

CAGR breaks when money goes in on different dates, because it treats all of it as invested on day one.

## XIRR: the right measure for a SIP

XIRR finds the single yearly rate that explains every cash flow on its own date. Suppose you invest ₹10,000 a month for 36 months, ₹3,60,000 in all, and the value one month after the last instalment is ₹4,50,000.

| Measure | Result | What it means here |
| --- | --- | --- |
| Absolute return | 25.0% | Total gain on the money invested |
| CAGR (wrongly used) | 7.7% | Treats all ₹3.6 lakh as invested for 3 years |
| **XIRR** | **15.0%** | The actual yearly rate your money earned |

The average instalment was invested for only about 18 months, which is why CAGR understates a SIP's result.

## How to calculate XIRR in Excel or Google Sheets

1. Put each investment date in column A and the amount in column B with a minus sign.
2. In the last row, put today's date and the current value as a positive number.
3. Enter **=XIRR(B1:B37, A1:A37)**, adjusting the range to your rows.

Most mutual fund apps and the consolidated account statement also show XIRR. For planning a future SIP, use the [SIP calculator](/calculators/sip), and for past fund returns the [mutual fund returns calculator](/calculators/mutual-fund-returns).

## Mistakes to avoid when comparing returns

- Comparing your SIP's XIRR with a fund's published CAGR. They measure different cash flows. Compare your XIRR with the XIRR of the same SIP in an index fund.
- Trusting XIRR for a few months. Short periods are scaled up to a full year, so a 4% gain in two months can appear as more than 25%.
- Ignoring risk. A higher return over one period says nothing about how far the fund fell. Our [guide to reading a factsheet](/blog/how-to-read-mutual-fund-factsheet) covers the risk numbers.`,
  },
  {
    slug: "senior-citizen-savings-scheme-2026",
    title: "Senior Citizen Savings Scheme: 8.2% Interest, Rules and Tax",
    metaTitle: "SCSS 2026: 8.2% Interest Rate, Limit, Rules and Tax",
    excerpt:
      "SCSS pays 8.2% a year, paid every quarter, on ₹1,000 to ₹30 lakh for people aged 60 or more. See the payout table, early closure charges and TDS rules.",
    category: "Savings",
    readMinutes: 3,
    keyTakeaways: [
      "SCSS pays 8.2% a year for October to December 2026, credited every quarter.",
      "The limit is ₹30 lakh per person, and a couple can invest ₹30 lakh each.",
      "Interest is taxable, with 10% TDS once it crosses ₹1 lakh in a year.",
    ],
    faq: [
      { q: "What happens to SCSS when the account holder dies?", a: "The deposit is paid to the nominee or legal heirs. A spouse who is joint holder or sole nominee can continue the account if eligible. No closure charge applies." },
      { q: "Can I add money to an existing SCSS account?", a: "No. Each account takes one deposit. To invest more, open another account within the ₹30 lakh total." },
    ],
    date: "Aug 3, 2026",
    updated: "Dec 24, 2026",
    keywords: ["senior citizen savings scheme", "scss interest rate 2026", "scss eligibility", "scss tax benefit", "senior citizen investment", "scss vs fd"],
    art: { variant: "coins", palette: "forest" },
    bodyMarkdown: `The Senior Citizen Savings Scheme (SCSS) pays 8.2% a year for October to December 2026, credited every three months. People aged 60 or above can deposit ₹1,000 to ₹30 lakh for five years. A ₹30 lakh deposit pays ₹61,500 every quarter. The rate is fixed on the day you open the account and stays the same for five years.

The government reviews small-savings rates every quarter, so check the rate on the day you deposit.

## SCSS interest on common deposit amounts

| Deposit | Interest each quarter | Interest each year |
| --- | --- | --- |
| ₹1,00,000 | ₹2,050 | ₹8,200 |
| ₹5,00,000 | ₹10,250 | ₹41,000 |
| ₹15,00,000 | ₹30,750 | ₹1,23,000 |
| ₹30,00,000 | ₹61,500 | ₹2,46,000 |

Interest is paid out, not compounded. If you do not withdraw it, the SCSS account does not pay extra interest on it. Work out any other amount on the [SCSS calculator](/calculators/scss).

## Who can open an SCSS account

- Anyone aged 60 or above.
- People aged 55 to 60 who have retired, if they invest within three months of getting their retirement benefits.
- Retired defence personnel aged 50 or above, on the same condition.

NRIs and Hindu Undivided Families cannot open one. You can hold several accounts, but the ₹30 lakh limit applies to all of them together. A joint account is allowed only with a spouse, and the whole deposit counts as the first holder's, so a couple can invest ₹30 lakh each.

## How to open SCSS

Visit a post office or an authorised bank branch with your PAN, Aadhaar, photographs, proof of age and the deposit. Deposits above ₹1 lakh must be made by cheque or transfer. People who retired early also need a certificate from the employer showing the retirement date and benefits paid.

## Closing SCSS before five years

| When you close | What you lose |
| --- | --- |
| Before 1 year | All interest paid so far is taken back |
| After 1 year, before 2 years | 1.5% of the deposit |
| After 2 years, before 5 years | 1% of the deposit |

After five years you can extend the account in blocks of three years, as many times as you like. The extended account earns the rate in force on the date of extension.

## Tax on SCSS

SCSS interest is taxable at your slab rate. TDS at 10% applies when your interest crosses ₹1 lakh in a financial year. If your total tax is nil, submit Form 121 to stop the deduction. It replaced Form 15H from April 2026.

In the old regime, the deposit counts towards the ₹1.5 lakh limit under section 80C (now section 123), and seniors can deduct up to ₹50,000 of deposit interest under section 80TTB (now section 153). The new regime allows neither, but total income up to ₹12 lakh pays no tax there.

## SCSS or a senior citizen FD

SCSS currently pays more than SBI's five-year deposit for seniors, which was [7.05% from 15 December 2026](https://sbi.co.in/web/interest-rates/deposit-rates/retail-domestic-term-deposits). FDs are easier to open for any term and have no ₹30 lakh limit. Compare more banks in our guide to [FD rates for senior citizens](/blog/fd-rates-senior-citizens-2026), and see the [Post Office Monthly Income Scheme](/calculators/post-office-mis) if you want monthly payments. PMVVY, the older LIC pension plan, has been closed to new buyers since 31 March 2023.`,
  },
  {
    slug: "sukanya-samriddhi-yojana-guide",
    title: "Sukanya Samriddhi Yojana: Interest Rate, Maturity and Rules",
    metaTitle: "Sukanya Samriddhi Yojana 2026: 8.2% Rate and Maturity",
    excerpt:
      "Sukanya Samriddhi pays 8.2% tax-free for a girl under 10. ₹1.5 lakh a year for 15 years grows to about ₹71.8 lakh at 21 years. See rules and withdrawals.",
    category: "Savings",
    readMinutes: 3,
    keyTakeaways: [
      "SSY pays 8.2% a year for October to December 2026, tax-free.",
      "You deposit for 15 years and the account matures 21 years after opening.",
      "Up to 50% can be withdrawn for higher education after 18 or class 10.",
    ],
    faq: [
      { q: "Can I transfer an SSY account from a post office to a bank?", a: "Yes. The account can be moved between authorised banks and post offices anywhere in India." },
      { q: "Does the interest stop after 21 years?", a: "Yes. No interest is paid after 21 years from opening, so withdraw the money when the account matures." },
    ],
    date: "Aug 3, 2026",
    updated: "Dec 24, 2026",
    keywords: ["sukanya samriddhi yojana", "ssy interest rate 2026", "sukanya samriddhi calculator", "ssy maturity", "ssy vs ppf", "girl child scheme"],
    art: { variant: "piggy", palette: "berry" },
    bodyMarkdown: `Sukanya Samriddhi Yojana (SSY) is a government savings account for a girl below 10. It pays 8.2% a year for October to December 2026, and the interest and maturity amount are tax-free. You deposit ₹250 to ₹1.5 lakh a year for 15 years, and the account matures 21 years after opening. At ₹1.5 lakh a year it grows to about ₹71.8 lakh.

## SSY maturity amount at 8.2%

These figures assume one deposit at the start of each year for 15 years and a constant 8.2% rate for 21 years. The government reviews the rate every quarter, so the real amount will differ.

| Yearly deposit | Total deposited | Value after 21 years |
| --- | --- | --- |
| ₹12,000 | ₹1,80,000 | ₹5,74,570 |
| ₹60,000 | ₹9,00,000 | ₹28,72,848 |
| ₹1,20,000 | ₹18,00,000 | ₹57,45,695 |
| ₹1,50,000 | ₹22,50,000 | ₹71,82,119 |

Enter your own deposit and your daughter's age in the [Sukanya Samriddhi calculator](/calculators/sukanya-samriddhi).

## Who can open a Sukanya Samriddhi account

A parent or legal guardian can open the account before the girl turns 10. Each girl can have one account and a family can open two, with an exception for twins or triplets. The girl must be a resident Indian. You need her birth certificate and the guardian's PAN and Aadhaar, and can apply at a post office or an authorised bank.

## Deposit rules

- Minimum ₹250 and maximum ₹1.5 lakh in a financial year.
- Deposits are needed for 15 years. For the last six years the balance keeps earning interest without new deposits.
- If you miss a year, the account becomes a default account. You can restore it by paying ₹50 plus the minimum ₹250 for each missed year.
- Interest is calculated on the lowest balance between the 5th and the end of the month, so deposit by the 5th.

## When you can withdraw SSY money

Up to 50% of the balance at the end of the previous year can be taken for the girl's higher education, once she turns 18 or passes class 10, whichever is earlier. The account can be closed for her marriage after she turns 18, from one month before to three months after the wedding. Early closure is also allowed if the account holder dies or in cases of serious hardship, such as a life-threatening illness.

## SSY tax benefit

SSY interest and maturity proceeds are exempt in both tax regimes. The deposit qualifies for a deduction within the ₹1.5 lakh limit of section 80C (now section 123) only in the old regime.

## SSY or PPF for a daughter

SSY pays 8.2% against 7.1% for [PPF](/calculators/ppf), so SSY gives more for the same deposit. PPF is more flexible: it has no age or gender limit, runs for 15 years and allows partial withdrawal from the seventh year. Neither can fall in value. If you can accept market risk for a longer goal, compare both with a monthly [SIP](/calculators/sip), or read about [NPS Vatsalya](/blog/nps-vatsalya-scheme-guide), which is locked for much longer.`,
  },
  {
    slug: "how-to-start-investing-500-rs",
    title: "How to Start Investing With ₹500 a Month",
    metaTitle: "How to Start Investing With ₹500 a Month in India (2026)",
    excerpt:
      "₹500 a month can go into an index fund SIP, a PPF account or a bank RD. See what it grows to in 10, 20 and 30 years and the steps to set up your first SIP.",
    category: "Investing",
    readMinutes: 3,
    keyTakeaways: [
      "₹500 a month can go into a mutual fund SIP, a PPF account or a recurring deposit.",
      "Build a small emergency fund and clear card dues first.",
      "One fund is enough at this amount. Raise the SIP as income grows.",
    ],
    faq: [
      { q: "Is ₹100 a month enough to start a SIP?", a: "Many funds accept ₹100, and it is a fine way to learn. The final amount will be small unless you raise it over time." },
      { q: "Can I stop a ₹500 SIP at any time?", a: "Yes. You can pause or cancel a SIP without a penalty from the fund. Units already bought stay invested until you sell them." },
    ],
    date: "Aug 3, 2026",
    updated: "Dec 24, 2026",
    keywords: ["how to start investing with 500 rs", "small amount investing india", "sip minimum amount", "investing for beginners india", "how to invest small money"],
    art: { variant: "coins", palette: "forest" },
    bodyMarkdown: `You can start investing with ₹500 a month through a mutual fund SIP, a PPF account or a bank recurring deposit. For a goal more than seven years away, a SIP in a broad index fund is a common starting point. For money you need sooner, use an RD. At an assumed 12% a year, ₹500 a month becomes about ₹5 lakh in 20 years.

## What ₹500 a month can grow to

| Time | You invest | At 10% a year | At 12% a year |
| --- | --- | --- | --- |
| 5 years | ₹30,000 | ₹39,041 | ₹41,243 |
| 10 years | ₹60,000 | ₹1,03,276 | ₹1,16,170 |
| 20 years | ₹1,20,000 | ₹3,82,848 | ₹4,99,574 |
| 30 years | ₹1,80,000 | ₹11,39,663 | ₹17,64,957 |

These rates are assumptions. Share markets can fall, and real returns will move up and down each year. If you raise the ₹500 by 10% every year, the 30-year figure at 12% goes from ₹17.6 lakh to about ₹44.2 lakh. You can test this on the [step-up SIP calculator](/calculators/step-up-sip).

## Where to invest ₹500 a month

| Option | Risk | Access to money | Suits |
| --- | --- | --- | --- |
| Index fund SIP | Value can fall | Usually 2 to 3 working days | Goals 7 or more years away |
| PPF | None; 7.1% for October to December 2026 | 15 years, partial from year 7 | Safe long-term savings |
| Bank or post office RD | Very low | At the end of the term | Goals within 1 to 5 years |
| Savings account | Very low | Any time | Your first emergency money |

PPF needs only ₹500 a year, so you can run it alongside a SIP.

## How to start a ₹500 SIP

1. Keep your PAN, Aadhaar and bank account ready.
2. Complete KYC on a mutual fund company's website or a SEBI-registered investment app.
3. Pick a fund type. Many beginners start with a Nifty 50 index fund because it is simple and has a low expense ratio. Our [index fund guide](/blog/index-funds-india-guide) explains what to compare.
4. Choose the direct plan if you do not need an adviser. It has lower charges than the regular plan.
5. Set the date a few days after your salary and approve the auto-debit.

## Before you invest: a small safety cushion

Put your first few months of ₹500 into a savings account if you have no emergency money, and clear credit card dues first. Card interest is far higher than any return you can expect. The [emergency fund guide](/blog/emergency-fund-guide) shows how much to keep.

## Mistakes that hurt small investors

- Opening five SIPs of ₹100 each. One or two funds are enough at this size.
- Stopping when the market falls. Lower prices mean the same ₹500 buys more units.
- Never raising the amount. The table above shows that time and a higher instalment matter more than finding the best fund.
- Buying anything that promises fixed high returns. Market investments cannot promise a return.

When you are ready to go beyond ₹500, read [how to start investing in India](/blog/how-to-start-investing-in-india).`,
  },
  {
    slug: "fd-vs-rd-vs-ppf",
    title: "FD vs RD vs PPF: Which One Fits Your Money",
    metaTitle: "FD vs RD vs PPF: Rates, Tax and Which One to Choose",
    excerpt:
      "FD is for a lump sum, RD for monthly saving and PPF for 15-year tax-free savings. Compare rates checked on 24 December 2026, tax, lock-in and returns.",
    category: "Savings",
    readMinutes: 3,
    keyTakeaways: [
      "FD is for a lump sum, RD for monthly saving and PPF for 15 years.",
      "Only PPF interest is tax-free.",
      "Banks deduct 10% TDS above ₹50,000 of interest a year, or ₹1 lakh for senior citizens.",
    ],
    faq: [
      { q: "Is my FD safe if the bank fails?", a: "DICGC insures up to ₹5 lakh per depositor per bank, including interest. Keep larger amounts across more than one bank." },
      { q: "Can I take a loan against these deposits?", a: "Yes. Banks usually lend against an FD or RD. PPF allows a loan between the third and sixth financial year." },
    ],
    date: "Aug 3, 2026",
    updated: "Dec 24, 2026",
    keywords: ["fd vs rd vs ppf", "best 5 year investment", "fixed deposit vs recurring deposit", "ppf vs fd", "where to invest for 5 years"],
    art: { variant: "chart", palette: "brass" },
    bodyMarkdown: `Choose an FD if you have a lump sum to keep safe for up to 10 years, an RD if you want to save a fixed amount every month, and PPF if you can leave money for 15 years. PPF is the only one of the three with tax-free interest. FD and RD interest is taxed at your slab rate every year.

## FD vs RD vs PPF comparison

| Feature | FD | RD | PPF |
| --- | --- | --- | --- |
| How you deposit | Once | Every month | Up to ₹1.5 lakh a year |
| Rate | 6.05% to 6.65% for 1 to 10 years at SBI | 6.7% for the 5-year post office RD | 7.1% |
| Term | 7 days to 10 years | Usually 6 months to 10 years | 15 years, then blocks of 5 |
| Rate fixed for the term | Yes | Yes | No, reviewed every quarter |
| Early exit | Yes, usually with a penalty | Yes, usually with a penalty | Partial from year 7 |
| Tax on interest | Slab rate | Slab rate | None |
| Safety | DICGC cover up to ₹5 lakh per bank | Same for banks; government-backed at post offices | Government-backed |

The FD rates are from [SBI's term deposit page](https://sbi.co.in/web/interest-rates/deposit-rates/retail-domestic-term-deposits), effective 15 December 2026 and checked on 24 December 2026. The RD and PPF rates are the government's small-savings rates for October to December 2026.

## What each one pays

- **FD:** ₹1,00,000 for five years at 6.05%, compounded quarterly, becomes ₹1,35,018. For someone paying 30% tax plus cess, about ₹1,24,092 is left, which is 4.4% a year.
- **RD:** ₹5,000 a month for five years at 6.7% becomes ₹3,56,829 on deposits of ₹3,00,000, before tax.
- **PPF:** ₹60,000 a year for 15 years at 7.1% becomes ₹16,27,284 on deposits of ₹9,00,000, with no tax.

Run your own amounts on the [FD calculator](/calculators/fd), [RD calculator](/calculators/rd) and [PPF calculator](/calculators/ppf).

## Tax makes the biggest difference

A bank deducts 10% TDS on FD and RD interest when it crosses ₹50,000 in a year, or ₹1 lakh for people aged 60 or above. TDS is not the final tax. You still add the interest to your income. If your income is below the taxable limit, PPF's tax benefit is worth less and an FD's flexibility may matter more.

PPF deposits get a deduction only in the old regime, within the ₹1.5 lakh limit of section 80C (now section 123). The interest stays tax-free in both regimes.

## When to use an FD

An FD suits money you already have and will need on a known date, such as a down payment or fees. If you do not know when you will need it, split the amount. For example, put ₹1 lakh each in one-year, two-year and three-year FDs. One matures every year and you break only what you need. See [how FD interest is calculated](/blog/how-fd-interest-is-calculated) for the formula.

## When to use an RD

An RD suits a goal within one to five years when you save from your salary. The rate is locked on the day you open it, and every instalment earns that rate. A missed instalment can attract a small charge.

## When to use PPF

PPF suits long-term savings that must stay safe, such as part of your retirement money. You cannot close it early for ordinary reasons. After 15 years you can withdraw everything or extend.

## Can you use all three

Yes, and many people do: an FD for the emergency fund, an RD for next year's goal and PPF for the long term. If you can take market risk for goals beyond seven years, compare them with a [SIP](/comparisons/sip-vs-fd) as well.`,
  },
  {
    slug: "capital-gains-tax-mutual-funds-shares",
    title: "Capital Gains Tax on Shares and Mutual Funds: Rates and Examples",
    metaTitle: "Capital Gains Tax on Shares and Mutual Funds 2026-27",
    excerpt:
      "Equity gains are taxed at 12.5% after one year, above ₹1.25 lakh, and at 20% before that. Debt funds bought since April 2023 are taxed at your slab rate.",
    category: "Tax",
    readMinutes: 3,
    keyTakeaways: [
      "Equity gains after 12 months are taxed at 12.5% above ₹1.25 lakh a year.",
      "Equity gains within 12 months are taxed at 20%.",
      "The ₹12 lakh rebate does not cover these gains.",
    ],
    faq: [
      { q: "Do I pay tax if I switch from one mutual fund to another?", a: "Yes. A switch counts as a sale of the first fund, including a switch from a regular plan to a direct plan." },
      { q: "Is advance tax due on capital gains?", a: "Yes, if your total tax after TDS is ₹10,000 or more in the year. Pay it in the instalments that fall after the sale." },
    ],
    date: "Aug 3, 2026",
    updated: "Dec 24, 2026",
    keywords: ["capital gains tax on mutual funds", "ltcg on shares", "stcg tax rate", "capital gains tax india 2026", "tax harvesting mutual funds", "grandfathering capital gains"],
    art: { variant: "chart", palette: "deep" },
    bodyMarkdown: `Gains on listed shares and equity mutual funds are taxed at 12.5% if you held them for more than 12 months, but only on the part above ₹1.25 lakh in a year. If you held them for 12 months or less, the rate is 20% on the whole gain. A 4% cess is added. Debt funds bought on or after 1 April 2023 are taxed at your slab rate.

These rates apply for FY 2026-27 in both tax regimes.

## Capital gains tax rates for FY 2026-27

| Asset | Long-term after | Short-term tax | Long-term tax |
| --- | --- | --- | --- |
| Listed shares, equity mutual funds | 12 months | 20% | 12.5% above ₹1.25 lakh |
| Debt funds bought on or after 1 April 2023 | Never | Slab rate | Slab rate |
| Debt funds bought before 1 April 2023 | 24 months | Slab rate | 12.5%, no indexation |
| Gold and silver ETFs | 12 months | Slab rate | 12.5% |
| Unlisted and foreign shares | 24 months | Slab rate | 12.5% |
| House or land | 24 months | Slab rate | 12.5%, or 20% with indexation if bought before 23 July 2024 |

An equity mutual fund is one that keeps at least 65% in Indian shares. The property choice is for resident individuals and Hindu Undivided Families. In the Income-tax Act, 2025, section 111A became section 196 and section 112A became section 198. The rates did not change.

## Example: tax on equity mutual fund gains

You invested ₹5,00,000 in an equity fund and sold it after three years for ₹7,50,000.

- Long-term gain: ₹2,50,000
- Less yearly exemption: ₹1,25,000
- Taxable gain: ₹1,25,000
- Tax at 12.5%: ₹15,625
- With 4% cess: **₹16,250**

If you had sold within a year with a gain of ₹40,000, tax would be 20%, which is ₹8,000, or ₹8,320 with cess. The [capital gains calculator](/calculators/capital-gains) does this for your numbers.

## How a SIP is taxed

Every SIP instalment has its own holding period. When you sell, the oldest units are treated as sold first. If you started a SIP 18 months ago and sell everything today, instalments older than 12 months are long-term and the rest are short-term.

## Setting off capital losses

- A short-term loss can be set off against both short-term and long-term gains.
- A long-term loss can be set off only against long-term gains.
- Losses you cannot use carry forward for eight years, but only if you file your return by the due date.
- Capital losses cannot reduce salary or interest income.

## The ₹12 lakh rebate does not cover these gains

The rebate that makes income up to ₹12 lakh tax-free in the new regime does not apply to equity gains taxed at 12.5% or 20%. If your other income is below the ₹4 lakh basic exemption, a resident can use the unused part against these gains. Our [section 87A guide](/blog/section-87a-rebate-12-lakh-tax-free-salary-guide) has an example.

## Using the ₹1.25 lakh exemption each year

The ₹1.25 lakh exemption cannot be carried forward. Some investors sell long-term units with gains up to that limit each year and buy again, which raises their purchase price. Weigh exit loads, stamp duty and the new 12-month clock before doing this.

## Reporting capital gains in your return

You need ITR-2, or ITR-3 if you have business income. A salaried person with only long-term equity gains up to ₹1.25 lakh can use ITR-1. Download the capital gains statement from your broker or fund registrar and match it with your [AIS](/blog/ais-vs-form-26as-mismatch). Crypto has separate rules, covered in our [crypto tax guide](/blog/cryptocurrency-tax-india-2026).`,
  },
  {
    slug: "how-to-read-mutual-fund-factsheet",
    title: "How to Read a Mutual Fund Factsheet: 8 Numbers to Check",
    metaTitle: "How to Read a Mutual Fund Factsheet: 8 Numbers to Check",
    excerpt:
      "A mutual fund factsheet shows returns, benchmark, expense ratio, holdings and risk. Learn 8 numbers that matter, what each one means and what to compare.",
    category: "Investing",
    readMinutes: 3,
    keyTakeaways: [
      "Compare a fund only with others in the same category.",
      "Check returns against the benchmark over 3 and 5 years or more.",
      "Look at expense ratio, top holdings and riskometer before past returns.",
    ],
    faq: [
      { q: "How often is a factsheet updated?", a: "Every month, usually with data as of the last working day. Check the date printed on the first pages." },
      { q: "What does AUM mean on a factsheet?", a: "Assets under management is the total money in the fund. Size alone does not make a fund good, though very large small-cap funds can find it harder to trade." },
    ],
    date: "Aug 3, 2026",
    updated: "Dec 24, 2026",
    keywords: ["how to read mutual fund factsheet", "mutual fund factsheet explained", "what to check in mutual fund", "expense ratio meaning", "mutual fund aum meaning", "mutual fund beta"],
    art: { variant: "chart", palette: "forest" },
    bodyMarkdown: `A mutual fund factsheet is a monthly report from the fund house. Read eight things in this order: the category and benchmark, returns against the benchmark, expense ratio, top holdings and sector mix, risk level, standard deviation and beta, portfolio turnover, and exit load. Compare each one only with funds in the same category.

You can download the factsheet free from the fund house's website.

## 1. Category and benchmark

The category tells you what the fund is allowed to buy, such as large cap, flexi cap or liquid. The benchmark is the index the fund is measured against. A large-cap fund should be compared with a large-cap index, not with a small-cap fund that rose more last year.

## 2. Returns against the benchmark

Look at 3-year, 5-year and longer returns next to the benchmark's returns for the same period. Periods above one year are shown as yearly compound returns. A fund that trails its benchmark over most long periods has not earned its fee. One-year numbers mostly show what the market did. Our note on [CAGR, XIRR and absolute return](/blog/cagr-vs-xirr-vs-absolute-return) explains the difference.

## 3. Expense ratio

The expense ratio is the yearly charge taken from the fund's value. Direct plans cost less than regular plans because no distributor is paid. Suppose a fund earns 11% before costs. ₹10,000 a month for 15 years grows to about ₹43.7 lakh with a 0.5% charge and about ₹39.9 lakh with 1.5%. Check the column for your own plan, since factsheets print both.

## 4. Top holdings and sectors

This section shows the largest shares or bonds and how the money is split by sector. If the top 10 holdings make up most of the fund, a few companies drive the result. If you own two funds with nearly the same top 10, the second adds little variety.

## 5. The riskometer

Every fund carries a six-step riskometer from Low to Very High, updated monthly. It describes the current portfolio. Most equity funds show Very High, so use it to compare fund types, not to pick between two equity funds.

## 6. Standard deviation, beta and Sharpe ratio

| Number | What it tells you | How to use it |
| --- | --- | --- |
| Standard deviation | How much returns swing | Lower is steadier, within the same category |
| Beta | How much the fund moves with its benchmark | 1.0 moves in line; above 1 moves more |
| Sharpe ratio | Return earned for each unit of risk | Higher is better, within the same category |

These numbers look backwards, usually over three years. They describe the past and do not predict the next fall.

## 7. Portfolio turnover

Portfolio turnover shows how much of the fund was bought and sold in a year. High turnover adds trading costs inside the fund. It is not bad on its own, but it should fit the stated style.

## 8. Exit load and minimum amounts

The exit load is a charge for leaving early. Many equity funds charge 1% if you sell within a year, and most liquid funds charge a small load for the first six days. Read this line before you invest money you may need soon.

## What a factsheet does not tell you

A factsheet does not say whether the fund suits your goal, and past returns do not repeat on schedule. Check the scheme information document for the full strategy and the tax treatment of your fund type in our [capital gains guide](/blog/capital-gains-tax-mutual-funds-shares). If you want fewer numbers to follow, [index funds](/blog/index-funds-india-guide) are simpler because only cost and tracking difference matter much. To see what a past return means in rupees, use the [mutual fund returns calculator](/calculators/mutual-fund-returns).`,
  },
  {
    slug: "itr-processing-time-status-2026",
    title: "ITR Processing Time: How Long Your Return Takes and When to Act",
    metaTitle: "ITR Processing Time AY 2026-27: How Long Does It Take?",
    excerpt:
      "There is no fixed ITR processing time. The legal limit for returns filed in 2026-27 is 31 December 2027. See what slows a return and when to act.",
    category: "Tax",
    readMinutes: 3,
    keyTakeaways: [
      "Processing time starts when you e-verify, not when you submit.",
      "For returns filed between April 2026 and March 2027, the legal limit is 31 December 2027.",
      "Late verification and TDS mismatches are common causes of delay.",
    ],
    faq: [
      { q: "Why did a friend who filed later get a refund first?", a: "Returns are not processed strictly in filing order. The form, the refund amount and any mismatch all affect how long one takes." },
      { q: "Does 'processed' mean my return can no longer be questioned?", a: "No. Processing is an automated check. The department can still select a return for scrutiny within the legal time limit." },
    ],
    date: "Dec 9, 2026",
    updated: "Dec 24, 2026",
    keywords: ["itr processing time", "itr status after filing", "how long itr takes to process", "itr refund time 2026", "filed itr but not processed", "itr status not showing"],
    art: { variant: "card", palette: "forest" },
    bodyMarkdown: `There is no guaranteed ITR processing time. Many simple returns are processed within a few weeks of e-verification, while others take months. The legal limit is nine months from the end of the financial year in which you filed. For any return filed between 1 April 2026 and 31 March 2027, that is 31 December 2027. The clock that matters starts when you e-verify, not when you submit.

## The ITR processing steps in order

1. **You submit the return** and get an acknowledgement number.
2. **You e-verify within 30 days.** Processing does not begin until this is done.
3. **The Centralised Processing Centre (CPC) in Bengaluru checks it** against your TDS, tax payments and the income reported to the department.
4. **You receive an intimation under section 143(1).** It says whether your figures were accepted, a refund is due or more tax is payable.
5. **A refund, if any, is sent** to the bank account you validated on the portal.

## What makes an ITR take longer

- **Late e-verification.** Nothing moves until you verify. See the [six ways to e-verify](/blog/how-to-e-verify-itr).
- **TDS that does not match.** If the TDS you claimed is higher than the figure in Form 26AS, the return may be adjusted or held up.
- **A more complex form.** Returns with capital gains, business income or foreign assets have more to check than a plain salary return.
- **Old tax dues.** A refund can be adjusted against an earlier demand after you are told about it.
- **Filing near a deadline.** Large numbers of returns arrive together in late July, August and December.

## How to check ITR status

Log in at [incometax.gov.in](https://www.incometax.gov.in/) and open e-File, then Income Tax Returns, then View Filed Returns. You can also use ITR Status on the home page with your acknowledgement number. Our guide to [ITR status messages](/blog/itr-refund-status-meaning) explains what each one means.

## When to stop waiting and act

| What you see | What to do |
| --- | --- |
| Pending for e-verification | Verify today. After 30 days the filing date changes to the date you verify |
| Under processing for a few months | Check AIS, Form 26AS and your bank validation, then raise a grievance |
| Defective return notice | Correct it within the time stated in the notice, usually 15 days |
| Demand raised | Compare the intimation with your return before you pay or disagree |
| Refund issued but not received | Follow the steps for a [refund that has not arrived](/blog/income-tax-refund-status) |

To raise a grievance, use the Grievances menu on the portal and give your acknowledgement number, filing date and e-verification date. The e-filing helpdesk number is 1800 103 0025.

## Interest while you wait for a refund

If you filed by the due date, the department pays 0.5% a month on your refund, counted from 1 April of the assessment year. For a late return, it counts from the date you filed. No interest is paid if the refund is less than 10% of your tax. This interest is taxable.

## Can you correct a return that is still being processed

Yes. You can file a revised return without waiting. For FY 2025-26 there is no extra fee until 31 December 2026, and a fee of up to ₹5,000 applies from 1 January to 31 March 2027. The [belated and revised return guide](/blog/belated-vs-revised-itr-31-december-2026-deadline) has the details.`,
  },
  {
    slug: "pan-aadhaar-link-guide",
    title: "PAN-Aadhaar Link Status: Check It and Fix an Inoperative PAN",
    metaTitle: "PAN Aadhaar Link Status: Reactivate Inoperative PAN",
    excerpt:
      "Check your PAN-Aadhaar link status free on incometax.gov.in. If your PAN is inoperative, pay ₹1,000 and link it. See the steps, exemptions and effects.",
    category: "Tax",
    readMinutes: 3,
    keyTakeaways: [
      "A PAN that is not linked is inoperative unless you are exempt.",
      "Linking now costs ₹1,000, and the PAN works again within about 30 days.",
      "Refunds stop and TDS is higher while the PAN is inoperative.",
    ],
    faq: [
      { q: "Can I link one Aadhaar with two PANs?", a: "No. Holding two PANs is not allowed. Surrender the extra one and link the PAN you use for tax." },
      { q: "Is the ₹1,000 fee refundable if linking fails?", a: "The fee is not refunded, but you can use the same payment to try again after you correct the mismatch." },
    ],
    date: "Jul 30, 2026",
    updated: "Dec 24, 2026",
    keywords: ["how to link pan with aadhaar", "pan aadhaar link status check", "pan aadhaar link last date", "link pan aadhaar online", "pan aadhaar not linked penalty"],
    art: { variant: "card", palette: "forest" },
    bodyMarkdown: `Check your PAN-Aadhaar link status on incometax.gov.in by opening Link Aadhaar Status and entering your PAN and Aadhaar numbers. The deadline to link has passed, so a PAN that is not linked is inoperative unless you are exempt. You can still link it by paying a ₹1,000 fee, and the PAN becomes usable again within about 30 days.

These rules follow the [department's Link Aadhaar FAQ](https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/link-aadhaar).

## PAN-Aadhaar deadlines that have passed

| Who | Last date |
| --- | --- |
| Most people with a PAN from before 1 July 2017 | 31 May 2024 (30 June 2023 before that) |
| People who got a PAN using an Aadhaar enrolment ID | 31 December 2025 |

A person in the second group who did not link has had an inoperative PAN since 1 January 2026.

## How to check PAN-Aadhaar link status

1. Open [incometax.gov.in](https://www.incometax.gov.in/). You do not need to log in.
2. Under Quick Links, choose Link Aadhaar Status.
3. Enter your PAN and Aadhaar number.

The result says whether they are linked, not linked or being checked.

## How to reactivate an inoperative PAN

1. Pay the ₹1,000 fee through e-Pay Tax on the portal. Choose the payment type for a delay in linking PAN with Aadhaar.
2. Wait until the payment is visible, which can take a few days.
3. Open Link Aadhaar, enter both numbers and your name as in Aadhaar, and verify with the OTP.
4. Check the status again after some days.

Our guide on [how to link Aadhaar with PAN](/blog/how-to-link-aadhaar-pan-card) covers each screen in more detail.

## What an inoperative PAN affects

- Tax refunds are not paid, and no interest is paid for the period the PAN was inoperative.
- TDS is deducted at a higher rate, and TCS is collected at a higher rate.
- Banks, brokers and mutual funds may refuse transactions that need a valid PAN.

If you are waiting for a refund, link first and then check the [refund status](/blog/income-tax-refund-status).

## Name or date of birth does not match

Linking fails if your details differ between the two records. Correct the PAN through Protean or UTIITSL, or the Aadhaar through UIDAI, and try again. If it still fails, you can use biometric verification at an authorised PAN service centre. Carry both documents and the fee receipt.

## Who does not have to link

Linking is not required for people who live in Assam, Jammu and Kashmir or Meghalaya, non-residents under the tax law, people aged 80 or above, and those who are not Indian citizens. If someone in these groups wants to link anyway, the fee applies.

NRIs whose PAN shows as inoperative should update their residential status with the tax department. People living in India who are planning their filing can use the [income tax calculator](/calculators/income-tax) and our guide to [ITR filing dates](/blog/itr-filing-last-date-2026).`,
  },
  {
    slug: "how-to-file-belated-return",
    title: "How to File a Belated Return for FY 2025-26, Step by Step",
    metaTitle: "How to File a Belated Return (AY 2026-27): Steps",
    excerpt:
      "File a belated return for FY 2025-26 on incometax.gov.in by 31 December 2026. Follow the steps: choose section 139(4), pay tax and late fee, then e-verify.",
    category: "Tax",
    readMinutes: 3,
    keyTakeaways: [
      "The last date for a belated return for FY 2025-26 is 31 December 2026.",
      "Choose section 139(4), pay tax, interest and the late fee, then e-verify within 30 days.",
      "You cannot choose the old regime or carry forward capital losses.",
    ],
    faq: [
      { q: "Can I file a belated return without a chartered accountant?", a: "Yes. The portal is free and guides you through a salary and interest return. Consider help if you have business income, foreign assets or many capital gains." },
      { q: "Can I still file a belated return for AY 2025-26?", a: "No. That window closed on 31 December 2025. Only an updated return is possible for that year." },
    ],
    date: "Jul 30, 2026",
    updated: "Dec 24, 2026",
    keywords: ["how to file belated return", "belated itr ay 2026-27", "file itr after due date", "belated return last date", "belated return step by step"],
    art: { variant: "chart", palette: "brass" },
    bodyMarkdown: `You can file a belated return for FY 2025-26 (AY 2026-27) on incometax.gov.in until 31 December 2026. Use the same ITR form as an on-time return, select section 139(4) as the filing type, pay any tax with interest and the late fee, submit, and e-verify within 30 days. The new tax regime applies, because the old one cannot be chosen in a late return.

Income earned in FY 2025-26 is still taxed under the Income-tax Act, 1961, so the old section numbers appear in the form.

## Before you start

Keep these ready:

- Form 16 from every employer you had in the year.
- AIS and Form 26AS from the portal.
- Interest certificates from your banks.
- Capital gains statements from your broker or mutual fund registrar.
- A bank account validated on the portal, for any refund.

## Steps to file a belated ITR online

1. **Log in** to [incometax.gov.in](https://www.incometax.gov.in/) with your PAN or Aadhaar.
2. **Open** e-File, then Income Tax Returns, then File Income Tax Return. Choose AY 2026-27 and online mode.
3. **Pick the right form.** Most salaried people use ITR-1 or ITR-2. Our [ITR form guide](/blog/which-itr-form-should-i-file) shows which one.
4. **Select the filing section 139(4), belated return.** This is the step people miss.
5. **Check the pre-filled data** for salary, interest, dividends and TDS against your documents. Add anything missing.
6. **Review the tax computed.** The late fee and interest are added here.
7. **Pay the balance** through e-Pay Tax as self-assessment tax, and make sure the challan appears in the return.
8. **Submit and e-verify**, preferably at once with an Aadhaar OTP.

## What a belated return costs

The late fee is ₹1,000 if your total income is up to ₹5 lakh and ₹5,000 above that. Unpaid tax also carries interest of 1% for each month or part of a month. The [ITR late fee guide](/blog/itr-late-filing-penalty-2026) works out a full example.

## What you lose by filing late

- **Loss carry-forward.** Capital losses and business losses for the year cannot be carried forward. A house property loss still can.
- **The old tax regime.** Deductions such as 80C and HRA are not available in the new regime. Check the effect on the [income tax calculator](/calculators/income-tax).
- **Some refund interest.** On a late return it counts from the filing date, not from 1 April.

## If you find a mistake after filing

A belated return can be revised. Doing so is free until 31 December 2026. From 1 January to 31 March 2027 a fee of ₹1,000 or ₹5,000 applies, depending on your income.

## If you miss 31 December 2026

You can then file only an updated return (ITR-U), which is allowed for 48 months from the end of the assessment year. It adds 25% to 70% to the tax and interest due, and it cannot be used to claim a refund or report a loss. If you are owed a refund, file before 31 December. Our [belated and revised return comparison](/blog/belated-vs-revised-itr-31-december-2026-deadline) covers both dates.`,
  },
  {
    slug: "income-tax-refund-status",
    title: "Income Tax Refund Not Received? Check Status and Fix It",
    metaTitle: "Income Tax Refund Status: How to Check and Fix Delays",
    excerpt:
      "Check your refund on incometax.gov.in under View Filed Returns. If it failed, validate your bank account and request a reissue. See how.",
    category: "Tax",
    readMinutes: 3,
    keyTakeaways: [
      "Check the refund under e-File, Income Tax Returns, View Filed Returns.",
      "A failed refund usually means the bank account is not validated.",
      "The tax department never asks for an OTP or a fee to release a refund.",
    ],
    faq: [
      { q: "Can I change the bank account after filing?", a: "Yes. Add and validate the new account under your profile and nominate it for refunds. If the refund has already failed, use the reissue request." },
      { q: "Is there a time limit to claim a refund?", a: "You must file by 31 December of the assessment year. For later claims, you need approval for condonation of delay." },
    ],
    date: "Jul 30, 2026",
    updated: "Dec 24, 2026",
    keywords: ["income tax refund status check", "itr refund status ay 2026-27", "refund not received", "refund failed reasons", "income tax refund not credited"],
    art: { variant: "card", palette: "forest" },
    bodyMarkdown: `To check your income tax refund, log in to incometax.gov.in, open e-File, then Income Tax Returns, then View Filed Returns, and open the details of the year. If the refund was issued but did not reach you, the usual cause is a bank account that is not validated or does not match your PAN name. Fix the account first, then request a reissue.

## How to check your refund status

1. Log in at [incometax.gov.in](https://www.incometax.gov.in/).
2. Go to e-File, then Income Tax Returns, then View Filed Returns.
3. Choose the assessment year and select View Details.

The page shows whether the return has been processed and whether the refund was issued. If it is not processed yet, read about [ITR processing time](/blog/itr-processing-time-status-2026). For the wording of each message, see [ITR status meanings](/blog/itr-refund-status-meaning).

## Why an income tax refund fails

| Cause | Fix |
| --- | --- |
| Bank account not validated | Profile, My Bank Account, add and validate |
| Account name differs from PAN | Correct it with the bank or in PAN records |
| Old IFSC after a bank merger | Remove the account and add it with the new IFSC |
| Account closed or dormant | Nominate another validated account |
| PAN inoperative | [Link PAN with Aadhaar](/blog/pan-aadhaar-link-guide) first; refunds are not paid until then |

## How to request a refund reissue

1. Log in and open Services, then Refund Reissue.
2. Select Create Refund Reissue Request and choose the return.
3. Pick a validated bank account.
4. Submit and verify with an Aadhaar OTP or another e-verification method.

A new request sent to the same faulty account will fail again, so check the account status first.

## Refund is less than you expected

Open the intimation under section 143(1) on the portal. It compares your figures with the department's. The refund may be lower because some TDS was not matched, a claim was not accepted or an old demand was adjusted. If the department's figure is wrong, file a rectification request under Services.

## Interest on a delayed refund

You get 0.5% a month, or part of a month, on the refund. If you filed by the due date, it counts from 1 April of the assessment year. If you filed late, it counts from the filing date. A refund of ₹20,000 on an on-time AY 2026-27 return, paid in December 2026, earns nine months of interest: ₹900. There is no interest if the refund is below 10% of the tax.

The refund itself is not income. The interest is, so report it under other sources in the year you receive it.

## Beware of refund messages

The department does not ask for card details, OTPs or a fee to release a refund. Do not use links in messages. Type the portal address yourself. If you are stuck, raise a grievance on the portal or call 1800 103 0025.`,
  },
  {
    slug: "hra-exemption-calculation",
    title: "HRA Exemption Calculation: Formula With Worked Examples",
    metaTitle: "HRA Exemption Calculation: Formula and Examples 2026-27",
    excerpt:
      "HRA exemption is the lowest of HRA received, rent minus 10% of salary, and 50% or 40% of salary. See the formula worked out for three different salaries.",
    category: "Tax",
    readMinutes: 3,
    keyTakeaways: [
      "The exemption is the lowest of HRA received, rent minus 10% of salary, and 50% or 40% of salary.",
      "Salary here means basic pay plus dearness allowance that counts for retirement.",
      "HRA exemption is available only in the old regime.",
    ],
    faq: [
      { q: "Can I pay rent to my parents and claim HRA?", a: "Yes, if the home belongs to them, you really live there and you pay by bank transfer. The rent is taxable income for your parents." },
      { q: "I missed giving proofs to my employer. Can I still claim HRA?", a: "Yes. You can claim it in your income tax return if you file under the old regime on time. Keep the receipts and agreement in case you are asked." },
    ],
    date: "Jul 30, 2026",
    updated: "Dec 24, 2026",
    keywords: ["hra exemption calculation", "hra calculator", "house rent allowance exemption", "hra without rent receipts", "hra metro non metro", "hra and home loan together"],
    art: { variant: "card", palette: "forest" },
    bodyMarkdown: `HRA exemption is the lowest of three yearly amounts: the HRA you received, the rent you paid minus 10% of your salary, and 50% of salary in eight large cities or 40% elsewhere. Salary means basic pay plus dearness allowance that counts for retirement. The rest of your HRA is taxable, and the exemption exists only in the old tax regime.

## The HRA exemption formula

Work out these three amounts and take the smallest:

1. **HRA received** from your employer.
2. **Rent paid minus 10% of salary.**
3. **50% of salary** if you rent in Delhi, Mumbai, Kolkata, Chennai, Bengaluru, Hyderabad, Pune or Ahmedabad, and **40%** anywhere else.

Bengaluru, Hyderabad, Pune and Ahmedabad moved to 50% from FY 2026-27. See the [HRA city list](/blog/hra-exemption-calculator-india) if you are filing for an earlier year.

## Three HRA calculation examples

| Yearly figures | A: Mumbai | B: Jaipur | C: Hyderabad |
| --- | --- | --- | --- |
| Basic salary | ₹6,00,000 | ₹4,80,000 | ₹9,00,000 |
| HRA received | ₹3,00,000 | ₹1,92,000 | ₹3,60,000 |
| Rent paid | ₹3,60,000 | ₹1,44,000 | ₹4,20,000 |
| Rent minus 10% of salary | ₹3,00,000 | ₹96,000 | ₹3,30,000 |
| 50% or 40% of salary | ₹3,00,000 | ₹1,92,000 | ₹4,50,000 |
| **Exempt HRA** | **₹3,00,000** | **₹96,000** | **₹3,30,000** |
| Taxable HRA | ₹0 | ₹96,000 | ₹30,000 |

In all three cases rent minus 10% of salary is the lowest or tied for the lowest figure, which is common. When that is so, a higher city limit does not raise the exemption. You can check your own numbers on the [HRA calculator](/calculators/hra).

## Calculate HRA month by month if anything changed

If your salary, rent or city changed during the year, do the calculation separately for each period and add the results. Using yearly averages can give a wrong figure. Months in which you did not live on rent get no exemption.

## If you get no HRA in your salary

People who receive no HRA, including the self-employed, can claim a deduction for rent under section 80GG of the 1961 Act, which is section 134 of the Income-tax Act, 2025. The limit is the lowest of ₹5,000 a month, 25% of adjusted total income, and rent minus 10% of adjusted total income. It is also available only in the old regime.

## Proof you need for an HRA claim

Keep rent receipts, the rent agreement and bank transfer records. The landlord's PAN is needed when yearly rent is above ₹1 lakh. For FY 2026-27, employers collect these details in Form 124, which also asks how you are related to the landlord. If you pay rent of more than ₹50,000 a month, you must also deduct 2% TDS on it.

## HRA and home loan together

You can claim HRA and home loan interest in the same year if you own one home and genuinely live on rent in another. The [home loan tax benefit guide](/blog/home-loan-tax-benefit) covers the interest limits. Before relying on either, compare your tax in both regimes with the [income tax calculator](/calculators/income-tax), because the new regime allows no HRA exemption.`,
  },
  {
    slug: "ais-vs-form-26as-mismatch",
    title: "AIS vs Form 26AS: Differences and How to Fix a Mismatch",
    metaTitle: "AIS vs Form 26AS: Differences and How to Fix a Mismatch",
    excerpt:
      "AIS lists your income and transactions; Form 26AS shows tax deducted and paid. If they differ, report the correct income, keep proof and give AIS feedback.",
    category: "Tax",
    readMinutes: 3,
    keyTakeaways: [
      "Form 26AS shows tax deducted. AIS also shows interest, dividends and sales.",
      "If AIS is wrong, report the correct income, keep proof and send feedback on the entry.",
      "AIS may show the sale value of shares, not your profit.",
    ],
    faq: [
      { q: "Is Form 16 enough without checking AIS?", a: "No. Form 16 covers only your salary from one employer. Interest, dividends and share sales appear in AIS." },
      { q: "Can AIS change after I file?", a: "Yes. It is updated when banks, employers and brokers file or correct their reports. If a genuine item appears later, file a revised return." },
    ],
    date: "Jul 30, 2026",
    updated: "Dec 24, 2026",
    keywords: ["ais and form 26as mismatch", "ais wrong income", "ais feedback submission", "form 26as vs ais vs tis", "ais discrepancy itr filing"],
    art: { variant: "card", palette: "brass" },
    bodyMarkdown: `Form 26AS shows the tax deducted and deposited against your PAN. The Annual Information Statement (AIS) is wider: it also lists interest, dividends, share and mutual fund sales and large purchases reported by banks and brokers. If AIS is wrong, file your return with the correct income, keep the proof, and submit feedback on the entry in the AIS portal.

## AIS, TIS and Form 26AS compared

| Statement | What it shows | Use it for |
| --- | --- | --- |
| Form 26AS | TDS, TCS and tax payments | Claiming the right tax credit |
| AIS | Income and transactions reported by others | Checking you have not missed any income |
| TIS | A summary of AIS by category | Seeing the totals used to pre-fill your return |

You can open AIS from the e-File menu or the AIS tab on [incometax.gov.in](https://www.incometax.gov.in/), and Form 26AS from e-File, Income Tax Returns, View Form 26AS.

## Why AIS and your records may not match

- **The same income appears twice**, for example dividends reported by both the company and the depository.
- **Sale value is shown, not profit.** A mutual fund sale of ₹2,00,000 appears in full, though your gain may be ₹15,000.
- **Joint accounts.** All the interest may be shown against the first holder.
- **Timing.** You may count interest when received while the bank reports it when accrued.
- **Wrong PAN** entered by a bank or company.
- **Late TDS returns.** Your employer or bank has not reported the deduction yet.

## Which figure to use in your return

Use the income you can prove. If AIS is lower than your real income, report the real income. If AIS is higher and wrong, report the correct figure and give feedback. For TDS credit, claim what appears in Form 26AS. If a deduction is missing there, ask the deductor to correct its TDS return, because an unmatched claim is likely to be reduced during processing.

## How to give feedback on an AIS entry

1. Open AIS and select the entry.
2. Choose Optional under the feedback column.
3. Pick the option that fits: correct, not fully correct, relates to another PAN or year, duplicate, or denied.
4. Add the details and submit. Save the acknowledgement.

AIS then shows both the reported value and the modified value. Feedback may be sent to the bank or company that reported the entry for confirmation.

## Will an AIS mismatch bring a notice

It can. The department compares returns with AIS and may send a message asking you to confirm or revise. This is a request to check, not a penalty. Answer it with your proof, or file a revised return if you missed something. The [revised return dates](/blog/belated-vs-revised-itr-31-december-2026-deadline) for FY 2025-26 run until 31 March 2027, with a fee after December 2026.

## What to check before you file

- Interest from every savings account and FD.
- Dividends from all companies and funds.
- Capital gains, using your broker's statement. The [capital gains calculator](/calculators/capital-gains) helps with the tax.
- TDS on salary, interest and rent against Form 26AS.

If your return has already been processed with a difference, our guide to [ITR status messages](/blog/itr-refund-status-meaning) explains what to do next.`,
  },
  {
    slug: "flexi-cap-vs-multi-cap-funds",
    title: "Flexi Cap vs Multi Cap Funds: Rules, Risk and Who They Suit",
    metaTitle: "Flexi Cap vs Multi Cap Funds: Key Differences (2026)",
    excerpt:
      "Multi cap funds must keep 25% each in large, mid and small caps. Flexi cap funds have no such split. Compare the rules, risk, tax and which one suits you.",
    category: "Investing",
    readMinutes: 3,
    keyTakeaways: [
      "A multi cap fund keeps at least 25% each in large, mid and small caps.",
      "A flexi cap fund keeps at least 65% in equity, in any mix of sizes.",
      "Both are taxed as equity funds.",
    ],
    faq: [
      { q: "Can a multi cap fund become a flexi cap fund?", a: "Yes, with SEBI's approval and notice to investors. When the 25% rule came in, several fund houses moved schemes to the flexi cap category. Investors get an exit window without a load in such changes." },
      { q: "Should I hold both a flexi cap and a multi cap fund?", a: "You can, but check the overlap first. If the top holdings are mostly the same, the second fund adds cost and tracking without much variety." },
    ],
    date: "Jul 30, 2026",
    updated: "Dec 24, 2026",
    keywords: ["flexi cap vs multi cap funds", "difference between flexi cap and multi cap", "which is better flexi cap or multi cap", "flexi cap fund meaning", "sebi multi cap mandate"],
    art: { variant: "chart", palette: "forest" },
    bodyMarkdown: `The difference is the small-cap rule. A multi cap fund must keep at least 25% each in large-cap, mid-cap and small-cap shares at all times. A flexi cap fund must hold at least 65% in equity but can choose any mix of company sizes. So a multi cap fund always carries at least a quarter in small companies, while a flexi cap fund may hold very little.

## Flexi cap vs multi cap: SEBI rules

| Point | Flexi cap fund | Multi cap fund |
| --- | --- | --- |
| Minimum in equity | 65% | 75% |
| Large cap minimum | None | 25% |
| Mid cap minimum | None | 25% |
| Small cap minimum | None | 25% |
| Who decides the mix | Fund manager | SEBI rule first, then the manager |
| Tax | Equity fund rules | Equity fund rules |

SEBI ranks companies by market value: the first 100 are large cap, the next 150 are mid cap and the rest are small cap.

## How the 25% small-cap rule changes risk

Small-cap shares usually fall more than large-cap shares in a market crash and can be harder to sell. A multi cap fund cannot cut its small-cap share below 25% even if the manager expects a fall. That tends to mean bigger ups and downs.

As a simple illustration, suppose large caps fall 20%, mid caps 28% and small caps 35%:

- A multi cap fund with 40% large, 30% mid and 30% small would fall about 26.9%.
- A flexi cap fund with 70% large, 20% mid and 10% small would fall about 23.1%.

The same rule works in the other direction when small companies rise faster.

## What flexi cap freedom means in practice

The mix of a flexi cap fund depends on its manager. Many hold mostly large companies, but some hold much more in mid and small caps, and the mix can change. Two flexi cap funds can behave very differently, so look at the last few years of monthly portfolios rather than the category name. Our [guide to reading a factsheet](/blog/how-to-read-mutual-fund-factsheet) shows where to find this.

## Who each type suits

**Flexi cap** can suit someone who wants one actively managed equity fund and is happy to let the manager choose company sizes.

**Multi cap** can suit someone who wants a fixed minimum in mid and small companies, has at least seven to ten years, and can sit through a deep fall without selling.

If you already own a mid-cap or small-cap fund, a multi cap fund adds more of the same. If you own a large-cap or Nifty 50 fund, a flexi cap fund heavy in large caps may overlap with it.

## Tax on flexi cap and multi cap funds

Both are taxed as equity funds. Gains within 12 months are taxed at 20%. After 12 months, the first ₹1.25 lakh of yearly gains is exempt and the rest is taxed at 12.5%, plus cess. The [capital gains tax guide](/blog/capital-gains-tax-mutual-funds-shares) has worked examples.

## What to compare before choosing a fund

1. Actual large, mid and small-cap split over the last three years.
2. Expense ratio of the direct plan.
3. Returns against the fund's own benchmark over five years or more.
4. How long the current manager has run the fund.

You can estimate a monthly plan on the [SIP calculator](/calculators/sip). If you would rather not judge managers at all, read about [index funds](/blog/index-funds-india-guide).`,
  },
  {
    slug: "momentum-funds-india",
    title: "Momentum Funds in India: How They Work and Their Risks",
    metaTitle: "Momentum Funds in India: How They Work and Risks",
    excerpt:
      "Momentum funds buy shares that have risen most over 6 to 12 months. Learn how the Nifty 500 Momentum 50 index picks stocks, and why reversals hurt it more.",
    category: "Investing",
    readMinutes: 3,
    keyTakeaways: [
      "Momentum funds buy shares that have risen most over the past 6 to 12 months.",
      "They tend to fall harder when the market turns suddenly.",
      "They work better as an addition to a broad fund than a replacement.",
    ],
    faq: [
      { q: "Is a momentum fund the same as a trading strategy?", a: "The idea is similar, but the fund follows fixed rules and rebuilds twice a year. You do not have to track or trade shares yourself." },
      { q: "Is a SIP better than a lump sum for momentum funds?", a: "A SIP spreads your entry, which reduces the chance of putting everything in just before a reversal. It does not remove the risk." },
    ],
    date: "Jul 30, 2026",
    updated: "Dec 24, 2026",
    keywords: ["momentum funds india", "nifty 500 momentum 50 index", "momentum investing india", "active vs passive momentum funds", "momentum fund risk"],
    art: { variant: "chart", palette: "brass" },
    bodyMarkdown: `A momentum fund buys shares whose prices have risen the most over the past 6 to 12 months and replaces them when the trend fades. In India most are index funds that follow a rule-based index such as the Nifty 500 Momentum 50. They can do well in a steady rise, but tend to fall harder when the market turns suddenly.

## How the Nifty 500 Momentum 50 index picks shares

1. It starts with the companies in the Nifty 500.
2. Each gets a momentum score from its 6-month and 12-month price returns, adjusted for how much the price swings.
3. The 50 highest scores are selected. Weight depends on the score and on the company's free-float market value.
4. The list is rebuilt twice a year.

Other versions exist, such as the Nifty 200 Momentum 30, which picks 30 shares from a smaller list. The method documents are published on the [NSE Indices website](https://www.niftyindices.com/).

## Why momentum can work

Prices often move in trends for several months. One explanation is that investors react slowly to good news and then follow each other. Academic research in many markets has found this pattern, starting with a 1993 paper by Jegadeesh and Titman. A pattern in the past is not a promise, and it can disappear for years.

## The main risk: sharp reversals

When the market turns, a momentum index still holds the shares that rose most, and those are often the ones that fall fastest. The index is rebuilt only every six months, so it cannot react in between. Three things can hurt:

- **A sudden crash** after a long rally.
- **A quick change of leaders**, when beaten-down shares jump and the previous winners stall.
- **A sideways market**, where the index keeps buying high and selling low.

Compare a fund's fall with the Nifty 500 in the same months, not only its return over three years.

## Momentum index fund or active momentum fund

| Point | Index fund | Active fund |
| --- | --- | --- |
| Who picks shares | Published rules | Fund manager or in-house model |
| Cost | Usually lower | Usually higher |
| Can it reduce risk in a crash | No | Possibly |
| What to check | Tracking difference | Actual behaviour in past falls |

## Costs you may not notice

These indices replace many shares at each rebuild. The buying and selling costs sit inside the fund and reduce returns, on top of the expense ratio. You do not pay capital gains tax when the fund itself trades. You pay it only when you sell your units.

## Tax on momentum funds

Momentum funds are taxed as equity funds: 20% on gains within 12 months, and 12.5% above ₹1.25 lakh a year after that, plus cess. See [capital gains tax on mutual funds](/blog/capital-gains-tax-mutual-funds-shares).

## Where a momentum fund fits

A momentum fund is concentrated in one style, so it is better seen as an addition to a broad fund than a replacement for one. Before investing, ask whether you would keep it through two or three years of lagging the market. A high recent return is a weak reason to buy, because it means the trend has already run. A broad [index fund](/blog/index-funds-india-guide) or [flexi cap fund](/blog/flexi-cap-vs-multi-cap-funds) is a simpler starting point. The [SIP calculator](/calculators/sip) can show how a monthly plan grows at different returns.`,
  },
  {
    slug: "itr-filing-last-date-2026",
    title: "ITR Filing Last Date for AY 2026-27: Every Deadline in One Table",
    metaTitle: "ITR Filing Last Date AY 2026-27: All Due Dates",
    excerpt:
      "The ITR due date for salaried people was 31 July 2026. Belated returns close on 31 December 2026 and revised returns on 31 March 2027.",
    category: "Tax",
    readMinutes: 3,
    keyTakeaways: [
      "A belated return for FY 2025-26 can be filed until 31 December 2026.",
      "A return already filed can be revised until 31 March 2027, with a fee after 31 December.",
      "The July and August 2026 due dates were not extended.",
    ],
    faq: [
      { q: "Is there a last date if I have no tax to pay?", a: "Yes, the same dates apply if you are required to file. You must file when your income before deductions crosses the basic exemption limit, or in other cases such as very high bank deposits or foreign assets." },
      { q: "What is the ITR due date for next year?", a: "For income of tax year 2026-27, the return is due by 31 July 2027 for most salaried people and 31 August 2027 for non-audit business cases, unless the government changes it." },
    ],
    date: "Jul 30, 2026",
    updated: "Dec 24, 2026",
    keywords: ["itr filing last date 2026", "itr due date ay 2026-27", "itr deadline 31 july 2026", "income tax return last date", "belated return penalty"],
    art: { variant: "chart", palette: "forest" },
    bodyMarkdown: `The last date to file ITR for FY 2025-26 (AY 2026-27) was 31 July 2026 for ITR-1 and ITR-2, and 31 August 2026 for ITR-3 and ITR-4 without an audit. If you missed it, you can still file a belated return until 31 December 2026 with a late fee. A return you already filed can be revised until 31 March 2027.

## ITR due dates for AY 2026-27

| Who or what | Last date |
| --- | --- |
| ITR-1 and ITR-2 (salary, pension, house property, capital gains) | 31 July 2026 |
| ITR-3 and ITR-4 where no audit is needed | 31 August 2026 |
| Tax audit report | 21 October 2026 (extended) |
| Returns that need a tax audit | 21 November 2026 (extended) |
| Transfer pricing cases | 30 November 2026 |
| Belated return, with late fee | **31 December 2026** |
| Revised return, no extra fee | **31 December 2026** |
| Revised return, with a fee of up to ₹5,000 | 31 March 2027 |
| Updated return (ITR-U) | 31 March 2031 |

The July and August dates were not extended. Only the audit dates were, by a CBDT circular in 2026. Dates can change, so confirm on [incometax.gov.in](https://www.incometax.gov.in/) before you rely on one.

## What to do if you missed 31 July 2026

File a belated return now. The process is the same as a normal return, but you choose section 139(4). Our [step-by-step guide to a belated return](/blog/how-to-file-belated-return) covers it. You will pay a late fee of ₹1,000 or ₹5,000, and 1% a month on any unpaid tax. The [late fee guide](/blog/itr-late-filing-penalty-2026) shows how it adds up.

You also cannot choose the old tax regime or carry forward capital losses in a belated return.

## What changes after 31 December 2026

From 1 January 2027 you cannot file a first return for FY 2025-26 in the normal way. Only ITR-U remains, and it needs extra tax of 25% to 70% depending on how late you file. ITR-U cannot give you a refund, so anyone waiting for TDS back should file before the end of December.

If you already filed and only need to fix an error, you have until 31 March 2027, with a fee in the last three months. See [belated vs revised return](/blog/belated-vs-revised-itr-31-december-2026-deadline).

## Advance tax dates for income earned this year

Income from April 2026 to March 2027 falls under the Income-tax Act, 2025, which calls it tax year 2026-27. If your tax after TDS will be ₹10,000 or more, the final advance tax instalment is due on 15 March 2027. You can estimate the amount on the [income tax calculator](/calculators/income-tax).

## How to tell if a deadline has really been extended

An extension is real only if it appears on incometax.gov.in as a CBDT circular, order or press release. Forwarded messages often reuse an old year's notice, so check the assessment year and the date on the document.`,
  },
  {
    slug: "itr-late-filing-penalty-2026",
    title: "ITR Late Filing Fee and Interest for AY 2026-27, With an Example",
    metaTitle: "ITR Late Filing Penalty AY 2026-27: Fee and Interest",
    excerpt:
      "The ITR late fee is ₹1,000 for income up to ₹5 lakh and ₹5,000 above it, plus 1% a month on unpaid tax. See a worked example for a December 2026 filing.",
    category: "Tax",
    readMinutes: 3,
    keyTakeaways: [
      "The late fee is ₹1,000 up to ₹5 lakh of total income and ₹5,000 above it.",
      "Unpaid tax also attracts 1% simple interest a month.",
      "Belated returns for FY 2025-26 close on 31 December 2026.",
    ],
    faq: [
      { q: "Can the ITR late fee be waived?", a: "There is no general waiver. The portal adds it before you can submit. In cases of genuine hardship you can apply for condonation of delay, which the department decides case by case." },
      { q: "What was the due date if I file ITR-4?", a: "For ITR-3 and ITR-4 without an audit it was 31 August 2026, so section 234A interest starts from 1 September 2026." },
    ],
    date: "Jul 30, 2026",
    updated: "Dec 24, 2026",
    keywords: ["itr late filing penalty 2026", "belated return penalty", "late fee for filing itr", "itr late fee ay 2026-27", "belated return cost"],
    art: { variant: "chart", palette: "brass" },
    bodyMarkdown: `Filing your FY 2025-26 return after the due date costs a late fee of ₹1,000 if your total income is up to ₹5 lakh, or ₹5,000 if it is higher. If tax is still unpaid, you also pay 1% simple interest for every month or part of a month. There is no late fee if your income is below the basic exemption limit and you were not required to file.

## ITR late fee under section 234F

| Your income | Late fee |
| --- | --- |
| Below the basic exemption limit (₹4 lakh in the new regime) | Nil |
| Above that, with total income up to ₹5,00,000 | ₹1,000 |
| Total income above ₹5,00,000 | ₹5,000 |

The fee is a flat amount. It is the same whether you are one day or five months late. People who must file for another reason, such as holding foreign assets, can be charged even if their income is below the limit.

## Interest on unpaid tax

Three separate charges can apply, each at 1% a month:

- **Section 234A:** on unpaid tax from the day after the due date until you file. Part of a month counts as a full month.
- **Section 234B:** from 1 April 2026, if your tax after TDS was ₹10,000 or more and you paid less than 90% of it as advance tax.
- **Section 234C:** for missing the quarterly advance tax dates during the year.

If TDS already covered all your tax, there is no interest and you pay only the late fee.

## Worked example: filing on 28 December 2026

A salaried person has total income above ₹12 lakh. After TDS, ₹18,000 of tax on freelance income and interest is unpaid. No advance tax was paid. The due date was 31 July 2026.

| Charge | Working | Amount |
| --- | --- | --- |
| Late fee | Income above ₹5 lakh | ₹5,000 |
| 234A interest | ₹18,000 × 1% × 5 months (August to December) | ₹900 |
| 234B interest | ₹18,000 × 1% × 9 months (April to December) | ₹1,620 |
| 234C interest | Missed quarterly instalments | ₹909 |
| **Total on top of the ₹18,000 tax** | | **₹8,429** |

The late fee stays the same each month, but the interest keeps growing, so pay the tax first if you need more time to finish the return.

## Costs that do not appear on the challan

- Capital and business losses for the year cannot be carried forward. A ₹80,000 long-term loss could have saved up to ₹10,000 of tax on later gains at 12.5%.
- You cannot choose the old tax regime in a belated return, so HRA and 80C claims are lost for the year.
- Interest on your refund counts from the date you file, not from 1 April.

## The last date to file late

A belated return for FY 2025-26 can be filed until 31 December 2026. After that, an updated return (ITR-U) needs extra tax of 25% to 70% of the tax and interest due. Follow our [steps to file a belated return](/blog/how-to-file-belated-return), and use the [income tax calculator](/calculators/income-tax) to check the tax itself. If nothing is payable, read whether the [late fee applies with zero tax due](/blog/penalty-for-filing-itr-after-31-july).`,
  },
  {
    slug: "income-tax-act-2025-vs-1961",
    title: "Income-tax Act 2025 vs 1961: New Section Numbers and Changes",
    metaTitle: "Income-tax Act 2025 vs 1961: New Section Numbers List",
    excerpt:
      "The Income-tax Act 2025 applies to income from 1 April 2026. See the new number for 80C, 87A, 24(b), 234F and other sections, and which rules have changed.",
    category: "Tax",
    readMinutes: 3,
    keyTakeaways: [
      "The Income-tax Act, 2025 applies to income earned from 1 April 2026.",
      "FY 2025-26 returns still use the 1961 Act.",
      "Section 80C is now 123 and section 87A is now 156.",
    ],
    faq: [
      { q: "Do I need to know the new section numbers to file?", a: "No. The portal shows the right fields for the year you select. The numbers help mainly when you read notices, salary declarations or older articles." },
      { q: "Are notices and cases under the 1961 Act still valid?", a: "Yes. Proceedings for earlier years continue under the 1961 Act." },
    ],
    date: "Jul 30, 2026",
    updated: "Dec 24, 2026",
    keywords: ["income tax act 2025", "income tax act 2025 vs 1961", "new income tax act india", "section mapping old to new", "income tax act 2025 individual taxpayers"],
    art: { variant: "chart", palette: "deep" },
    bodyMarkdown: `The Income-tax Act, 2025 replaced the 1961 Act from 1 April 2026. It applies to income earned from that date, called tax year 2026-27. Income of FY 2025-26, filed as AY 2026-27, is still taxed under the 1961 Act. Slabs and most limits are the same, but nearly every section has a new number: 80C is now 123 and 87A is now 156.

## Old and new section numbers

| Topic | 1961 Act | 2025 Act |
| --- | --- | --- |
| Investments and insurance up to ₹1.5 lakh | 80C | 123 |
| NPS contributions | 80CCD | 124 |
| Health insurance | 80D | 126 |
| Education loan interest | 80E | 129 |
| Donations | 80G | 133 |
| Rent paid without HRA | 80GG | 134 |
| Savings and deposit interest | 80TTA, 80TTB | 153 |
| Rebate for lower incomes | 87A | 156 |
| New tax regime | 115BAC | 202 |
| Standard deduction | 16 | 19 |
| Home loan interest | 24 | 22 |
| Presumptive business income | 44AD, 44ADA, 44AE | 58 |
| Short-term gains on listed equity | 111A | 196 |
| Long-term gains, other assets | 112 | 197 |
| Long-term gains on listed equity | 112A | 198 |
| Crypto and other virtual digital assets | 115BBH | 194 |
| Filing a return | 139 | 263 |
| Processing and scrutiny | 143 | 270 |
| Interest for late filing and advance tax | 234A, 234B, 234C | 423, 424, 425 |
| Late filing fee | 234F | 428 |
| Tax collected at source | 206C | 394 |

You can read the full text on the [Income Tax Department website](https://www.incometax.gov.in/).

## Which Act applies to your return

| Income earned in | Called | Act |
| --- | --- | --- |
| April 2025 to March 2026 | FY 2025-26, AY 2026-27 | 1961 |
| April 2026 to March 2027 | Tax year 2026-27 | 2025 |

So a belated return you file in December 2026 for FY 2025-26 still uses sections 139(4) and 234F. Advance tax you pay now for this year's income falls under the 2025 Act.

## Tax year replaces previous year and assessment year

The 1961 Act used two labels for the same income: the previous year in which you earned it and the assessment year in which it was taxed. The 2025 Act uses one label, the tax year, which runs from 1 April to 31 March.

## What stayed the same for individuals

- New regime slabs from nil up to ₹4 lakh to 30% above ₹24 lakh.
- The ₹75,000 standard deduction and the rebate up to ₹12 lakh of taxable income in the new regime.
- The ₹1.5 lakh and ₹50,000 old-regime limits for investments and NPS.
- Equity gains taxed at 20% short term, and 12.5% long term above ₹1.25 lakh.

Our guide to the [new tax regime for FY 2026-27](/blog/new-tax-regime-fy-2026-27) shows the tax at different salaries.

## What did change from April 2026

- **HRA:** Bengaluru, Hyderabad, Pune and Ahmedabad joined the [cities with the 50% limit](/blog/hra-exemption-calculator-india), under the new Income-tax Rules.
- **Forms:** Form 121 replaced Forms 15G and 15H, and Form 124 replaced Form 12BB for declaring proofs to your employer.
- **Revised returns:** the time limit grew from 9 to 12 months after the end of the year, with a fee in the last three months. This also covers returns for FY 2025-26.
- **Filing dates:** non-audit business returns are due on 31 August instead of 31 July.

You can compare your own tax in both regimes on the [income tax calculator](/calculators/income-tax).`,
  },
  {
    slug: "ai-agents-explained",
    title: "What Are AI Agents? How They Work, Uses and Risks",
    metaTitle: "What Are AI Agents? Examples, Uses and Risks",
    excerpt: "An AI agent plans steps and uses tools to finish a task, while a chatbot only replies. See how agents work, simple examples and which limits to set first.",
    category: "AI Tools",
    readMinutes: 3,
    keyTakeaways: [
      "A chatbot answers. An agent plans steps and uses tools to act.",
      "Small errors add up over many steps.",
      "Require approval before an agent sends, buys, deletes or pays.",
    ],
    faq: [
      { q: "Is ChatGPT an AI agent?", a: "The basic chat is a chatbot. It acts as an agent when it uses features that browse, run code or work in other apps to finish a task." },
      { q: "Do I need to code to build an agent?", a: "Not always. Some tools let you set one up with plain instructions. Coding helps when you need to connect your own systems or test it well." },
    ],
    date: "Jul 30, 2026",
    updated: "Dec 24, 2026",
    keywords: ["ai agents explained", "what are ai agents", "ai agent use cases", "autonomous ai", "ai agents 2026", "ai tools"],
    art: { variant: "nodes", palette: "deep" },
    bodyMarkdown: `An AI agent is software that is given a goal, plans the steps and uses tools such as a browser, email or files to finish the job. A chatbot answers a question. An agent acts. For example, a chatbot can suggest three trains, while an agent could search, compare and fill in the booking form, then stop for you to approve the payment.

## AI agent vs chatbot vs automation

| Point | Chatbot | Simple automation | AI agent |
| --- | --- | --- | --- |
| What you give it | A question | Fixed rules | A goal |
| Chooses its own steps | No | No | Yes |
| Uses other apps | Sometimes | Yes, as set up | Yes |
| Handles something unexpected | Can discuss it | Usually fails | Tries another way |
| Main risk | Wrong answer | Rule out of date | Wrong action |

## How an AI agent works

1. **Goal:** you say what a finished job looks like.
2. **Plan:** the AI model breaks it into steps.
3. **Act:** it uses a tool, such as a search or a spreadsheet.
4. **Check:** it reads the result and decides what to do next.
5. **Stop:** it finishes, asks you or reaches a limit.

Agents connect to other apps through standard links. One common standard is the [Model Context Protocol](/ai-tools/what-is-mcp), or MCP.

## Examples of what agents can do

- Read a folder of invoices and list supplier, date and amount in a sheet
- Collect prices from five websites into a table
- Sort support emails and draft replies for a person to send
- Find a bug in code, change it and run the tests

These tasks have a clear end and a result you can check. You can see more in [MCP use cases](/ai-tools/mcp-use-cases).

## Risks of AI agents

- **Small mistakes grow.** If each step is right 95% of the time, a 10-step job is fully right only about 60% of the time.
- **Hidden instructions.** A web page or email can contain text written to mislead the agent. This is called prompt injection.
- **Too much access.** An agent logged in to your email can do anything you can do there.
- **Cost.** An agent may use far more credits than a chat because it takes many steps.

## Rules to set before you use one

1. Give it access only to the folder or account it needs.
2. Start with read-only tasks.
3. Require your approval before it sends, buys, deletes or pays.
4. Do not give it bank passwords, card details or OTPs.
5. Keep a log and check the first few runs step by step.

## Should you let an agent handle money?

Let it collect and arrange information, not move funds. It can list your subscriptions, but you should cancel them. No agent can promise trading profit, and ads for "AI trading agents" with fixed returns are a common scam. See [how to use AI for personal finance](/blog/best-ai-tools-for-personal-finance).

## Do you need an agent?

If a normal prompt or a fixed rule does the job, use that. It is cheaper and easier to check. An agent makes sense when the steps change each time and you can judge the result. To see what tools exist, browse the [AI tools directory](/ai-tools).`,
  },
  {
    slug: "ai-vs-human-jobs-2026",
    title: "Will AI Take My Job? How to Check Your Risk, Task by Task",
    metaTitle: "Will AI Replace My Job? Check Your Risk Task by Task",
    excerpt: "AI replaces tasks before it replaces whole jobs. List your weekly tasks, mark what AI can do and see which skills to build, with an example you can copy.",
    category: "AI Tools",
    readMinutes: 3,
    keyTakeaways: [
      "AI takes over tasks before it replaces whole jobs.",
      "Mark last week's tasks as AI can do, AI can help or needs you.",
      "Checking AI work and knowing your subject are useful skills to build.",
    ],
    faq: [
      { q: "Are IT jobs in India at risk?", a: "Entry-level work such as basic testing and simple code is more exposed. Work that needs an understanding of the client's business and responsibility for the system is less so." },
      { q: "Should I change my career because of AI?", a: "Not on a headline alone. Do the task check first. If most of your hours are highly exposed, move towards a nearby role that uses what you already know." },
    ],
    date: "Jul 30, 2026",
    updated: "Dec 24, 2026",
    keywords: ["ai vs human jobs", "jobs ai can replace", "ai replacing jobs 2026", "will ai take my job", "ai job displacement", "ai capabilities"],
    art: { variant: "nodes", palette: "brass" },
    bodyMarkdown: `AI is more likely to take over some of your tasks than your whole job. Routine work on a screen, such as basic data entry, first drafts and simple support replies, is the most exposed. Work that needs physical skill, trust, judgement or legal responsibility is less so. No one can give an exact list of safe jobs, but you can check your own by looking at your tasks.

## Which tasks are most exposed to AI

| More exposed | Less exposed |
| --- | --- |
| Typing data from one form to another | Repairing, nursing, cooking, site work |
| Standard replies and basic reports | Talks with an upset customer or client |
| Simple translation and transcription | Decisions someone must sign for |
| First drafts of common documents | Knowing the local market and people |
| Basic code from clear instructions | Deciding what should be built |

This describes tasks, not people. Most jobs have some of both.

## What the research says

The World Economic Forum's [Future of Jobs Report 2025](https://www.weforum.org/publications/the-future-of-jobs-report-2025/) surveyed large employers. It estimated that by 2030 about 170 million jobs would be created and 92 million displaced worldwide, from all causes and not only AI. It is a forecast based on what employers expect, so treat it as a guide and not a fact.

## Check your own job in 15 minutes

1. List the tasks you did last week with the hours for each.
2. Mark each one: A if AI could do it now, B if AI could help, C if it needs you.
3. Add up the hours.

Example for an accounts assistant with a 40-hour week:

| Task | Hours | Mark |
| --- | --- | --- |
| Entering bills | 14 | A |
| Matching payments | 10 | B |
| Calling customers about dues | 8 | C |
| Preparing files for the CA | 5 | B |
| Solving supplier problems | 3 | C |

Here 14 of 40 hours, or 35%, are highly exposed. The useful step is to learn the software that does those entries, become the person who checks it, and take on more of the C work.

## Skills that are worth building

- **Checking AI work.** Someone has to find the wrong figure.
- **Your subject.** The better you know it, the easier it is to spot errors.
- **Clear writing and speaking.** This is needed to brief both people and tools.
- **Using data.** A good grip of spreadsheets helps in most offices. Start with [AI prompts for Excel formulas](/blog/best-ai-for-excel-spreadsheets).

A costly "AI expert" course is not the first step. Use a free tool on your own work for a month, following the [AI prompt guide](/blog/ai-prompt-engineering-guide).

## Protect your finances as well

A change of job is easier with savings. Work out three to six months of costs on the [emergency fund calculator](/calculators/goal-emergency-fund). Keep your own health insurance, because employer cover usually ends with the job. Update your CV before you need it, with the free [resume builder](/resume-builder).

## If your employer brings in AI

Ask which tasks will change, who checks the output and what training is offered. Offer to test it. If you lose your job, ask for your notice pay, unused leave and gratuity in writing. Gratuity rules are explained in our [gratuity guide](/blog/gratuity-rules-india-2026).`,
  },
  {
    slug: "best-tax-saving-investments-india",
    title: "Tax-Saving Investments Under 80C and Beyond: Full Comparison",
    metaTitle: "Best Tax-Saving Investments in India: 80C and NPS (2026)",
    excerpt:
      "Compare ELSS, PPF, NPS, SSY, NSC and tax-saving FDs on return, lock-in and tax for FY 2026-27, and see why they help only in the old tax regime.",
    category: "Tax",
    readMinutes: 3,
    keyTakeaways: [
      "The 80C limit is ₹1.5 lakh, plus ₹50,000 more through NPS.",
      "These deductions work only in the old regime.",
      "EPF, tuition fees and home loan principal use up the same 80C limit.",
    ],
    faq: [
      { q: "Can I invest in a tax-saving product just for the return?", a: "Yes. In the new regime, compare them like any other investment. PPF and Sukanya Samriddhi still pay tax-free interest, while a tax-saving FD has little to offer over a normal FD." },
    ],
    date: "Jul 30, 2026",
    updated: "Dec 24, 2026",
    keywords: ["best tax saving investments india", "80c deductions", "tax saving options", "elss vs ppf", "nps tax benefit", "how to save income tax"],
    art: { variant: "chart", palette: "forest" },
    bodyMarkdown: `The main tax-saving investments in India are ELSS, PPF, EPF, NPS, Sukanya Samriddhi, NSC and five-year tax-saving FDs. Together they can reduce taxable income by up to ₹1.5 lakh, plus ₹50,000 more through NPS. The deduction exists only in the old tax regime. In the new regime, which is the default, none of your own investments reduce your tax.

In the Income-tax Act, 2025, section 80C is section 123 and the NPS deduction is in section 124.

## Tax-saving investments compared (FY 2026-27)

| Investment | Return | Lock-in | Tax on returns |
| --- | --- | --- | --- |
| ELSS mutual fund | Market-linked | 3 years | 12.5% on yearly gains above ₹1.25 lakh |
| PPF | 7.1% | 15 years, partial from year 7 | None |
| EPF | 8.25% for FY 2025-26 | Until retirement, with partial access | None after 5 years of service |
| NPS Tier 1 | Market-linked | Until 60, limited early access | 60% of corpus tax-free; pension taxed |
| Sukanya Samriddhi | 8.2% | 21 years from opening | None |
| NSC | 7.7% | 5 years | Slab rate |
| SCSS (age 60+) | 8.2% | 5 years | Slab rate |
| Tax-saving FD | 6.05% at SBI | 5 years | Slab rate |

The small-savings rates are for October to December 2026. The FD rate is from [SBI's deposit page](https://sbi.co.in/web/interest-rates/deposit-rates/retail-domestic-term-deposits), effective 15 December 2026.

## Check your regime before you invest

Take a salary of ₹18 lakh with these old-regime claims: ₹1.5 lakh under 80C, ₹50,000 in NPS, ₹25,000 of health insurance and ₹2 lakh of home loan interest.

| | Tax with cess |
| --- | --- |
| Old regime, no claims | ₹3,51,000 |
| Old regime, all claims above | ₹2,18,400 |
| New regime, no claims | **₹1,50,800** |

The claims save ₹1,32,600 within the old regime, yet the new regime is still ₹67,600 cheaper. Check your own case on the [income tax calculator](/calculators/income-tax) or the [regime break-even table](/tax-regime-break-even) before locking money away.

## Which investment suits which need

- **Growth with a short lock-in:** ELSS. It can lose value, so three years is a minimum, not a plan.
- **Safe and tax-free:** PPF, or Sukanya Samriddhi if you have a daughter under 10.
- **Retirement:** NPS, for the extra ₹50,000 deduction.
- **Fixed five-year money:** NSC pays more than SBI's tax-saving FD at present.
- **Regular income after 60:** [SCSS](/blog/senior-citizen-savings-scheme-2026).

For a closer look at the three most common choices, read [ELSS vs PPF vs NPS](/blog/elss-vs-ppf-vs-nps).

## Count what you already have in the 80C limit

Your EPF contribution, life insurance premium, children's tuition fees and home loan principal share the same ₹1.5 lakh limit. If your own EPF contribution is ₹90,000 a year, only ₹60,000 of the limit is left. Many salaried people need far less new investment than they think.

## Deductions that are not investments

Health insurance premiums (up to ₹25,000, or ₹50,000 for senior citizens), education loan interest and home loan interest are separate from 80C. Our guide on [how to save income tax](/blog/how-to-save-income-tax) covers these and the few deductions that work in the new regime.

## Deadline for this year

Investments must be made by 31 March 2027 to count for FY 2026-27. Employers usually ask for proof between December and February. If you miss that, you can still claim in your return, as long as you file on time under the old regime.`,
  },
  {
    slug: "best-ai-tools-for-personal-finance",
    title: "How to Use AI for Personal Finance Safely (With Prompts)",
    metaTitle: "AI for Personal Finance: What to Use It for, and Risks",
    excerpt:
      "Use AI to sort expenses, explain a loan offer or test a budget, not to pick investments. See what to share, what to hide and how to check the maths.",
    category: "AI + Money",
    readMinutes: 3,
    keyTakeaways: [
      "AI is useful for sorting expenses and explaining documents.",
      "Remove account numbers, PAN and Aadhaar before you paste anything.",
      "Check every sum with a calculator and every rate at its source.",
    ],
    faq: [
      { q: "Can an AI tool connect to my bank account?", a: "Some budgeting apps can read account data with your consent through India's Account Aggregator system. General chat assistants do not need your bank login, and you should never give it to them." },
      { q: "Is a paid AI plan needed for budgeting?", a: "No. A free plan can group a month of expenses and explain documents. Paid plans mainly raise usage limits and file sizes." },
    ],
    bodyMarkdown: `AI assistants such as ChatGPT, Claude and Gemini are useful for three money jobs: sorting expenses, explaining documents and testing "what if" plans. They are weak at current rates, tax rules and exact sums unless you give them the figures. Remove account numbers and other personal details before you paste anything, and check every number with a calculator.

## What AI does well and badly with money

| Task | Use AI? | How to check |
| --- | --- | --- |
| Group a month of expenses | Yes | Totals should match your statement |
| Explain a loan or policy document | Yes | Read the clause it points to |
| Build a first budget | Yes | Compare with what you really spent |
| Work out EMI, SIP or tax | With care | Use a calculator |
| Tell you today's FD or loan rate | No, unless it shows the source | Open the bank's page |
| Pick a share or fund | No | It cannot predict prices |

## How to sort your expenses with AI

1. Download last month's statement as a spreadsheet.
2. Delete your name, account number, UPI IDs and phone numbers. Keep date, description and amount.
3. Paste it with this prompt: "Group these transactions into rent, food, transport, bills, EMI, shopping and other. Show the total for each group. List any item you are unsure about."
4. Check that the group totals add up to the statement total.
5. Ask: "Which three groups could I cut by 10% without touching rent, EMI or medicine?"

You can then move the totals into the [budget planner](/tools/budget-planner).

## Prompts for bigger decisions

- **Can I afford this?** "I earn ₹70,000 in hand and spend ₹52,000. I have ₹1.5 lakh saved. What happens to my savings over 12 months if I take a ₹9,000 EMI? Show each month."
- **Understand a loan offer:** "List every fee in this offer, when it is charged and what question I should ask the lender."
- **Compare two policies:** "Make a table of waiting periods, room rent limit, co-pay and exclusions. Quote the page number."

Our [finance prompts library](/finance-prompts) has more to copy.

## What never to share with an AI tool

- Passwords, PINs, OTPs and CVV numbers
- Full card, account, PAN or Aadhaar numbers
- Someone else's documents without their consent

Many free AI tools may use chats to improve their models unless you turn this off in the settings. Look for that switch first.

## Why AI gets money answers wrong

An AI model can state an old rule with full confidence. Indian tax slabs, the PF wage ceiling and repo rate all changed recently, so an answer based on older data can be wrong. Give the current figure yourself, or ask for a link to the official page and open it.

## Where a person is better

AI is not registered with SEBI and does not know your whole situation. For tax notices, property deals, a will or a large investment, pay a qualified professional. Use AI to prepare your questions.

Verify the sums on the [income tax calculator](/calculators/income-tax), [EMI calculator](/calculators/emi) or [SIP calculator](/calculators/sip). To connect an assistant to your own files, see [Claude for finance](/ai-tools/claude-for-finance).`,
    date: "Jul 10, 2026",
    updated: "Dec 24, 2026",
    keywords: ["best ai tools for finance", "ai budgeting apps"],
    art: { variant: "spark", palette: "forest" },
  },
  {
    slug: "sip-vs-lumpsum",
    title: "SIP vs Lump Sum: Which One to Choose, With Examples",
    metaTitle: "SIP vs Lump Sum: Which Is Better? Worked Examples",
    excerpt:
      "A lump sum gains more if markets rise steadily; spreading it out helps if they fall first. See ₹12 lakh invested both ways and which suits your situation.",
    category: "Mutual Funds",
    readMinutes: 3,
    date: "Oct 20, 2026",
    updated: "Dec 24, 2026",
    keywords: ["sip vs lumpsum", "sip vs lump sum", "mutual fund investing", "rupee cost averaging", "lump sum investment india"],
    art: { variant: "chart", palette: "brass" },
    keyTakeaways: [
      "Use a SIP when you invest from monthly income.",
      "A lump sum does better in a steady rise; spreading it out does better if prices fall first.",
      "Time invested, fund type and cost matter more than the method.",
    ],
    bodyMarkdown:
      `If you invest from your salary, use a SIP, because you do not have a lump sum to choose. If you already hold a large amount, investing it at once gives more time in the market and does better when prices rise steadily. Spreading it over 6 to 12 months does better if prices fall soon after you start. Neither is always the winner.

## SIP vs lump sum: key differences

| Point | SIP | Lump sum |
| --- | --- | --- |
| How you invest | Fixed amount every month | All at once |
| Money needed | From ₹100 or ₹500 a month | The full amount |
| Main risk | Later instalments buy at higher prices | Investing just before a fall |
| Best measure of return | XIRR | CAGR |
| Suits | Regular income | Bonus, inheritance, sale proceeds |

## Same ₹12 lakh, invested both ways for one year

Suppose you have ₹12 lakh. You either invest it today or put in ₹1 lakh a month for 12 months. The value is measured one year after the start, with prices moving evenly.

| What the market does in the year | Lump sum | ₹1 lakh a month |
| --- | --- | --- |
| Rises 12% | ₹13.44 lakh | ₹12.75 lakh |
| Falls 20% | ₹9.60 lakh | ₹10.61 lakh |
| Falls 20%, then fully recovers | ₹12.00 lakh | ₹13.39 lakh |

This leaves out the interest you could earn on the uninvested part. It shows the trade-off clearly: spreading out gives up some gain in a rising year to soften a falling one.

## SIP and lump sum over 10 years

At an assumed 12% a year, a SIP of ₹10,000 a month for 10 years (₹12 lakh in total) grows to about ₹23.23 lakh. ₹12 lakh invested on day one grows to about ₹37.27 lakh. The gap is not proof that a lump sum is better. The SIP money arrived over 10 years and was invested for about five on average. Test your own amounts on the [SIP calculator](/calculators/sip) and [lump sum calculator](/calculators/lumpsum).

## When a SIP makes sense

- You earn monthly and invest what is left.
- You are new and want to get used to price swings.
- The goal is at least five to seven years away.

## When a lump sum makes sense

- You already have the money and will not need it for many years.
- You could watch it drop 20% or more without selling.
- You are investing in something with small price swings, such as an FD or a short-term debt fund.

## A middle path: the systematic transfer plan

With a systematic transfer plan (STP), you put the full amount in a liquid fund and move a fixed part to an equity fund every month, often over 6 to 12 months. Each transfer counts as a sale of the liquid fund, so any gain is taxed at your slab rate.

## What matters more than SIP or lump sum

How long you stay invested, the kind of fund you pick and its cost usually matter more than this choice. Keep an [emergency fund](/blog/emergency-fund-guide) first so you are not forced to sell in a fall. If your target is a fixed figure, see [how much SIP you need for ₹1 crore](/blog/sip-to-become-crorepati).`,
    faq: [
      { q: "Can I do both SIP and lump sum together?", a: "Yes. Many people run a SIP from salary and add a lump sum when they get a bonus. Most funds let you do both in the same folio." },
      { q: "Is a SIP safer than a lump sum?", a: "It reduces the risk of investing everything at a high price. Once the money is invested, both carry the same market risk." },
    ],
  },
  {
    slug: "how-to-improve-credit-score",
    title: "How to Improve Your Credit Score: 8 Steps That Work",
    metaTitle: "How to Improve Your Credit Score in India: 8 Steps",
    excerpt:
      "Pay every EMI and card bill on time, keep card use under 30% of the limit and fix report errors. See what helps first and what a better rate could save.",
    category: "Credit",
    readMinutes: 3,
    keyTakeaways: [
      "Pay every EMI and card bill on time and keep card use below about 30%.",
      "You can get one free full report a year from each of the four bureaus.",
      "Disputes must be resolved within 30 days.",
    ],
    faq: [
      { q: "Does checking my own score lower it?", a: "No. Your own check is a soft enquiry. Only a check by a lender after you apply is a hard enquiry." },
      { q: "Does my salary affect my credit score?", a: "No. The score uses only borrowing and repayment records. Lenders look at income separately." },
      { q: "Why is my score different at each bureau?", a: "Each bureau has its own formula and may hold slightly different data. Check all four reports before a big loan." },
    ],
    bodyMarkdown: `To improve your credit score, pay every EMI and card bill by the due date, keep card balances below about 30% of the limit, and correct mistakes in your credit report. Clearing a high card balance or fixing an error can show up within weeks. Recovering from missed payments takes months of on-time payment. In India scores run from 300 to 900.

## 8 steps to improve your credit score

1. **Get your report.** Each of the four bureaus, TransUnion CIBIL, Experian, Equifax and CRIF High Mark, must give you one free full report every calendar year.
2. **Dispute mistakes.** Look for loans you never took, closed loans shown as open and wrong late payments. Bureaus and lenders have 30 days to resolve a dispute, and must pay you ₹100 a day after that.
3. **Set up auto-debit.** Cover at least the minimum due on cards, and the full EMI on loans. Then pay the rest of the card bill yourself.
4. **Clear overdue amounts first.** An account that is still overdue does more harm than an old late payment.
5. **Bring card use down.** On a ₹1,00,000 limit, try to keep the reported balance under ₹30,000. Pay before the statement date if you spend more.
6. **Ask for a higher limit**, if you will not spend more. The same balance then uses a smaller share.
7. **Space out applications.** Each loan or card application adds a hard enquiry.
8. **Keep your oldest card open** if it has no yearly fee. A longer record helps.

Do not pay anyone who promises to remove correct entries. Nobody can.

## How long each fix takes to show

| Action | When it can show |
| --- | --- |
| Paying down a card balance | After the lender's next report to the bureau |
| Correcting an error | Up to 30 days |
| On-time payments after a default | Several months or more |
| A new credit history | About six months |

Since 1 July 2026, RBI requires lenders to send data to bureaus every week, so changes can appear sooner than under the older fortnightly cycle.

## If you have no credit history

Lenders have nothing to judge. A credit card issued against a fixed deposit is one way to begin. Use it for a small bill and pay in full each month. A small loan taken only to build a score costs interest you do not need to pay.

## "Settled" is not the same as "closed"

If a lender accepts less than you owe, the account is marked "settled". Future lenders read this as a loss. If you can, pay the remaining amount, ask for a no-dues certificate, and get the status changed to "closed".

## What a better loan rate is worth

| ₹50 lakh home loan, 20 years | EMI | Total interest |
| --- | --- | --- |
| 9.0% | ₹44,986 | ₹57.97 lakh |
| 8.5% | ₹43,391 | ₹54.14 lakh |
| **Difference** | **₹1,595 a month** | **₹3.83 lakh** |

A higher score can help you get a lower rate, but the lender also looks at income, job and existing EMIs. Check your limit on the [home loan eligibility calculator](/calculators/home-loan-eligibility) and the EMI on the [EMI calculator](/calculators/emi).

For how the score is built and how to read a report, see our [credit score guide](/credit-score) and [how to check your CIBIL score](/blog/cibil-score-check-improve-guide). If card debt is the problem, compare a [personal loan with card interest](/blog/personal-loan-vs-credit-card).`,
    date: "Nov 18, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "improve credit score",
      "credit score improvement",
      "credit score tips",
      "boost credit score",
      "improve credit score in 3 months",
      "cibil score tips",
      "credit score increase",
    ],
    art: { variant: "card", palette: "berry" },
  },
  {
    slug: "work-faster-with-ai",
    title: "How to Work 10x Faster with AI: A Practical Playbook",
    excerpt:
      "The exact workflows professionals use to save hours every week - with copy-paste prompts you can start using today.",
    category: "Productivity",
    readMinutes: 11,
    date: "Jul 2, 2026",
    keywords: ["work faster with ai", "best ai prompts"],
    art: { variant: "nodes", palette: "forest" },
  },
  {
    slug: "how-to-make-money-with-ai",
    title: "How to Make Money With AI: 5 Realistic Ways to Start",
    metaTitle: "How to Make Money With AI in India: 5 Realistic Ways",
    excerpt:
      "Selling a service you do faster with AI is the quickest way to earn. Compare five options by cost, time and risk, with a pricing example and tax rules.",
    category: "AI + Money",
    readMinutes: 3,
    keyTakeaways: [
      "Selling a service you already know is the quickest way to start.",
      "Content sites, products and videos usually take months to earn.",
      "No AI trading tool can promise fixed returns.",
    ],
    faq: [
      { q: "Do I need to know coding?", a: "No, for writing, design, video or research services. Basic coding helps if you want to set up automation for businesses." },
      { q: "Which AI tools do I need to begin?", a: "One general assistant on a free plan is enough to test an idea. Pay for a tool only when a client's work needs it." },
    ],
    bodyMarkdown: `The most realistic way to make money with AI is to sell a service you already understand and use AI to do it faster. Clients pay for the finished result, not for the tool. Content sites, digital products and videos can also earn, but usually take months. None of these is automatic income, and anyone promising that is selling you something.

## Five ways to earn with AI compared

| Way | Money to start | Time to first payment | Main risk |
| --- | --- | --- | --- |
| Freelance service: writing, design, video, data | Low | Weeks | Clients can do the easy parts themselves |
| Setting up AI tools for small businesses | Low | Weeks to months | You must support what you build |
| Digital products: templates, guides | Low | Months | Many similar products |
| Content site or newsletter | Low to medium | Many months | Search traffic can fall |
| Short videos or a YouTube channel | Low | Many months | Rules on mass-produced content |

We do not quote incomes, because there is no reliable data for them.

## Start with a service: a worked example

Suppose you write product descriptions for online shops.

- A shop needs 40 descriptions and you charge ₹150 each: ₹6,000.
- Without AI, each takes 25 minutes, or about 17 hours in all. That is ₹360 an hour.
- With AI drafts that you check and rewrite, each takes 10 minutes, or about 7 hours. That is ₹900 an hour.

The gain is your time. It lasts only if the quality stays high, so spend part of it on checking facts and matching the brand's tone.

## How to get the first paying client

1. Pick one service for one type of customer, such as captions for local restaurants.
2. Make two samples and label them as samples.
3. Contact 20 businesses with one specific idea each.
4. Offer a small paid trial with a clear result and date.
5. Ask for a testimonial only after the work is done.

Our guide to [freelancing platforms](/blog/best-freelancing-platforms-india) covers fees. For work you can do beside a job, see [side hustles in India](/blog/side-hustles-india-2026).

## What to tell clients about AI

Say that you use it if the client asks or if the contract covers it. Do not paste a client's private data into a tool without permission. Check the tool's terms for commercial use. Fully AI-made work may not get copyright protection, so mention that if the client needs to own it.

## Rules on publishing AI content

- **Google Search** does not ban AI content. It does act against pages made in bulk with little value.
- **YouTube** asks creators to label realistic altered or synthetic video, and does not pay for mass-produced or repetitive content. See [how YouTube pays](/blog/youtube-channel-earn-money-india).
- **India's IT rules** now require labels on AI-made audio and video that looks real.

## Warning signs

- A paid course that shows income screenshots but no working examples
- A "job" that asks for a deposit
- An AI trading bot with fixed monthly returns. No tool can promise that.

## Tax on AI income

It is business or professional income, taxed at your slab rate after expenses such as software. GST registration is needed when service turnover crosses ₹20 lakh in most states. Estimate your tax on the [income tax calculator](/calculators/income-tax), and bill clients with the [invoice generator](/tools/invoice-generator).`,
    date: "Jul 12, 2026",
    updated: "Dec 24, 2026",
    keywords: ["make money with ai", "ai side hustle", "earn money with ai"],
    art: { variant: "coins", palette: "brass" },
  },
  {
    slug: "chatgpt-vs-claude-vs-gemini",
    title: "ChatGPT vs Claude vs Gemini: Which AI Is Best in 2026?",
    excerpt:
      "We put the three biggest AI assistants head to head on writing, coding, research and value - so you know which to actually pay for.",
    category: "AI Tools",
    readMinutes: 10,
    date: "Jul 11, 2026",
    keywords: ["chatgpt vs claude vs gemini", "best ai assistant"],
    art: { variant: "nodes", palette: "deep" },
  },
  {
    slug: "best-free-ai-tools",
    title: "15 Best Free AI Tools You Should Be Using in 2026",
    excerpt:
      "The most useful AI tools that cost nothing - for writing, images, study, coding and getting everyday work done faster.",
    category: "AI Tools",
    readMinutes: 9,
    date: "Jul 9, 2026",
    keywords: ["best free ai tools", "free ai tools 2026"],
    art: { variant: "spark", palette: "berry" },
  },
  {
    slug: "how-to-save-income-tax",
    title: "How to Save Income Tax in India: Old and New Regime Options",
    metaTitle: "How to Save Income Tax in India: FY 2026-27 Guide",
    excerpt:
      "Start with the right regime: the new one has no tax up to ₹12.75 lakh of salary. Then use employer NPS, or 80C, HRA and home loan claims in the old regime.",
    category: "Tax",
    readMinutes: 3,
    keyTakeaways: [
      "Choose the regime first, then use the deductions it allows.",
      "In the new regime, employer NPS up to 14% of basic pay is the main extra deduction.",
      "Long-term equity gains up to ₹1.25 lakh a year are tax-free.",
    ],
    faq: [
      { q: "Can I switch regimes every year?", a: "Yes, if you have no business income. Choose when you file your return by the due date. People with business income can move back to the new regime only once after opting for the old one." },
      { q: "Can I choose one regime with my employer and another in my return?", a: "Yes. The choice you give your employer only decides TDS. The final choice is made in your return, if you file on time." },
    ],
    bodyMarkdown: `To save income tax, first choose the right regime, then use the deductions that regime allows. In the new regime a salary up to ₹12.75 lakh has no tax, and your main extra deduction is your employer's NPS contribution. In the old regime you can claim 80C, NPS, health insurance, HRA and home loan interest. Most people without large claims pay less in the new one.

## Step 1: compare the two regimes

| Salary | New regime tax | Old-regime deductions needed to match it |
| --- | --- | --- |
| ₹12.75 lakh | Nil | ₹7,75,000 |
| ₹15 lakh | ₹97,500 | ₹5,93,800 |
| ₹20 lakh | ₹1,92,400 | ₹7,58,400 |
| ₹25 lakh | ₹3,19,800 | ₹8,50,000 |

The last column includes the ₹50,000 old-regime standard deduction and is rounded to the nearest ₹100. Tax includes 4% cess. Run your own figures on the [income tax calculator](/calculators/income-tax).

## What you can claim in the new regime

- **Standard deduction of ₹75,000** for salary and pension.
- **Employer's NPS contribution**, up to 14% of basic pay plus DA. If your basic is ₹10 lakh, that is up to ₹1.4 lakh of income you pay no tax on. Ask HR whether it can be part of your existing pay. The [NPS guide](/blog/nps-explained) explains the lock-in.
- **Interest on a home loan for a rented-out house**, against the rent from it.
- **Gratuity and leave encashment** exemptions when you leave, within their limits.

Your own PPF, ELSS, NPS and insurance payments give no deduction here.

## What you can claim in the old regime

| Claim | Limit | Section (1961 Act / 2025 Act) |
| --- | --- | --- |
| EPF, PPF, ELSS, life insurance, tuition fees, loan principal | ₹1,50,000 | 80C / 123 |
| Extra NPS contribution | ₹50,000 | 80CCD(1B) / 124 |
| Health insurance, self and family | ₹25,000 (₹50,000 if 60 or older) | 80D / 126 |
| Health insurance, parents | ₹25,000 (₹50,000 if 60 or older) | 80D / 126 |
| Home loan interest, self-occupied | ₹2,00,000 | 24(b) / 22 |
| Education loan interest | No limit, for 8 years | 80E / 129 |
| HRA | [Lowest of three amounts](/blog/hra-exemption-calculation) | 10(13A) / schedule to the Act |

Our comparison of [tax-saving investments](/blog/best-tax-saving-investments-india) helps you choose within the ₹1.5 lakh limit.

## Savings that work in both regimes

- **Use the ₹1.25 lakh yearly exemption** on long-term equity gains. It cannot be carried forward.
- **Set off capital losses** against gains, and file on time so you can carry the rest forward.
- **Pay advance tax on time** if your tax after TDS is ₹10,000 or more. The last date for this year is 15 March 2027.
- **File by the due date.** A late return costs up to ₹5,000 and loses the old regime option.

## Mistakes that cost money

- Buying insurance or locking money in March to claim 80C while your employer taxes you under the new regime.
- Investing the full ₹1.5 lakh when your EPF already covers most of it.
- Claiming HRA without real rent payments. The landlord's PAN and bank records can be checked.

If you are planning for this year, our [year-end tax plan](/blog/year-end-tax-saving-plan-fy-2026-27) lists what to finish before 31 March 2027.`,
    date: "Jul 7, 2026",
    updated: "Dec 24, 2026",
    keywords: ["how to save income tax", "80c deductions", "tax saving india"],
    art: { variant: "card", palette: "forest" },
  },
  {
    slug: "emergency-fund-guide",
    title: "How Much Emergency Fund Do You Need? 3, 6 or 12 Months",
    metaTitle: "How Much Emergency Fund Do You Need in India?",
    excerpt:
      "Keep 3 to 6 months of essential expenses if your job is stable, and 9 to 12 if income is irregular. See amounts by situation and where to keep it.",
    category: "Personal Finance",
    readMinutes: 3,
    keyTakeaways: [
      "Keep 3 to 6 months of essential costs, or 9 to 12 if income is irregular.",
      "Keep one month in savings and the rest in a sweep-in FD or liquid fund.",
      "Save one month first, then clear card dues.",
    ],
    faq: [
      { q: "Is health insurance a replacement for an emergency fund?", a: "No. Insurance may not cover every bill, and claims can take time. You need both." },
      { q: "Should I count a credit card limit as my emergency fund?", a: "No. A card is borrowed money with high interest if you cannot repay in full, and the bank can reduce the limit." },
    ],
    date: "Jul 28, 2026",
    updated: "Dec 24, 2026",
    keywords: ["emergency fund india", "how much emergency fund", "rainy day fund", "emergency fund calculator", "build emergency fund india"],
    art: { variant: "coins", palette: "forest" },
    bodyMarkdown: `Most people need an emergency fund of 3 to 6 months of essential expenses. Go up to 9 to 12 months if your income is irregular, you are the only earner or you have a large EMI. If your essentials cost ₹40,000 a month, that is ₹1.2 lakh to ₹2.4 lakh for a stable job and up to ₹4.8 lakh for a freelancer.

## Emergency fund size by situation

| Your situation | Months of essential expenses | If essentials are ₹40,000 a month |
| --- | --- | --- |
| Single, stable job, no dependants | 3 | ₹1,20,000 |
| Two earners in the family | 3 to 6 | ₹1,20,000 to ₹2,40,000 |
| One earner with a family or home loan | 6 to 9 | ₹2,40,000 to ₹3,60,000 |
| Dependent parents or a health condition | 9 | ₹3,60,000 |
| Freelancer or business owner | 9 to 12 | ₹3,60,000 to ₹4,80,000 |

These are planning guides, not rules. Choose the higher end if finding a new job in your field usually takes long.

## What counts as an essential expense

Count only what you must pay: rent or EMI, food, electricity, school fees, insurance premiums, medicines, transport and minimum payments on other loans. Leave out eating out, holidays and new investments. The [emergency fund calculator](/calculators/goal-emergency-fund) turns this into a target and a monthly saving amount.

## Where to keep an emergency fund

| Place | How fast you can get it | Keep in mind |
| --- | --- | --- |
| Savings account | Immediately | Low interest |
| Sweep-in or auto-sweep FD | Immediately, in most banks | You lose some interest on the part you break |
| Ordinary FD | Same day online in many banks | Penalty for closing early |
| Liquid mutual fund | Usually the next working day | Small value changes; a small exit load in the first six days |

A practical split is one month in a savings account and the rest in a sweep-in FD or liquid fund. Bank deposits are insured by DICGC up to ₹5 lakh per person per bank. Gains from liquid funds are taxed at your slab rate, the same as FD interest. Shares, equity funds and long lock-in schemes are not suitable, because they may be down or locked on the day you need cash.

## How to build it step by step

1. **Aim for one month first.** It covers most small shocks.
2. **Automate a transfer** on the day after your salary arrives.
3. **Add bonuses and tax refunds** until you reach three months.
4. **Then split new savings** between the fund and your first investments.

At ₹10,000 a month, a ₹2.4 lakh target takes two years, or less if you add a bonus. Our post on [how to build an emergency fund](/blog/how-to-build-emergency-fund) has a fuller month-by-month plan, and the [50-30-20 budget rule](/blog/50-30-20-budget-rule) helps you find the money.

## When to use the fund

Use it for job loss, a medical bill that insurance does not cover, an urgent repair or a family crisis. A sale, a holiday or a planned purchase is not an emergency. After using it, refill it before you restart extra investing.

## Emergency fund or loan repayment first

Keep about one month of expenses, then clear credit card dues, which cost far more than any deposit earns. After that, build the full fund alongside normal EMIs.`,
  },
  {
    slug: "new-tax-regime-fy-2026-27",
    title: "New Tax Regime FY 2026-27: Slabs, Rebate and Tax by Salary",
    metaTitle: "New Tax Regime FY 2026-27: Slabs, Rebate and Examples",
    excerpt: "No tax on salary up to ₹12.75 lakh in the new regime for FY 2026-27. See the slabs, ₹75,000 standard deduction, 87A rebate and tax from ₹13 to ₹50 lakh.",
    category: "Tax",
    readMinutes: 3,
    keyTakeaways: [
      "A salary up to ₹12.75 lakh pays no tax in the new regime.",
      "Rates run from 5% above ₹4 lakh to 30% above ₹24 lakh.",
      "The new regime applies unless you choose the old one.",
    ],
    faq: [
      { q: "Do I need to fill in a form to use the new regime?", a: "No. It is the default. You act only if you want the old regime, which you choose in your return before the due date." },
      { q: "Is there a higher exemption for senior citizens?", a: "Not in the new regime. The ₹4 lakh exemption and the slabs are the same at every age." },
    ],
    date: "Jul 15, 2026",
    updated: "Dec 24, 2026",
    keywords: ["new tax regime FY 2026-27","income tax slabs 2026-27","section 87A rebate","standard deduction 75000","old vs new tax regime","Income Tax Act 2025","zero tax up to 12 lakh"],
    art: { variant: "chart", palette: "forest" },
    bodyMarkdown: `In the new tax regime for FY 2026-27, income up to ₹4 lakh is not taxed, and rates then rise from 5% to 30% above ₹24 lakh. A rebate removes all tax if taxable income is up to ₹12 lakh. With the ₹75,000 standard deduction, a salary up to ₹12.75 lakh pays no tax. This regime applies by default unless you choose the old one.

## New regime tax slabs for FY 2026-27

| Taxable income | Rate |
| --- | --- |
| Up to ₹4,00,000 | Nil |
| ₹4,00,001 to ₹8,00,000 | 5% |
| ₹8,00,001 to ₹12,00,000 | 10% |
| ₹12,00,001 to ₹16,00,000 | 15% |
| ₹16,00,001 to ₹20,00,000 | 20% |
| ₹20,00,001 to ₹24,00,000 | 25% |
| Above ₹24,00,000 | 30% |

A 4% health and education cess is added to the tax. The slabs are the same as in FY 2025-26, and the same for all ages. Each rate applies only to the income inside its slab.

## Tax at common salary levels

| Yearly salary | Taxable income | Tax with cess |
| --- | --- | --- |
| ₹12,75,000 | ₹12,00,000 | Nil |
| ₹13,00,000 | ₹12,25,000 | ₹26,000 |
| ₹15,00,000 | ₹14,25,000 | ₹97,500 |
| ₹18,00,000 | ₹17,25,000 | ₹1,50,800 |
| ₹20,00,000 | ₹19,25,000 | ₹1,92,400 |
| ₹25,00,000 | ₹24,25,000 | ₹3,19,800 |
| ₹30,00,000 | ₹29,25,000 | ₹4,75,800 |

The [income tax calculator](/calculators/income-tax) works out any other amount.

## How the ₹12 lakh rebate works

The rebate under section 87A (section 156 in the Income-tax Act, 2025) cancels up to ₹60,000 of tax for residents with taxable income up to ₹12 lakh. Just above that line, marginal relief limits your tax to the amount by which you cross ₹12 lakh. At ₹12.25 lakh of taxable income, slab tax would be ₹63,750, but relief brings it down to ₹25,000, plus cess. The relief ends at about ₹12.71 lakh. Our [87A rebate guide](/blog/section-87a-rebate-12-lakh-tax-free-salary-guide) explains it in detail.

The rebate does not cover gains on shares and equity funds taxed at 20% or 12.5%.

## Deductions you can still claim

- Standard deduction of ₹75,000 on salary or pension.
- Employer's contribution to NPS, up to 14% of basic pay plus DA.
- Interest on a loan for a rented-out house, against its rent.

HRA, 80C, 80D, LTA and interest on a self-occupied home loan are not allowed.

## Is the new regime better for you

At a ₹15 lakh salary, the old regime wins only if your deductions, including its ₹50,000 standard deduction, are more than about ₹5.94 lakh. At ₹25 lakh, the figure is ₹8.5 lakh. If you claim less than that, the new regime costs less. The [old vs new regime comparison](/blog/old-vs-new-tax-regime-comparison) and the [break-even table](/tax-regime-break-even) cover more salaries.

## What is new this year

FY 2026-27 is the first year under the Income-tax Act, 2025, which calls it tax year 2026-27. [Section numbers have changed](/blog/income-tax-act-2025-vs-1961), but the slabs, rebate and standard deduction have not.`,
  },
  {
    slug: "ups-vs-nps",
    title: "UPS vs NPS for Central Government Employees: Key Differences",
    metaTitle: "UPS vs NPS: Pension, Contribution and Switch Rules",
    excerpt: "UPS assures 50% of average basic pay after 25 years; NPS depends on market returns. Compare contributions, lump sum, family pension and switch rules.",
    category: "Investing",
    readMinutes: 3,
    keyTakeaways: [
      "UPS promises 50% of average basic pay after 25 years of service.",
      "NPS makes no promise. The pension depends on the corpus.",
      "UPS is only for central government staff and states that adopt it.",
    ],
    faq: [
      { q: "Is the pension from UPS taxable?", a: "The monthly pension is taxed as salary income, like other pensions. The ₹75,000 standard deduction applies in the new regime." },
      { q: "What happens in UPS if I resign?", a: "The assured payout is meant for retirement, not for resignation. Check the UPS rules with your department before you resign." },
    ],
    date: "Jul 15, 2026",
    updated: "Dec 24, 2026",
    keywords: ["UPS vs NPS","Unified Pension Scheme","National Pension System","assured pension government employees","NPS withdrawal rules","50% assured pension"],
    art: { variant: "coins", palette: "brass" },
    bodyMarkdown: `The Unified Pension Scheme (UPS) promises a fixed pension: 50% of your average basic pay of the last 12 months if you complete 25 years of service. The National Pension System (NPS) makes no promise. Your pension depends on how much your account grows. UPS is only for central government employees, and states that adopt it. Private-sector workers can use NPS only.

## UPS vs NPS compared

| Point | UPS | NPS (central government) |
| --- | --- | --- |
| Pension | 50% of average basic pay after 25 years; proportionate from 10 years | Depends on corpus and annuity rate |
| Minimum pension | ₹10,000 a month after 10 years of service | None |
| Rise with inflation | Yes, dearness relief | No, unless you buy such an annuity |
| Your contribution | 10% of basic plus DA | 10% of basic plus DA |
| Government contribution | 10%, plus about 8.5% to a common pool | 14% |
| Lump sum at retirement | One-tenth of monthly basic plus DA for every six months of service | Up to 60% of the corpus |
| Family pension | 60% of the pension to the spouse | Depends on the annuity chosen |
| Market risk | Mostly the government's | Yours |

## UPS pension: a worked example

An employee retires after 30 years with an average basic pay of ₹90,000. The assured pension is ₹45,000 a month, plus dearness relief. With only 15 years of service, it would be 15 ÷ 25 of that, or ₹27,000 a month.

If basic plus DA at retirement is ₹1,40,000 a month, the lump sum is ₹14,000 for each completed six months. For 30 years, that is 60 × ₹14,000 = ₹8,40,000.

## NPS outcome: why it varies

Suppose the same employee ends with an NPS corpus of ₹1.5 crore. They can take ₹90 lakh as a lump sum and use ₹60 lakh for an annuity. At an annuity rate of 6.5%, that pays ₹32,500 a month. The lump sum is much larger than in UPS, but the pension is lower and usually does not rise with prices. Change the corpus or the annuity rate and every number changes. Try your own on the [NPS calculator](/calculators/nps).

## Can you still switch

- **NPS to UPS:** the window for existing employees and past retirees closed on 30 November 2025. We found no official notice reopening it as of December 2026.
- **UPS to NPS:** those in UPS can switch once, up to one year before retirement or three months before voluntary retirement. They cannot go back.
- **New recruits** should check the option period in their joining documents, because the time to choose is short.

Confirm any date with your drawing and disbursing officer or on the [PFRDA website](https://www.pfrda.org.in/).

## Who may prefer which

**UPS** tends to suit people with long service who want a predictable income that rises with prices, and who have few other investments.

**NPS** tends to suit people who may leave government service early, want a large lump sum, or are comfortable with market risk and want to leave the corpus to family.

If you work in the private sector, UPS is not an option. Read [how NPS works](/blog/nps-explained) or compare [NPS and EPF](/comparisons/nps-vs-epf) instead, and use the [retirement calculator](/calculators/retirement) to see how much you need.`,
  },
  {
    slug: "sip-to-become-crorepati",
    title: "SIP for ₹1 Crore: Monthly Amount Needed for 10 to 30 Years",
    metaTitle: "SIP for ₹1 Crore: How Much to Invest Every Month",
    excerpt: "At 12% a year, ₹1 crore needs a SIP of about ₹10,000 a month for 20 years or ₹5,270 for 25 years. See the table at 10% and 12%, step-up and tax.",
    category: "Investing",
    readMinutes: 3,
    keyTakeaways: [
      "At an assumed 12%, ₹1 crore needs about ₹10,000 a month for 20 years.",
      "Starting 10 years earlier cuts the monthly amount by more than two-thirds.",
      "Equity funds do not give a fixed return, so test a lower rate too.",
    ],
    faq: [
      { q: "Can a ₹5,000 SIP make ₹1 crore?", a: "At 12% a year it takes a little over 25 years. With a 10% yearly increase it takes about 20 years." },
      { q: "Is ₹1 crore enough to retire on?", a: "It depends on your expenses and age. At a 3.5% yearly withdrawal it gives about ₹29,000 a month in the first year, so many households will need more." },
    ],
    date: "Jul 15, 2026",
    updated: "Dec 24, 2026",
    keywords: ["SIP to become crorepati","monthly SIP for 1 crore","how to reach 1 crore with SIP","SIP crore calculator","12 percent SIP returns","mutual fund SIP goal"],
    art: { variant: "chart", palette: "forest" },
    bodyMarkdown: `To reach ₹1 crore at an assumed 12% a year, you need a SIP of about ₹43,000 a month for 10 years, ₹10,000 for 20 years or ₹2,830 for 30 years. At 10% a year the amounts are higher. These are estimates for planning. Equity funds do not give a fixed return.

## Monthly SIP needed for ₹1 crore

| Time | At 12% a year | You invest in total | At 10% a year |
| --- | --- | --- | --- |
| 10 years | ₹43,041 | ₹51.65 lakh | ₹48,414 |
| 15 years | ₹19,819 | ₹35.67 lakh | ₹23,928 |
| 20 years | ₹10,009 | ₹24.02 lakh | ₹13,060 |
| 25 years | ₹5,270 | ₹15.81 lakh | ₹7,474 |
| 30 years | ₹2,833 | ₹10.20 lakh | ₹4,387 |

Starting 10 years earlier cuts the monthly amount by more than two-thirds, because the money has longer to compound. The [crorepati calculator](/calculators/crorepati-calculator) works this out for any target and rate.

## Start lower with a step-up SIP

If you raise the SIP by 10% every year, as your salary grows, the first year's amount can be much smaller.

| Time | Fixed SIP | Starting SIP with a 10% yearly rise |
| --- | --- | --- |
| 10 years | ₹43,041 | ₹29,636 |
| 15 years | ₹19,819 | ₹11,516 |
| 20 years | ₹10,009 | ₹5,028 |
| 25 years | ₹5,270 | ₹2,339 |

Both columns use 12% a year. Test other step-ups on the [step-up SIP calculator](/calculators/step-up-sip).

## What ₹1 crore will be worth

Prices rise while you save. At 6% inflation, ₹1 crore received after 20 years buys what about ₹31 lakh buys today. After 25 years it is about ₹23 lakh. If ₹1 crore is meant for retirement, set the target in future rupees with the [inflation calculator](/calculators/inflation).

## Why 12% is only an assumption

Equity returns come unevenly. Some years are strongly positive, some are negative, and the final few years have a big effect on the total. Plan with 10% as well, and check your progress once a year. If the goal is less than five years away, a SIP in an equity fund may leave you short on the date you need the money.

As the date gets close, many investors move money in stages from equity to safer funds or FDs, so that a late fall does not undo years of saving.

## Tax when you withdraw ₹1 crore

Long-term gains on equity funds are taxed at 12.5% above ₹1.25 lakh a year. In the 25-year case, you invest ₹15.81 lakh and the gain is about ₹84.19 lakh. Selling everything in one year would cost about ₹10.78 lakh including cess. Selling over several years, or using a [systematic withdrawal plan](/calculators/swp), uses the yearly exemption more than once.

## How to keep going

- Choose an amount you can pay even in a tight month.
- If money is short, reduce the SIP rather than stopping it.
- Raise it every year when your salary changes.
- Keep an [emergency fund](/blog/emergency-fund-guide) so you do not have to redeem early.

If you have a lump sum as well, compare the two routes in [SIP vs lump sum](/blog/sip-vs-lumpsum).`,
  },
  {
    slug: "ctc-vs-in-hand-salary",
    title: "CTC vs In-Hand Salary: Why They Differ, With an ₹18 Lakh Example",
    metaTitle: "CTC vs In-Hand Salary: Calculation With Example (2026)",
    excerpt: "In-hand salary is CTC minus employer PF, gratuity, your PF, professional tax and income tax. See how ₹18 lakh CTC becomes about ₹1.29 lakh a month in hand.",
    category: "Personal Finance",
    readMinutes: 3,
    keyTakeaways: [
      "Employer PF and gratuity are part of CTC but not of gross salary.",
      "The EPF wage ceiling rose from ₹15,000 to ₹25,000 on 17 September 2026.",
      "At ₹18 lakh CTC, in-hand pay is about ₹1.29 lakh a month with PF at the legal minimum.",
    ],
    faq: [
      { q: "Is in-hand salary the same as net salary?", a: "Yes. Both mean the amount paid into your bank account after all deductions. Gross salary is the figure before deductions." },
      { q: "Can I opt out of PF to get more in hand?", a: "Only in limited cases. A new employee who has never been a PF member and whose PF wages are above the ceiling can stay out. Existing members normally cannot." },
    ],
    date: "Jul 15, 2026",
    updated: "Dec 24, 2026",
    keywords: ["CTC vs in-hand salary","take home salary India","CTC breakup","in-hand salary calculation","employer PF gratuity","professional tax","income tax on salary","net salary India"],
    art: { variant: "coins", palette: "brass" },
    bodyMarkdown: `CTC is everything your employer spends on you in a year. In-hand salary is what reaches your bank account. The gap comes from five items: employer PF, gratuity, your own PF, professional tax and income tax. On a CTC of ₹18 lakh, in-hand pay is about ₹1.29 lakh a month in the new regime if PF is paid at the legal minimum, not the ₹1.5 lakh you get by dividing by 12.

## From CTC to in-hand salary

| Item | What it is | Where it goes |
| --- | --- | --- |
| Employer PF | 12% of basic, or of the ₹25,000 wage ceiling | Your PF and pension account |
| Gratuity | About 4.81% of basic | Paid when you leave, if eligible |
| Your PF | 12% of basic, or of the ceiling | Your PF account |
| Professional tax | Up to ₹2,500 a year in states that charge it | State government |
| Income tax (TDS) | Based on your regime and claims | Income Tax Department |

The first two are part of CTC but never appear in your gross salary. The last three are cut from gross salary.

## The PF ceiling changed in September 2026

The EPF wage ceiling rose from ₹15,000 to ₹25,000 on 17 September 2026. Employers who pay PF only on the ceiling now deduct ₹3,000 a month from you and add ₹3,000 of their own. Before that, both were ₹1,800. If your CTC did not change, your in-hand pay may have fallen by up to ₹2,400 a month before tax effects, but that money is in your PF. Employers can also pay PF on your full basic.

## ₹18 lakh CTC: in-hand salary example

This assumes basic pay of ₹9 lakh, the new tax regime, professional tax of ₹2,500 and no variable pay.

| Yearly amount | PF on the ceiling | PF on full basic |
| --- | --- | --- |
| CTC | ₹18,00,000 | ₹18,00,000 |
| Less employer PF | ₹36,000 | ₹1,08,000 |
| Less gratuity | ₹43,290 | ₹43,290 |
| **Gross salary** | **₹17,20,710** | **₹16,48,710** |
| Less your PF | ₹36,000 | ₹1,08,000 |
| Less professional tax | ₹2,500 | ₹2,500 |
| Less income tax with cess | ₹1,34,308 | ₹1,20,699 |
| **In-hand for the year** | **₹15,47,902** | **₹14,17,511** |
| **In-hand each month** | **₹1,28,992** | **₹1,18,126** |

The same CTC gives about ₹10,900 a month less when PF is on full basic, but ₹1,44,000 a year more goes into your PF. Use the [take-home salary calculator](/calculators/take-home-salary) for your own offer, or see [in-hand salary for ₹18 lakh CTC](/in-hand-salary/18-lpa).

## Why basic pay is often half of CTC

Under the labour codes, if allowances and other excluded items are more than half of your total pay, the extra is added back to wages for PF and gratuity. This is why many companies now set basic pay near 50%. A higher basic raises PF, gratuity and the HRA exemption, and can lower monthly in-hand pay.

## What to ask before you accept an offer

1. Is PF calculated on full basic or on the ₹25,000 ceiling?
2. How much of the CTC is variable, and when is it paid?
3. Is gratuity counted inside the CTC? Permanent staff need five years of service to receive it, and fixed-term staff one year. See the [gratuity rules](/blog/gratuity-rules-india-2026).
4. Are insurance premiums, meals or a joining bonus included in the CTC?

## How to raise your in-hand pay

- Pick the cheaper regime. Compare both on the [income tax calculator](/calculators/income-tax).
- Ask for an employer NPS contribution within your CTC. It is tax-free up to 14% of basic plus DA in the new regime, though it stays locked for retirement.
- If you use the old regime and pay rent, submit proof for the [HRA exemption](/blog/hra-exemption-calculation).`,
  },
  {
    slug: "fire-retire-early-india",
    title: "FIRE in India: How Much Money You Need to Retire Early",
    metaTitle: "FIRE in India: Corpus Needed to Retire Early (25x to 33x)",
    excerpt: "To retire early in India, plan for about 30 times your yearly expenses. At ₹60,000 a month that is ₹2.16 crore. See the maths, savings rate and risks.",
    category: "Personal Finance",
    readMinutes: 3,
    keyTakeaways: [
      "A common FIRE target is 25 to 33 times yearly expenses.",
      "The 25 times rule comes from US studies of 30-year retirements.",
      "Plan for health insurance, because employer cover ends when you leave.",
    ],
    faq: [
      { q: "Should my house count towards the FIRE number?", a: "Not the home you live in, because it does not pay your bills. It does lower your target by removing rent from your expenses." },
      { q: "Is FIRE possible on a ₹10 lakh salary?", a: "It is possible but slow, because fixed costs take a larger share of a smaller income. Raising income usually shortens the timeline more than cutting expenses further." },
    ],
    date: "Jul 15, 2026",
    updated: "Dec 24, 2026",
    keywords: ["FIRE India","financial independence retire early","25x rule","4 percent rule India","retirement corpus India","early retirement savings rate","inflation India retirement"],
    art: { variant: "chart", palette: "forest" },
    bodyMarkdown: `FIRE means financial independence, retire early. In India, a common planning target is 25 to 33 times your yearly expenses. If you spend ₹60,000 a month, or ₹7.2 lakh a year, that is ₹1.8 crore to ₹2.4 crore in today's money. The longer your retirement, the closer you should be to the higher figure.

## FIRE number for different monthly expenses

| Monthly expenses | 25 times a year's spending (4%) | 30 times (3.3%) | 33 times (3%) |
| --- | --- | --- | --- |
| ₹40,000 | ₹1.20 crore | ₹1.44 crore | ₹1.58 crore |
| ₹60,000 | ₹1.80 crore | ₹2.16 crore | ₹2.38 crore |
| ₹1,00,000 | ₹3.00 crore | ₹3.60 crore | ₹3.96 crore |

The percentage is how much of the corpus you withdraw in the first year. The [FIRE calculator](/calculators/fire) uses your own expenses, age and return.

## Why the 4% rule may be too high for India

The 25 times rule comes from US studies that tested a 30-year retirement with US returns and inflation. Two things are different here. Someone retiring at 42 may need the money for 45 years or more. And Indian inflation has usually been higher. A lower first-year withdrawal of 3% to 3.5% leaves more room for bad years.

## Plan in future rupees

These targets are in today's prices. If you plan to stop work in 15 years and prices rise 6% a year, ₹60,000 a month becomes about ₹1.44 lakh. The 30 times target then becomes about ₹5.18 crore. Leaving this out is the most common mistake in early retirement plans.

## How your savings rate decides the timeline

The table starts from zero savings and assumes returns 5% above inflation each year, with a target of 30 times expenses.

| Share of take-home pay you invest | Years to reach the target |
| --- | --- |
| 20% | 40 |
| 30% | 31 |
| 40% | 25 |
| 50% | 19 |
| 60% | 15 |

A higher savings rate helps twice: you invest more, and you need a smaller corpus because you live on less. Real returns can be lower than 5%, so treat these as rough guides.

## Costs that early retirees miss

- **Health insurance.** Employer cover ends when you leave. Buy your own policy while you are healthy. See our [health insurance guide](/blog/health-insurance-guide-india-2026).
- **Locked money.** EPF, NPS and PPF have withdrawal rules, so you need enough outside them for the years before 60.
- **Tax on withdrawals.** Equity gains above ₹1.25 lakh a year are taxed at 12.5%, and interest at slab rates.
- **Large one-time expenses**, such as children's education, a car or home repairs. Keep these separate from the monthly figure.

## A step-by-step FIRE plan

1. Track real spending for at least three months.
2. Clear credit cards and personal loans.
3. Build an [emergency fund](/blog/emergency-fund-guide) of 6 to 12 months.
4. Raise your savings rate every time your pay rises, and invest it in a mix of equity and debt.
5. Hold two to three years of expenses in low-risk assets before you stop working, so a market fall does not force you to sell.
6. Recalculate every year.

## Softer versions of FIRE

Coast FIRE means you have already invested enough that it can grow to your retirement target without new money, so you only need to earn your current expenses. Barista FIRE means part-time work covers some of your costs. Both need a smaller corpus than stopping work completely. A [retirement calculator](/calculators/retirement) can compare these paths.`,
  },
  {
    slug: "gold-investment-guide-india",
    title: "How to Invest in Gold in India: Options, Costs and Tax",
    metaTitle: "How to Invest in Gold in India: 5 Ways, Cost and Tax",
    excerpt: "You can hold gold as jewellery, coins, ETFs, gold funds or listed SGBs. Compare the costs, risks and tax on each, and how much gold people usually hold.",
    category: "Investing",
    readMinutes: 3,
    keyTakeaways: [
      "Gold ETFs and funds have no making charges or storage.",
      "Jewellery costs the most to buy and resell.",
      "Digital gold sold on apps is outside SEBI's rules.",
    ],
    faq: [
      { q: "Can I start a gold SIP with a small amount?", a: "Yes. Gold mutual funds accept monthly SIPs, and the minimum depends on the fund. You do not need a demat account." },
      { q: "Is gold a safe investment?", a: "Gold does not carry the risk of a company failing, but its price moves up and down. It can lose value over several years, so it is not the same as a fixed deposit." },
      { q: "Is GST charged when I buy a gold ETF?", a: "No GST is charged on buying ETF units. The fund's costs are taken through its expense ratio, and your broker may charge brokerage." },
    ],
    date: "Jul 28, 2026",
    updated: "Dec 24, 2026",
    keywords: ["gold investment india", "how to invest in gold", "gold etf", "gold mutual fund", "digital gold", "tax on gold india"],
    art: { variant: "coins", palette: "brass" },
    bodyMarkdown: `The main ways to invest in gold in India are gold ETFs, gold mutual funds, coins and bars, digital gold, and Sovereign Gold Bonds bought from other investors. ETFs and funds are the simplest if you want only the price of gold, because there are no making charges and nothing to store. Jewellery costs the most to buy and resell.

## Ways to invest in gold compared

| Option | Main costs | What to know |
| --- | --- | --- |
| Gold ETF | Fund expense ratio, brokerage | Needs a demat account; regulated by SEBI |
| Gold mutual fund | Expense ratio of the fund plus the ETF it holds | No demat account; monthly SIP possible |
| Coins and bars | 3% GST, seller's margin, storage | You carry the theft and purity risk |
| Jewellery | 3% GST and making charges | Making charges are not recovered on resale |
| Digital gold | 3% GST, gap between buy and sell price | Not regulated by SEBI |
| Sovereign Gold Bond (SGB) | Market price on the exchange | No new issue since February 2024 |

SEBI warned the public on 8 November 2025 that digital gold products sold on apps are outside its rules. If the company fails, SEBI's investor protection does not apply.

## How gold investment is taxed

| Holding | Sold within | Tax if sold later |
| --- | --- | --- |
| Gold ETF | 12 months: your slab rate | 12.5%, no indexation |
| Gold mutual fund, coins, jewellery, digital gold | 24 months: your slab rate | 12.5%, no indexation |

The older rule of 20% with indexation after three years no longer applies.

## Example: what making charges do to your return

Suppose you buy jewellery with ₹1,00,000 of gold in it and pay 12% making charges and 3% GST. The bill is about ₹1,15,360. The gold price would have to rise by more than 15% before you could sell the gold content and get your money back. A coin or ETF starts with a much smaller gap. Check a bill with the [live gold rate and price calculator](/gold-rate).

## How much gold to hold

Gold pays no interest or dividend. Its return comes only from the price, which can stay flat or fall for years. That is why many people keep it as a small part of their savings, next to equity and fixed income. The right share depends on your goals and how much price movement you can accept.

## Points to check before buying gold

- **Coins and jewellery:** look for the BIS hallmark and the six-character HUID code, which you can check in the BIS Care app.
- **ETFs:** compare the expense ratio, the tracking difference and how much is traded each day.
- **SGBs on the exchange:** compare the price with the current gold value and check the maturity date.

For a closer look at three of these, read [SGB vs physical gold vs gold ETF](/blog/sgb-vs-physical-gold-vs-gold-etf). If you already own gold and need cash, see [how gold loans work](/blog/gold-loan-guide-india).`,
  },
  {
    slug: "mutual-funds-beginners-india",
    title: "Mutual Funds for Beginners in India: How They Work",
    metaTitle: "Mutual Funds for Beginners in India: Start Here (2026)",
    excerpt: "A mutual fund pools money and buys shares or bonds for you. Learn the fund types, direct vs regular plans, costs, tax and how to start with a small SIP.",
    category: "Investing",
    readMinutes: 3,
    keyTakeaways: [
      "Match the fund type to when you need the money.",
      "Direct plans cost less than regular plans of the same fund.",
      "Returns are not guaranteed, even over long periods.",
    ],
    date: "Jul 28, 2026",
    updated: "Dec 24, 2026",
    keywords: ["mutual funds for beginners", "what is mutual fund", "how to invest in mutual funds", "direct vs regular mutual fund", "mutual fund types india"],
    art: { variant: "chart", palette: "forest" },
    bodyMarkdown: `A mutual fund collects money from many people and invests it in shares, bonds or both. You own units, and their price, called NAV, changes every working day. To start, complete KYC, pick a fund type that matches when you need the money, choose the direct plan if you do not need an adviser, and begin with a small monthly SIP.

## Types of mutual funds

| Fund type | Mainly holds | Often used for |
| --- | --- | --- |
| Liquid fund | Very short-term debt | Money needed within months |
| Debt fund | Bonds | Goals 1 to 3 years away |
| Hybrid fund | Shares and bonds | 3 to 5 years, with some risk |
| Index fund | All shares in an index such as Nifty 50 | 5 to 7 years or more, low cost |
| Active equity fund | Shares picked by a manager | 7 years or more |

None of these is guaranteed. Equity funds can fall by a third or more in a bad year. SEBI requires every fund to show a riskometer, from low to very high.

## Direct plan vs regular plan

Every fund has two versions with the same portfolio. A regular plan pays commission to a distributor, so its yearly cost is higher. A direct plan has no commission.

The gap looks small but adds up. If ₹10 lakh earns 12% for 20 years it becomes about ₹96.5 lakh. At 11%, after 1% more in yearly cost, it becomes about ₹80.6 lakh. That is a difference of about ₹15.8 lakh.

## How to start investing in a mutual fund

1. **Complete KYC** with PAN and proof of address. It is done once and works for all fund houses.
2. **Fix the goal and date.** Money needed within three years is usually kept out of equity.
3. **Pick a category**, then compare funds inside it by cost, how closely they follow the index, and results over several periods.
4. **Choose direct or regular**, and the growth option if you do not need payouts.
5. **Set up a SIP** or invest a lump sum on the fund house website, MF Central or a SEBI-registered platform.

## Costs to check before you invest

- **Expense ratio:** a yearly charge already taken out of the NAV.
- **Exit load:** a fee for selling early. Many equity funds charge 1% if you sell within a year, but it varies.
- **Stamp duty:** 0.005% on purchases.

The expense ratio and exit load are listed in the fund's factsheet. Here is [how to read a factsheet](/blog/how-to-read-mutual-fund-factsheet).

## How mutual fund gains are taxed

| Fund | Sold within 12 months | Sold later |
| --- | --- | --- |
| Equity fund (65% or more in Indian shares) | 20% | 12.5% on gains above ₹1.25 lakh a year |
| Debt fund bought after 1 April 2023 | Slab rate | Slab rate |

Use the [SIP calculator](/calculators/sip) to see how a monthly amount could grow. If you want to begin with a very small sum, read [how to start investing with ₹500](/blog/how-to-start-investing-500-rs).`,
    faq: [
      { q: "Can I lose all my money in a mutual fund?", a: "A diversified fund losing everything is very unlikely because it holds many securities. But the value can fall a lot, and you can sell for less than you paid." },
      { q: "Is my money safe if the fund house shuts down?", a: "The securities are held in a trust by a separate custodian, not by the fund house. SEBI rules allow the scheme to be moved to another fund house or paid out." },
      { q: "Can I stop a SIP at any time?", a: "Yes. You can pause or cancel a SIP. The units you own stay invested until you sell them." },
    ],
  },
  ...morePosts,
  ...aiGuides,
  ...aiComparisons,
  ...fdGuide,
  ...investingGuide,
  ...itrGuide,
  ...itrSeasonGuide,
  ...augPosts,
  ...trafficPosts1,
  ...trafficPosts2,
  ...trafficPosts3,
  ...trafficPosts4,
  ...trafficPosts5,
  ...trafficPosts6,
  ...trafficPosts7,
  ...trafficPosts8,
  ...trafficPosts9,
  ...trafficPosts10,
  ...trafficPosts11,
  ...cryptoPosts,
  ...comparisonPosts,
  ...howToPosts,
  ...decPosts,
];

// Off-topic posts removed from the site (generic AI-tool listicles, consumer
// electronics, off-topic career/education) that diluted the finance focus.
// They are filtered out of `posts` so no page is generated, and each slug is
// 301-redirected in next.config.ts. Kept here as a single source of truth.
export const REMOVED_POST_SLUGS: ReadonlySet<string> = new Set([
  "best-ai-image-generators-2026",
  "best-ai-photo-editors-free-2026",
  "best-ai-writing-tools-2026",
  "best-ai-coding-assistants-2026",
  "ai-video-editor-reels-maker-free",
  "ai-content-detector-tools-free-2026",
  "best-laptops-under-50000-india",
  "best-smartwatch-under-5000-india-2026",
  "best-electric-scooter-under-1-lakh-2026",
  "electric-cars-india-2026-price",
  "ayurveda-wellness-trends-india-2026",
  "ai-vs-machine-learning-difference",
  "linkedin-profile-tips-2026",
  "digital-marketing-course-free-certificate",
  "best-online-courses-free-india",
  "government-job-prep-ssc-upsc-2026",
  "ai-for-social-media-marketing",
  "ai-resume-builder-free-2026",
  "ai-tools-students-india-2026",
  "best-ai-apps-android-india",
  "digital-marketing-career-india",
  "midjourney-vs-dall-e-vs-stable-diffusion",
  "perplexity-vs-google-vs-chatgpt",
  "ration-card-apply-online-2026",
]);

export const posts: Post[] = ALL_POSTS.filter((p) => !REMOVED_POST_SLUGS.has(p.slug));

// Scaled "traffic" post collections (bulk SEO articles) stay crawlable and
// internally linked but are noindexed, so a large near-duplicate footprint is
// not submitted for indexing on a young domain (same rationale as the
// programmatic calculator clusters). The curated editorial posts stay indexed.
// Substantial, unique, finance-relevant traffic posts promoted back to
// indexable: they are removed from the noindex set below, so the sitemap and
// IndexNow (both of which exclude noindexed slugs) pick them up automatically.
// Near-duplicates of already-indexed pages are deliberately left noindexed to
// avoid keyword cannibalisation.
const INDEXED_TRAFFIC_SLUGS: ReadonlySet<string> = new Set([
  "groww-vs-zerodha-vs-angel-one-2026",
  "how-to-open-demat-account",
  "best-credit-cards-india-2026",
  "best-mutual-funds-2026-india",
  "loan-against-property-guide",
  "atal-pension-yojana-guide",
  "home-loan-emi-calculator-guide-2026",
  "best-health-insurance-family-2026",
  "nri-investment-options-india",
  "stock-market-beginners-india",
  "sbi-vs-hdfc-vs-icici-comparison",
  "gratuity-rules-india-2026",
  "education-loan-india-guide",
  "lic-best-plans-2026",
  "gold-rate-digital-vs-physical-2026",
  "fd-rates-senior-citizens-2026",
  "best-investment-apps-india-2026",
  "cryptocurrency-tax-india-2026",
  "credit-card-vs-debit-card",
  "personal-loan-vs-credit-card",
  "gst-registration-process-india",
  "real-estate-vs-mutual-funds",
  "best-credit-card-amazon-flipkart-2026",
  "cibil-score-check-improve-guide",
  // Proven Page 1 & high-impression finance, income & govt scheme guides (promoted Nov 2026)
  "youtube-earnings-per-million-views-india",
  "youtube-channel-earn-money-india",
  "pm-internship-scheme-2026",
  "old-age-pension-scheme-state-wise-2026",
  "pm-surya-ghar-yojana-solar-panel-2026",
  "pm-vishwakarma-yojana-2026",
  "side-hustles-india-2026",
  "how-to-earn-money-online-india-2026",
  "best-freelancing-platforms-india",
  "best-savings-account-india-2026",
  // Active AI & Personal Finance Guides
  "best-ai-for-students-india",
  "ai-prompt-engineering-guide",
  "best-ai-tools-2026-complete-list",
  "best-ai-for-resume",
  "chatgpt-vs-deepseek-india",
  "startup-ideas-tier-2-cities-india-2026",
  "best-ai-for-coding",
  "chatgpt-alternatives-free-2026",
  "best-ai-presentation-makers-free-2026",
  "best-ai-website-builders-free-2026",
  "best-ai-for-excel-spreadsheets",
  "best-ai-for-excel",
  "ai-for-small-business-india",
  "ai-video-generators-2026",
  "best-ai-music-generators-free-2026",
  "chatgpt-alternatives",
  "best-ai-voice-generators-free-2026",
  "best-ai-for-writing",
  "ai-jobs-india-2026-salary-skills",
  "ai-small-business-india-2026",
  "best-ai-logo-makers-free-2026",
  "ayushman-bharat-card-apply-2026",
  "chatgpt-vs-gemini",
  "claude-vs-chatgpt",
  "ai-vs-human-jobs-2026",
  "best-ai-chatbots-compared-2026",
  "best-ai-tools-for-teachers-india-2026",
  "best-ai-video-makers-free-2026",
  "ai-agents-explained",
]);

const PURE_AI_POST_SLUGS = [
  "chatgpt-vs-deepseek-india",
  "ai-prompt-engineering-guide",
  "best-ai-for-students-india",
  "ai-video-generators-2026",
  "ai-for-small-business-india",
  "what-is-generative-ai",
  "ai-hallucinations-explained",
  "best-ai-for-excel-spreadsheets",
  "ai-for-job-search-resume-interview",
  "open-source-vs-closed-ai-models",
  "ai-agents-explained",
  "ai-vs-human-jobs-2026",
  "work-faster-with-ai",
  "chatgpt-vs-claude-vs-gemini",
  "best-free-ai-tools",
  "best-ai-tools-for-students",
  "best-ai-tools-for-business",
  "best-ai-for-writing",
  "best-ai-for-coding",
  "best-ai-for-resume",
  "best-ai-for-excel",
  "chatgpt-vs-gemini",
  "claude-vs-chatgpt",
  "chatgpt-alternatives",
  "midjourney-alternatives",
];

export const NOINDEX_POST_SLUGS: ReadonlySet<string> = new Set([
  ...[
    ...trafficPosts1, ...trafficPosts2, ...trafficPosts3, ...trafficPosts4,
    ...trafficPosts5, ...trafficPosts6, ...trafficPosts7, ...trafficPosts8,
    ...trafficPosts9, ...trafficPosts10, ...trafficPosts11,
  ]
    .map((p) => p.slug)
    .filter((s) => !INDEXED_TRAFFIC_SLUGS.has(s)),
  ...PURE_AI_POST_SLUGS.filter((s) => !INDEXED_TRAFFIC_SLUGS.has(s)),
]);

// Posts safe to surface in crawlable listings — the /blog grid and archive,
// related-post rails, the SIP page's reading list and author pages. It drops
// the noindexed traffic posts so no internal link ever points a crawler (or the
// AdSense reviewer) at a thin or off-topic page. Those pages still resolve at
// their own URL and carry <meta robots="noindex">, but they are orphaned from
// the site's link graph and already excluded from the sitemap.
export const indexablePosts: Post[] = posts.filter(
  (p) => !NOINDEX_POST_SLUGS.has(p.slug),
);
