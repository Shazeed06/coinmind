import { calcMeta } from "@/lib/seo";
import TipCalculator from "@/components/calc/TipCalculator";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import { Formula, Eq } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "tip-calculator",
  "Tip Calculator: Split the Bill and Tip Per Person",
  "Work out a 5%, 10%, 15% or 20% tip and split the bill. A ₹1,500 bill with a 10% tip is ₹1,650. Includes service charge rules in India."
);

export default function Page() {
  return (
    <CalcPage
      slug="tip-calculator"
      title="Tip & Bill Split Calculator"
      subtitle="Work out the tip, the total, and each person's share in seconds."
      quickAnswer={{
        title: "How do I calculate a tip?",
        text: "Multiply the bill by the tip percentage and divide by 100. A 10% tip on ₹1,500 is ₹150, so the total is ₹1,650, or ₹412.50 each for four people. In India a tip is optional, and 5% to 10% is common. In the US, 15% to 20% is usual at restaurants.",
        formula: "Each person pays = bill × (1 + tip% ÷ 100) ÷ people",
      }}
      calculator={<TipCalculator />}
      intro="Enter the bill, choose a tip and set the number of people. You see the tip, the total and each share. Check the bill for a service charge first, so that you do not tip twice."
      how={{
        heading: "How the tip is calculated",
        body: (
          <>
            <p>
              The tip is a percentage of your bill. We multiply the bill by the
              tip rate, add it back to get the total, then divide by the number
              of people sharing:
            </p>
            <Formula>
              <Eq name="tip">bill × (tip% ÷ 100)</Eq>
              <Eq name="total">bill + tip</Eq>
              <Eq name="per person">total ÷ people</Eq>
            </Formula>
            <p>
              You can tip on the bill before or after tax. Enter whichever amount
              you prefer.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Service charge in India</h3>
            <p>
              A restaurant in India cannot add a service charge to the bill automatically or refuse entry if you will not pay it. The consumer protection authority set this out in July 2022, and the Delhi High Court upheld it on 28 March 2025. An appeal is pending. If you see a service charge you did not agree to, you can ask for it to be removed. GST is a separate tax and has to be paid.
            </p>
            <p>
              To check the tax on a bill, use the <Link href="/calculators/gst" className="font-semibold text-forest hover:underline">GST calculator</Link>. For other quick sums, use the <Link href="/calculators/percentage-calculator" className="font-semibold text-forest hover:underline">percentage calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "What is the typical tip percentage by country?",
          a: "These are customs, not rules. United States: about 15% to 20% at restaurants with table service. United Kingdom: about 10% to 12.5%, often already on the bill as a service charge. India: optional, often 5% to 10%. Japan: tipping is not usual.",
        },
        {
          q: "Should I tip on the pre-tax or post-tax amount?",
          a: "Either is fine. Tipping on the amount before tax costs a little less. On a ₹1,500 meal with 5% GST, a 10% tip is ₹150 before tax or ₹157.50 after it.",
        },
        {
          q: "Is a service charge the same as a tip?",
          a: "No. A service charge is added to the bill by the restaurant, while a tip is what you choose to give. If a service charge is already there and you agree to pay it, you do not need to tip as well.",
        },
        {
          q: "How much should I tip in India?",
          a: "It is your choice. For a ₹2,000 meal, 5% to 10% is ₹100 to ₹200, and many people just round up the bill. If you want the staff to get it directly, give cash.",
        },
        {
          q: "How do I work out a 15% or 20% tip in my head?",
          a: "Move the decimal point one place left to get 10%. On ₹1,240, that is ₹124. For 15%, add half of it: ₹124 + ₹62 = ₹186. For 20%, double it: ₹248.",
        },
      ]}
    />
  );
}
