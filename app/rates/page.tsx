"use client";
import { useState } from "react";
import Link from "next/link";

type Tab = "ngn" | "btc" | "usdt";

const TABS: { id: Tab; label: string }[] = [
  { id: "ngn",  label: "NGN pairs"  },
  { id: "btc",  label: "BTC pairs"  },
  { id: "usdt", label: "USDT pairs" },
];

type Row = {
  asset: string;
  name: string;
  buy: string;
  sell: string;
  change: string;
  up: boolean;
};

const ROWS: Record<Tab, Row[]> = {
  ngn: [
    { asset: "BTC",  name: "Bitcoin",        buy: "₦163,200,000", sell: "₦158,400,000", change: "+2.4%",  up: true  },
    { asset: "ETH",  name: "Ethereum",        buy: "₦7,520,000",   sell: "₦7,240,000",   change: "+1.8%",  up: true  },
    { asset: "USDT", name: "Tether USD",      buy: "₦1,660",       sell: "₦1,641",       change: "+0.1%",  up: true  },
    { asset: "USDC", name: "USD Coin",        buy: "₦1,658",       sell: "₦1,639",       change: "0.0%",   up: true  },
    { asset: "USD",  name: "US Dollar",       buy: "₦1,655",       sell: "₦1,635",       change: "-0.2%",  up: false },
    { asset: "GBP",  name: "British Pound",   buy: "₦2,090",       sell: "₦2,060",       change: "+0.5%",  up: true  },
    { asset: "EUR",  name: "Euro",            buy: "₦1,780",       sell: "₦1,755",       change: "-0.3%",  up: false },
  ],
  btc: [
    { asset: "ETH",  name: "Ethereum",        buy: "0.04618",  sell: "0.04440",  change: "-0.6%",  up: false },
    { asset: "USDT", name: "Tether USD",      buy: "0.000006", sell: "0.000006", change: "-2.3%",  up: false },
    { asset: "USDC", name: "USD Coin",        buy: "0.000006", sell: "0.000006", change: "-2.3%",  up: false },
    { asset: "USD",  name: "US Dollar",       buy: "0.000006", sell: "0.000006", change: "-2.4%",  up: false },
    { asset: "GBP",  name: "British Pound",   buy: "0.000008", sell: "0.000008", change: "-1.9%",  up: false },
    { asset: "EUR",  name: "Euro",            buy: "0.000007", sell: "0.000007", change: "-2.7%",  up: false },
    { asset: "NGN",  name: "Nigerian Naira",  buy: "₦163.2M",  sell: "₦158.4M",  change: "+2.4%",  up: true  },
  ],
  usdt: [
    { asset: "BTC",  name: "Bitcoin",        buy: "0.0000103", sell: "0.0000098", change: "+2.4%",  up: true  },
    { asset: "ETH",  name: "Ethereum",        buy: "0.00456",   sell: "0.00441",   change: "+1.8%",  up: true  },
    { asset: "USD",  name: "US Dollar",       buy: "1.001",     sell: "0.999",     change: "0.0%",   up: true  },
    { asset: "GBP",  name: "British Pound",   buy: "1.264",     sell: "1.253",     change: "+0.5%",  up: true  },
    { asset: "EUR",  name: "Euro",            buy: "1.077",     sell: "1.067",     change: "-0.3%",  up: false },
    { asset: "NGN",  name: "Nigerian Naira",  buy: "₦1,660",    sell: "₦1,641",    change: "+0.1%",  up: true  },
  ],
};

const ASSET_COLORS: Record<string, { bg: string; text: string }> = {
  BTC:  { bg: "rgba(249,115,22,0.1)",  text: "#F97316" },
  ETH:  { bg: "rgba(99,102,241,0.1)",  text: "#6366F1" },
  USDT: { bg: "rgba(0,210,133,0.1)",   text: "#00A86B" },
  USDC: { bg: "rgba(37,99,235,0.1)",   text: "#2563EB" },
  USD:  { bg: "rgba(3,27,44,0.06)",    text: "#6B7280" },
  GBP:  { bg: "rgba(3,27,44,0.06)",    text: "#6B7280" },
  EUR:  { bg: "rgba(3,27,44,0.06)",    text: "#6B7280" },
  NGN:  { bg: "rgba(0,145,58,0.1)",    text: "#00913A" },
};

export default function RatesPage() {
  const [tab, setTab] = useState<Tab>("ngn");

  return (
    <main className="min-h-screen pt-24 pb-20 bg-white">
      <div className="max-w-4xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <div className="mb-10">
          <p className="text-xs font-semibold text-green-brand uppercase tracking-widest mb-3">Rates</p>
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <h1 className="text-3xl sm:text-4xl font-bold text-navy tracking-tight">
              Indicative exchange rates.
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-brand animate-pulse" />
              <span className="text-xs text-grey-text">Live · updates every 5 min</span>
            </div>
          </div>
          <p className="text-grey-text text-sm mt-3 max-w-xl">
            Rates shown are indicative. The exact rate is locked for 30 seconds when you convert inside your wallet.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-xl mb-6 w-fit bg-grey-light border border-grey-mid">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                tab === t.id
                  ? "bg-navy text-white shadow-sm"
                  : "text-grey-text hover:text-navy"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="rounded-2xl overflow-hidden border border-grey-mid" style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}>
          {/* Table header */}
          <div className="grid grid-cols-4 px-5 py-3 border-b border-grey-mid bg-grey-light">
            <span className="text-[10px] font-semibold text-grey-text uppercase tracking-widest">Asset</span>
            <span className="text-[10px] font-semibold text-grey-text uppercase tracking-widest text-right">Buy</span>
            <span className="text-[10px] font-semibold text-grey-text uppercase tracking-widest text-right">Sell</span>
            <span className="text-[10px] font-semibold text-grey-text uppercase tracking-widest text-right">24h</span>
          </div>

          {/* Rows */}
          {ROWS[tab].map((row, i) => {
            const color = ASSET_COLORS[row.asset] ?? { bg: "rgba(3,27,44,0.06)", text: "#6B7280" };
            return (
              <div
                key={row.asset}
                className={`grid grid-cols-4 items-center px-5 py-4 hover:bg-grey-light transition-colors ${
                  i < ROWS[tab].length - 1 ? "border-b border-grey-mid" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                    style={{ background: color.bg, color: color.text }}
                  >
                    {row.asset.slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy leading-none mb-0.5">{row.asset}</p>
                    <p className="text-[10px] text-grey-text">{row.name}</p>
                  </div>
                </div>
                <p className="text-sm font-medium text-navy tabular-nums text-right">{row.buy}</p>
                <p className="text-sm text-grey-text tabular-nums text-right">{row.sell}</p>
                <p className={`text-sm font-semibold tabular-nums text-right ${row.up ? "text-green-brand" : "text-red-500"}`}>
                  {row.change}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer note */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-grey-text">
            Rates are indicative only and change frequently. Not financial advice.
          </p>
          <Link
            href="https://app.creohold.com/auth/signup"
            className="inline-flex items-center gap-2 bg-green-brand hover:bg-green-muted text-navy font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm w-fit"
          >
            Open your wallet to convert
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2.5 6h7M7 3.5l2.5 2.5L7 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>
    </main>
  );
}
