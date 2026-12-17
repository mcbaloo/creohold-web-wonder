"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto" style={{ width: 240, height: 480 }}>
      <div
        className="absolute inset-0 rounded-[40px] overflow-hidden"
        style={{
          background: "#0A1628",
          boxShadow: "0 32px 80px rgba(3,27,44,0.4), 0 0 0 7px #0D1F35",
        }}
      >
        {/* Dynamic island */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full z-10" />
        {/* Status bar */}
        <div className="flex justify-between items-center px-6 pt-4 pb-1">
          <span className="text-white/35 text-[9px] font-semibold tabular-nums">9:41</span>
          <div className="flex items-center gap-1.5">
            <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
              <rect x="0" y="6" width="2.5" height="3" rx="0.5" fill="rgba(255,255,255,0.4)"/>
              <rect x="3" y="4" width="2.5" height="5" rx="0.5" fill="rgba(255,255,255,0.4)"/>
              <rect x="6" y="2" width="2.5" height="7" rx="0.5" fill="rgba(255,255,255,0.4)"/>
              <rect x="9" y="0" width="2.5" height="9" rx="0.5" fill="rgba(255,255,255,0.15)"/>
            </svg>
            <svg width="20" height="9" viewBox="0 0 20 9" fill="none">
              <rect x="0.5" y="0.5" width="17" height="8" rx="2" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8"/>
              <rect x="17.5" y="3" width="2" height="3" rx="1" fill="rgba(255,255,255,0.3)"/>
              <rect x="1.5" y="1.5" width="12" height="6" rx="1.2" fill="rgba(255,255,255,0.4)"/>
            </svg>
          </div>
        </div>
        {/* Screen content */}
        <div className="px-5 overflow-hidden" style={{ height: "calc(100% - 32px)" }}>
          {children}
        </div>
        {/* Home indicator */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-white/20 rounded-full" />
      </div>
      {/* Side buttons */}
      <div className="absolute left-[-3px] top-[88px] w-1.5 h-9 bg-[#0D1F35] rounded-r-sm" />
      <div className="absolute left-[-3px] top-[112px] w-1.5 h-9 bg-[#0D1F35] rounded-r-sm" />
      <div className="absolute right-[-3px] top-[100px] w-1.5 h-14 bg-[#0D1F35] rounded-l-sm" />
    </div>
  );
}

