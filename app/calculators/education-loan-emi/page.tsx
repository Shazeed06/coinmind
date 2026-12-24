import { calcMeta } from "@/lib/seo";
import Link from "next/link";
import EmiCalculator from "@/components/calc/EmiCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq, Frac, Pow } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "education-loan-emi",
  "Education Loan EMI Calculator With Moratorium Cost",
  "Find your education loan EMI. ₹10 lakh at 10% over 10 years is ₹13,215 a month, or ₹19,823 if 5 years of unpaid interest is added first."
);

export default function Page() {
  return (
    <CalcPage
      slug="education-loan-emi"
      title="Education Loan EMI Calculator"
      subtitle="See the EMI after your course ends and how the study period adds to the loan."
      calculator={<EmiCalculator initialPrincipal={1000000} initialRate={10} initialYears={10} />}
      quickAnswer={{
        title: "What is the EMI on a ₹10 lakh education loan?",
        text: "At 10% a year for 10 years, the EMI on ₹10 lakh is ₹13,215 a month. If you pay nothing during a 4-year course and 1 more year, about ₹5 lakh of simple interest builds up. The EMI on the resulting ₹15 lakh is ₹19,823 a month.",
      }}
      intro="Enter the amount you will owe when repayment starts, not only the amount borrowed. If you do not pay interest during the course, add it first using the steps below. The yearly schedule under the result shows how the balance falls."
      how={{
        heading: "How your education loan EMI is calculated",
        body: (
          <>
            <p>
              Once your repayment period starts, the calculator uses the standard
              reducing-balance EMI formula banks apply to student loans:
            </p>
            <Formula>
              <Eq name="M"><Frac top={<>P × r × (1 + r)<Pow>n</Pow></>} bottom={<>(1 + r)<Pow>n</Pow> − 1</>} /></Eq>
            </Formula>
            <p>
              Where <strong>M</strong> is the monthly EMI, <strong>P</strong> is
              the loan amount, <strong>r</strong> is the monthly interest rate
              (annual rate ÷ 12 ÷ 100) and <strong>n</strong> is the number of
              monthly instalments.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">How to add interest from the study period</h3>
            <ol className="list-decimal pl-5 space-y-2 text-ink-soft">
              <li>Count the years from the loan payment to the first EMI. This is the moratorium, often the course plus up to 1 year.</li>
              <li>Find the simple interest: loan × rate × years. For ₹10 lakh at 10% for 5 years, it is ₹5 lakh.</li>
              <li>Add it to the loan and enter the total above.</li>
            </ol>
            <p>
              Banks release the money in parts each year, so your real figure will be lower than this example. You can check step 2 in the <Link href="/calculators/simple-interest" className="font-semibold text-forest hover:underline">simple interest calculator</Link>. Paying the interest while you study keeps the loan at its original size.
            </p>
            <p>
              Parents who are still a few years away from college fees can plan with the <Link href="/calculators/goal-child-education" className="font-semibold text-forest hover:underline">child education calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "What is a moratorium period on an education loan?",
          a: "It is the time when you do not have to pay EMIs: the course, plus usually up to a year after it. Interest still builds up in this period unless a subsidy covers it, and it is added to the loan if you do not pay it.",
        },
        {
          q: "What interest rate will I pay on an education loan?",
          a: "It depends on the bank, the college, the loan size and whether you give security. Many loans have a floating rate, so the EMI can change. Ask for the current rate and any discount for women students or for paying interest during the course.",
        },
        {
          q: "Can I claim a tax benefit on education loan interest?",
          a: "Yes, but only in the old tax regime. The whole interest paid is deductible with no upper limit, for up to 8 years from the year you start paying it. It was section 80E in the earlier Act. The new regime does not allow it. The principal gets no deduction.",
        },
        {
          q: "How long do I get to repay an education loan?",
          a: "Often up to 15 years after the moratorium ends. On ₹10 lakh at 10%, 15 years instead of 10 lowers the EMI from ₹13,215 to ₹10,746 but raises the interest from ₹5.86 lakh to ₹9.34 lakh.",
        },
        {
          q: "How much education loan can I get without collateral?",
          a: "Loans up to ₹7.5 lakh can be covered by a central credit guarantee, so banks can lend that much without security. Under PM-Vidyalaxmi, students admitted to listed quality institutions can get a loan without collateral or a guarantor. Other limits depend on the bank and the college.",
        },
        {
          q: "What is margin money on an education loan?",
          a: "It is the part of the cost you pay yourself. Banks often ask for none on small loans and a small share on larger ones, with a higher share for study abroad. Scholarships can usually count towards it. Your bank's scheme document gives the exact figure.",
        },
        {
          q: "What expenses does an education loan cover?",
          a: "Tuition, exam and library fees, hostel charges, books and equipment, and travel for study abroad are usually covered. The sanction letter lists what your bank has approved. Anything else comes from your own money.",
        },
        {
          q: "Is there an interest subsidy on education loans in India?",
          a: "Yes. Under PM-Vidyalaxmi, students with family income up to ₹8 lakh a year can get a 3% interest subsidy on loans up to ₹10 lakh during the moratorium. A second central scheme pays the full moratorium interest for technical and professional courses if family income is up to ₹4.5 lakh. Check your eligibility on the PM-Vidyalaxmi portal.",
        },
      ]}
      sources={[
        { label: "Ministry of Education - PM-Vidyalaxmi scheme", href: "https://www.education.gov.in" },
        { label: "Reserve Bank of India", href: "https://www.rbi.org.in" },
      ]}
      extra={
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl text-ink">
            Compare your other loans
          </h2>
          <p className="mt-4 text-ink-soft leading-relaxed">
            Planning your finances beyond study? The general{" "}
            <Link href="/calculators/emi" className="text-forest font-medium hover:underline">
              EMI calculator
            </Link>{" "}
            works for home, car and personal loans side by side, while the{" "}
            <Link href="/calculators/home-loan-eligibility" className="text-forest font-medium hover:underline">
              home loan eligibility calculator
            </Link>{" "}
            shows how a running education loan EMI affects the home loan you can
            later qualify for.
          </p>
        </div>
      }
    />
  );
}
