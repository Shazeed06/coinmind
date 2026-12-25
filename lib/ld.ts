import { site } from "./site";

type Thing = Record<string, unknown>;

// One id per entity. Every page points at these ids, so a search or answer
// engine reads one publisher and one author across the whole site.
export const ORG_ID = `${site.url}/#organization`;
export const WEBSITE_ID = `${site.url}/#website`;
export const PERSON_ID = `${site.url}/#person`;

/** Author of a page: the id plus the fields rich-result checks look for. */
export function authorRef(): Thing {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.author.fullName,
    url: `${site.url}/authors/${site.author.slug}`,
  };
}

/** Publisher of a page. */
export function publisherRef(): Thing {
  return { "@type": "Organization", "@id": ORG_ID, name: site.name, url: site.url };
}

export function org(): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: site.name,
    url: site.url,
    logo: {
      "@type": "ImageObject",
      url: `${site.url}/brand/wise-owl-512.png`,
      width: 512,
      height: 512,
    },
    description: site.description,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: `${site.url}/contact`,
      email: site.email,
      availableLanguage: ["en", "hi"],
    },
    foundingDate: "2026",
    founder: { "@id": PERSON_ID },
    areaServed: { "@type": "Country", name: "India" },
    knowsAbout: [
      "In-hand salary",
      "Income tax in India",
      "Systematic investment plan",
      "Equated monthly instalment",
      "Employees' Provident Fund",
      "Public Provident Fund",
      "Initial public offering",
      "Fixed deposit",
    ],
    publishingPrinciples: `${site.url}/editorial-standards`,
    correctionsPolicy: `${site.url}/corrections`,
    ownershipFundingInfo: `${site.url}/affiliate-disclosure`,
  };
}

export function website(): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: site.name,
    url: site.url,
    description: site.description,
    publisher: { "@id": ORG_ID },
    inLanguage: "en",
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${site.url}/search?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

export function person(): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.author.fullName,
    url: `${site.url}/authors/${site.author.slug}`,
    jobTitle: site.author.role,
    description: site.author.bio,
    worksFor: { "@id": ORG_ID },
    knowsAbout: ["Personal finance", "Indian income tax", "Mutual funds", "Financial planning"],
  };
}

export function siteGraph(): Thing {
  return { "@context": "https://schema.org", "@graph": [org(), website(), person()] };
}

// Combine several nodes into one script tag. Each helper below carries its own
// "@context" so it can stand alone; inside a @graph that key is redundant, so
// strip it and declare the context once at the top level.
export function graph(nodes: Thing[]): Thing {
  return {
    "@context": "https://schema.org",
    "@graph": nodes.map((node) => {
      const rest = { ...node };
      delete rest["@context"];
      return rest;
    }),
  };
}

// `path` may be omitted on the final item: Google treats a trailing ListItem
// with no `item` as the current page, which is what callers that know their
// title but not their own URL should emit.
export function breadcrumb(items: { name: string; path?: string }[]): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      ...(item.path ? { item: `${site.url}${item.path}` } : {}),
    })),
  };
}

// Describes a calculator or tool page. This is a WebPage, not a WebApplication:
// Google treats app markup without a rating or review as invalid, and this site
// has no user ratings to show.
// `slug` is the path without a leading slash (e.g. "calculators/ppf"). Pass null
// when the caller cannot know its own path.
export function toolPage(name: string, slug: string | null, description?: string): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    ...(slug ? { url: `${site.url}/${slug}` } : {}),
    ...(description ? { description } : {}),
    inLanguage: "en-IN",
    isAccessibleForFree: true,
    isPartOf: { "@id": WEBSITE_ID },
    author: { "@id": PERSON_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function faqPage(faqs: { q: string; a: string }[]): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function article(headline: string, description: string, date: string, image?: string): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    author: authorRef(),
    publisher: publisherRef(),
    datePublished: date,
    dateModified: date,
    image: image || `${site.url}/opengraph-image.png`,
  };
}

export function speakable(path: string, cssSelector: string[]): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${site.url}${path}`,
    speakable: { "@type": "SpeakableSpecification", cssSelector },
  };
}

// Item urls are site paths ("/calculators/sip"), not full addresses.
export function collectionPage(
  name: string,
  description: string,
  items: { name: string; url: string }[],
  path?: string,
): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    ...(path ? { url: `${site.url}${path}` } : {}),
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": "Thing", name: item.name, url: `${site.url}${item.url}` },
      })),
    },
  };
}

export function definedTerm(term: string, description: string): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: term,
    description,
    inLanguage: "en",
    url: `${site.url}/glossary`,
  };
}

export function financialProduct(name: string, description: string, category: string): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "FinancialProduct",
    name,
    description,
    category,
    feesAndCommissionsSpecification: "Varies by provider. See SEBI/AMFI guidelines.",
    publisher: { "@id": ORG_ID },
  };
}

export function renderLd(data: Thing): string {
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}
