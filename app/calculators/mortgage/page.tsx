import { calcMeta } from "@/lib/seo";
import MortgageCalculator from "@/components/calc/MortgageCalculator";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import { Formula, Eq, Frac, Pow } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "mortgage",
  "Mortgage Calculator: Monthly Payment for US and UK Loans",
  "Estimate a US or UK mortgage payment from the home price, deposit, rate and term. $300,000 at 6% for 30 years is about $1,799 a month."
);

export default function Page() {
  return (
    <CalcPage
      slug="mortgage"
      title="Mortgage Calculator"
      subtitle="Estimate the monthly payment and total interest on a US or UK home loan."
      calculator={<MortgageCalculator />}
      quickAnswer={{
        title: "How much is the monthly payment on a mortgage?",
        text: "A $300,000 mortgage at 6% for 30 years costs about $1,799 a month in principal and interest, and about $347,515 in total interest. A £250,000 mortgage at 5% for 25 years costs about £1,461 a month. Property tax and insurance are extra.",
      }}
      intro="Enter the home price, deposit, rate and term. This page is for US and UK mortgages. For a home loan in India, use our EMI calculator for the monthly payment and the home loan eligibility calculator for how much you can borrow."
      how={{
        heading: "How your mortgage payment is calculated",
        body: (
          <>
            <p>
              First the calculator finds the loan amount: the home price
              minus your down payment. It then applies the standard amortising
              mortgage formula:
            </p>
            <Formula>
              <Eq name="M"><Frac top={<>P × i × (1 + i)<Pow>n</Pow></>} bottom={<>(1 + i)<Pow>n</Pow> − 1</>} /></Eq>
            </Formula>
            <p>
              Here <strong>M</strong> is the monthly payment, <strong>P</strong>{" "}
              is the loan amount, <strong>i</strong> is the monthly interest rate
              (the annual rate divided by 12 and by 100) and <strong>n</strong> is
              the number of monthly payments (the term in years multiplied by 12).
              Because the loan amortises, early payments are mostly interest and
              later ones mostly principal, but the monthly amount stays level.
            </p>
            <p>
              The result covers <strong>principal and interest only</strong>.
              Property taxes, homeowners or buildings insurance, HOA or service
              charges and any private mortgage insurance are additional and depend
              on where you buy, so budget for them on top of this figure.
            </p>
            <p>
              Buying in India? Use the <Link href="/calculators/emi" className="font-semibold text-forest hover:underline">EMI calculator</Link> and the <Link href="/calculators/home-loan-eligibility" className="font-semibold text-forest hover:underline">home loan eligibility calculator</Link>, which use Indian lending limits.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "What is included in the monthly mortgage payment?",
          a: "Principal and interest only. Property tax, home insurance, HOA or service charges and private mortgage insurance are not included. Add them to see your full monthly cost.",
        },
        {
          q: "How does the down payment affect my mortgage?",
          a: "A larger down payment means a smaller loan, so the monthly payment and the interest both fall. In the US, putting down 20% on a conventional loan usually avoids private mortgage insurance.",
        },
        {
          q: "Should I choose a 15, 25 or 30-year mortgage term?",
          a: "A shorter term costs more each month and less in total. On $300,000 at 6%, 15 years costs about $2,532 a month and $155,683 in interest. Over 30 years it is $1,799 a month and $347,515 in interest. Terms of 30 years are common in the US, and 25 years or longer in the UK.",
        },
        {
          q: "How much house can I afford on my income?",
          a: "A common US guideline is to keep housing costs within about 28% of gross monthly income and all debt payments within about 36%. UK lenders look at a multiple of income and test whether you could pay at a higher rate. Each lender sets its own limits.",
        },
        {
          q: "Why is most of my early mortgage payment interest?",
          a: "Interest is charged on what you still owe, and you owe the most at the start. On $300,000 at 6% for 30 years, the first payment of about $1,799 has $1,500 of interest and only about $299 of principal. The interest share falls every month.",
        },
        {
          q: "Do extra payments really save mortgage interest?",
          a: "Yes. On $300,000 at 6% for 30 years, paying $200 extra each month ends the loan about 6 years and 9 months early and saves about $91,000 in interest. Check for an early repayment charge first, which is common on UK fixed-rate deals.",
        },
        {
          q: "What is PMI and how do I avoid it?",
          a: "Private mortgage insurance protects the lender if you stop paying. US lenders usually ask for it on a conventional loan when the down payment is under 20%. You can ask to remove it once your loan falls to 80% of the home's original value.",
        },
      ]}
    />
  );
}
