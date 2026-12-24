import { calcMeta } from "@/lib/seo";
import PercentageCalculator from "@/components/calc/PercentageCalculator";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import { Formula, Eq } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "percentage-calculator",
  "Percentage Calculator: % of a Number, Marks and Change",
  "Find a percentage of a number, turn marks into a percentage, or work out percentage increase and decrease. 437 out of 500 marks is 87.4%."
);

export default function Page() {
  return (
    <CalcPage
      slug="percentage-calculator"
      title="Percentage Calculator"
      subtitle="Find a percentage of a number, what percent one number is of another, or the change between two."
      calculator={<PercentageCalculator />}
      quickAnswer={{
        title: "How do I calculate a percentage?",
        text: "Divide the part by the whole and multiply by 100. If you score 437 out of 500, that is 437 ÷ 500 × 100 = 87.4%. To find a percentage of a number, multiply and divide by 100: 15% of 200 is 15 × 200 ÷ 100 = 30.",
        formula: "Percentage = part ÷ whole × 100",
      }}
      intro="Choose one of the three modes above and type two numbers. The answer appears at once with a sentence that explains it."
      how={{
        heading: "How to calculate a percentage",
        body: (
          <>
            <p>
              A percentage is a part out of 100. The calculator uses one of these
              three formulas:
            </p>
            <Formula>
              <Eq name="% of a number: result">(X ÷ 100) × Y</Eq>
            </Formula>
            <Formula>
              <Eq name="X is what % of Y: result">(X ÷ Y) × 100</Eq>
            </Formula>
            <Formula>
              <Eq name="% change from X to Y: result">((Y − X) ÷ X) × 100</Eq>
            </Formula>
            <p>
              For percentage change, a positive result is an increase and a
              negative result is a decrease. For example, going from 200 to 250
              is a 25% increase, while going from 250 to 200 is a 20% decrease.
              The two are not the same, because the starting number is
              different each time.
            </p>
            <p>
              If you are working out a sale price, the <Link href="/calculators/discount" className="font-semibold text-forest hover:underline">discount calculator</Link> is quicker. For tax on a price, use the <Link href="/calculators/gst" className="font-semibold text-forest hover:underline">GST calculator</Link>. For yearly growth over several years, use the <Link href="/calculators/cagr" className="font-semibold text-forest hover:underline">CAGR calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "How do I calculate a percentage increase?",
          a: "Subtract the old value from the new one, divide by the old value and multiply by 100. A salary that goes from ₹40,000 to ₹46,000 has risen by 6,000 ÷ 40,000 × 100 = 15%.",
        },
        {
          q: "Why isn't a 25% increase cancelled out by a 25% decrease?",
          a: "The second change is taken from a bigger number. Add 25% to 200 and you get 250. Take 25% off 250 and you get 187.50, not 200.",
        },
        {
          q: "What happens if I leave a field blank or divide by zero?",
          a: "You see N/A until both numbers are filled in. You also see N/A when the sum would mean dividing by zero, because that has no answer.",
        },
        {
          q: "How do I calculate percentage marks in an exam?",
          a: "Divide your marks by the total marks and multiply by 100. 437 out of 500 is 87.4%. For several subjects, add all your marks and all the maximum marks first, then do the same sum.",
        },
        {
          q: "What is the difference between percent and percentage points?",
          a: "If a rate goes from 4% to 6%, it has risen by 2 percentage points. It has also risen by 50%, because 2 is half of 4. Use percentage points for the gap between two percentages.",
        },
        {
          q: "How do I reverse a percentage to find the original number?",
          a: "Divide by the percentage as a decimal. If ₹1,749 is the price after 30% off, it is 70% of the original, so the original was 1,749 ÷ 0.70 = ₹2,498.57.",
        },
      ]}
    />
  );
}
