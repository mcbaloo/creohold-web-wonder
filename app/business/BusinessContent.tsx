"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import ComingSoonBadge from "@/components/ui/ComingSoonBadge";
import BookADemo from "@/components/business/BookADemo";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

const PAYOUT_ROWS = [
  { initials: "AO", color: "#006C44", bg: "rgba(0,210,133,0.12)", name: "Adaeze Okafor",     acc: "•••• 4521", bank: "Zenith Bank",  amount: "₦250,000" },
  { initials: "CN", color: "#6366F1", bg: "rgba(99,102,241,0.1)", name: "Chukwuemeka N.",    acc: "•••• 8832", bank: "GTBank",       amount: "₦180,000" },
  { initials: "FA", color: "#F97316", bg: "rgba(249,115,22,0.1)", name: "Folake Adeyemi",    acc: "•••• 2290", bank: "Access Bank",  amount: "₦320,000" },
  { initials: "OA", color: "#EF4444", bg: "rgba(239,68,68,0.08)", name: "Olumide Adesanya",  acc: "•••• 7715", bank: "First Bank",   amount: "₦140,000" },
];

const TEAM_MEMBERS = [
  { initials: "AO", color: "#006C44", bg: "rgba(0,210,133,0.12)", name: "Adaeze Okafor",    role: "Admin",   roleBg: "rgba(0,210,133,0.1)",   roleColor: "#006C44",  roleBorder: "rgba(0,210,133,0.2)"  },
  { initials: "CN", color: "#6366F1", bg: "rgba(99,102,241,0.1)", name: "Chukwuemeka N.",   role: "Finance", roleBg: "rgba(99,102,241,0.08)", roleColor: "#6366F1",  roleBorder: "rgba(99,102,241,0.18)" },
  { initials: "FA", color: "#F97316", bg: "rgba(249,115,22,0.1)", name: "Folake Adeyemi",   role: "Viewer",  roleBg: "rgba(0,0,0,0.04)",     roleColor: "#6B7280",  roleBorder: "rgba(0,0,0,0.1)"       },
  { initials: "OA", color: "#EF4444", bg: "rgba(239,68,68,0.08)", name: "Olumide Adesanya", role: "Finance", roleBg: "rgba(99,102,241,0.08)", roleColor: "#6366F1",  roleBorder: "rgba(99,102,241,0.18)" },
];

function PayoutMockup() {
  return (
    <div className="bg-white border-[0.2] border-grey-mid rounded-2xl overflow-hidden" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
      <div className="px-5 py-3.5 border-b border-grey-mid bg-grey-light flex justify-between items-center">
        <span className="text-sm font-semibold text-navy">Bulk payout · 4 recipients</span>
        <span className="bg-navy text-white text-xs px-3 py-1 rounded-lg font-medium">Review</span>
      </div>
      <div className="px-5 py-2 grid grid-cols-3 text-[10px] font-semibold text-grey-text uppercase tracking-widest border-b border-grey-mid">
        <span>Recipient</span><span>Bank</span><span className="text-right">Amount</span>
      </div>
      {PAYOUT_ROWS.map((r, i) => (
        <div key={r.name} className={`px-5 py-3 grid grid-cols-3 items-center ${i < PAYOUT_ROWS.length - 1 ? "border-b border-grey-mid" : ""}`}>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0" style={{ background: r.bg, color: r.color }}>{r.initials}</div>
            <div>
              <p className="text-xs font-semibold text-navy truncate max-w-[100px]">{r.name}</p>
              <p className="text-[10px] text-grey-text">{r.acc}</p>
            </div>
          </div>
          <span className="text-xs text-grey-text">{r.bank}</span>
          <span className="text-xs font-bold text-navy text-right">{r.amount}</span>
        </div>
      ))}
      <div className="px-5 py-3.5 border-t border-grey-mid flex justify-between items-center bg-grey-light/50">
        <div>
          <p className="text-xs text-grey-text">Total · 4 recipients</p>
          <p className="text-sm font-bold text-navy">₦890,000</p>
        </div>
        <span className="bg-green-brand text-navy text-xs font-bold px-4 py-2 rounded-xl">Submit batch</span>
      </div>
    </div>
  );
}

