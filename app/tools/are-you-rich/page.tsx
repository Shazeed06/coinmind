import type { Metadata } from "next";
import IncomePercentile from "@/components/tools/IncomePercentile";
import { ToolPageLayout } from "@/components/ToolPageLayout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Are You Rich? India Income Percentile Calculator" },
  description:
    "Are you rich in India? About ₹2.9 lakh a year puts an adult in the top 10%, and ₹20.7 lakh in the top 1%. Enter your income to see where you rank.",
  alternates: { canonical: "/tools/are-you-rich" },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: "https://coinmind.in/tools/are-you-rich",
    title: "Are You Rich? India Income Percentile Calculator",
    description:
      "Are you rich in India? About ₹2.9 lakh a year puts an adult in the top 10%, and ₹20.7 lakh in the top 1%. Enter your income to see where you rank.",
    locale: "en_IN",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Are You Rich? India Income Percentile Calculator",
      },
    ],
  },
};

const faqData = [
  {
    q: "What salary is rich in India?",
    a: "There is no official line. By income, about ₹2.9 lakh a year puts an adult in the top 10%, ₹20.7 lakh in the top 1% and ₹82 lakh in the top 0.1%. These are World Inequality Lab estimates for 2022-23, before tax.",
  },
  {
    q: "Why does a normal salary show up in the top 10%?",
    a: "The figures cover every adult aged 20 or above, not only salaried people. That includes farm and casual workers and people without a pay slip. Half of all adults had an income below about ₹1.05 lakh a year.",
  },
  {
    q: "Does a high income mean I am rich?",
    a: "Not by itself. Wealth is what you own minus what you owe. A person with a high salary and large loans can have a lower net worth than someone who earns less and has saved for years.",
  },
  {
    q: "Is this for one person or a household?",
    a: "It is for one adult. Enter your own income before tax and leave out your partner's. If you enter a household total, the tool will rank you too high.",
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
        name: "Are You Rich?",
        item: `${site.url}/tools/are-you-rich`,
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
        title="Are you rich? India income percentile calculator"
        description="In India, about ₹2.9 lakh a year before tax puts an adult in the top 10% by income, and ₹20.7 lakh puts them in the top 1%. The middle income is about ₹1.05 lakh. These are 2022-23 estimates from the World Inequality Lab. Enter your income below to see where you rank."
        howToUse={[
          {
            step: "Pick India or the United Kingdom",
            detail: "Each country uses its own published income table, so the two results are not directly comparable.",
          },
          {
            step: "Enter your own income before tax",
            detail: "Choose annual or monthly. Use your gross pay plus any business, rent or interest income, and leave out your partner's income.",
          },
          {
            step: "Read your rank",
            detail: "If the result says 96%, about 96 in 100 people in that group have a lower income, so you are in the top 4%.",
          },
        ]}
        howItWorks="For India, the calculator uses five published points: ₹1.05 lakh (middle), ₹2.9 lakh (top 10%), ₹20.7 lakh (top 1%), ₹82 lakh (top 0.1%) and ₹3.46 crore (top 0.01%). It estimates the incomes in between. On that basis, ₹6 lakh a year is in about the top 4%, ₹10 lakh in about the top 2% and ₹15 lakh in about the top 1.5%. The researchers combine income tax data with household surveys, because fewer than 1 in 10 adults were filing a return. Other studies can give different results. Your income is worked out in your browser, and this tool does not send it to us."
        tips={[
          "Do not compare this with an average salary. The average income in the same study is ₹2.35 lakh a year, more than double the middle income, because a small group earns far more than everyone else.",
          "To see how rich you are and not only what you earn, add up what you own and subtract your loans with the net worth calculator.",
        ]}
        faqs={faqData}
        relatedTools={[
          { label: "Net Worth Calculator", href: "/calculators/net-worth" },
          { label: "Take-Home Salary Calculator", href: "/calculators/take-home-salary" },
          { label: "Income Tax Calculator", href: "/calculators/income-tax" },
          { label: "Financial Health Check", href: "/calculators/financial-health" },
        ]}
      >
        <IncomePercentile />
      </ToolPageLayout>
    </>
  );
}
