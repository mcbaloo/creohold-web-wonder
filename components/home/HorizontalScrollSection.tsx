"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

// ── Phone frame ────────────────────────────────────────────────────────────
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
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full z-10" />
        <div className="flex justify-between items-center px-6 pt-4 pb-1">
          <span className="text-white/35 text-[9px] font-semibold tabular-nums">9:41</span>
          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5">{[3,3,3,2].map((h,i)=><div key={i} className="w-0.5 rounded-sm bg-white/40" style={{height:h*2}}/>)}</div>
            <div className="w-4 h-2 border border-white/40 rounded-sm"><div className="w-3/4 h-full bg-white/40 rounded-sm"/></div>
          </div>
        </div>
        <div className="px-4 pt-2 pb-4 h-full">{children}</div>
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-white/20 rounded-full" />
      </div>
      <div className="absolute left-[-3px] top-[88px] w-1.5 h-9 bg-[#0D1F35] rounded-r-sm" />
      <div className="absolute left-[-3px] top-[112px] w-1.5 h-9 bg-[#0D1F35] rounded-r-sm" />
      <div className="absolute right-[-3px] top-[100px] w-1.5 h-14 bg-[#0D1F35] rounded-l-sm" />
    </div>
  );
}

// ── Screen contents ────────────────────────────────────────────────────────
function NairaScreen() {
  return (
    <div className="pt-5 space-y-3">
      <p className="text-white/40 text-[9px] font-semibold uppercase tracking-widest">My wallet</p>
      <p className="text-3xl font-bold text-white tabular-nums">₦125,000</p>
      <p className="text-[10px] text-green-brand">+₦50,000 this week</p>
      <div className="grid grid-cols-2 gap-1.5 mt-2">
        <div className="bg-green-brand/15 border border-green-brand/25 rounded-xl py-2 text-center text-[10px] font-semibold text-green-brand">Add money</div>
        <div className="bg-white/5 border border-white/10 rounded-xl py-2 text-center text-[10px] font-semibold text-white/50">Send</div>
      </div>
      {[{ l:"Bank deposit", t:"Today", a:"+₦50,000", g:true},{l:"EKEDC",t:"Yesterday",a:"−₦12,000",g:false},{l:"Stash",t:"2 days ago",a:"+₦5,000",g:true}].map(tx=>(
        <div key={tx.l} className="flex justify-between items-center py-2 border-b border-white/5">
          <div><p className="text-[10px] font-medium text-white">{tx.l}</p><p className="text-[9px] text-white/30">{tx.t}</p></div>
          <span className={`text-[10px] font-semibold ${tx.g?"text-green-brand":"text-white/40"}`}>{tx.a}</span>
        </div>
      ))}
    </div>
  );
}

function CryptoScreen() {
  return (
    <div className="pt-5 space-y-2">
      <p className="text-white/40 text-[9px] font-semibold uppercase tracking-widest">Portfolio</p>
      <p className="text-2xl font-bold text-white tabular-nums">$1,842.50</p>
      <p className="text-[10px] text-green-brand">+$124.30 (7.2%)</p>
      {[{s:"BTC",v:"0.00124",usd:"$84.20",c:"#F7931A"},{s:"ETH",v:"0.52",usd:"$1,142.80",c:"#627EEA"},{s:"USDT",v:"615.50",usd:"$615.50",c:"#26A17B"}].map(c=>(
        <div key={c.s} className="flex justify-between items-center py-2 border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full flex items-center justify-center text-[8px] font-bold text-white" style={{background:c.c}}>{c.s[0]}</div>
            <div><p className="text-[10px] font-semibold text-white">{c.s}</p><p className="text-[9px] text-white/30">{c.v}</p></div>
          </div>
          <span className="text-[10px] font-semibold text-white/70">{c.usd}</span>
        </div>
      ))}
      <div className="bg-green-brand text-navy rounded-xl py-2 text-center text-[10px] font-bold mt-2">Buy / Sell</div>
    </div>
  );
}

function ConvertScreen() {
  return (
    <div className="pt-5 space-y-2">
      <p className="text-white/40 text-[9px] font-semibold uppercase tracking-widest">Convert</p>
      <div className="bg-white/5 border border-white/8 rounded-xl p-3 mt-2">
        <p className="text-[9px] text-white/40 mb-1">From</p>
        <div className="flex justify-between items-center">
          <span className="text-[10px] bg-white/8 text-white/50 px-2 py-0.5 rounded-lg font-medium">NGN</span>
          <span className="text-sm font-bold text-white tabular-nums">₦50,000</span>
        </div>
      </div>
      <div className="flex justify-center my-1">
        <div className="w-7 h-7 rounded-full bg-green-brand/15 border border-green-brand/30 flex items-center justify-center">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1v10M2 7l4 4 4-4" stroke="#00D285" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
      </div>
      <div className="bg-white/5 border border-white/8 rounded-xl p-3">
        <p className="text-[9px] text-white/40 mb-1">To</p>
        <div className="flex justify-between items-center">
          <span className="text-[10px] bg-orange-500/10 text-orange-400 px-2 py-0.5 rounded-lg font-medium">BTC</span>
          <span className="text-sm font-bold text-white tabular-nums">0.00058</span>
        </div>
      </div>
      <p className="text-[9px] text-white/30 text-center">1 BTC = ₦86,206,897 · locked 30s</p>
      <div className="bg-green-brand text-navy rounded-xl py-2 text-center text-[10px] font-bold">Convert now</div>
    </div>
  );
}