function ApprovalsMockup() {
  return (
    <div className="grid sm:grid-cols-2 gap-5">
      <div className="bg-white border border-grey-mid rounded-2xl overflow-hidden" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
        <div className="px-5 py-3.5 border-b border-grey-mid bg-grey-light flex justify-between items-center">
          <span className="text-sm font-semibold text-navy">Pending approvals</span>
          <span className="text-xs bg-red-50 text-red-500 border border-red-100 px-2 py-0.5 rounded-full font-medium">2 pending</span>
        </div>
        {[
          { initials: "AO", color: "#006C44", bg: "rgba(0,210,133,0.12)", name: "Adaeze Okafor",    desc: "Send ₦250,000 to Zenith Bank", time: "10 min ago" },
          { initials: "CN", color: "#6366F1", bg: "rgba(99,102,241,0.1)", name: "Chukwuemeka N.",   desc: "Pay ₦45,000 MTN Airtime",      time: "2 hrs ago"  },
        ].map((item, i) => (
          <div key={item.name} className={`px-5 py-4 ${i === 0 ? "border-b border-grey-mid" : ""}`}>
            <div className="flex items-start gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5" style={{ background: item.bg, color: item.color }}>{item.initials}</div>
              <div>
                <p className="text-xs font-semibold text-navy">{item.name}</p>
                <p className="text-xs text-grey-text">{item.desc}</p>
                <p className="text-[10px] text-grey-text/60 mt-0.5">{item.time}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="flex-1 text-center bg-green-brand text-navy text-xs font-semibold py-1.5 rounded-lg">Approve</span>
              <span className="flex-1 text-center border border-grey-mid text-grey-text text-xs font-medium py-1.5 rounded-lg">Decline</span>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-white border border-grey-mid rounded-2xl overflow-hidden" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
        <div className="px-5 py-3.5 border-b border-grey-mid bg-grey-light">
          <span className="text-sm font-semibold text-navy">Team members</span>
        </div>
        {TEAM_MEMBERS.map((m, i) => (
          <div key={m.name} className={`px-5 py-3 flex items-center justify-between ${i < TEAM_MEMBERS.length - 1 ? "border-b border-grey-mid" : ""}`}>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0" style={{ background: m.bg, color: m.color }}>{m.initials}</div>
              <p className="text-xs font-semibold text-navy">{m.name}</p>
            </div>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border" style={{ background: m.roleBg, color: m.roleColor, borderColor: m.roleBorder }}>{m.role}</span>
          </div>
        ))}
        <div className="px-5 py-3 border-t border-dashed border-grey-mid">
          <span className="text-xs text-grey-text">+ Invite team member</span>
        </div>
      </div>
    </div>
  );
}


const LIVE_FEATURES = [
  { label: "Naira wallet",             desc: "A company naira balance funded directly from your bank account." },
  { label: "Crypto send and receive",  desc: "Send and receive BTC, ETH, USDT and USDC. Fee confirmed before every transaction." },
  { label: "Convert",                  desc: "Convert between naira and crypto. Rate locked for 30 seconds." },
  { label: "Bill payments",            desc: "Pay airtime, data, electricity and TV for the business from your naira balance." },
  { label: "Transaction alerts",       desc: "Real-time in-app and email notifications for every movement." },
];

function ApiMockup() {
  return (
    <div className="bg-[#0D1117] rounded-2xl overflow-hidden border border-white/8" style={{ boxShadow: "0 2px 20px rgba(0,0,0,0.3)" }}>
      <div className="px-5 py-3 border-b border-white/8 flex items-center gap-2">
        <span className="w-3 h-3 rounded-full bg-red-500/70" />
        <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
        <span className="w-3 h-3 rounded-full bg-green-500/70" />
        <span className="ml-auto text-xs text-white/25 font-mono">creohold-api</span>
      </div>
      <div className="px-5 py-5 font-mono text-xs space-y-1 leading-relaxed">
        <p><span className="text-white/30">{`// Live API key`}</span></p>
        <p><span className="text-green-400">const </span><span className="text-white/80">apiKey</span><span className="text-white/40"> = </span><span className="text-orange-300">&quot;creo_live_••••••••••••7f2a&quot;</span></p>
        <p className="mt-3"><span className="text-green-400">const </span><span className="text-white/80">response</span><span className="text-white/40"> = await </span><span className="text-blue-300">fetch</span><span className="text-white/40">(</span></p>
        <p><span className="text-orange-300">  &quot;https://api.creohold.com/v1/rates&quot;</span><span className="text-white/40">,</span></p>
        <p><span className="text-white/40">  {"{"} method: </span><span className="text-orange-300">&quot;GET&quot;</span><span className="text-white/40">,</span></p>
        <p><span className="text-white/40">    headers: {"{"} </span><span className="text-orange-300">&quot;Authorization&quot;</span><span className="text-white/40">: apiKey {"}"}</span></p>
        <p><span className="text-white/40">  {"}"}</span></p>
        <p><span className="text-white/40">)</span></p>
        <p className="mt-3 text-green-400/70"><span className="text-white/30">{"// "}</span>{"{ BTC: 158432500, ETH: 7241000 }"}</p>
      </div>
    </div>
  );
}

const BIZ_ICONS = [
  <svg key="wallet" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><rect x="2" y="6" width="18" height="13" rx="2.5" stroke="#00D285" strokeWidth="1.5"/><path d="M2 10h18M6 6V4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" stroke="#00D285" strokeWidth="1.5" strokeLinecap="round"/><circle cx="15.5" cy="14.5" r="1.5" fill="#00D285"/></svg>,
  <svg key="crypto" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path d="M11 3l2 3.5h4.5l-3 3 1.5 4.5L11 12l-5 2 1.5-4.5-3-3H9L11 3Z" stroke="#00D285" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M11 15v4M9 18h4" stroke="#00D285" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  <svg key="convert" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path d="M3 7h13M13 3l4 4-4 4" stroke="#00D285" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M19 15H6M9 11l-4 4 4 4" stroke="#00D285" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  <svg key="bills" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path d="M13 2L8 11h5l-4 9" stroke="#00D285" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  <svg key="alerts" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path d="M11 3a7 7 0 0 1 7 7v3l2 2v1H3v-1l2-2v-3a7 7 0 0 1 7-7Z" stroke="#00D285" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M9 18a2 2 0 0 0 4 0" stroke="#00D285" strokeWidth="1.5"/></svg>,
];

const BIZ_VISUALS = [
  /* 1 - Naira wallet balance card */
  <div key="v1" className="w-full max-w-sm rounded-2xl overflow-hidden border border-grey-mid" style={{ boxShadow: "0 16px 48px rgba(3,27,44,0.12)" }}>
    <div className="bg-navy px-6 py-5">
      <p className="text-xs text-white/40 mb-1">Company balance</p>
      <p className="text-3xl font-bold text-white tabular-nums">₦2,840,000</p>
      <p className="text-xs text-green-brand mt-1.5">+₦1,500,000 this month</p>
    </div>
    <div className="bg-white px-6 py-4 space-y-3">
      {[{l:"Last deposit",v:"₦500,000",t:"GTBank · 2 hrs ago"},{l:"Team spend",v:"₦94,500",t:"This week"},{l:"Members",v:"12 active",t:"3 Finance, 1 Admin"}].map(r=>(
        <div key={r.l} className="flex justify-between items-center py-2 border-b border-grey-mid last:border-0">
          <div><p className="text-xs font-semibold text-navy">{r.l}</p><p className="text-[10px] text-grey-text">{r.t}</p></div>
          <span className="text-xs font-semibold text-navy tabular-nums">{r.v}</span>
        </div>
      ))}
    </div>
  </div>,
  /* 2 - Crypto holdings */
  <div key="v2" className="w-full max-w-sm rounded-2xl bg-navy border border-white/8 overflow-hidden" style={{ boxShadow: "0 16px 48px rgba(3,27,44,0.3)" }}>
    <div className="px-6 py-5 border-b border-white/8">
      <p className="text-xs text-white/40 mb-1">Crypto holdings</p>
      <p className="text-3xl font-bold text-white tabular-nums">$18,420</p>
      <p className="text-xs text-green-brand mt-1.5">+2.4% last 24h</p>
    </div>
    <div className="px-6 py-4 space-y-3">
      {[{s:"BTC",v:"0.1842 BTC",usd:"$15,840",c:"#F7931A"},{s:"ETH",v:"1.52 ETH",usd:"$1,980",c:"#627EEA"},{s:"USDT",v:"600 USDT",usd:"$600",c:"#26A17B"}].map(c=>(
        <div key={c.s} className="flex justify-between items-center py-1.5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0" style={{background:c.c}}>{c.s[0]}</div>
            <div><p className="text-xs font-semibold text-white">{c.s}</p><p className="text-[10px] text-white/35">{c.v}</p></div>
          </div>
          <span className="text-xs font-semibold text-white/70 tabular-nums">{c.usd}</span>
        </div>
      ))}
    </div>
  </div>,
  /* 3 - Convert */
  <div key="v3" className="w-full max-w-sm rounded-2xl bg-white border border-grey-mid overflow-hidden" style={{ boxShadow: "0 16px 48px rgba(3,27,44,0.1)" }}>
    <div className="px-6 py-5 border-b border-grey-mid">
      <p className="text-xs font-semibold text-grey-text uppercase tracking-widest mb-3">Convert</p>
      <div className="space-y-2">
        <div className="bg-grey-light border border-grey-mid rounded-xl px-4 py-3 flex justify-between items-center">
          <span className="text-xs font-semibold text-navy bg-grey-mid px-2 py-0.5 rounded-lg">NGN</span>
          <span className="text-lg font-bold text-navy tabular-nums">₦500,000</span>
        </div>
        <div className="flex justify-center"><div className="w-8 h-8 rounded-full border border-grey-mid bg-white flex items-center justify-center"><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1v10M2 7l4 4 4-4" stroke="#031B2C" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg></div></div>
        <div className="bg-grey-light border border-grey-mid rounded-xl px-4 py-3 flex justify-between items-center">
          <span className="text-xs font-semibold text-orange-500 bg-orange-50 px-2 py-0.5 rounded-lg">BTC</span>
          <span className="text-lg font-bold text-navy tabular-nums">0.00580</span>
        </div>
      </div>
    </div>
    <div className="px-6 py-3 flex justify-between items-center">
      <p className="text-xs text-grey-text">Rate locked for <span className="font-semibold text-navy">28s</span></p>
      <span className="bg-green-brand text-navy text-xs font-bold px-4 py-1.5 rounded-lg">Convert</span>
    </div>
  </div>,
  /* 4 - Bills */
  <div key="v4" className="w-full max-w-sm rounded-2xl bg-white border border-grey-mid overflow-hidden" style={{ boxShadow: "0 16px 48px rgba(3,27,44,0.1)" }}>
    <div className="px-6 py-5 border-b border-grey-mid">
      <p className="text-xs font-semibold text-grey-text uppercase tracking-widest mb-3">Pay bills</p>
      <div className="grid grid-cols-2 gap-2">
        {[{e:"⚡",l:"Electricity"},{e:"🌐",l:"Data"},{e:"📱",l:"Airtime"},{e:"📺",l:"TV"}].map(b=>(
          <div key={b.l} className="bg-grey-light border border-grey-mid rounded-xl p-3 text-center">
            <div className="text-xl mb-1">{b.e}</div>
            <p className="text-xs text-navy font-medium">{b.l}</p>
          </div>
        ))}
      </div>
    </div>
    <div className="px-6 py-3">
      <p className="text-[10px] text-grey-text uppercase tracking-widest mb-2">Last payment</p>
      <div className="flex justify-between items-center"><p className="text-xs font-semibold text-navy">EKEDC - Prepaid</p><span className="text-xs text-green-deep font-semibold">₦45,000</span></div>
      <p className="text-[10px] text-grey-text mt-0.5">Yesterday at 3:14 PM</p>
    </div>
  </div>,
  /* 5 - Transaction alerts */
  <div key="v5" className="w-full max-w-sm rounded-2xl bg-navy border border-white/8 overflow-hidden" style={{ boxShadow: "0 16px 48px rgba(3,27,44,0.3)" }}>
    <div className="px-6 py-5 border-b border-white/8">
      <p className="text-xs text-white/40 mb-3">Recent alerts</p>
      <div className="space-y-3">
        {[
          {icon:"↓",c:"#00D285",bg:"rgba(0,210,133,0.12)",t:"₦500,000 received",s:"From GTBank · 2 min ago"},
          {icon:"↑",c:"#EF4444",bg:"rgba(239,68,68,0.1)",t:"₦250,000 sent",s:"Adaeze approved · 1 hr ago"},
          {icon:"⚡",c:"#F7931A",bg:"rgba(247,147,26,0.1)",t:"Bill paid - EKEDC",s:"₦45,000 · Yesterday"},
        ].map(a=>(
          <div key={a.t} className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm shrink-0" style={{background:a.bg,color:a.c}}>{a.icon}</div>
            <div><p className="text-xs font-semibold text-white">{a.t}</p><p className="text-[10px] text-white/35">{a.s}</p></div>
          </div>
        ))}
      </div>
    </div>
    <div className="px-6 py-3">
      <p className="text-[10px] text-white/35">Notifications sent to 3 team members</p>
    </div>
  </div>,
];

function BizCard({
  index, total, bg, children,
}: {
  index: number; total: number; bg: string; children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale   = useTransform(scrollYProgress, [0.5, 1], index < total - 1 ? [1, 0.94] : [1, 1]);
  const opacity = useTransform(scrollYProgress, [0.5, 1], index < total - 1 ? [1, 0.6]  : [1, 1]);

  return (
    <div ref={ref} className="h-screen flex items-center px-4 md:px-8"
      style={{ position: "sticky", top: `${72 + index * 16}px`, zIndex: index + 1 }}>
      <motion.div
        className="w-full rounded-3xl px-8 py-14 lg:px-12"
        style={{ background: bg, scale, opacity, transformOrigin: "top center",
          boxShadow: "0 24px 80px rgba(3,27,44,0.1), 0 0 0 1px rgba(3,27,44,0.06)" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export default function BusinessContent() {
  return (
    <div data-theme="business">

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden pt-16 min-h-screen"
        style={{
          background: `radial-gradient(ellipse 60% 55% at 70% 30%, rgba(0,210,133,0.10), rgba(10,10,10,0) 60%),
            linear-gradient(170deg, #161616 0%, #0a0a0a 100%)`,
        }}
      >
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-16 md:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          >
            <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-bold text-white leading-tight tracking-tight mb-6">
              A wallet built<br />for companies.
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/55 text-lg leading-relaxed mb-8 max-w-md">
              Shared naira and crypto balances for your whole team. Convert, pay bills and move money, all from one company wallet.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              <a
                href="https://app.creohold.com/auth/signup"
                className="inline-flex items-center gap-2 bg-green-brand hover:bg-green-muted text-[#0a0a0a] font-semibold px-6 py-3.5 rounded-full transition-colors text-sm btn-lift"
              >
                Open a business account
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </a>
              <Link href="#book-demo" className="inline-flex items-center gap-2 border border-white/15 hover:border-white/30 text-white/70 hover:text-white font-medium px-6 py-3.5 rounded-full transition-colors text-sm btn-lift">
                Book a demo
              </Link>
            </motion.div>
          </motion.div>

          {/* Unsplash photo + floating stats card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="hidden lg:block overflow-hidden rounded-3xl" style={{ width: 380, height: 420 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/photos/business-hero.jpg"
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,10,10,0.6) 0%, transparent 50%)" }} />
              </div>
              <motion.div
                className="lg:absolute lg:-bottom-8 lg:-left-20 lg:z-10"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.8 }}
              >
                <div className="bg-[#111] border border-white/10 rounded-2xl px-5 py-4 w-72 shadow-2xl">
                  <p className="text-xs text-white/35 mb-0.5">Company wallet</p>
                  <p className="text-2xl font-bold text-white tabular-nums">₦2,840,000</p>
                  <p className="text-xs text-green-brand mt-1">+₦1,500,000 this month</p>
                  <div className="mt-3 pt-3 border-t border-white/8 grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-[10px] text-white/35">BTC</p>
                      <p className="text-sm font-semibold text-white">0.1842</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-white/35">Team</p>
                      <p className="text-sm font-semibold text-white">12 members</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── LIVE FEATURES (stacking cards) ────────────────────────── */}
      <section style={{ background: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-8">
          <p className="text-xs font-semibold text-green-deep uppercase tracking-widest mb-2">Available now</p>
          <h2 className="text-3xl font-bold text-navy tracking-tight">
            What your business can do today.
          </h2>
        </div>
        <div style={{ height: `${LIVE_FEATURES.length * 100}vh` }}>
          {LIVE_FEATURES.map((f, i) => (
            <BizCard key={f.label} index={i} total={LIVE_FEATURES.length} bg={i % 2 === 0 ? "#FFFFFF" : "#F7F9FC"}>
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Text */}
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-green-brand/10 border border-green-brand/20 flex items-center justify-center mb-6 icon-pop">
                    {BIZ_ICONS[i]}
                  </div>
                  <p className="text-xs font-semibold text-green-deep uppercase tracking-widest mb-3">0{i + 1}</p>
                  <h3 className="text-3xl font-bold text-navy tracking-tight mb-4">{f.label}</h3>
                  <p className="text-grey-text text-base leading-relaxed max-w-sm">{f.desc}</p>
                </div>
                {/* Visual */}
                <div className="hidden lg:flex items-center justify-center">
                  {BIZ_VISUALS[i]}
                </div>
              </div>
            </BizCard>
          ))}
        </div>
      </section>

      {/* ── BULK PAYOUTS ───────────────────────────────────────────── */}
      <section className="py-16" style={{ background: "#F7F9FC" }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
              <p className="text-xs font-semibold text-green-deep uppercase tracking-widest">Bulk payouts</p>
              <ComingSoonBadge />
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl font-bold text-navy tracking-tight mb-5">Pay many recipients at once.</motion.h2>
            <motion.p variants={fadeUp} className="text-grey-text leading-relaxed">
              Upload your recipients list, review each row for errors, and submit the whole batch for a single approval. The fee is shown before you commit.
            </motion.p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, ease: EASE }}>
            <PayoutMockup />
          </motion.div>
        </div>
      </section>

      {/* ── APPROVALS + TEAM ───────────────────────────────────────── */}
      <section className="py-16" style={{ background: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
              <p className="text-xs font-semibold text-green-deep uppercase tracking-widest">Team and approvals</p>
              <ComingSoonBadge />
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl font-bold text-navy tracking-tight mb-5">Control who can move money.</motion.h2>
            <motion.p variants={fadeUp} className="text-grey-text leading-relaxed mb-6">
              Assign admin, finance, and viewer roles. Every outgoing payment requires approval from an authorised person before it goes through.
            </motion.p>
            <motion.div variants={fadeUp} className="space-y-3">
              {[
                { label: "Maker-checker flow", desc: "One team member initiates, another approves." },
                { label: "Role-based access",  desc: "Viewers see balances. Finance approves. Admins manage everything." },
                { label: "Full audit trail",   desc: "Every action is logged with a timestamp and actor." },
              ].map(item => (
                <div key={item.label} className="flex gap-3">
                  <div className="mt-1 w-4 h-4 rounded-full bg-green-brand/15 border border-green-brand/25 flex items-center justify-center shrink-0">
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1.5 4l1.5 1.5L6.5 2" stroke="#00D285" strokeWidth="1.2" strokeLinecap="round"/></svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy">{item.label}</p>
                    <p className="text-xs text-grey-text mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7, ease: EASE }} className="flex justify-center lg:justify-end">
            <div className="relative w-full" style={{ maxWidth: 420 }}>
              <div className="relative overflow-hidden rounded-3xl" style={{ height: 480 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/photos/business-approvals.jpg" alt="" aria-hidden="true" className="w-full h-full object-cover object-center" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(3,27,44,0.72) 0%, transparent 50%)" }} />
              </div>
              <div className="absolute bottom-5 left-5 right-5 z-10 bg-white/95 backdrop-blur-sm border border-grey-mid rounded-2xl p-4 shadow-xl">
                <div className="flex justify-between items-center mb-3">
                  <p className="text-sm font-semibold text-navy">Pending approvals</p>
                  <span className="text-xs bg-red-50 text-red-500 border border-red-100 px-2 py-0.5 rounded-full font-medium">2 pending</span>
                </div>
                {[
                  { initials: "AO", color: "#006C44", bg: "rgba(0,210,133,0.12)", name: "Adaeze Okafor",  desc: "Send ₦250,000 to Zenith Bank" },
                  { initials: "CN", color: "#6366F1", bg: "rgba(99,102,241,0.1)", name: "Chukwuemeka N.", desc: "Pay ₦45,000 MTN Airtime" },
                ].map((item, i) => (
                  <div key={item.name} className={`flex items-center gap-3 py-2 ${i === 0 ? "border-b border-grey-mid" : ""}`}>
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0" style={{ background: item.bg, color: item.color }}>{item.initials}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-navy truncate">{item.name}</p>
                      <p className="text-[10px] text-grey-text truncate">{item.desc}</p>
                    </div>
                    <span className="text-[10px] bg-green-brand text-navy font-bold px-2.5 py-1 rounded-lg shrink-0">Approve</span>
                  </div>
                ))}
              </div>
              <div className="absolute top-5 right-5 z-10 bg-navy/90 backdrop-blur-sm border border-white/15 rounded-xl px-3 py-2">
                <p className="text-[9px] font-semibold text-green-brand mb-0.5">Role assigned</p>
                <p className="text-[10px] text-white/65">Finance · can approve up to ₦500k</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── COLLECT PAYMENTS ───────────────────────────────────────── */}
      <section className="py-16" style={{ background: "#F7F9FC" }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7, ease: EASE }} className="flex justify-center">
            <div className="relative w-full" style={{ maxWidth: 420 }}>
              <div className="relative overflow-hidden rounded-3xl" style={{ height: 480 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/photos/business-collect.jpg" alt="" aria-hidden="true" className="w-full h-full object-cover object-center" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(3,27,44,0.72) 0%, transparent 50%)" }} />
              </div>
              <div className="absolute bottom-5 left-5 right-5 z-10 bg-white/95 backdrop-blur-sm border border-grey-mid rounded-2xl p-4 shadow-xl">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-[10px] text-grey-text">Invoice amount</p>
                    <p className="text-xl font-bold text-navy tabular-nums">₦350,000</p>
                    <p className="text-[10px] text-grey-text mt-0.5">Web design project · Soft Themes Ltd</p>
                  </div>
                  <span className="text-xs bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full font-medium shrink-0">Link ready</span>
                </div>
                <div className="bg-grey-light border border-grey-mid rounded-xl px-3 py-2.5 flex justify-between items-center gap-2">
                  <p className="text-xs font-medium text-navy truncate">pay.creohold.com/inv/8f2a1c</p>
                  <span className="bg-navy text-white text-[10px] px-2.5 py-1 rounded-lg font-medium shrink-0">Copy</span>
                </div>
              </div>
              <div className="absolute top-5 left-5 z-10 bg-navy/90 backdrop-blur-sm border border-white/15 rounded-xl px-3 py-2">
                <p className="text-[9px] font-semibold text-green-brand mb-0.5">Payment received</p>
                <p className="text-[10px] text-white/65">₦350,000 · Soft Themes Ltd</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
              <p className="text-xs font-semibold text-green-deep uppercase tracking-widest">Collect payments</p>
              <ComingSoonBadge />
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl font-bold text-navy tracking-tight mb-5">Let customers pay you on the spot.</motion.h2>
            <motion.p variants={fadeUp} className="text-grey-text leading-relaxed mb-6">
              Generate a payment link or crypto deposit address for any invoice. Get notified the moment funds arrive.
            </motion.p>
            <motion.div variants={fadeUp} className="space-y-3">
              {[
                { label: "Payment links",         desc: "Share via WhatsApp, email or QR code." },
                { label: "Crypto deposits",        desc: "Accept BTC, ETH, USDT and USDC directly." },
                { label: "Instant notifications",  desc: "Know the moment a customer pays." },
              ].map(item => (
                <div key={item.label} className="flex gap-3">
                  <div className="mt-1 w-4 h-4 rounded-full bg-green-brand/15 border border-green-brand/25 flex items-center justify-center shrink-0">
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1.5 4l1.5 1.5L6.5 2" stroke="#00D285" strokeWidth="1.2" strokeLinecap="round"/></svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy">{item.label}</p>
                    <p className="text-xs text-grey-text mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── DEVELOPER API ──────────────────────────────────────────── */}
      <section className="py-16" style={{ background: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
              <p className="text-xs font-semibold text-green-deep uppercase tracking-widest">Developer API</p>
              <ComingSoonBadge />
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl font-bold text-navy tracking-tight mb-5">Integrate our wallet into your platform.</motion.h2>
            <motion.p variants={fadeUp} className="text-grey-text leading-relaxed">
              A REST API for rates, payments, deposit addresses and transaction webhooks. Build on top of CreoHold rather than starting from scratch.
            </motion.p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, ease: EASE }}>
            <ApiMockup />
          </motion.div>
        </div>
      </section>

      {/* ── BOOK A DEMO ────────────────────────────────────────────── */}
      <BookADemo />
    </div>
  );
}
