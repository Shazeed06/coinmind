import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";
import { ORG_ID, WEBSITE_ID, breadcrumb, graph } from "@/lib/ld";
import { LegalPage } from "@/components/LegalPage";

const OG_TITLE = "Contact CoinMind: Report an Error or Ask a Question";
const OG_DESC =
  "Email contact@coinmind.in to report a wrong figure, suggest a calculator or ask about the site. See what to include so an error can be checked quickly.";

export const metadata: Metadata = {
  title: "Contact Us: Report an Error or Ask a Question",
  description: OG_DESC,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: OG_TITLE,
    description: OG_DESC,
    url: "/contact",
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: OG_TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESC,
    images: ["/opengraph-image.png"],
  },
};

const jsonLd = graph([
  {
    "@type": "ContactPage",
    name: `Contact ${site.name}`,
    url: `${site.url}/contact`,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": ORG_ID },
  },
  breadcrumb([{ name: "Home", path: "/" }, { name: "Contact" }]),
]);

export default function Page() {
  return (
    <LegalPage pill="Contact" title="Contact CoinMind">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="space-y-8">
        <p className="text-base text-text-muted leading-relaxed">
          Email{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-brand hover:underline">{site.email}</a>{" "}
          to report a wrong figure, suggest a calculator or ask about the site. The form below opens the same message in your own email app. {site.name} is a small site based in {site.author.location}, so replies can take a few days.
        </p>

        <ContactForm />

        <div className="p-6 rounded-[24px] bg-white border border-line space-y-3 text-sm text-text-muted leading-relaxed">
          <h2 className="text-lg font-bold text-text">Reporting a wrong figure</h2>
          <p>
            Please send the page address, the numbers you entered, the result you saw and the result you expected. A link to the official rule helps. Errors that changed a number are listed on the{" "}
            <Link href="/corrections" className="text-brand underline underline-offset-2">corrections page</Link>.
          </p>
          <h2 className="text-lg font-bold text-text pt-2">What we cannot help with</h2>
          <p>
            We cannot tell you which fund, loan or policy to choose, prepare your tax return or look into a bank or broker account. Please do not send your PAN, Aadhaar, bank details or passwords.
          </p>
          <h2 className="text-lg font-bold text-text pt-2">Your email address</h2>
          <p>
            We use it to reply to you. The{" "}
            <Link href="/privacy" className="text-brand underline underline-offset-2">privacy policy</Link>{" "}
            explains the rest.
          </p>
        </div>
      </div>
    </LegalPage>
  );
}
