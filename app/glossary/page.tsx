import { GLOSSARY, GLOSSARY_CATEGORIES } from "@/lib/glossary";
import { WEBSITE_ID, publisherRef } from "@/lib/ld";
import { site } from "@/lib/site";
import GlossaryBrowser from "./GlossaryBrowser";

// Only the list fields go to the browser. Passing GLOSSARY itself would ship
// every article body with this page.
const TERMS = GLOSSARY.map(({ slug, term, category, short }) => ({ slug, term, category, short }));

const url = `${site.url}/glossary`;
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "DefinedTermSet",
      "@id": `${url}#terms`,
      name: "CoinMind Finance & AI Glossary",
      url,
      inLanguage: "en-IN",
      isPartOf: { "@id": WEBSITE_ID },
      publisher: publisherRef(),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Glossary", item: url },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GlossaryBrowser terms={TERMS} categories={GLOSSARY_CATEGORIES} />
    </>
  );
}
