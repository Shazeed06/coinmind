import ComparePage, { compareMetadata, CompareSection, InlineLink, type CompareMeta } from "@/components/compare/ComparePage";

const META: CompareMeta = {
  path: "/comparisons/floater-vs-individual-health-insurance",
  title: "Family Floater vs Individual Health Insurance",
  desc: "Family floater or individual health insurance? See how each pays when one or two people fall ill in a year, and why parents usually need their own policy.",
  keywords: ["family floater vs individual health insurance", "health insurance for parents separate policy", "super top up health insurance india"],
};

export const metadata = compareMetadata(META);

const FAQS = [
  {
    q: "Is there GST on health insurance premiums?",
    a: "No GST is charged on individual health policies, including family floaters, since 22 September 2025. Group policies bought by employers still carry 18% GST.",
  },
  {
    q: "What happens to a floater when a child grows up?",
    a: "Most floaters cover dependent children up to about 25. After that the child needs a separate policy. Ask the insurer to carry over the waiting periods already served.",
  },
  {
    q: "Is employer health cover enough?",
    a: "It ends when you leave the job, and any waiting period starts afresh if you buy a policy later. That is why many people hold their own policy as well.",
  },
];

export default function FloaterVsIndividualHealthPage() {
  return (
    <ComparePage
      meta={META}
      crumb="Floater vs Individual Health Insurance"
      h1="Family floater vs individual health insurance: which is better?"
      lead="A family floater is one amount of cover shared by everyone on the policy. It usually suits a young couple with children, because it costs less than separate policies. Individual cover suits older parents or anyone with a long-term illness, because one person's claims do not use up the cover of others."
      sides={["Floater", "Individual"]}
      sources="IRDAI health insurance rules, Income Tax Department"
      verdict={
        <>
          A <strong>floater</strong> suits a young, healthy family that wants a large cover at a lower price. <strong>Individual policies</strong> suit parents and people with an existing illness. A common setup is one floater for the couple and children, and a separate policy for each parent.
        </>
      }
      example={{
        heading: "How each policy pays the same hospital bills",
        intro: "A family of four compares three setups. The table shows what the insurer pays in one year, before any co-payment, room rent limit or restored cover.",
        head: ["Bills in one year", "₹10 lakh floater", "₹5 lakh for each person", "₹10 lakh for each person"],
        rows: [
          ["One person, ₹9 lakh", "Pays ₹9 lakh", "Pays ₹5 lakh", "Pays ₹9 lakh"],
          ["Two people, ₹4 lakh each", "Pays ₹8 lakh", "Pays ₹8 lakh", "Pays ₹8 lakh"],
          ["Two people, ₹7 lakh and ₹6 lakh", "Pays ₹10 lakh", "Pays ₹10 lakh", "Pays ₹13 lakh"],
        ],
        note: "A floater handles one large bill better than small individual covers. It falls short when two people have large bills in the same year. Many policies restore the cover once it is used, so read when that applies.",
      }}
      table={{
        heading: "Family floater vs individual cover: main differences",
        head: ["Point", "Family floater", "Individual"],
        rows: [
          ["Cover", "One amount shared by all members", "A separate amount for each person"],
          ["Premium depends on", "Age of the oldest member and family size", "Each person's own age and health"],
          ["Cost for a young family", "Usually lower", "Usually higher for the same amount per person"],
          ["If one person claims", "Less cover is left for the others that year", "Others are not affected"],
          ["No-claim bonus", "One claim can affect it for everyone", "Each person has their own"],
          ["Existing illness", "Waiting period of up to 3 years, counted for each member", "Same limit of 3 years"],
          ["Old-regime tax deduction", "Section 80D", "Section 80D"],
        ],
        note: "Section 80D allows up to ₹25,000 for yourself, your spouse and children, plus ₹25,000 for parents, or ₹50,000 if they are 60 or above. It applies only in the old regime.",
      }}
      chooseHeading="When to choose a floater and when to choose individual cover"
      choose={[
        { title: "A floater fits when", items: ["all members are young and healthy", "you want one policy and one renewal date", "you want a large cover for a single serious illness"] },
        { title: "Individual cover fits when", items: ["a member is above 50 or has a long-term illness", "you are covering parents", "ages in the family are far apart", "you want one person's claims kept separate"] },
      ]}
      faqHeading="Family floater vs individual: common questions"
      faqs={FAQS}
      links={[
        { label: "Term vs ULIP vs endowment", href: "/comparisons/term-vs-ulip-vs-endowment" },
        { label: "Health insurance guide", href: "/blog/health-insurance-guide-india-2026" },
        { label: "Health insurance for families", href: "/blog/best-health-insurance-family-2026" },
        { label: "Emergency fund calculator", href: "/calculators/goal-emergency-fund" },
      ]}
      note="Policy terms differ between insurers, so read the policy wording before you buy."
    >
      <CompareSection heading="Should parents be on the same floater?">
        <p>Usually not. A floater is priced on the age of its oldest member, so adding a parent of 60 raises the premium for the whole family. Parents are also more likely to claim, which leaves less cover for everyone else.</p>
        <p>A separate policy for each parent avoids both problems. Ask for quotes both ways, with the same cover, and compare the total cost.</p>
      </CompareSection>
      <CompareSection heading="Where a super top-up policy helps">
        <p>A super top-up adds cover above an amount you choose, called the deductible. With a ₹10 lakh deductible and a ₹40 lakh super top-up, bills above ₹10 lakh in a year are paid by the top-up. Your ₹10 lakh floater can pay the first part.</p>
        <p>It normally costs much less than raising the main policy by the same amount. A super top-up adds up all bills in the year, while a plain top-up looks at each bill on its own. To set money aside for the parts insurance does not pay, use the <InlineLink href="/calculators/goal-emergency-fund">emergency fund calculator</InlineLink>.</p>
      </CompareSection>
    </ComparePage>
  );
}
