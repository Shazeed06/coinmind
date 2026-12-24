"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, useCallback } from "react";
import { navMenus, type NavMenu } from "@/lib/site";
import {
  Search, X, Menu, ChevronDown, ArrowRight,
  TrendingUp, Landmark, Receipt, PiggyBank, ShieldCheck, Umbrella, BookOpen,
  Gauge, Activity, Flame, Rocket, BarChart3, Target, Scale, FileText,
  Image as ImageIcon, Wallet, Star, Bot, Sparkles, type LucideIcon,
} from "lucide-react";
import { LogoMark } from "./Logo";

// Icon + accent colour per nav `icon` key (see lib/site.ts).
const ICONS: Record<string, LucideIcon> = {
  invest: TrendingUp, loan: Landmark, tax: Receipt, savings: PiggyBank,
  ppf: ShieldCheck, retire: Umbrella, book: BookOpen, credit: Gauge,
  live: Activity, flame: Flame, rocket: Rocket, chart: BarChart3,
  target: Target, compare: Scale, resume: FileText, fileText: FileText,
  image: ImageIcon, budget: Wallet, star: Star, bot: Bot, sparkles: Sparkles,
};
const COLORS: Record<string, string> = {
  invest: "#0e0e10", loan: "#0e0e10", tax: "#0e0e10", savings: "#0e0e10",
  ppf: "#0e0e10", retire: "#0e0e10", book: "#0e0e10", credit: "#0e0e10",
  live: "#0e0e10", flame: "#0e0e10", rocket: "#0e0e10", chart: "#0e0e10",
  target: "#0e0e10", compare: "#0e0e10", resume: "#0e0e10", fileText: "#0e0e10",
  image: "#0e0e10", budget: "#0e0e10", star: "#0e0e10", bot: "#0e0e10", sparkles: "#0e0e10",
};
function iconMeta(key?: string): { Icon: LucideIcon; color: string } {
  if (key && ICONS[key]) return { Icon: ICONS[key], color: COLORS[key] ?? "#0e0e10" };
  return { Icon: BarChart3, color: "#5b5b64" };
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    setMenuOpen(false);
    setOpenMenu(null);
    setMobileSection(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [openMenu]);

  const onKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); setSearchOpen(true); }
    if (e.key === "Escape") { setSearchOpen(false); setMenuOpen(false); setOpenMenu(null); }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onKeyDown]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Only one menu is lit: the section that owns the page, else the first menu that links to it.
  const activeMenu =
    navMenus.find((m) => isActive(m.href)) ?? navMenus.find((m) => m.items.some((i) => isActive(i.href)));

  const openNow = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const closeSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 140);
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-white">
        <div className="container-main">
          <div className="flex h-[63px] items-center lg:h-[71px]">
          {/* Logo */}
            <Link href="/" aria-label="CoinMind home" className="shrink-0 rounded-md">
              <span className="inline-flex items-center gap-2">
                <LogoMark className="h-10 w-10 shrink-0" />
                <span className="font-display text-[1.4rem] font-bold lowercase leading-none tracking-tight lg:text-[1.55rem]">
                  <span className="text-ink">coin</span>
                  <span className="text-[#f4b21b]">mind</span>
                </span>
              </span>
            </Link>

          {/* Desktop nav */}
            <nav ref={navRef} className="ml-8 hidden items-center gap-0.5 lg:flex xl:ml-12 xl:gap-1.5" aria-label="Main navigation">
            {navMenus.map((m) => {
              const open = openMenu === m.label;
              const active = m === activeMenu;
              return (
                <div key={m.label} className="relative" onMouseEnter={() => openNow(m.label)} onMouseLeave={closeSoon}>
                  <Link
                    href={m.href}
                    aria-expanded={open}
                    aria-haspopup="true"
                    onFocus={() => openNow(m.label)}
                    onClick={() => setOpenMenu(null)}
                    data-nav-trigger={m.label}
                    className={`inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-[14.5px] transition-all ${
                      active
                        ? "bg-paper-2 font-semibold text-ink"
                        : "font-medium text-ink-soft hover:bg-paper-2/75 hover:text-ink"
                    } ${open ? "bg-paper-2 text-ink" : ""}`}
                  >
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-gold-ink" aria-hidden="true" />}
                    <span>{m.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-ink-faint transition-transform duration-200 ${open ? "rotate-180 text-ink" : ""}`}
                      aria-hidden="true"
                    />
                  </Link>
                  {open && <MenuPanel menu={m} isActive={isActive} onClose={() => setOpenMenu(null)} onEnter={() => openNow(m.label)} onLeave={closeSoon} />}
                </div>
              );
            })}
          </nav>

          {/* Desktop right */}
            <div className="ml-auto hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-paper-2/70 px-3.5 text-xs font-medium text-ink-soft transition-colors hover:border-line-strong hover:bg-paper-2 hover:text-ink"
              aria-label="Search calculators, guides, tools…"
              title="Search (Ctrl K)"
            >
              <Search className="h-4 w-4 text-ink" />
              <span className="hidden xl:inline">Search</span>
              <kbd className="hidden rounded border border-line bg-white px-1.5 py-0.5 text-[10px] font-semibold text-ink-faint xl:inline">⌘K</kbd>
            </button>
            <Link
              href="/calculators"
              className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-4.5 text-sm font-semibold !text-white transition-all hover:bg-gold hover:!text-ink"
            >
              Free calculators
            </Link>
          </div>

          {/* Mobile right */}
            <div className="ml-auto flex items-center gap-1 lg:hidden">
              <button type="button" onClick={() => setSearchOpen(true)} className="inline-flex h-12 w-12 items-center justify-center rounded-full text-ink hover:bg-paper-2" aria-label="Open search">
                <Search className="h-[22px] w-[22px]" />
            </button>
              <button type="button" onClick={() => setMenuOpen((v) => !v)} className="inline-flex h-12 w-12 items-center justify-center rounded-full text-ink hover:bg-paper-2" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
                {menuOpen ? <X className="h-[26px] w-[26px]" /> : <Menu className="h-[26px] w-[26px]" />}
            </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="fixed inset-0 top-[64px] z-40 overflow-y-auto bg-white lg:hidden">
          <nav className="container-main flex flex-col gap-2 py-5 pb-20">
            {navMenus.map((m) => {
              const expanded = mobileSection === m.label;
              const active = m === activeMenu;
              return (
                <div key={m.label} className={`overflow-hidden rounded-xl border ${active ? "border-[#8a5c00]/40 bg-[#f5f4f1]/40" : "border-[#e7e5e0]"}`}>
                  <button onClick={() => setMobileSection(expanded ? null : m.label)} aria-expanded={expanded} className="flex w-full items-center justify-between px-4 py-4 text-left">
                    <span className={`text-[15px] font-semibold ${active ? "text-[#8a5c00]" : "text-[#2b2b30]"}`}>{m.label}</span>
                    <ChevronDown className={`h-4 w-4 text-[#74747d] transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                  {expanded && (
                    <div className="border-t border-[#e7e5e0] bg-[#f5f4f1]/60 px-2 py-2">
                      {m.items.map((item, idx) => {
                        const { Icon, color } = iconMeta(item.icon);
                        const showGroup = item.group && item.group !== m.items[idx - 1]?.group;
                        return (
                          <div key={item.href}>
                            {showGroup && (
                              <p className="px-3 pb-0.5 pt-2 text-[11px] font-semibold uppercase tracking-wider text-[#74747d]">
                                {item.group}
                              </p>
                            )}
                            <Link href={item.href} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[#2b2b30] hover:bg-white">
                              <Icon className="h-[18px] w-[18px] shrink-0" style={{ color }} />
                              <span className="text-sm font-medium">{item.label}</span>
                            </Link>
                          </div>
                        );
                      })}
                      <Link href={m.href} className="flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-semibold text-[#8a5c00]">
                        View all <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
            <Link href="/calculators" className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#0e0e10] px-4 py-4 font-semibold text-white">
              Free Calculators
            </Link>
          </nav>
        </div>
      )}

      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
    </>
  );
}

function MenuPanel({
  menu, isActive, onClose, onEnter, onLeave,
}: {
  menu: NavMenu;
  isActive: (h: string) => boolean;
  onClose: () => void;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const targetWidth = menu.items.length >= 10 ? 640 : 560;
  const [pos, setPos] = useState<{ left: number; width: number; caret: number }>({ left: 0, width: targetWidth, caret: 60 });

  useLayoutEffect(() => {
    const trigger = document.querySelector<HTMLElement>(`[data-nav-trigger="${menu.label}"]`);
    if (!trigger) return;
    const place = () => {
      const vw = window.innerWidth;
      const width = Math.min(targetWidth, vw - 24);
      const tr = trigger.getBoundingClientRect();
      const center = tr.left + tr.width / 2;
      let left = center - width / 2;
      left = Math.max(12, Math.min(vw - width - 12, left));
      setPos({ left, width, caret: Math.max(24, Math.min(width - 24, center - left)) });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [menu.label, targetWidth]);

  // Bucket items cleanly by category group.
  const groups: { name: string | null; items: typeof menu.items }[] = [];
  for (const item of menu.items) {
    const g = item.group ?? null;
    let bucket = groups.find((x) => x.name === g);
    if (!bucket) {
      bucket = { name: g, items: [] };
      groups.push(bucket);
    }
    bucket.items.push(item);
  }
  const hasGroups = groups.some((g) => g.name);

  return (
    <div
      ref={wrapRef}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="site-menu fixed z-50 text-ink"
      style={{ top: "70px", left: pos.left, width: pos.width }}
    >
      <div className="absolute inset-x-0 -top-6 h-6" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_28px_72px_-20px_rgba(14,14,16,0.34)]">
        <span className="absolute -top-2 z-10 h-4 w-4 rotate-45 rounded-[3px] border-l border-t border-line bg-white" style={{ left: pos.caret - 8 }} aria-hidden="true" />
        <div className="p-4">
          <div className="mb-3 flex items-center justify-between gap-4 border-b border-line pb-3 px-1">
            <div>
              <p className="font-display text-sm font-semibold text-ink">{menu.label}</p>
              {menu.tagline && <p className="text-xs text-ink-faint mt-0.5">{menu.tagline}</p>}
            </div>
            <Link
              href={menu.href}
              onClick={onClose}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-paper-2 px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-gold"
            >
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {groups.map((grp, gi) => (
              <div key={grp.name ?? gi} className={gi > 0 ? "border-t border-paper-2 pt-3" : ""}>
                {hasGroups && grp.name && (
                  <p className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-gold-ink">
                    {grp.name}
                  </p>
                )}
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {grp.items.map((item) => {
                    const { Icon, color } = iconMeta(item.icon);
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={onClose}
                        className={`group flex items-center gap-3 rounded-xl px-2.5 py-2 transition-all ${
                          active ? "bg-paper-2" : "hover:bg-paper-2/85"
                        }`}
                      >
                        <span
                          className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-colors ${
                            active ? "bg-gold text-ink" : "bg-paper-2 text-ink group-hover:bg-gold"
                          }`}
                          style={{ color }}
                        >
                          <Icon className="h-[17px] w-[17px]" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className={`block truncate text-[13.5px] font-semibold ${active ? "text-gold-ink" : "text-ink"}`}>
                            {item.label}
                          </span>
                          {item.desc && <span className="block truncate text-[11.5px] text-ink-soft">{item.desc}</span>}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink-faint opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-ink" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between gap-4 bg-ink px-5 py-2.5 text-xs text-white">
          <span className="text-white/75">100% free · Instant results in browser · No sign-up</span>
          <Link href="/search" onClick={onClose} className="font-semibold text-gold hover:underline shrink-0">
            Search all pages &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}

const SEARCH_INDEX = [
  { label: "In-Hand Salary Calculator", href: "/calculators/take-home-salary", cat: "Calculator", keywords: "salary ctc in hand take home" },
  { label: "SIP Calculator", href: "/calculators/sip", cat: "Calculator", keywords: "sip mutual fund investment" },
  { label: "Income Tax Calculator", href: "/calculators/income-tax", cat: "Calculator", keywords: "income tax salary itr" },
  { label: "EMI Calculator", href: "/calculators/emi", cat: "Calculator", keywords: "emi loan home car" },
  { label: "FD Calculator", href: "/calculators/fd", cat: "Calculator", keywords: "fd fixed deposit interest" },
  { label: "PPF Calculator", href: "/calculators/ppf", cat: "Calculator", keywords: "ppf public provident fund" },
  { label: "Step-Up SIP Calculator", href: "/calculators/step-up-sip", cat: "Calculator", keywords: "step up sip topup" },
  { label: "Lumpsum Calculator", href: "/calculators/lumpsum", cat: "Calculator", keywords: "lumpsum mutual fund one time" },
  { label: "HRA Exemption Calculator", href: "/calculators/hra", cat: "Calculator", keywords: "hra house rent allowance" },
  { label: "NPS Calculator", href: "/calculators/nps", cat: "Calculator", keywords: "nps national pension system retirement" },
  { label: "Retirement Calculator", href: "/calculators/retirement", cat: "Calculator", keywords: "retirement corpus pension" },
  { label: "CAGR Calculator", href: "/calculators/cagr", cat: "Calculator", keywords: "cagr growth rate" },
  { label: "Capital Gains Tax Calculator", href: "/calculators/capital-gains", cat: "Calculator", keywords: "capital gains ltcg stcg equity" },
  { label: "Goal SIP Calculator", href: "/calculators/goal-sip", cat: "Calculator", keywords: "goal sip target crore" },
  { label: "Compound Interest Calculator", href: "/calculators/compound-interest", cat: "Calculator", keywords: "compound interest compounding" },
  { label: "EPF Calculator", href: "/calculators/epf", cat: "Calculator", keywords: "epf pf provident fund" },
  { label: "EPF Wage Ceiling Calculator", href: "/calculators/epf-wage-ceiling", cat: "Calculator", keywords: "epf pf limit 25000 15000 wage ceiling" },
  { label: "Gratuity Calculator", href: "/calculators/gratuity", cat: "Calculator", keywords: "gratuity" },
  { label: "GST Calculator", href: "/calculators/gst", cat: "Calculator", keywords: "gst tax invoice" },
  { label: "8th Pay Commission Calculator", href: "/calculators/8th-pay-commission", cat: "Calculator", keywords: "8th pay commission government salary fitment" },
  { label: "Home Loan Eligibility Calculator", href: "/calculators/home-loan-eligibility", cat: "Calculator", keywords: "home loan eligibility" },
  { label: "Car Loan EMI Calculator", href: "/calculators/car-loan-emi", cat: "Calculator", keywords: "car loan emi" },
  { label: "Age Calculator", href: "/calculators/age-calculator", cat: "Calculator", keywords: "age date of birth" },
  { label: "Day Difference Calculator", href: "/calculators/date-difference-calculator", cat: "Calculator", keywords: "days between dates date difference" },
  { label: "YouTube Earnings Calculator", href: "/calculators/youtube-earnings", cat: "Calculator", keywords: "youtube income views money" },
  { label: "SIP Investment Guide", href: "/sip", cat: "Guide", keywords: "sip guide mutual fund" },
  { label: "Income Tax Guide", href: "/income-tax", cat: "Guide", keywords: "income tax guide india" },
  { label: "IPO Calendar", href: "/ipos", cat: "Guide", keywords: "ipo gmp listing dates" },
  { label: "Upcoming IPOs", href: "/ipos/upcoming-ipo", cat: "Guide", keywords: "upcoming ipo new ipo" },
  { label: "IPO Allotment Status", href: "/ipos/ipo-allotment-status", cat: "Guide", keywords: "ipo allotment status check" },
  { label: "Gold Rate Today", href: "/gold-rate", cat: "Guide", keywords: "gold rate price today" },
  { label: "Finance & AI Glossary", href: "/glossary", cat: "Tool", keywords: "glossary terms definitions" },
  { label: "AI Tools Directory", href: "/ai-tools", cat: "Tool", keywords: "ai tools finance" },
];

const POPULAR = SEARCH_INDEX.slice(0, 6);

function SearchModal({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const router = useRouter();

  const results = query.trim()
    ? SEARCH_INDEX.filter((item) =>
        `${item.label} ${item.keywords}`.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 7)
    : POPULAR;

  const navigate = (href: string) => { onClose(); router.push(href); };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    if (e.key === "Enter" && results[active]) { e.preventDefault(); navigate(results[active].href); }
  };

  const catColor = (cat: string) =>
    cat === "Calculator" ? "text-[#8a5c00]" : cat === "Guide" ? "text-[#8a5c00]" : "text-[#5b5b64]";

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 pt-[8vh] backdrop-blur-sm sm:pt-[12vh]" onClick={onClose}>
      <div className="mx-4 w-full max-w-[600px] overflow-hidden rounded-2xl border border-[#e7e5e0] bg-white shadow-[0_24px_80px_rgba(14,14,16,0.3)] sm:mx-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-[#e7e5e0] px-4 sm:px-5">
          <Search className="h-4 w-4 shrink-0 text-[#74747d]" aria-hidden="true" />
          <input
            type="search" value={query}
            onChange={(e) => { setQuery(e.target.value); setActive(0); }}
            onKeyDown={onKey}
            placeholder="Search calculators, guides, tools…"
            aria-label="Search CoinMind"
            className="h-14 flex-1 bg-transparent text-sm text-[#8a5c00] outline-none placeholder:text-[#74747d]"
            autoFocus
          />
          <button type="button" onClick={onClose} className="rounded-lg border border-[#e7e5e0] px-2 py-1 text-xs text-[#74747d] transition-colors hover:text-[#45454d]">Esc</button>
        </div>
        <div className="max-h-[340px] overflow-y-auto py-2">
          {!query && <p className="px-4 pb-2 pt-1 text-[10px] font-bold uppercase tracking-widest text-[#74747d]">Popular</p>}
          {results.length === 0 && <p className="px-4 py-6 text-center text-sm text-[#74747d]">No results for &ldquo;{query}&rdquo;</p>}
          {results.map((item, i) => (
            <button
              key={item.href}
              onClick={() => navigate(item.href)}
              onMouseEnter={() => setActive(i)}
              className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors ${i === active ? "bg-[#f5f4f1]" : "hover:bg-[#f5f4f1]"}`}
            >
              <span className={`w-16 shrink-0 text-[10px] font-bold uppercase tracking-wider ${catColor(item.cat)}`}>{item.cat}</span>
              <span className="flex-1 text-sm text-[#2b2b30]">{item.label}</span>
              <ArrowRight className={`h-3.5 w-3.5 shrink-0 text-[#d6d3cc] transition-opacity ${i === active ? "opacity-100" : "opacity-0"}`} />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4 border-t border-[#e7e5e0] bg-[#f5f4f1] px-4 py-2.5">
          <span className="text-[11px] text-[#74747d]">↑↓ navigate</span>
          <span className="text-[11px] text-[#74747d]">↵ open</span>
          <span className="text-[11px] text-[#74747d]">Esc close</span>
        </div>
      </div>
    </div>
  );
}
