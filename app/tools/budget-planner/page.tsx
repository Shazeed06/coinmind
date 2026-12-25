import type { Metadata } from "next";
import BudgetPlanner from "@/components/tools/BudgetPlanner";
import { ToolPageLayout } from "@/components/ToolPageLayout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Monthly Budget Planner: Free 50/30/20 Calculator" },
  description:
    "List your take-home pay and monthly expenses to see what is left, your savings rate and how your spending compares with the 50/30/20 rule.",
  alternates: { canonical: "/tools/budget-planner" },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: "https://coinmind.in/tools/budget-planner",
    title: "Monthly Budget Planner: Free 50/30/20 Calculator",
    description:
      "List your take-home pay and monthly expenses to see what is left, your savings rate and how your spending compares with the 50/30/20 rule.",
    locale: "en_IN",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Budget Planner tool",
      },
    ],
  },
};

const faqs = [
  {
    q: "Should I use my CTC or my take-home pay?",
    a: "Use take-home pay, which is the amount credited to your bank account. CTC includes employer PF, gratuity and other parts that you cannot spend each month.",
  },
  {
    q: "Does an EMI count as a need or as savings?",
    a: "The EMI you must pay is a need, along with the minimum due on a card. Any extra you pay to close a loan early can go under Save.",
  },
  {
    q: "What if my needs are more than 50% of my income?",
    a: "That is common where rent is high. Keep the needs figure as it is, take the difference from wants first, and save whatever share you can. The 50/30/20 split is a starting point and not a rule you can fail.",
  },
  {
    q: "Will my budget be here when I come back?",
    a: "Yes, on the same browser and device, because it is saved in the browser's local storage. Clearing your browsing data or using a private window removes it.",
  },
];

export default function Page() {
  const faqJson = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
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
        name: "Budget Planner",
        item: `${site.url}/tools/budget-planner`,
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
        title="Monthly budget planner"
        description="Enter your take-home pay and your monthly expenses to see what is left and what share you save. The 50/30/20 rule suggests 50% for needs, 30% for wants and 20% for savings. On ₹60,000 a month, that is ₹30,000, ₹18,000 and ₹12,000."
        howToUse={[
          {
            step: "Enter your monthly take-home pay",
            detail: "Use the amount that reaches your bank account after tax and PF.",
          },
          {
            step: "Add your expenses",
            detail: "Start with rent or home loan EMI, groceries, bills, travel, school fees and insurance. Your last two bank statements will show what you missed.",
          },
          {
            step: "Mark each one as Need, Want or Save",
            detail: "A need is something you must pay, such as rent. A want is something you could skip, such as eating out. Save covers investments, an emergency fund and extra loan payments.",
          },
          {
            step: "Check what is left",
            detail: "If you spend more than you earn, start with the wants. If money is left over, decide where it should go before the month starts.",
          },
        ]}
        howItWorks="The planner adds up your expenses and subtracts them from your take-home pay. Your savings rate is the Save items plus any money left over, divided by your take-home pay. For example, if you earn ₹60,000, invest ₹8,000 and have ₹4,000 left, your savings rate is 20%. Your entries are saved in this browser and this tool does not send them to us."
        tips={[
          "Divide yearly bills by 12. A ₹24,000 insurance premium is ₹2,000 a month, so set that aside and the bill will not upset one month's budget.",
          "Move your savings on payday. An automatic transfer or SIP date just after your salary date means you spend what is left, and not the other way round.",
          "Build an emergency fund first. A common target is 3 to 6 months of needs. With ₹30,000 of needs a month, that is ₹90,000 to ₹1.8 lakh.",
        ]}
        faqs={faqs}
        relatedTools={[
          { label: "Take-Home Salary Calculator", href: "/calculators/take-home-salary" },
          { label: "Emergency Fund Calculator", href: "/calculators/goal-emergency-fund" },
          { label: "SIP Calculator", href: "/calculators/sip" },
          { label: "Budgeting guides", href: "/budgeting" },
        ]}
        disclaimerType="general"
      >
        <BudgetPlanner />
      </ToolPageLayout>
    </>
  );
}