function BillsScreen() {
  return (
    <div className="pt-5 space-y-2">
      <p className="text-white/40 text-[9px] font-semibold uppercase tracking-widest">Pay bills</p>
      <div className="grid grid-cols-2 gap-1.5 mt-2">
        {[{e:"⚡",l:"Electricity"},{e:"📺",l:"TV"},{e:"📱",l:"Airtime"},{e:"🌐",l:"Data"}].map(b=>(
          <div key={b.l} className="bg-white/5 border border-white/8 rounded-xl p-2.5 text-center">
            <div className="text-base mb-1">{b.e}</div>
            <p className="text-[9px] text-white/50 font-medium">{b.l}</p>
          </div>
        ))}
      </div>
      <div className="bg-white/5 border border-white/8 rounded-xl p-3 mt-1">
        <p className="text-[9px] text-white/40 mb-1">Last payment</p>
        <div className="flex justify-between items-center">
          <p className="text-[10px] text-white font-medium">EKEDC - Prepaid</p>
          <span className="text-[10px] text-green-brand font-semibold">Paid</span>
        </div>
        <p className="text-[9px] text-white/30 mt-0.5">₦12,000 · Yesterday</p>
      </div>
      <div className="bg-green-brand text-navy rounded-xl py-2 text-center text-[10px] font-bold">Pay now</div>
    </div>
  );
}

// ── Icons ──────────────────────────────────────────────────────────────────
const ICONS = {
  naira: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 5h2.5l5 10H14M4 15h2.5M14 5h-2.5M7 9.5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  crypto: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 3v14M10 3l-3 3M10 3l3 3M6 10H4M16 10h-2M10 17l-3-3M10 17l3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  convert: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 7h12M4 7l3-3M4 7l3 3M16 13H4M16 13l-3 3M16 13l-3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  bills: (
     <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M11 2L5 11h7l-3 7 8-9h-7l3-7z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
};

// ── Feature list ───────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon:    ICONS.naira,
    label:  "Naira wallet",
    heading:"Hold and manage your naira.",
    body:   "Open a wallet in minutes. Add money, send to any bank, receive funds, and stash savings, all from your phone.",
    screen: <NairaScreen />,
  },
  {
    icon:    ICONS.crypto,
    label:  "Crypto",
    heading:"Buy, sell and hold crypto.",
    body:   "BTC, ETH and USDT in one place. Buy with naira and convert back whenever you like.",
    screen: <CryptoScreen />,
  },
  {
    icon:    ICONS.convert,
    label:  "Convert",
    heading:"Exchange at real rates.",
    body:   "Lock in a live rate for 30 seconds and convert between naira and crypto instantly.",
    screen: <ConvertScreen />,
  },
  {
    icon:    ICONS.bills,
    label:  "Bills",
    heading:"Pay every bill in one tap.",
    body:   "Airtime, data, electricity and TV subscriptions paid directly from your naira balance.",
    screen: <BillsScreen />,
  },
];

// ── Main export ────────────────────────────────────────────────────────────
export default function HorizontalScrollSection() {
  const [active, setActive] = useState(0);

  return (
    <section
      className="py-20 md:py-28 relative z-10 rounded-t-[2.5rem]"
      style={{
        background: "#F7F9FC",
        boxShadow: "0 -20px 60px rgba(0,0,0,0.14)",
      }}
      aria-label="Why choose CreoHold"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <div className="mb-14">
          <p className="text-xs font-semibold text-green-brand uppercase tracking-widest mb-3">What you can do</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy">
            Everything in <span className="text-green-brand">one app.</span>
          </h2>
          <p className="text-grey-text mt-3 max-w-md text-base">
            Manage your money end to end, without switching between multiple apps.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: clickable feature list */}
          <div className="space-y-1">
            {FEATURES.map((f, i) => (
              <button
                key={f.label}
                onClick={() => setActive(i)}
                className={`w-full text-left rounded-2xl px-5 py-4 transition-all duration-200 card-lift ${
                  active === i
                    ? "bg-white border-[0.2] border-grey-mid shadow-xs border-l-4 border-l-green-brand"
                    : "hover:bg-white/60 border border-transparent"
                }`}
              >
                <div className={`flex gap-4 ${
                      active === i ? "items-start" : "items-center"
                    }`}>
                  {/* Icon circle */}
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 icon-pop"
                    style={{
                      background: active === i ? "#031B2C" : "#E8EEF3",
                      color:      active === i ? "#00D285" : "#4A6070",
                    }}
                  >
                    {f.icon}
                  </div>
                   <div className="flex-1 min-w-0 pt-0.5">
                    <h3 className={`font-semibold text-sm transition-colors ${active === i ? "text-navy" : "text-navy/55"}`}>
                      {f.heading}
                    </h3>
                    {active === i && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="text-sm text-grey-text mt-1 leading-relaxed"
                      >
                        {f.body}
                      </motion.p>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Right: phone frame with animated screen */}
          <div className="hidden lg:flex items-center justify-center">
            <div
              className="rounded-[48px] p-8 flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #EBF0F5 0%, #D8E4EE 100%)", width: 340, height: 540 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <PhoneFrame>{FEATURES[active].screen}</PhoneFrame>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
