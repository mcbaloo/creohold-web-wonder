import type { Metadata } from "next";
import Image from "next/image";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "About",
  description: "The story behind CreoHold.",
};

const PILLARS = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="6" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.75"/>
        <path d="M3 10h18" stroke="currentColor" strokeWidth="1.75"/>
        <path d="M7 14h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/>
      </svg>
    ),
    heading: "Naira wallet",
    desc: "Hold, send and receive naira. Pay airtime, data, electricity and TV bills without switching apps.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75"/>
        <path d="M12 7v2m0 6v2m-3-5h6m-6 2h6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/>
      </svg>
    ),
    heading: "Crypto",
    desc: "Buy, sell and hold Bitcoin, Ethereum, USDT and USDC alongside your naira balance in one wallet.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 6h16M4 10h16M4 14h8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/>
        <rect x="13" y="13" width="8" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.75"/>
        <path d="M16 13v-1a2 2 0 014 0v1" stroke="currentColor" strokeWidth="1.75"/>
      </svg>
    ),
    heading: "For business",
    desc: "Multi-user wallets with approval flows, bulk payment tools and APIs for teams that move money at scale.",
  },
];

const VALUES = [
  {
    heading: "Transparent",
    desc: "Fees are shown before you confirm any transaction. No surprises, no small print.",
  },
  {
    heading: "Secure",
    desc: "KYC on every account. TLS 1.3 in transit. AES-256 at rest. 2FA on every login.",
  },
  {
    heading: "Local-first",
    desc: "Built for local currencies and banking infrastructure, not adapted from somewhere else.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen pt-16">
      <Breadcrumb crumbs={[{ label: "Home", href: "/" }, { label: "About" }]} />

      {/* Hero */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-xs font-semibold text-green-deep uppercase tracking-widest mb-4">About</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-navy leading-tight tracking-tight mb-6">
              Financial infrastructure<br />for a moving world.
            </h1>
            <p className="text-grey-text text-lg leading-relaxed mb-8">
              We are building the wallet that makes local currency and crypto work together, so anyone can hold value and move it freely, without switching apps.
            </p>
            <a
              href="https://app.creohold.com/auth/signup"
              className="inline-flex items-center gap-2 bg-navy text-white font-semibold px-6 py-3 rounded-full text-sm hover:bg-navy/90 transition-colors btn-lift"
            >
              Get started
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M3 7h8m-3-3 3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>

          {/* Photo */}
          <div className="hidden lg:block overflow-hidden rounded-3xl" style={{ height: 480 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/about-team.jpg"
              alt="Team at work"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="bg-[#031B2C] py-12">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "2024", label: "Founded" },
              { value: "Lagos", label: "Headquarters" },
              { value: "5 assets", label: "NGN, BTC, ETH, USDT, USDC" },
              { value: "Instant", label: "Settlements" },
            ].map(s => (
              <div key={s.value}>
                <p className="text-2xl sm:text-3xl font-bold text-white mb-1">{s.value}</p>
                <p className="text-xs text-white/40">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we're building */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <p className="text-xs font-semibold text-green-deep uppercase tracking-widest mb-3">The product</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-10">What we are building</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {PILLARS.map(p => (
              <div
                key={p.heading}
                className="border border-grey-mid rounded-2xl p-6 hover:shadow-md transition-shadow"
                style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
              >
                <div className="w-12 h-12 rounded-xl bg-green-brand/10 text-green-deep flex items-center justify-center mb-4">
                  {p.icon}
                </div>
                <h3 className="text-base font-semibold text-navy mb-2">{p.heading}</h3>
                <p className="text-sm text-grey-text leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-20" style={{ background: "var(--color-cream)" }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <p className="text-xs font-semibold text-green-deep uppercase tracking-widest mb-3">How we operate</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-10">Our values</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {VALUES.map((v, i) => (
              <div key={v.heading} className="bg-white rounded-2xl p-6 card-lift" style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
                <div className="w-8 h-8 rounded-lg bg-navy text-white flex items-center justify-center text-sm font-bold mb-4">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="text-base font-semibold text-navy mb-2">{v.heading}</h3>
                <p className="text-sm text-grey-text leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our story */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-5 lg:px-8">
          <p className="text-xs font-semibold text-green-deep uppercase tracking-widest mb-3">Our story</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-10">The name and the mark</h2>

          <div className="space-y-10 text-grey-text leading-relaxed">
            <div className="flex items-start gap-6">
              <Image src="/brand/creohold-emblem.svg" alt="CreoHold emblem" width={56} height={56} className="shrink-0 mt-1" />
              <div>
                <h3 className="text-base font-semibold text-navy mb-2">The name</h3>
                <p>
                  CreoHold draws from the Spanish <em className="text-navy not-italic font-medium">creer</em>, meaning to believe. We believe
                  in a financial system that moves with people, not against them. The second half,{" "}
                  <em className="text-navy not-italic font-medium">Hold</em>, speaks to stability: a place to hold value
                  safely while remaining free to move it.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-base font-semibold text-navy mb-2">The emblem</h3>
              <p>
                The arc of the C traces the shape of a shield, protecting your funds. It also represents the intersection of two worlds:
                crypto meeting fiat, businesses meeting individuals. The navy rectangle grounds the mark
                in stability; the green arc signals the digital economy it bridges into.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-navy mb-2">The mission</h3>
              <p>
                We are building financial infrastructure starting with Nigeria, expanding to new markets. A wallet that holds local currency and crypto in one place, so you can pay bills, convert currencies and send funds without switching apps. Hold value, move freely.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-10 bg-[#F7F9FC]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="border border-grey-mid rounded-2xl p-6 bg-white" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
            <p className="text-xs font-semibold text-green-deep uppercase tracking-widest mb-3">Contact</p>
            <address className="not-italic text-grey-text leading-relaxed">
              <p className="text-sm font-medium text-navy mb-1">CreoHold</p>
              <p className="text-sm">7, Riliwan Lawal Street, Lagos, Nigeria</p>
              <p className="text-sm mt-2">
                <a href="tel:+2347033761997" className="hover:text-navy transition-colors">07033761997</a>
                {" · "}
                <a href="mailto:info@creohold.com" className="hover:text-navy transition-colors">info@creohold.com</a>
              </p>
            </address>
          </div>
        </div>
      </section>
    </div>
  );
}
