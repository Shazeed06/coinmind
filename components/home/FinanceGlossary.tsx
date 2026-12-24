import { GLOSSARY } from "@/lib/glossary";
import GlossaryPicker from "./GlossaryPicker";

const PINNED_SLUGS = ["credit-score", "cibil-score", "sip", "ipo", "ppf", "nps", "xirr", "token"];

// Server component: only these few short entries are sent to the browser, not
// the whole glossary.
const TERMS = PINNED_SLUGS.flatMap((slug) =>
  GLOSSARY.filter((t) => t.slug === slug).map(({ term, short }) => ({ slug, term, short })),
);

export default function FinanceGlossary() {
  return <GlossaryPicker terms={TERMS} />;
}
