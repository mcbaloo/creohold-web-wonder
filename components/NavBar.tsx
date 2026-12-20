"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ComingSoonBadge from "@/components/ui/ComingSoonBadge";

type Dropdown = "solutions" | "features" | null;

const FEATURES = [
  { label: "Naira wallet",  desc: "Hold and move NGN",         href: "/" },
  { label: "Crypto",        desc: "BTC, ETH, USDT, USDC",      href: "/" },
  { label: "Convert",       desc: "NGN and crypto, 30s lock",  href: "/convert" },
  { label: "Bill payments", desc: "Airtime, data, electricity, TV", href: "/" },
];

const SOLUTIONS = [
  { label: "Business wallet",    desc: "Company naira and crypto",           href: "/business", soon: false },
  { label: "Bulk payouts",       desc: "Pay many recipients at once",        href: "/business", soon: true  },
  { label: "Team and approvals", desc: "Roles and maker/checker flow",       href: "/business", soon: true  },
  { label: "Collect payments",   desc: "Payment links and crypto addresses", href: "/business", soon: true  },
  { label: "Developer API",      desc: "REST API and webhooks",              href: "/business", soon: true  },
];

interface DropdownMenuProps {
  items: typeof FEATURES | typeof SOLUTIONS;
  wide?: boolean;
  isBusinessContext: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

function DropdownMenu({ items, wide, isBusinessContext, onMouseEnter, onMouseLeave }: DropdownMenuProps) {
  const bg     = isBusinessContext ? "bg-[#111] border-white/[0.08]" : "bg-white border-grey-mid";
  const text   = isBusinessContext ? "text-white/80 group-hover:text-white" : "text-navy/80 group-hover:text-navy";
  const desc   = isBusinessContext ? "text-white/35" : "text-grey-text";
  const hover  = isBusinessContext ? "hover:bg-white/[0.05]" : "hover:bg-grey-light";
  const shadow = isBusinessContext ? "0 8px 40px rgba(0,0,0,0.5)" : "0 8px 32px rgba(0,0,0,0.1)";
  return (
    <div
      className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 border rounded-2xl p-3 z-50 ${bg} ${wide ? "w-80" : "w-64"}`}
      style={{ boxShadow: shadow }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {items.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className={`flex items-start justify-between gap-3 px-3 py-2.5 rounded-xl transition-colors group ${hover}`}
        >
          <div>
            <span className={`text-sm font-medium transition-colors block ${text}`}>{item.label}</span>
            <span className={`text-xs mt-0.5 block ${desc}`}>{item.desc}</span>
          </div>
          {"soon" in item && item.soon && <ComingSoonBadge className="mt-0.5 shrink-0" />}
        </Link>
      ))}
    </div>
  );
}

export default function NavBar() {
  const pathname = usePathname();
  const isBusinessContext = pathname.startsWith("/business");

  const [scrolled,      setScrolled]      = useState(false);
  const [hidden,        setHidden]        = useState(false);
  const [openDropdown,  setOpenDropdown]  = useState<Dropdown>(null);
  const [mobileOpen,    setMobileOpen]    = useState(false);
  const lastY        = useRef(0);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > lastY.current && y > 80);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reset navigation state on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpenDropdown(null);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileOpen(false);
  }, [pathname]);

  const makeEnter   = (d: Dropdown) => () => { clearTimeout(closeTimeout.current); setOpenDropdown(d); };
  const handleLeave = () => { closeTimeout.current = setTimeout(() => setOpenDropdown(null), 180); };
  const enterKeep   = () => clearTimeout(closeTimeout.current);

  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href.split("#")[0]);

  const navTextColor   = isBusinessContext ? "text-white/60 hover:text-white" : "text-navy/60 hover:text-navy";
  const logoTextColor  = isBusinessContext ? "text-white" : "text-navy";
  const signInColor    = isBusinessContext ? "text-white/60 hover:text-white" : "text-navy/60 hover:text-navy";
  const hamburgerColor = isBusinessContext ? "bg-white" : "bg-navy";

  const headerClass = isBusinessContext
    ? (scrolled ? "bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/[0.07]" : "bg-transparent")
    : (scrolled ? "bg-white/95 backdrop-blur-sm border-b border-grey-mid shadow-sm" : "bg-transparent");

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerClass} ${hidden ? "-translate-y-full" : "translate-y-0"}`}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-8 h-16 flex items-center justify-between gap-4">

          {/* Logo */}
          <div className="flex items-center gap-4 shrink-0">
            <Link href="/" className="flex items-center gap-2.5" aria-label="CreoHold home">
              <Image src="/brand/creohold-emblem.svg" alt="" width={28} height={28} aria-hidden="true" />
              <span className={`font-bold text-sm tracking-widest uppercase ${logoTextColor}`}>
                Creohold
              </span>
            </Link>
          </div>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center" aria-label="Main navigation">
            {/* Personal / Business toggle */}
            <div className="flex items-center p-0.5 mr-3">
              <Link href="/"
                className={`px-3.5 py-1.5 text-sm font-semibold rounded-full transition-all duration-200 ${
                  !isBusinessContext ? "text-white bg-navy" : navTextColor
                }`}>
                Personal
              </Link>
              <Link href="/business"
                className={`px-3.5 py-1.5 text-sm font-semibold rounded-full transition-all duration-200 ${
                  isBusinessContext ? "bg-green-brand text-[#0a0a0a]" : navTextColor
                }`}>
                Business
              </Link>
            </div>

            {/* Personal: Features dropdown */}
            {!isBusinessContext && (
              <div className="relative" onMouseEnter={makeEnter("features")} onMouseLeave={handleLeave}>
                <button
                  className={`px-3 py-2 text-sm font-medium rounded-lg flex items-center gap-1 ${navTextColor} transition-colors`}
                  aria-expanded={openDropdown === "features"}
                  aria-haspopup="true"
                >
                  Features
                  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"
                    className={`transition-transform duration-200 ${openDropdown === "features" ? "rotate-180" : ""}`}>
                    <path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                {openDropdown === "features" && (
                  <DropdownMenu
                    items={FEATURES}
                    isBusinessContext={isBusinessContext}
                    onMouseEnter={enterKeep}
                    onMouseLeave={handleLeave}
                  />
                )}
              </div>
            )}

            {/* Business: Solutions dropdown */}
            {isBusinessContext && (
              <div className="relative" onMouseEnter={makeEnter("solutions")} onMouseLeave={handleLeave}>
                <button
                  className={`px-3 py-2 text-sm font-medium rounded-lg flex items-center gap-1 ${navTextColor} transition-colors`}
                  aria-expanded={openDropdown === "solutions"}
                  aria-haspopup="true"
                >
                  Solutions
                  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"
                    className={`transition-transform duration-200 ${openDropdown === "solutions" ? "rotate-180" : ""}`}>
                    <path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                {openDropdown === "solutions" && (
                  <DropdownMenu
                    items={SOLUTIONS}
                    wide
                    isBusinessContext={isBusinessContext}
                    onMouseEnter={enterKeep}
                    onMouseLeave={handleLeave}
                  />
                )}
              </div>
            )}

            {!isBusinessContext && (
              <Link href="/rates"
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isActive("/rates") ? "text-navy font-semibold" : navTextColor
                }`}>
                Rates
              </Link>
            )}
            <Link href="/pricing"
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                isActive("/pricing")
                  ? (isBusinessContext ? "text-white font-semibold" : "text-navy font-semibold")
                  : navTextColor
              }`}>
              Pricing
            </Link>
            <Link href="/about"
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                isActive("/about")
                  ? (isBusinessContext ? "text-white font-semibold" : "text-navy font-semibold")
                  : navTextColor
              }`}>
              About
            </Link>
            <Link href="/help"
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                isActive("/help")
                  ? (isBusinessContext ? "text-white font-semibold" : "text-navy font-semibold")
                  : navTextColor
              }`}>
              Help
            </Link>
            {isBusinessContext && (
              <Link href="/business#book-demo" className="px-3 py-2 text-sm font-medium rounded-lg text-green-brand hover:text-green-muted transition-colors">
                Book a demo
              </Link>
            )}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a href="https://app.creohold.com/auth/signin" className={`text-sm font-medium transition-colors ${signInColor}`}>
              Sign in
            </a>
            <a
              href="https://app.creohold.com/auth/signup"
              className="bg-green-brand hover:bg-green-muted text-navy font-semibold px-4 py-2 rounded-full transition-all duration-200 text-sm btn-lift"
            >
              {isBusinessContext ? "Open a business account" : "Get started"}
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileOpen(o => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <span className={`block w-5 h-0.5 transition-all duration-200 ${hamburgerColor} ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-0.5 transition-all duration-200 ${hamburgerColor} ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 transition-all duration-200 ${hamburgerColor} ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className={`fixed inset-0 z-40 overflow-y-auto pt-16 ${isBusinessContext ? "bg-[#0F0F0F]" : "bg-white"}`}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <nav className="max-w-7xl mx-auto px-5 py-6 space-y-1">
            {/* Context toggle */}
            <div className={`flex gap-2 p-1 rounded-xl mb-4 ${isBusinessContext ? "bg-white/[0.05]" : "bg-grey-light"}`}>
              {(["personal", "business"] as const).map(ctx => (
                <Link
                  key={ctx}
                  href={ctx === "personal" ? "/" : "/business"}
                  onClick={() => setMobileOpen(false)}
                  className={`flex-1 py-2 text-sm font-semibold rounded-lg text-center transition-all capitalize ${
                    ctx === (isBusinessContext ? "business" : "personal")
                      ? "bg-navy text-white shadow-sm"
                      : (isBusinessContext ? "text-white/40" : "text-navy/40")
                  }`}
                >
                  {ctx}
                </Link>
              ))}
            </div>

            {!isBusinessContext ? (
              <>
                <p className={`text-[10px] font-semibold uppercase tracking-widest px-1 pt-2 pb-1 ${isBusinessContext ? "text-white/30" : "text-navy/30"}`}>Features</p>
                {FEATURES.map(f => (
                  <Link key={f.label} href={f.href} onClick={() => setMobileOpen(false)}
                    className={`block py-2.5 px-1 text-sm font-medium border-b last:border-0 ${isBusinessContext ? "text-white/70 border-white/[0.07]" : "text-navy/70 border-grey-mid"}`}>
                    {f.label}
                  </Link>
                ))}
                <p className={`text-[10px] font-semibold uppercase tracking-widest px-1 pt-4 pb-1 ${isBusinessContext ? "text-white/30" : "text-navy/30"}`}>Company</p>
                {[
                  { label: "Rates",    href: "/rates"    },
                  { label: "Pricing",  href: "/pricing"  },
                  { label: "About",    href: "/about"    },
                  { label: "Help",     href: "/help"     },
                  { label: "Security", href: "/security" },
                ].map(l => (
                  <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
                    className={`block py-2.5 px-1 text-sm font-medium border-b last:border-0 ${isBusinessContext ? "text-white/70 border-white/[0.07]" : "text-navy/70 border-grey-mid"}`}>
                    {l.label}
                  </Link>
                ))}
              </>
            ) : (
              <>
                <p className={`text-[10px] font-semibold uppercase tracking-widest px-1 pt-2 pb-1 ${isBusinessContext ? "text-white/30" : "text-navy/30"}`}>Solutions</p>
                {SOLUTIONS.map(s => (
                  <Link key={s.label} href={s.href} onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between py-2.5 px-1 text-sm font-medium border-b last:border-0 ${isBusinessContext ? "text-white/70 border-white/[0.07]" : "text-navy/70 border-grey-mid"}`}>
                    {s.label}
                    {s.soon && <ComingSoonBadge />}
                  </Link>
                ))}
                <p className={`text-[10px] font-semibold uppercase tracking-widest px-1 pt-4 pb-1 ${isBusinessContext ? "text-white/30" : "text-navy/30"}`}>Company</p>
                {[
                  { label: "Pricing",     href: "/pricing"            },
                  { label: "About",       href: "/about"              },
                  { label: "Help",        href: "/help"               },
                  { label: "Book a demo", href: "/business#book-demo" },
                ].map(l => (
                  <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
                    className={`block py-2.5 px-1 text-sm font-medium border-b last:border-0 ${isBusinessContext ? "text-white/70 border-white/[0.07]" : "text-navy/70 border-grey-mid"}`}>
                    {l.label}
                  </Link>
                ))}
              </>
            )}

            <div className="pt-5 flex flex-col gap-3">
              <a href="https://app.creohold.com/auth/signin"
                className={`text-center py-3 border rounded-full text-sm font-medium ${isBusinessContext ? "border-white/[0.12] text-white/70" : "border-grey-mid text-navy/70"}`}>
                Sign in
              </a>
              <a href="https://app.creohold.com/auth/signup"
                className="text-center py-3 bg-green-brand text-navy font-semibold rounded-full text-sm btn-lift">
                {isBusinessContext ? "Open a business account" : "Get started"}
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
