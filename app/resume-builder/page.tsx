import type { Metadata } from "next";
import ResumeBuilder from "@/components/tools/ResumeBuilder";
import { ToolPageLayout } from "@/components/ToolPageLayout";
import { site } from "@/lib/site";
import { RESUME } from "@/lib/seo";

export const metadata: Metadata = RESUME;

const FAQS = [
  {
    q: "How do I save my resume as a PDF?",
    a: "Choose Download PDF. Your browser's print window opens. Pick Save as PDF as the printer and save the file.",
  },
  {
    q: "Will my resume work with applicant tracking systems (ATS)?",
    a: "The layout has one column, real text and standard headings, which such software can usually read. No template can guarantee a result, because each employer sets up its own system.",
  },
  {
    q: "Is my resume private?",
    a: "Your details are saved in this browser. The optional AI button is different: it sends the text of that summary or bullet to our server and on to an outside AI provider. Do not use it for text you would not share.",
  },
  {
    q: "Should an Indian resume include a photo, age or marital status?",
    a: "Most private employers do not need them. Add them only if the job notice asks, as some government and biodata formats do. Never add Aadhaar or PAN numbers.",
  },
];

export default function Page() {
  const faqJson = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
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
      { "@type": "ListItem", position: 3, name: "Resume Builder", item: `${site.url}/resume-builder` },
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
        title="Free resume builder"
        description="Fill in your details, see the resume take shape beside the form and save it as a PDF. It is free, with no sign-up and no watermark. An optional AI button can reword a summary or bullet."
        howToUse={[
          {
            step: "Add your contact details",
            detail: "Use your full name, phone number, email address and city. Check each one twice.",
          },
          {
            step: "Write a two-line summary",
            detail: "Say what you do, how long you have done it and the job you want.",
          },
          {
            step: "Add your work, newest first",
            detail: "Give the employer, job title and dates. Then add two to four points on what you did and what changed, with a number if you have a true one.",
          },
          {
            step: "Add education and skills",
            detail: "List only skills that you could explain in an interview.",
          },
          {
            step: "Read it once more and save the PDF",
            detail: "If you use the AI button, check that it has not added anything that is untrue.",
          },
        ]}
        tips={[
          "Change the summary and top points for each job, using the words from the job notice where they are true for you.",
          "Keep it to one page if you have only a few years of experience.",
          "Before you accept an offer, compare the CTC with the monthly in-hand pay, because PF, gratuity and tax reduce what you receive.",
        ]}
        faqs={FAQS}
        relatedTools={[
          { label: "Take-Home Salary Calculator", href: "/calculators/take-home-salary" },
          { label: "Income Tax Calculator", href: "/calculators/income-tax" },
          { label: "Hourly to Salary Calculator", href: "/calculators/hourly-to-salary" },
          { label: "GPA Calculator", href: "/tools/gpa-calculator" },
        ]}
        disclaimerType="general"
        wideChildren
        hideDisclaimer
      >
        <ResumeBuilder />
      </ToolPageLayout>
    </>
  );
}
