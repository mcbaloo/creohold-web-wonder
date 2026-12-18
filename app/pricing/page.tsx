"use client";
import { useState, useRef, useEffect } from "react";

type Plan    = "personal" | "business";
type Country = "NG" | "GH" | "KE" | "ZA" | "GB" | "US";

interface CountryDef {
  code:       Country;
  name:       string;
  flag:       string;
  currency:   string;
  symbol:     string;
  bizMonthly: string;
  apiPer1k:   string;
  billsNote:  string | null;
}

const COUNTRIES: CountryDef[] = [
  { code: "NG", name: "Nigeria",        flag: "🇳🇬", currency: "NGN", symbol: "₦",   bizMonthly: "4,999", apiPer1k: "₦5",        billsNote: null },
  { code: "GH", name: "Ghana",          flag: "🇬🇭", currency: "GHS", symbol: "GH₵", bizMonthly: "80",    apiPer1k: "GH₵0.08",   billsNote: null },
  { code: "KE", name: "Kenya",          flag: "🇰🇪", currency: "KES", symbol: "KSh", bizMonthly: "1,500", apiPer1k: "KSh1.50",   billsNote: null },
  { code: "ZA", name: "South Africa",   flag: "🇿🇦", currency: "ZAR", symbol: "R",   bizMonthly: "100",   apiPer1k: "R0.10",     billsNote: null },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧", currency: "GBP", symbol: "£",   bizMonthly: "4",     apiPer1k: "£0.004",    billsNote: "Coming to your market" },
  { code: "US", name: "United States",  flag: "🇺🇸", currency: "USD", symbol: "$",   bizMonthly: "5",     apiPer1k: "$0.005",    billsNote: "Coming to your market" },
];

const FREE_LABEL = new Set(["Free", "Included"]);
const SOON_LABEL = new Set(["Coming soon", "Coming to your market"]);

function getPersonalSections(c: CountryDef) {
  return [
    {
      section: "Send & receive",
      rows: [
        { name: "Add money (bank transfer)",  fee: "Free" },
        { name: "Send to any bank",           fee: "Free" },
        { name: "Receive from any bank",      fee: "Free" },
        { name: "Internal wallet transfers",  fee: "Free" },
      ],
    },
    {
      section: "Crypto",
      rows: [
        { name: `Buy crypto (${c.currency})`,    fee: "0.5% spread" },
        { name: `Sell crypto (to ${c.currency})`,fee: "0.5% spread" },
        { name: "Receive crypto on-chain",       fee: "Free" },
        { name: "Send crypto on-chain",          fee: "Network fee only" },
      ],
    },
    {
      section: "Convert",
      rows: [
        { name: `${c.currency} to crypto`,    fee: "0.5% spread" },
        { name: `Crypto to ${c.currency}`,    fee: "0.5% spread" },
        { name: "Rate lock (30 seconds)",     fee: "Free" },
      ],
    },
    {
      section: "Bills",
      rows: c.billsNote
        ? [{ name: "Bill payments",           fee: c.billsNote }]
        : [
            { name: "Airtime top-up",         fee: "Free" },
            { name: "Data bundle",            fee: "Free" },
            { name: "Electricity (prepaid)",  fee: "Free" },
            { name: "TV subscription",        fee: "Free" },
          ],
    },
  ];
}

function getBusinessSections(c: CountryDef) {
  return [
    {
      section: "Account",
      rows: [
        { name: "Business wallet (monthly)",   fee: `${c.symbol}${c.bizMonthly}` },
        { name: "Team members (up to 15)",     fee: "Included" },
        { name: "Maker-checker approvals",     fee: "Included" },
        { name: "Transaction export (CSV)",    fee: "Included" },
      ],
    },
    {
      section: "Payments",
      rows: [
        { name: "Single bank transfer",        fee: "Free" },
        { name: "Bulk payout (per batch)",     fee: "0.3% of batch total" },
        { name: "Inbound transfers",           fee: "Free" },
        { name: "Payment links (naira)",       fee: "Free" },
      ],
    },
    {
      section: "Crypto",
      rows: [
        { name: "Buy / Sell crypto",           fee: "0.4% spread" },
        { name: "Crypto receive",              fee: "Free" },
        { name: "Crypto send",                 fee: "Network fee only" },
        { name: "Payment links (crypto)",      fee: "0.5% per transaction" },
      ],
    },
    {
      section: "Developer API",
      rows: [
        { name: "API requests (monthly)",      fee: "10,000 included" },
        { name: "Additional requests",         fee: `${c.apiPer1k} per 1,000` },
        { name: "Webhooks",                    fee: "Included" },
        { name: "Sandbox / test environment",  fee: "Free" },
      ],
    },
  ];
}

