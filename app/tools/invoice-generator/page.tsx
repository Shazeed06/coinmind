import type { Metadata } from "next";
import InvoiceGenerator from "@/components/tools/InvoiceGenerator";
import { ToolPageLayout } from "@/components/ToolPageLayout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Free Invoice Generator: Make a Simple Invoice PDF" },
  description:
    "Make a simple invoice, add one tax rate and save it as a PDF. Free with no sign-up. See what a GST tax invoice in India needs that this one leaves out.",
  alternates: { canonical: "/tools/invoice-generator" },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: `${site.url}/tools/invoice-generator`,
    title: "Free Invoice Generator: Make a Simple Invoice PDF",
    description:
      "Make a simple invoice, add one tax rate and save it as a PDF. Free with no sign-up. See what a GST tax invoice in India needs that this one leaves out.",
    locale: "en_IN",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Invoice Generator tool",
      },
    ],
  },
};

const faqs = [
  {
    q: "Can I use this as a GST tax invoice?",
    a: "Not as it is. The tool shows one tax line and has no separate boxes for GSTIN, HSN or SAC code, place of supply, or the CGST, SGST and IGST split. If you are registered under GST, use accounting software or a GST invoice format that has these fields.",
  },
  {
    q: "How do I save the invoice as a PDF?",
    a: "Choose Download PDF. Your browser's print window opens. Pick Save as PDF as the printer and save the file.",
  },
  {
    q: "Where are my invoice details stored?",
    a: "In this browser's local storage, so they are still there after a refresh. This tool does not send them to us. On a shared computer, clear the site data when you finish.",
  },
  {
    q: "What invoice number should I use?",
    a: "Use a series that goes up by one and does not repeat, such as 2026-001 and 2026-002. For a GST invoice, the number must be 16 characters or fewer and unique within the financial year.",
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
      {
        "@type": "ListItem",
        position: 2,
        name: "Tools",
        item: `${site.url}/tools`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Invoice Generator",
        item: `${site.url}/tools/invoice-generator`,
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
        title="Free invoice generator"
        description="Fill in your details, your client's details and the work you did, then save the invoice as a PDF. It suits freelancers and small sellers who are not registered under GST. It has one tax line and is not a full GST tax invoice."
        howToUse={[
          {
            step: "Add your details and your client's",
            detail: "Use the full business name and billing address that your client's accounts team needs.",
          },
          {
            step: "List each item",
            detail: "Enter a clear description, the quantity and the price. The line total is worked out for you.",
          },
          {
            step: "Set the currency and tax rate",
            detail: "Choose rupees, US dollars, pounds or euros. Leave the tax rate empty if you do not charge tax. A person who is not registered under GST must not collect it.",
          },
          {
            step: "Add payment details and save",
            detail: "Put your UPI ID or bank details and the due date in the notes, check the total and save the PDF.",
          },
        ]}
        howItWorks="The total is each quantity multiplied by its price, added up, plus the tax rate you enter. For example, two items at ₹5,000 with 18% tax come to ₹10,000 plus ₹1,800, or ₹11,800. A GST tax invoice needs more under Rule 46 of the CGST Rules: the GSTIN of the supplier and of a registered buyer, the HSN or SAC code, the taxable value, the CGST and SGST or IGST amounts, the place of supply for sales to another state, and a signature or digital signature."
        tips={[
          "Write the due date as a date, such as 15 January 2027. It is clearer than 'within 14 days'.",
          "Check your client's name, your bank details and the total before you send it.",
          "Keep a copy of every invoice. You will need them for your income tax return and to check your turnover against the GST registration limit.",
        ]}
        faqs={faqs}
        relatedTools={[
          { label: "GST Calculator", href: "/calculators/gst" },
          { label: "Income Tax Calculator", href: "/calculators/income-tax" },
          { label: "Budget Planner", href: "/tools/budget-planner" },
          { label: "Number to Words (lakh and crore)", href: "/tools/number-to-words" },
        ]}
        disclaimerType="general"
      >
        <InvoiceGenerator />
      </ToolPageLayout>
    </>
  );
}
