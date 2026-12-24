import { calculators } from "@/lib/data";
import { breadcrumb, collectionPage, graph } from "@/lib/ld";
import { CALCULATORS } from "@/lib/seo";
import CalculatorBrowser from "./CalculatorBrowser";

const ITEMS = calculators
  .filter((c) => c.live)
  .map(({ slug, title, blurb, category, region, keywords }) => ({ slug, title, blurb, category, region, keywords }));

const jsonLd = graph([
  collectionPage(
    "Financial calculators for India",
    String(CALCULATORS.description),
    ITEMS.map((c) => ({ name: c.title, url: `/calculators/${c.slug}` })),
    "/calculators",
  ),
  breadcrumb([
    { name: "Home", path: "/" },
    { name: "Calculators", path: "/calculators" },
  ]),
]);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorBrowser items={ITEMS} />
    </>
  );
}