function CountryPicker({ selected, onSelect }: { selected: CountryDef; onSelect: (c: CountryDef) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative inline-block">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-2.5 bg-white border border-grey-mid rounded-full px-4 py-2 text-sm font-medium text-navy hover:border-navy/40 transition-colors"
        style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="text-lg leading-none">{selected.flag}</span>
        <span>{selected.name}</span>
        <span className="text-grey-text text-xs font-normal">{selected.currency}</span>
        <svg
          width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"
          className={`ml-0.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {open && (
        <div
          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white border border-grey-mid rounded-2xl p-2 z-20 w-72"
          style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.1)" }}
          role="listbox"
        >
          <div className="grid grid-cols-2 gap-1">
            {COUNTRIES.map(c => (
              <button
                key={c.code}
                role="option"
                aria-selected={c.code === selected.code}
                onClick={() => { onSelect(c); setOpen(false); }}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition-colors ${
                  c.code === selected.code
                    ? "bg-navy text-white"
                    : "hover:bg-grey-light text-navy"
                }`}
              >
                <span className="text-lg leading-none">{c.flag}</span>
                <div>
                  <p className="text-xs font-semibold leading-none mb-0.5">{c.name}</p>
                  <p className={`text-[10px] ${c.code === selected.code ? "text-white/60" : "text-grey-text"}`}>{c.currency}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function PricingPage() {
  const [plan,    setPlan]    = useState<Plan>("personal");
  const [country, setCountry] = useState<CountryDef>(COUNTRIES[0]);

  const data = plan === "personal"
    ? getPersonalSections(country)
    : getBusinessSections(country);

  return (
    <div className="bg-white min-h-screen pt-16">

      {/* Header */}
      <div className="relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{ background: "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(0,210,133,0.07) 0%, transparent 70%)" }}
        />
        <div className="relative max-w-4xl mx-auto px-5 lg:px-8 pt-20 pb-16 text-center">
          <p className="text-xs font-semibold text-green-brand uppercase tracking-widest mb-4">
            Pricing
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-navy leading-tight tracking-tight mb-4">
            Transparent and competitive.
          </h1>
          <p className="text-grey-text text-lg max-w-lg mx-auto leading-relaxed mb-10">
            No hidden fees. Personal use is free. Business accounts pay a flat monthly fee in your local currency.
          </p>

          {/* Country + Plan selectors */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <CountryPicker selected={country} onSelect={setCountry} />

            <div className="inline-flex items-center bg-grey-light border border-grey-mid rounded-full p-1 gap-1">
              {(["personal", "business"] as Plan[]).map((p) => (
                <button
                  key={p}
                  onClick={() => setPlan(p)}
                  className={`px-6 py-2 rounded-full text-sm font-semibold capitalize transition-all ${
                    plan === p ? "bg-navy text-white shadow-sm" : "text-grey-text hover:text-navy"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Summary banner */}
      <div className="max-w-4xl mx-auto px-5 lg:px-8 mb-10">
        <div
          className="rounded-2xl px-8 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
          style={{
            background: "linear-gradient(135deg, #031B2C 0%, #0D2F47 100%)",
            boxShadow: "0 12px 40px rgba(3,27,44,0.18)",
          }}
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{country.flag}</span>
              <p className="text-xs font-semibold text-green-brand uppercase tracking-widest">
                {plan === "personal" ? "Personal" : "Business"} · {country.currency}
              </p>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-4xl font-bold text-white tabular-nums">
                {plan === "personal" ? `${country.symbol}0` : `${country.symbol}${country.bizMonthly}`}
              </span>
              <span className="text-white/40 text-sm mb-1">
                {plan === "personal" ? "forever free" : "/ month"}
              </span>
            </div>
            <p className="text-white/50 text-sm mt-1.5 max-w-sm">
              {plan === "personal"
                ? "Full wallet, bills and crypto trading. No monthly fee, ever."
                : "Company wallet with team controls, bulk payouts and API access."}
            </p>
          </div>
          <a
            href="https://app.creohold.com/auth/signup"
            className="shrink-0 inline-flex items-center gap-2 bg-green-brand hover:bg-green-muted text-navy font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
          >
            {plan === "personal" ? "Open your wallet" : "Open a business account"}
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Fee table */}
      <div className="max-w-4xl mx-auto px-5 lg:px-8 pb-24 space-y-8">
        {data.map((group) => (
          <div key={group.section}>
            <p className="text-[11px] font-bold text-grey-text uppercase tracking-widest mb-3 px-1">
              {group.section}
            </p>
            <div className="rounded-2xl border border-grey-mid overflow-hidden bg-white">
              {group.rows.map((row, i) => (
                <div
                  key={row.name}
                  className={`flex justify-between items-center px-6 py-4 ${
                    i < group.rows.length - 1 ? "border-b border-grey-mid" : ""
                  }`}
                >
                  <span className="text-sm text-navy">{row.name}</span>
                  <span
                    className={`text-sm font-semibold tabular-nums ${
                      FREE_LABEL.has(row.fee) ? "text-green-deep" : SOON_LABEL.has(row.fee) ? "text-grey-text" : "text-navy"
                    }`}
                  >
                    {row.fee}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}

        <p className="text-sm text-grey-text text-center pt-4">
          All fees are inclusive of VAT where applicable. Network fees for on-chain crypto transactions are set by the respective blockchain, not CreoHold.
        </p>
      </div>
    </div>
  );
}
