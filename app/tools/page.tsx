import { breadcrumb, collectionPage, graph } from "@/lib/ld";
import ToolBrowser from "./ToolBrowser";
import { TOOLS } from "./tools";

const jsonLd = graph([
  collectionPage(
    "Free money and career tools",
    "Budget planner, income rank, tax regime break-even, invoice generator and resume builder for India.",
    TOOLS.map((t) => ({ name: t.title, url: t.href })),
    "/tools",
  ),
  breadcrumb([{ name: "Home", path: "/" }, { name: "Tools" }]),
]);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ToolBrowser />
    </>
  );
}