const PANELS = [
  {
    id: "naira",
    heading: "Naira wallet",
    desc: "Fund from any Nigerian bank. Hold, send and withdraw naira at any time.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M4 5h2.5l5 10H14M4 15h2.5M14 5h-2.5M7 9.5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    screen: (
      <div className="pt-3 space-y-3">
        <p className="text-white/40 text-[10px] font-medium">Naira balance</p>
        <div>
          <p className="text-white font-bold text-3xl tabular-nums leading-none">₦125,000</p>
          <p className="text-green-brand text-xs mt-1.5">+₦50,000 this week</p>
        </div>
        <div className="grid grid-cols-2 gap-2 pt-1">
          <div className="bg-green-brand/10 border border-green-brand/25 rounded-xl py-2.5 text-center">
            <span className="text-green-brand font-semibold text-xs">Add money</span>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl py-2.5 text-center">
            <span className="text-white/50 font-semibold text-xs">Withdraw</span>
          </div>
        </div>
        <div className="pt-3 border-t border-white/6">
          <p className="text-white/25 text-[9px] uppercase tracking-widest font-semibold mb-2">Recent transactions</p>
          {[
            { label: "MTN Airtime",  amount: "−₦1,000",  pos: false },
            { label: "Bank deposit", amount: "+₦50,000", pos: true  },
            { label: "EKEDC",        amount: "−₦8,500",  pos: false },
            { label: "Received",     amount: "+₦25,000", pos: true  },
          ].map(tx => (
            <div key={tx.label} className="flex justify-between items-center py-1.5 border-b border-white/5 last:border-0">
              <span className="text-white/50 text-xs">{tx.label}</span>
              <span className={`text-xs font-semibold tabular-nums ${tx.pos ? "text-green-brand" : "text-white/40"}`}>{tx.amount}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "crypto",
    heading: "Send crypto",
    desc: "BTC, ETH, USDT and USDC. Address verified, fee shown before you confirm.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 3v14M10 3l-3 3M10 3l3 3M6 10H4M16 10h-2M10 17l-3-3M10 17l3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    screen: (
      <div className="pt-3 space-y-3">
        <p className="text-white/40 text-[10px] font-medium">Send BTC</p>
        <div className="bg-white/5 border border-white/8 rounded-2xl p-3.5">
          <p className="text-white/30 text-[10px] mb-1">Recipient address</p>
          <p className="text-white/65 font-mono text-xs truncate">bc1qar0srrr7xfkvy5l…</p>
          <div className="flex items-center gap-1.5 mt-2">
            <div className="w-4 h-4 rounded-full bg-green-brand/20 flex items-center justify-center">
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                <path d="M1.5 4l1.8 1.8L6.5 2" stroke="#00D285" strokeWidth="1.1" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="text-green-brand text-[10px] font-semibold">Address verified</span>
          </div>
        </div>
        <div className="bg-white/5 border border-white/8 rounded-2xl p-3.5 flex justify-between items-center">
          <span className="text-white/35 text-xs">Amount</span>
          <span className="text-white font-bold text-sm tabular-nums">0.00124 BTC</span>
        </div>
        <div className="flex justify-between items-center px-1">
          <span className="text-white/35 text-xs">Network fee</span>
          <span className="text-white/55 text-xs tabular-nums">0.00002 BTC</span>
        </div>
        <div className="flex justify-between items-center px-1">
          <span className="text-white/35 text-xs">Equivalent</span>
          <span className="text-white/55 text-xs tabular-nums">≈ ₦196,653</span>
        </div>
        <div className="bg-green-brand text-navy rounded-2xl py-3 text-center font-bold text-sm mt-1">
          Confirm send
        </div>
      </div>
    ),
  },
  {
    id: "convert",
    heading: "Convert",
    desc: "Swap naira and crypto inside your wallet. Live rate locked for 30 seconds.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M4 7h12M4 7l3-3M4 7l3 3M16 13H4M16 13l-3 3M16 13l-3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    screen: (
      <div className="pt-3 space-y-3">
        <p className="text-white/40 text-[10px] font-medium">Convert</p>
        <div className="bg-white/5 border border-white/8 rounded-2xl p-3.5">
          <div className="flex justify-between items-center mb-2">
            <p className="text-white/30 text-[10px]">From</p>
            <span className="text-[10px] bg-white/8 text-white/50 px-2 py-0.5 rounded-lg font-medium">NGN</span>
          </div>
          <p className="text-white font-bold text-2xl tabular-nums">₦50,000</p>
        </div>
        <div className="flex justify-center">
          <div className="w-8 h-8 rounded-full bg-green-brand/10 border border-green-brand/20 flex items-center justify-center">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M5 1v8M2.5 6.5L5 9l2.5-2.5M2.5 3.5L5 1l2.5 2.5" stroke="#00D285" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
          </div>
        </div>
        <div className="bg-white/5 border border-white/8 rounded-2xl p-3.5">
          <div className="flex justify-between items-center mb-2">
            <p className="text-white/30 text-[10px]">To</p>
            <span className="text-[10px] bg-orange-500/10 text-orange-400 px-2 py-0.5 rounded-lg font-medium">BTC</span>
          </div>
          <p className="text-green-brand font-bold text-2xl tabular-nums">0.00031562</p>
        </div>
        <div className="flex justify-between items-center px-1 pt-1 border-t border-white/6">
          <span className="text-white/30 text-xs">Rate locked for</span>
          <span className="text-white/55 text-xs font-semibold tabular-nums">28s</span>
        </div>
        <div className="bg-green-brand text-navy rounded-2xl py-3 text-center font-bold text-sm">
          Convert now
        </div>
      </div>
    ),
  },
  {
    id: "bills",
    heading: "Pay bills",
    desc: "Airtime, data, electricity and TV, settled from your naira balance.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M11 2L5 11h7l-3 7 8-9h-7l3-7z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    screen: (
      <div className="pt-3 space-y-3">
        <p className="text-white/40 text-[10px] font-medium">Pay Bills</p>
        <div className="flex gap-2 flex-wrap">
          {["Airtime", "Data", "Electricity", "Cable TV"].map((b, i) => (
            <span
              key={b}
              className={`text-[10px] px-2.5 py-1 rounded-lg border font-semibold ${
                i === 2
                  ? "bg-green-brand border-green-brand text-navy"
                  : "border-white/12 text-white/40"
              }`}
            >
              {b}
            </span>
          ))}
        </div>
        <div className="bg-white/5 border border-white/8 rounded-2xl p-3.5">
          <p className="text-white/30 text-[10px] mb-1">Meter number</p>
          <p className="text-white/70 font-mono text-sm">1234567890</p>
        </div>
        <div className="bg-white/5 border border-white/8 rounded-2xl p-3.5 flex justify-between items-center">
          <div>
            <p className="text-white/30 text-[10px] mb-0.5">Customer name</p>
            <div className="flex items-center gap-1.5">
              <div className="w-3.5 h-3.5 rounded-full bg-green-brand/20 flex items-center justify-center">
                <svg width="7" height="7" viewBox="0 0 7 7" fill="none">
                  <path d="M1 3.5l1.5 1.5L6 1.5" stroke="#00D285" strokeWidth="1" strokeLinecap="round"/>
                </svg>
              </div>
              <span className="text-green-brand text-xs font-semibold">Adaeze Okafor</span>
            </div>
          </div>
        </div>
        <div className="bg-green-brand text-navy rounded-2xl py-3 text-center font-bold text-sm">
          Pay ₦12,000
        </div>
      </div>
    ),
  },
];

