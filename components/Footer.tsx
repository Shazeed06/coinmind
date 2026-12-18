"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import { ArrowRight } from "lucide-react";
import { LogoMark } from "./Logo";

// Dark footer: brand column, two link columns, newsletter, then a legal strip.

const QUICK_LINKS = [
  { label: "Calculators", href: "/calculators" },
  { label: "Guides & Articles", href: "/blog" },
  { label: "Research & Rates", href: "/research" },
  { label: "Comparisons", href: "/comparisons" },
  { label: "IPOs", href: "/ipos" },
  { label: "Finance Today", href: "/finance-today" },
  { label: "Glossary", href: "/glossary" },
];

const COMPANY_LINKS = [
  { label: "About", href: "/about" },
  { label: "About the Author", href: "/authors/sahil" },
  { label: "Methodology", href: "/methodology" },
  { label: "Editorial Policy", href: "/editorial-policy" },
  { label: "Corrections", href: "/corrections" },
  { label: "Contact", href: "/contact" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
  { label: "Official Sources", href: "/sources" },
  { label: "Sitemap", href: "/sitemap.xml" },
];

// Wise Owl dark-surface mark imported from Logo.tsx (Cream brow + Coin Gold eyes & beak).

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        trackEvent("newsletter_signup", { method: "footer" });
        setStatus("done");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <footer className="mt-10 rounded-t-[28px] bg-ink text-white sm:rounded-t-[40px] [--color-gold-ink:var(--color-gold)]">
      <div className="container-main py-14 lg:py-16">
        <div className="grid gap-x-10 gap-y-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <LogoMark onDark className="h-10 w-10 shrink-0" />
              <span className="font-display text-[1.55rem] font-bold lowercase leading-none tracking-tight">
                <span className="text-white">coin</span>
                <span className="text-[#f4b21b]">mind</span>
              </span>
            </Link>
            <p className="mt-5 max-w-[300px] text-sm leading-relaxed text-white/80">
              Smarter money decisions, made simple. Free calculators, guides and tools for every Indian financial decision — accurate, private and no sign-up.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-5 inline-block text-sm text-white/90 underline-offset-4 hover:underline"
            >
              {site.email}
            </a>
            <p className="mt-3 text-sm text-white/80">Made in India</p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <p className="text-lg font-bold text-white">Quick Links</p>
            <ul className="mt-4 space-y-1">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-block py-1.5 text-sm text-white/80 transition-colors hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <p className="text-lg font-bold text-white">Company</p>
            <ul className="mt-4 space-y-1">
              {COMPANY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-block py-1.5 text-sm text-white/80 transition-colors hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <p className="text-2xl font-bold leading-tight text-white">Subscribe to our newsletter</p>
            <p className="mt-2 text-sm text-white/80">
              New calculators, finance insights and guides — straight to your inbox.
            </p>

            {status === "done" ? (
              <p className="mt-5 rounded-full bg-white/15 px-5 py-3.5 text-sm text-white">
                You&apos;re subscribed — thanks for joining.
              </p>
            ) : (
              <form onSubmit={subscribe} className="mt-5" noValidate>
                <div className="relative">
                  <label htmlFor="footer-email" className="sr-only">Email address</label>
                  <input
                    id="footer-email"
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); if (status === "error") setStatus("idle"); }}
                    placeholder="Email"
                    aria-label="Email address"
                    className="h-14 w-full rounded-full border border-white/20 bg-white/10 px-6 pr-16 text-base text-white outline-none transition-shadow placeholder:text-white/60 focus:ring-2 focus:ring-gold"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    aria-label="Subscribe"
                    className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-gold text-ink transition-transform hover:scale-105 disabled:opacity-60"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </div>
                {status === "error" && (
                  <p className="mt-2.5 text-xs text-white/90">Please enter a valid email address.</p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Legal strip */}
        <div className="mt-14 border-t border-white/20 pt-7">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            {LEGAL_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="inline-block py-1.5 text-sm text-white/80 transition-colors hover:text-gold">
                {l.label}
              </Link>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-2 text-sm text-white/80 sm:flex-row sm:items-center sm:justify-between">
            <span>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</span>
            <span>
              Not investment advice · Educational use only.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
