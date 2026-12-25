import type { Metadata } from "next";
import { site } from "@/lib/site";
import { publisherRef } from "@/lib/ld";
import { LegalPage } from "@/components/LegalPage";
import { Shield } from "lucide-react";

export const metadata: Metadata = {
  title: { absolute: `Privacy Policy · ${site.name}` },
  description: "What CoinMind collects: analytics, ads and session replay data, but not a record of your calculator figures. See which tools send text to an AI service.",
  alternates: { canonical: `${site.url}/privacy` },
  openGraph: {
    type: "website",
    url: `${site.url}/privacy`,
    siteName: site.name,
    locale: "en_IN",
    title: `Privacy Policy · ${site.name}`,
    description: "What CoinMind collects: analytics, ads and session replay data, but not a record of your calculator figures. See which tools send text to an AI service.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
  },
};

export default function PrivacyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Privacy Policy",
    url: `${site.url}/privacy`,
    publisher: publisherRef(),
    dateModified: "2026-12-24",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LegalPage
        pill="Privacy Policy"
        title="Privacy policy"
        subtitle="Calculators do their sums in your browser, and we keep no record of the figures. The site does use analytics, session replay and ad cookies, and the AI tools send your text to an outside service."
        lastUpdated="24 December 2026"
        icon={<Shield className="h-6 w-6 text-[#f4b21b]" />}
        numbered={false}
      >
        <div className="space-y-10">
          <section>
            <h2 className="h3 text-text">The short version</h2>
            <ul className="mt-3 space-y-2 text-text-muted body list-disc pl-5">
              <li>Calculators work in your browser. We do not save the figures you enter.</li>
              <li>Your figures go into a link only if you press Share in a calculator that supports it, such as SIP, EMI, goal or income tax.</li>
              <li>AI tools send the text you type to an outside AI service to get an answer.</li>
              <li>We use Google Analytics, Microsoft Clarity and Google AdSense. They set cookies.</li>
              <li>We do not sell your data. There are no accounts to sign up for.</li>
            </ul>
          </section>

          <section>
            <h2 className="h3 text-text">1. What we collect</h2>

            <h3 className="font-semibold text-text mt-6">Calculator figures</h3>
            <p className="body text-text-muted mt-2">
              Calculators run in your browser using JavaScript, and we do not store what you enter. If you press Share in the SIP, EMI, goal, income tax or what-if calculator, the link you copy contains your figures, so anyone you send it to can see them. It does not contain your name.
            </p>

            <h3 className="font-semibold text-text mt-6">Budget planner, invoice and resume tools</h3>
            <p className="body text-text-muted mt-2">
              These tools save your work in your own browser so that it is there when you come back. Clearing your browser data deletes it.
            </p>

            <h3 className="font-semibold text-text mt-6">AI assistant and AI writing tools</h3>
            <p className="body text-text-muted mt-2">
              The AI assistant, the AI writing tools and the AI help in the resume builder send your text through our server to an outside AI provider (DeepSeek, Groq or Google Gemini) to produce the answer. The provider handles it under its own privacy policy, and may do so outside India. Do not type your PAN, Aadhaar, account numbers, passwords or anything confidential. Our server also uses your IP address for a short time to limit the number of requests.
            </p>

            <h3 className="font-semibold text-text mt-6">Analytics</h3>
            <p className="body text-text-muted mt-2">
              Google Analytics 4 records the pages you visit, your approximate location, device type, how you arrived and how long you stayed. It uses a cookie to recognise a returning browser. Google says GA4 does not store IP addresses.
            </p>

            <h3 className="font-semibold text-text mt-6">Heatmaps and session replay</h3>
            <p className="body text-text-muted mt-2">
              Microsoft Clarity records clicks, scrolls and mouse movement, and can replay a visit. We use it to find pages that are hard to use. By default, Clarity hides what is typed into form fields.
            </p>

            <h3 className="font-semibold text-text mt-6">Contact form</h3>
            <p className="body text-text-muted mt-2">
              The contact form opens a message in your own email app. We receive your email address, your name and what you write, and use them to reply to you.
            </p>

            <h3 className="font-semibold text-text mt-6">Google AdSense</h3>
            <p className="body text-text-muted mt-2">
              We use Google AdSense to display advertisements. Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites on the internet. Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visit to {site.name} and/or other sites. You may opt out of personalised advertising at <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-brand underline underline-offset-2">adssettings.google.com</a> or via <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-brand underline underline-offset-2">aboutads.info/choices</a>.
            </p>
          </section>

          <section>
            <h2 className="h3 text-text">2. How we use data</h2>
            <ul className="mt-3 space-y-2 text-text-muted body">
              <li className="flex items-start gap-2"><span className="text-brand shrink-0">▸</span> To see which pages and tools are used most and which have problems.</li>
              <li className="flex items-start gap-2"><span className="text-brand shrink-0">▸</span> To diagnose technical errors (via server logs).</li>
              <li className="flex items-start gap-2"><span className="text-brand shrink-0">▸</span> To respond to your messages if you contact us.</li>
              <li className="flex items-start gap-2"><span className="text-brand shrink-0">▸</span> To show ads through Google AdSense, which may personalise them.</li>
              <li className="flex items-start gap-2"><span className="text-brand shrink-0">✗</span> We do not sell your data or send marketing emails.</li>
            </ul>
          </section>

          <section>
            <h2 className="h3 text-text">3. Cookies</h2>
            <p className="body text-text-muted mt-3">
              We use the following cookies:
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 pr-4 text-text font-semibold">Cookie</th>
                    <th className="text-left py-2 pr-4 text-text font-semibold">Provider</th>
                    <th className="text-left py-2 text-text font-semibold">Purpose</th>
                  </tr>
                </thead>
                <tbody className="text-text-muted divide-y divide-border">
                  <tr>
                    <td className="py-2 pr-4">_ga, _ga_*</td>
                    <td className="py-2 pr-4">Google Analytics</td>
                    <td className="py-2">Counts visits and recognises a returning browser</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">_clck, _clsk</td>
                    <td className="py-2 pr-4">Microsoft Clarity</td>
                    <td className="py-2">Heatmaps and session replay for usability</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">IDE, DSID</td>
                    <td className="py-2 pr-4">Google Ads</td>
                    <td className="py-2">Ad targeting and measurement (AdSense)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">coinmind-consent (browser storage, not a cookie)</td>
                    <td className="py-2 pr-4">{site.name}</td>
                    <td className="py-2">Remembers your choice on the cookie banner</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="h3 text-text">4. Third-party services</h2>
            <p className="body text-text-muted mt-3">
              {site.name} uses the following third-party services, each governed by their own privacy policies:
            </p>
            <ul className="mt-3 space-y-2 text-text-muted body">
              <li><strong>Google Analytics 4</strong> - <a href="https://policies.google.com/privacy" className="text-brand underline underline-offset-2" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a></li>
              <li><strong>Google AdSense</strong> - <a href="https://policies.google.com/privacy" className="text-brand underline underline-offset-2" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a></li>
              <li><strong>Microsoft Clarity</strong> - <a href="https://privacy.microsoft.com/privacystatement" className="text-brand underline underline-offset-2" target="_blank" rel="noopener noreferrer">Microsoft Privacy Statement</a></li>
              <li><strong>AI providers</strong> (AI tools only) - <a href="https://www.deepseek.com" className="text-brand underline underline-offset-2" target="_blank" rel="noopener noreferrer">DeepSeek</a>, <a href="https://groq.com/privacy-policy/" className="text-brand underline underline-offset-2" target="_blank" rel="noopener noreferrer">Groq</a> or <a href="https://policies.google.com/privacy" className="text-brand underline underline-offset-2" target="_blank" rel="noopener noreferrer">Google</a></li>
              <li><strong>Cloudflare Workers</strong> (hosting &amp; edge security) - <a href="https://www.cloudflare.com/privacypolicy/" className="text-brand underline underline-offset-2" target="_blank" rel="noopener noreferrer">Cloudflare Privacy Policy</a></li>
            </ul>
          </section>

          <section>
            <h2 className="h3 text-text">5. Your choices</h2>
            <p className="body text-text-muted mt-3">
              If you choose Reject on the cookie banner, Google Analytics, Microsoft Clarity and Google Tag Manager stop, and their analytics cookies are deleted. They do not load on later visits from the same browser. Ads still appear, but they are not personalised, and Google may still use cookies for basic ad delivery. To see the banner again, clear this site&apos;s data in your browser. You can also use Google&apos;s{" "}
              <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-brand underline underline-offset-2">Analytics opt-out add-on</a>. You can turn off personalised ads at <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-brand underline underline-offset-2">adssettings.google.com</a>.
            </p>
            <p className="body text-text-muted mt-3">
              To ask what we hold about you, or to have an email deleted, write to{" "}
              <a href={`mailto:${site.email}`} className="text-brand underline underline-offset-2">{site.email}</a>.
            </p>
          </section>

          <section>
            <h2 className="h3 text-text">6. Data retention</h2>
            <p className="body text-text-muted mt-3">
              Google Analytics and Microsoft Clarity delete their data on their own schedules. We keep emails for as long as we need them to deal with your question, and delete them if you ask.
            </p>
          </section>

          <section>
            <h2 className="h3 text-text">7. Changes to this policy</h2>
            <p className="body text-text-muted mt-3">
              The date at the top shows the last change. On 24 December 2026 we described the AI tools, removed calculator figures from page addresses and made Reject on the cookie banner switch off analytics.
            </p>
          </section>
        </div>
      </LegalPage>
    </>
  );
}
