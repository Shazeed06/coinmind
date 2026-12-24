import Script from "next/script";

// Google Analytics 4. Renders nothing until a measurement ID (G-XXXXXXXXXX)
// is set in lib/site.ts (site.gaId).
//
// strategy="lazyOnload": gtag loads during browser idle time AFTER the page has
// fully loaded, so it stays off the critical path (better FCP/LCP/TBT) while
// still firing on EVERY visit. Traffic counting stays accurate (unlike the
// interaction-gated ad loader, GA must not miss bounce pageviews).
//
// Nothing loads if the visitor chose Reject on the cookie banner (lib/consent.ts).
export default function Analytics({ gaId }: { gaId: string }) {
  if (!gaId) return null;
  return (
    <Script id="ga4-init" strategy="lazyOnload">
      {`
        if (!window.__noTracking) {
          window.dataLayer = window.dataLayer || [];
          window.gtag = function(){dataLayer.push(arguments);};
          gtag('js', new Date());
          gtag('config', '${gaId}');
          var ga = document.createElement('script');
          ga.async = true;
          ga.src = 'https://www.googletagmanager.com/gtag/js?id=${gaId}';
          document.head.appendChild(ga);
        }
      `}
    </Script>
  );
}
