import { site } from "./site";

export const CONSENT_KEY = "coinmind-consent";

/**
 * Runs in <head>, before any tracking script. If the visitor chose Reject, it
 * sets a flag that GA4, Clarity and Tag Manager check before they load, and asks
 * AdSense for non-personalised ads. AdSense itself still loads: ads pay for the
 * site, and the privacy page says so.
 */
export const consentBootScript = `(function(){try{if(localStorage.getItem('${CONSENT_KEY}')!=='rejected')return}catch(e){return}window.__noTracking=true;window['ga-disable-${site.gaId}']=true;(window.adsbygoogle=window.adsbygoogle||[]).requestNonPersonalizedAds=1})();`;

type TrackingWindow = Window & {
  __noTracking?: boolean;
  adsbygoogle?: unknown[] & { requestNonPersonalizedAds?: number };
  clarity?: (...args: unknown[]) => void;
};

/** Stop tracking on the current page and delete the analytics cookies already set. */
export function stopTracking(): void {
  const w = window as TrackingWindow;
  w.__noTracking = true;
  (w as unknown as Record<string, unknown>)[`ga-disable-${site.gaId}`] = true;
  (w.adsbygoogle = w.adsbygoogle || []).requestNonPersonalizedAds = 1;
  w.clarity?.("consent", false);
  w.clarity?.("stop");

  const host = window.location.hostname;
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (!/^(_ga|_gid|_gat|_gcl|_clck|_clsk)/.test(name)) continue;
    for (const domain of ["", `; domain=${host}`, `; domain=.${host}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
  }
}
