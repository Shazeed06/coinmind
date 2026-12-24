import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import RdCalculator from "@/components/calc/RdCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq, Frac, Pow } from "@/components/calc/Formula";
import { DataTable } from "@/components/ui/DataTable";

export const metadata = calcMeta(
  "rd",
  "RD Calculator 2026: Bank and Post Office RD Maturity",
  "Calculate RD maturity for any monthly deposit, rate and term. ₹5,000 a month in the post office RD at 6.7% becomes ₹3,56,829 in 5 years."
);

export default function Page() {
  return (
    <CalcPage
      slug="rd"
      title="RD calculator"
      subtitle="See what a fixed monthly deposit grows to."
      quickAnswer={{
        title: "Quick answer",
        text: "A recurring deposit (RD) of ₹5,000 a month for 5 years in the post office at 6.7% becomes ₹3,56,829. You put in ₹3,00,000 and earn ₹56,829. At a bank rate of 7% the same deposit becomes ₹3,59,664. RD interest is added every quarter and taxed at your slab rate.",
      }}
      calculator={<RdCalculator />}
      intro="The RD calculator works for bank and post office RDs, because both add interest every quarter. Only the rate and term differ. The post office RD has a fixed term of 5 years, while banks offer RDs from a few months to 10 years."
      how={{
        heading: "Post office RD maturity at 6.7%",
        body: (
          <>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Monthly deposit</th>
                    <th>You put in over 5 years</th>
                    <th>You get</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>₹1,000</td>
                    <td>₹60,000</td>
                    <td>₹71,366</td>
                  </tr>
                  <tr>
                    <td>₹2,000</td>
                    <td>₹1,20,000</td>
                    <td>₹1,42,732</td>
                  </tr>
                  <tr>
                    <td>₹5,000</td>
                    <td>₹3,00,000</td>
                    <td>₹3,56,829</td>
                  </tr>
                  <tr>
                    <td>₹10,000</td>
                    <td>₹6,00,000</td>
                    <td>₹7,13,658</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <p>
              The post office rate of 6.7% is for accounts opened in October to December 2026. It stays the same for the full 5 years.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">How RD maturity is calculated</h3>
            <Formula>
              <Eq name="Maturity">R × <Frac top={<>(1 + i)<Pow>n</Pow> − 1</>} bottom={<>1 − (1 + i)<Pow>−1/3</Pow></>} /></Eq>
            </Formula>
            <p>
              R is the monthly deposit, i is the yearly rate divided by 400, and n is the number of quarters. The first deposit earns interest for the whole term and the last one for only a month. This is why an RD earns less in total than an FD of the same amount at the same rate.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Post office RD rules</h3>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>The minimum deposit is ₹100 a month. There is no upper limit.</li>
              <li>You can close the account after 3 years. You then get only the post office savings account rate.</li>
              <li>After one year you can borrow up to 50% of the balance.</li>
            </ul>
            <h3 className="pt-3 font-display text-xl text-ink">Tax on RD interest</h3>
            <p>
              RD interest is added to your income each year and taxed at your slab rate. A bank adds your RD and FD interest together. It deducts 10% TDS if the total crosses ₹50,000 in a year, or ₹1,00,000 if you are 60 or above.
            </p>
            <p>
              Related pages: <Link href="/calculators/fd" className="text-forest font-medium hover:underline">FD calculator</Link>, <Link href="/calculators/sip" className="text-forest font-medium hover:underline">SIP calculator</Link>, <Link href="/calculators/post-office-mis" className="text-forest font-medium hover:underline">Post Office MIS calculator</Link> and <Link href="/blog/fd-vs-rd-vs-ppf" className="text-forest font-medium hover:underline">FD vs RD vs PPF</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "RD or SIP: which gives more?",
          a: "An RD pays a fixed rate, so you know the amount in advance. A SIP in a share-based mutual fund can earn more over many years, but it can also lose money. An RD fits a goal that is one to three years away.",
        },
        {
          q: "What happens if I miss an RD deposit?",
          a: "Most banks and the post office charge a small default fee. After several missed deposits the account can be stopped or closed. Pay late deposits together with the next one to keep the account running.",
        },
        {
          q: "Can I change the monthly amount?",
          a: "No. The amount is fixed when you open a normal RD. You can open a second RD for the extra money. Some banks offer a flexible RD, where you can pay more in some months.",
        },
        {
          q: "Does an RD save tax?",
          a: "No. RD deposits do not count under Section 80C, and the interest is taxed.",
        },
      ]}
      sources={[
        { label: "National Savings Institute: 5-year RD interest rates", href: "https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=184" },
        { label: "Indian Overseas Bank: small savings scheme rules", href: "https://www.iob.bank.in/en/small-savings-schemes" },
        { label: "Reserve Bank of India", href: "https://www.rbi.org.in" },
      ]}
    />
  );
}
