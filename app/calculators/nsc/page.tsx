import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import NscCalculator from "@/components/calc/NscCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq, Pow } from "@/components/calc/Formula";
import { DataTable } from "@/components/ui/DataTable";

export const metadata = calcMeta(
  "nsc",
  "NSC Calculator 2026-27: Maturity Value at 7.7% Interest",
  "Calculate National Savings Certificate maturity at 7.7%. ₹1 lakh becomes ₹1,44,903 in 5 years. See year-wise interest and tax rules."
);

export default function Page() {
  return (
    <CalcPage
      slug="nsc"
      title="NSC calculator"
      subtitle="See what a National Savings Certificate is worth after 5 years."
      quickAnswer={{
        title: "Quick answer",
        text: "The National Savings Certificate (NSC) pays 7.7% a year for certificates bought in October to December 2026. ₹1,00,000 becomes ₹1,44,903 after 5 years, which is ₹44,903 of interest. Interest is added once a year and paid with your deposit at the end. The rate does not change after you buy.",
      }}
      calculator={<NscCalculator />}
      intro="The NSC calculator uses yearly compounding over the fixed 5-year term. You can invest from ₹1,000 with no upper limit. Certificates are sold at post offices."
      how={{
        heading: "NSC maturity value at 7.7%",
        body: (
          <>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>You invest</th>
                    <th>Interest</th>
                    <th>You get after 5 years</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>₹10,000</td>
                    <td>₹4,490</td>
                    <td>₹14,490</td>
                  </tr>
                  <tr>
                    <td>₹50,000</td>
                    <td>₹22,452</td>
                    <td>₹72,452</td>
                  </tr>
                  <tr>
                    <td>₹1,00,000</td>
                    <td>₹44,903</td>
                    <td>₹1,44,903</td>
                  </tr>
                  <tr>
                    <td>₹5,00,000</td>
                    <td>₹2,24,517</td>
                    <td>₹7,24,517</td>
                  </tr>
                  <tr>
                    <td>₹10,00,000</td>
                    <td>₹4,49,034</td>
                    <td>₹14,49,034</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <Formula>
              <Eq name="Maturity">Investment × (1 + rate)<Pow>5</Pow></Eq>
            </Formula>
            <h3 className="pt-3 font-display text-xl text-ink">Year-wise NSC interest on ₹1 lakh</h3>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Interest added</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>₹7,700</td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>₹8,293</td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td>₹8,931</td>
                  </tr>
                  <tr>
                    <td>4</td>
                    <td>₹9,619</td>
                  </tr>
                  <tr>
                    <td>5</td>
                    <td>₹10,360</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <h3 className="pt-3 font-display text-xl text-ink">Tax on NSC</h3>
            <p>
              NSC interest is taxed at your slab rate. You can report it each year as it is added, or all at once at maturity, but use the same method every year. In the old regime your investment counts under Section 80C, up to ₹1.5 lakh a year. The interest of the first four years also counts, because it is treated as invested again. The new regime gives no deduction.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Can you close NSC early?</h3>
            <p>
              You cannot cash an NSC before 5 years in normal cases. Early closure is allowed only if the holder dies, if a court orders it, or if a lender to whom it was pledged claims it. If you may need the money sooner, an <Link href="/calculators/fd" className="text-forest font-medium hover:underline">FD</Link> is easier to break.
            </p>
            <p>
              Related pages: <Link href="/calculators/ppf" className="text-forest font-medium hover:underline">PPF calculator</Link>, <Link href="/calculators/post-office-mis" className="text-forest font-medium hover:underline">Post Office MIS calculator</Link>, <Link href="/calculators/scss" className="text-forest font-medium hover:underline">SCSS calculator</Link> and <Link href="/calculators/income-tax" className="text-forest font-medium hover:underline">income tax calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "NSC or tax-saving FD: what is the difference?",
          a: "Both have a 5-year lock-in and count under Section 80C in the old regime. NSC is backed by the central government and has one rate everywhere. A tax-saving FD has a rate set by the bank and is insured up to ₹5 lakh.",
        },
        {
          q: "Can I get a loan against NSC?",
          a: "Yes. Banks and some other lenders accept NSC as security. The post office records the pledge, and the lender can claim the money if you do not repay.",
        },
        {
          q: "Can I buy NSC for a child?",
          a: "Yes. An adult can buy it for a minor. A child aged 10 or above can hold one in their own name.",
        },
        {
          q: "Does NSC interest have TDS?",
          a: "The post office does not deduct TDS on NSC interest. You still have to report the interest in your return and pay the tax.",
        },
      ]}
      sources={[
        { label: "National Savings Institute: NSC interest rates", href: "https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=182" },
        { label: "Indian Overseas Bank: small savings scheme rules", href: "https://www.iob.bank.in/en/small-savings-schemes" },
      ]}
    />
  );
}