export default function HorizontalScrollSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-20 md:py-28" style={{ background: "#F7F9FC" }} aria-label="Why choose CreoHold">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <div className="mb-14">
          <p className="text-xs font-semibold text-green-brand uppercase tracking-widest mb-3">What you can do</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy">
            Why choose <span className="text-green-brand">CreoHold?</span>
          </h2>
          <p className="text-grey-text mt-3 max-w-md text-base">
            Everything you need to manage your money in one app.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Feature list — left */}
          <div className="space-y-1.5">
            {PANELS.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setActive(i)}
                className={`w-full text-left rounded-2xl px-5 py-4 transition-all duration-200 border-l-4 ${
                  active === i
                    ? "bg-white border-green-brand shadow-md"
                    : "border-transparent hover:bg-white/60"
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Icon circle */}
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                      active === i ? "bg-navy text-white" : "bg-navy/8 text-navy/40"
                    }`}
                  >
                    {p.icon}
                  </div>
                  <div className="flex-1 min-w-0 pt-0.5">
                    <h3 className={`font-semibold text-sm transition-colors ${active === i ? "text-navy" : "text-navy/55"}`}>
                      {p.heading}
                    </h3>
                    {active === i && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="text-sm text-grey-text mt-1 leading-relaxed"
                      >
                        {p.desc}
                      </motion.p>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Phone mockup — right */}
          <div className="flex justify-center">
            <div
              className="rounded-[52px] p-10"
              style={{ background: "linear-gradient(135deg, #E4EAF5 0%, #D8E0EF 100%)" }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.28, ease: EASE }}
                >
                  <PhoneFrame>{PANELS[active].screen}</PhoneFrame>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
