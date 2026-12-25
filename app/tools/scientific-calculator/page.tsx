import type { Metadata } from "next";
import ScientificCalculator from "@/components/tools/ScientificCalculator";
import { ToolPageLayout } from "@/components/ToolPageLayout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Scientific Calculator: Trig, Logs, Powers and Roots" },
  description:
    "Free scientific calculator for sin, cos, tan, log, ln, powers, roots and factorials. Switch between degrees and radians and type with your keyboard.",
  alternates: { canonical: "/tools/scientific-calculator" },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: "https://coinmind.in/tools/scientific-calculator",
    title: "Scientific Calculator: Trig, Logs, Powers and Roots",
    description:
      "Free scientific calculator for sin, cos, tan, log, ln, powers, roots and factorials. Switch between degrees and radians and type with your keyboard.",
    locale: "en_IN",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Scientific Calculator tool",
      },
    ],
  },
};

const faqData = [
  {
    q: "Why does 2^3^2 give 512 and not 64?",
    a: "Powers are worked out from the right, so 2^3^2 means 2^(3^2), which is 2^9 or 512. For the other reading, type (2^3)^2 to get 64.",
  },
  {
    q: "Why does my calculation show Error?",
    a: "Check for a missing bracket, two operators side by side or a factorial of a negative or decimal number.",
  },
  {
    q: "What does the % key do?",
    a: "It divides by 100, so 50% becomes 0.5. To find 18% of 2,500, type 2500*18%, which gives 450.",
  },
];

export default function Page() {
  const faqJson = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbJson = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Tools", item: `${site.url}/tools` },
      {
        "@type": "ListItem",
        position: 3,
        name: "Scientific Calculator",
        item: `${site.url}/tools/scientific-calculator`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJson) }}
      />
      <ToolPageLayout
        title="Scientific calculator"
        description="Work out trigonometry, logarithms, powers, roots and factorials. Use the buttons or your keyboard, and switch between degrees and radians for sin, cos and tan."
        howToUse={[
          {
            step: "Choose Deg or Rad",
            detail: "In degrees, sin(30) is 0.5. In radians, sin(π/6) is 0.5. Most school problems use degrees.",
          },
          {
            step: "Type the calculation",
            detail: "Use ^ for powers, such as 2^10. The log key is base 10 and ln is base e.",
          },
          {
            step: "Press Enter or =",
            detail: "Brackets are worked out first, then powers, then multiplication and division, then addition and subtraction. Press Escape or C to clear.",
          },
        ]}
        faqs={faqData}
        relatedTools={[
          { label: "Percentage Calculator", href: "/calculators/percentage-calculator" },
          { label: "Compound Interest Calculator", href: "/calculators/compound-interest" },
          { label: "CAGR Calculator", href: "/calculators/cagr" },
          { label: "GPA Calculator", href: "/tools/gpa-calculator" },
        ]}
      >
        <ScientificCalculator />
      </ToolPageLayout>
    </>
  );
}
