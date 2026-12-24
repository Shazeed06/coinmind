import { ORG_ID, authorRef, publisherRef } from "@/lib/ld";
import { site } from "@/lib/site";

type DatasetInput = {
  name: string;
  description: string;
  path: string;
  /** ISO 8601 interval, e.g. "2008-06-12/2026-12-04". */
  temporalCoverage: string;
  /** Columns of the table shown on the page. */
  variables: string[];
  published: string;
  modified: string;
  /** Official pages the rows were checked against. */
  sources: string[];
  keywords: string[];
};

/** schema.org Dataset for a table that is visible on the same page. */
export function datasetLd(d: DatasetInput): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "@id": `${site.url}${d.path}#dataset`,
    name: d.name,
    description: d.description,
    url: `${site.url}${d.path}`,
    temporalCoverage: d.temporalCoverage,
    spatialCoverage: { "@type": "Country", name: "India" },
    variableMeasured: d.variables,
    datePublished: d.published,
    dateModified: d.modified,
    isBasedOn: d.sources,
    keywords: d.keywords,
    isAccessibleForFree: true,
    inLanguage: "en",
    creator: { "@id": ORG_ID, "@type": "Organization", name: site.name, url: site.url },
    author: authorRef(),
    publisher: publisherRef(),
  };
}
