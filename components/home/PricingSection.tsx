"use client";
import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";

type Tab = "personal" | "business";

const PERSONAL_FEATURES = [
  { group: "Wallet",  rows: [
    { name: "Naira wallet",             fee: "Free" },
    { name: "Add money (bank transfer)",fee: "Free" },
    { name: "Send to any bank",         fee: "Free" },
    { name: "Stash savings",            fee: "Free" },
  ]},
  { group: "Crypto",  rows: [
    { name: "Buy crypto (NGN)",         fee: "0.5% spread" },
    { name: "Sell crypto (to NGN)",     fee: "0.5% spread" },
    { name: "Receive crypto",           fee: "Free" },
    { name: "Send crypto",              fee: "Network fee only" },
  ]},
  { group: "Bills",   rows: [
    { name: "Airtime top-up",           fee: "Free" },
    { name: "Data bundle",              fee: "Free" },
    { name: "Electricity (prepaid)",    fee: "Free" },
    { name: "TV subscription",          fee: "Free" },
  ]},
];

const BUSINESS_FEATURES = [
  { group: "Payments",  rows: [
    { name: "Company naira wallet",     fee: "₦4,999 / month" },
    { name: "Bulk payouts",             fee: "0.3% per batch" },
    { name: "Single bank transfer",     fee: "Free" },
    { name: "Inbound transfers",        fee: "Free" },
  ]},
  { group: "Crypto",  rows: [
    { name: "Buy / Sell crypto",        fee: "0.4% spread" },
    { name: "Crypto receive",           fee: "Free" },
    { name: "Crypto send",              fee: "Network fee only" },
    { name: "Payment links (crypto)",   fee: "0.5% per txn" },
  ]},
  { group: "Platform", rows: [
    { name: "Team members",             fee: "Up to 15" },
    { name: "Maker-checker approvals",  fee: "Included" },
    { name: "Developer API",            fee: "10,000 req / month" },
    { name: "Transaction export (CSV)", fee: "Included" },
  ]},
];

function FeeTable({ groups }: { groups: typeof PERSONAL_FEATURES }) {
  return (
    <div className="mt-8 space-y-6">
      {groups.map(g => (
        <div key={g.group}>
          <p className="text-[10px] font-bold text-grey-text uppercase tracking-widest mb-2 px-1">{g.group}</p>
          <div className="rounded-2xl border border-grey-mid overflow-hidden bg-white">
            {g.rows.map((r, i) => (
              <div
                key={r.name}
                className={`flex justify-between items-center px-5 py-3.5 ${
                  i < g.rows.length - 1 ? "border-b border-grey-mid" : ""
                }`}
              >
                <span className="text-sm text-navy">{r.name}</span>
                <span className={`text-sm font-semibold tabular-nums ${
                  r.fee === "Free" || r.fee === "Included" ? "text-green-deep" : "text-navy"
                }`}>
                  {r.fee}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function PricingSection() {
  const [tab, setTab] = useState<Tab>("personal");

  return (
    <section className="py-20 md:py-28 bg-white" aria-label="Pricing" id="pricing">
      <div className="max-w-5xl mx-auto px-5 lg:px-8">

        <ScrollReveal>
          <p className="text-xs font-semibold text-green-brand uppercase tracking-widest mb-3">Pricing</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-3">
            Simple, transparent pricing.
          </h2>
          <p className="text-grey-text max-w-lg text-base leading-relaxed">
            No subscription for personal use. Business accounts start at a flat monthly fee with no per-transaction surprises.
          </p>

          {/* Tab toggle */}
          <div className="inline-flex items-center gap-0 mt-8 bg-grey-light border border-grey-mid rounded-full p-1">
            {(["personal", "business"] as Tab[]).map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-6 py-2 rounded-full text-sm font-semibold capitalize transition-all ${
                  tab === t ? "bg-navy text-white shadow-sm" : "text-grey-text hover:text-navy"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Plan summary card */}
        <ScrollReveal delay={0.1} className="mt-10">
          <div
            className="rounded-2xl p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-6"
            style={{
              background: tab === "personal"
                ? "linear-gradient(135deg, #031B2C 0%, #0D2F47 100%)"
                : "linear-gradient(135deg, #031B2C 0%, #052338 100%)",
              boxShadow: "0 16px 48px rgba(3,27,44,0.18)",
            }}
          >
            <div>
              <p className="text-xs font-semibold text-green-brand uppercase tracking-widest mb-2">
                {tab === "personal" ? "Personal" : "Business"}
              </p>
              <div className="flex items-end gap-2">
                <span className="text-5xl font-bold text-white tabular-nums">
                  {tab === "personal" ? "₦0" : "₦4,999"}
                </span>
                <span className="text-white/40 text-sm mb-1.5">
                  {tab === "personal" ? "forever free" : "per month"}
                </span>
              </div>
              <p className="text-white/55 text-sm mt-2 max-w-sm">
                {tab === "personal"
                  ? "Full wallet access, bill payments and crypto trading with no monthly fee."
                  : "Company wallet, bulk payouts, team roles, API access and more."}
              </p>
            </div>
            <a
              href="https://app.creohold.com/auth/signup"
              className="shrink-0 inline-flex items-center gap-2 bg-green-brand hover:bg-green-muted text-navy font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
            >
              {tab === "personal" ? "Open your wallet" : "Open a business account"}
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </ScrollReveal>

        {/* Fee table */}
        <ScrollReveal delay={0.15}>
          <FeeTable groups={tab === "personal" ? PERSONAL_FEATURES : BUSINESS_FEATURES} />
        </ScrollReveal>

        <ScrollReveal delay={0.2} className="mt-8 text-center">
          <p className="text-sm text-grey-text">
            All fees shown are inclusive. No hidden charges on any transaction.
          </p>
        </ScrollReveal>

      </div>
    </section>
  );
}
