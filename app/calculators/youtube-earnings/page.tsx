import { calcMeta } from "@/lib/seo";
import YouTubeEarningsCalculator from "@/components/calc/YouTubeEarningsCalculator";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import { Formula, Eq } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "youtube-earnings",
  "YouTube Money Calculator India 2026: Views to ₹ and RPM",
  "How much does YouTube pay for 1K, 1 Lakh, 1M & 10M views in India? See estimated RPM by topic, for Shorts and long videos.",
  "Utility"
);

export default function Page() {
  return (
    <CalcPage
      slug="youtube-earnings"
      title="YouTube Earnings Calculator India"
      subtitle="Estimate what YouTube pays in India for 1,000 to 1 crore views on long videos and Shorts."
      quickAnswer={{
        title: "How much does YouTube pay for 1 million views in India?",
        text: "About ₹25,000 to ₹80,000 for entertainment and vlogs, ₹70,000 to ₹1.8 lakh for tech and education, and ₹90,000 to ₹2.5 lakh for finance, on long videos. One million Shorts views pay about ₹1,500 to ₹3,500. These are our estimates, because YouTube does not publish rates by topic or country.",
        formula: "Estimated ad earnings = views ÷ 1,000 × RPM",
      }}
      calculator={<YouTubeEarningsCalculator />}
      intro="RPM is what a channel earns per 1,000 views after YouTube takes its share. It depends on the topic, where viewers live and how long the videos are. If your channel already earns, use your own RPM from YouTube Studio. It will be more accurate than any estimate here."
      how={{
        heading: "How YouTube earnings in India are calculated",
        body: (
          <>
            <p>
              YouTube pays creators through the <strong>YouTube Partner Program</strong>,
              and the money arrives through AdSense. The usual measure is{" "}
              <strong>RPM</strong>, or earnings per 1,000 views:
            </p>
            <Formula>
              <Eq name="Earnings">(views ÷ 1,000) × RPM</Eq>
            </Formula>
            <p>
              Creators get <strong>55% of ad revenue</strong> on long videos. On{" "}
              <strong>Shorts they get 45%</strong> of the amount set aside for creators,
              after music costs. RPM is already after YouTube&apos;s share, so do not
              subtract it again.
            </p>

            <h3 className="text-lg font-bold text-ink mt-6 mb-2">
              Estimated YouTube earnings by views in India
            </h3>
            <p>
              These are assumptions, not published YouTube data: ₹25 to ₹80 per 1,000 views for entertainment, ₹70 to ₹180 for tech, ₹90 to ₹250 for finance and ₹1.50 to ₹3.50 for Shorts. Each row multiplies them by the views. Other sites use other ranges, so treat the figures as a rough guide.
            </p>

            <div className="overflow-x-auto my-4">
              <table className="w-full text-left text-xs border border-line rounded-xl overflow-hidden">
                <thead className="bg-paper-2 text-ink uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="p-3">Views</th>
                    <th className="p-3">Entertainment and vlogs</th>
                    <th className="p-3">Tech</th>
                    <th className="p-3">Finance</th>
                    <th className="p-3">Shorts</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-ink-soft">
                  <tr className="hover:bg-paper-2">
                    <td className="p-3 font-semibold text-ink">10,000 Views</td>
                    <td className="p-3">₹250 – ₹800</td>
                    <td className="p-3">₹700 – ₹1,800</td>
                    <td className="p-3">₹900 – ₹2,500</td>
                    <td className="p-3">₹15 – ₹35</td>
                  </tr>
                  <tr className="hover:bg-paper-2">
                    <td className="p-3 font-semibold text-ink">100,000 Views</td>
                    <td className="p-3">₹2,500 – ₹8,000</td>
                    <td className="p-3">₹7,000 – ₹18,000</td>
                    <td className="p-3">₹9,000 – ₹25,000</td>
                    <td className="p-3">₹150 – ₹350</td>
                  </tr>
                  <tr className="hover:bg-paper-2 bg-forest/5 font-medium">
                    <td className="p-3 font-bold text-forest">1 Million Views (10 Lakh)</td>
                    <td className="p-3">₹25,000 – ₹80,000</td>
                    <td className="p-3">₹70,000 – ₹1,80,000</td>
                    <td className="p-3">₹90,000 – ₹2,50,000</td>
                    <td className="p-3">₹1,500 – ₹3,500</td>
                  </tr>
                  <tr className="hover:bg-paper-2">
                    <td className="p-3 font-semibold text-ink">2 Million Views (20 Lakh)</td>
                    <td className="p-3">₹50,000 – ₹1,60,000</td>
                    <td className="p-3">₹1,40,000 – ₹3,60,000</td>
                    <td className="p-3">₹1,80,000 – ₹5,00,000</td>
                    <td className="p-3">₹3,000 – ₹7,000</td>
                  </tr>
                  <tr className="hover:bg-paper-2">
                    <td className="p-3 font-semibold text-ink">5 Million Views</td>
                    <td className="p-3">₹1,25,000 – ₹4,00,000</td>
                    <td className="p-3">₹3,50,000 – ₹9,00,000</td>
                    <td className="p-3">₹4,50,000 – ₹12,50,000</td>
                    <td className="p-3">₹7,500 – ₹17,500</td>
                  </tr>
                  <tr className="hover:bg-paper-2">
                    <td className="p-3 font-semibold text-ink">10 Million Views (1 Cr)</td>
                    <td className="p-3">₹2,50,000 – ₹8,00,000</td>
                    <td className="p-3">₹7,00,000 – ₹18,00,000</td>
                    <td className="p-3">₹9,00,000 – ₹25,00,000</td>
                    <td className="p-3">₹15,000 – ₹35,000</td>
                  </tr>
                  <tr className="hover:bg-paper-2">
                    <td className="p-3 font-semibold text-ink">100 Million Views (10 Cr)</td>
                    <td className="p-3">₹25,00,000 – ₹80,00,000</td>
                    <td className="p-3">₹70,00,000 – ₹1.8 Cr</td>
                    <td className="p-3">₹90,00,000 – ₹2.5 Cr</td>
                    <td className="p-3">₹1,50,000 – ₹3,50,000</td>
                  </tr>
                  <tr className="hover:bg-paper-2">
                    <td className="p-3 font-semibold text-ink">1 Billion Views (100 Cr)</td>
                    <td className="p-3">₹2.5 Cr – ₹8 Cr</td>
                    <td className="p-3">₹7 Cr – ₹18 Cr</td>
                    <td className="p-3">₹9 Cr – ₹25 Cr</td>
                    <td className="p-3">₹15L – ₹35L</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-bold text-ink mt-6 mb-2">
              Estimated monthly income by subscribers
            </h3>
            <p>
              YouTube pays for views, not subscribers. This table assumes a channel gets monthly views of about one to three times its subscriber count, and uses the RPM ranges above. The last column adds our rough guess for brand deals, which vary far more than ad earnings.
            </p>
            <div className="overflow-x-auto my-4">
              <table className="w-full text-left text-xs border border-line rounded-xl overflow-hidden">
                <thead className="bg-paper-2 text-ink uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="p-3">Subscribers</th>
                    <th className="p-3">Assumed monthly views</th>
                    <th className="p-3">Estimated ads per month</th>
                    <th className="p-3">With brand deals (rough)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-ink-soft">
                  <tr className="hover:bg-paper-2">
                    <td className="p-3 font-semibold text-ink">1 lakh</td>
                    <td className="p-3">1 Lakh – 3 Lakh</td>
                    <td className="p-3">₹2,500 – ₹45,000</td>
                    <td className="p-3 font-medium text-ink">₹25,000 – ₹1,20,000</td>
                  </tr>
                  <tr className="hover:bg-paper-2">
                    <td className="p-3 font-semibold text-ink">5 lakh</td>
                    <td className="p-3">5 Lakh – 15 Lakh</td>
                    <td className="p-3">₹12,500 – ₹2,25,000</td>
                    <td className="p-3 font-medium text-ink">₹1,20,000 – ₹5,00,000</td>
                  </tr>
                  <tr className="hover:bg-paper-2 bg-forest/5">
                    <td className="p-3 font-bold text-forest">10 lakh (1 million)</td>
                    <td className="p-3">10 Lakh – 30 Lakh</td>
                    <td className="p-3">₹25,000 – ₹4,50,000</td>
                    <td className="p-3 font-bold text-forest">₹3,00,000 – ₹12,00,000</td>
                  </tr>
                  <tr className="hover:bg-paper-2">
                    <td className="p-3 font-semibold text-ink">20 lakh (2 million)</td>
                    <td className="p-3">20 Lakh – 60 Lakh</td>
                    <td className="p-3">₹50,000 – ₹9,00,000</td>
                    <td className="p-3 font-medium text-ink">₹6,00,000 – ₹25,00,000</td>
                  </tr>
                  <tr className="hover:bg-paper-2">
                    <td className="p-3 font-semibold text-ink">50 lakh (5 million)</td>
                    <td className="p-3">50 Lakh – 1.5 Crore</td>
                    <td className="p-3">₹1,25,000 – ₹22,50,000</td>
                    <td className="p-3 font-medium text-ink">₹15,00,000 – ₹50,00,000+</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-bold text-ink mt-6 mb-2">
              What changes your RPM
            </h3>
            <ul className="list-disc pl-5 space-y-2 text-ink-soft">
              <li>
                <strong>Video length:</strong> videos of 8 minutes or more can
                carry ads in the middle, not only at the start and end.
              </li>
              <li>
                <strong>Topic:</strong> advertisers usually pay more to reach
                viewers of finance, business and software videos.
              </li>
              <li>
                <strong>Where viewers live:</strong> views from countries such as
                the US and UK usually earn more than views from India.
              </li>
              <li>
                <strong>Time of year:</strong> ad spending often rises before
                festivals and falls in January.
              </li>
            </ul>

            <h3 className="text-lg font-bold text-ink mt-6 mb-2">When can a channel start earning?</h3>
            <p>
              To earn from ads, a new channel needs 1,000 subscribers and one of the two view targets below. YouTube is raising the targets for new applicants from 1 February 2027. Channels already in the program do not have to meet them again.
            </p>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Requirement for ad earnings</th>
                    <th className="px-3 py-2.5 font-semibold">Apply before 1 February 2027</th>
                    <th className="px-3 py-2.5 font-semibold">Apply from 1 February 2027</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">Subscribers</td><td className="px-3 py-2.5">1,000</td><td className="px-3 py-2.5">1,000</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">Watch hours in the last 365 days</td><td className="px-3 py-2.5">4,000</td><td className="px-3 py-2.5">8,000</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">Or Shorts views in the last 90 days</td><td className="px-3 py-2.5">1 crore (10 million)</td><td className="px-3 py-2.5">2 crore (20 million)</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              From the same date, any channel also needs 1 crore Shorts views in the last 90 days to earn ad money from Shorts. Below that, it still earns from long videos. Source: <a href="https://blog.youtube/news-and-events/youtube-partner-program-updates-2027-new-opportunities-earn/" className="font-semibold text-forest hover:underline" rel="noopener" target="_blank">YouTube&apos;s announcement</a>.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">US tax on part of your earnings</h3>
            <p>
              Google deducts US tax on earnings from viewers in the United States. For a creator in India who sends the tax form and claims the India-US treaty, the rate is 15% of those US earnings. Without the form, Google may deduct up to 24% of all earnings worldwide. Earnings from viewers in India are not taxed by the US once the form is in place. Source: <a href="https://support.google.com/youtube/answer/10391362" className="font-semibold text-forest hover:underline" rel="noopener" target="_blank">YouTube Help</a>.
            </p>
            <p>
              For more detail, read <Link href="/blog/youtube-earnings-per-million-views-india" className="font-semibold text-forest hover:underline">YouTube earnings for 1 million views in India</Link>, <Link href="/blog/youtube-1-million-subscribers-and-100m-views-income-india" className="font-semibold text-forest hover:underline">income at 1 million subscribers</Link> and <Link href="/blog/youtube-channel-earn-money-india" className="font-semibold text-forest hover:underline">how to start earning from a channel</Link>. To estimate tax in India, use the <Link href="/calculators/income-tax" className="font-semibold text-forest hover:underline">income tax calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "How much does a YouTuber with 1 million subscribers earn per month in India?",
          a: "It depends on views. If a channel with 10 lakh subscribers gets 10 to 30 lakh long-video views a month, our ranges give about ₹25,000 to ₹4.5 lakh from ads. With 5 lakh subscribers and 5 to 15 lakh views, it is about ₹12,500 to ₹2.25 lakh.",
        },
        {
          q: "What is the difference between CPM and RPM?",
          a: "CPM is what advertisers pay for 1,000 ad views, before YouTube takes its share. RPM is what you earn per 1,000 video views after that share. RPM also counts channel memberships, Super Chat and YouTube Premium. Use RPM to estimate income.",
        },
        {
          q: "How much does YouTube pay for 1,000 views in India?",
          a: "About ₹25 to ₹250 on long videos, depending on the topic, and about ₹1.50 to ₹3.50 on Shorts. These are estimates. A channel must be in the YouTube Partner Program to earn from ads at all.",
        },
        {
          q: "Why do YouTube Shorts pay so much less than long-form videos?",
          a: "Ads on Shorts play between videos in the feed. The money goes into one pool, part of it pays for music, and creators get 45% of their share. In our estimates that comes to about ₹1.50 to ₹3.50 per 1,000 views in India.",
        },
        {
          q: "When does Google AdSense pay Indian creators?",
          a: "Between the 21st and 26th of each month, for the previous month's earnings, once your balance reaches $100. That is about ₹9,300 at the rate on 24 December 2026. The money comes to your bank account in rupees, and your bank may charge a fee.",
        },
        {
          q: "Do Indian YouTubers have to pay income tax on YouTube earnings?",
          a: "Yes. Ad income and brand payments are usually taxed as business income, after expenses such as equipment and editing. Whether creators can use the presumptive scheme for professionals is not settled, so ask a chartered accountant before you choose it. Keep proof of any US tax deducted, as you may be able to claim credit for it.",
        },
        {
          q: "How much does YouTube pay for 1 billion views in India in rupees?",
          a: "For 1 billion (100 crore) long-video views, our ranges give about ₹2.5 crore to ₹8 crore for entertainment, ₹7 crore to ₹18 crore for tech and ₹9 crore to ₹25 crore for finance. For 1 billion Shorts views, it is about ₹15 lakh to ₹35 lakh.",
        },
        {
          q: "Does the estimate include brand deals?",
          a: "Only when the brand deals option is on. It adds a share of ad income, which is a rough assumption, because there is no standard rate. Brands look at average views, topic and audience. Turn the option off to see ad earnings alone.",
        },
      ]}
    />
  );
}
