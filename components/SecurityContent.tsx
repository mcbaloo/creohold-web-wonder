"use client";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function ShieldIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2L4 6v5c0 5.25 3.5 10.15 8 11.35C16.5 21.15 20 16.25 20 11V6L12 2z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round"/>
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="4" width="18" height="17" rx="1.5" stroke="currentColor" strokeWidth="1.75"/>
      <path d="M9 21V12h6v9" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/>
      <path d="M7 8h1m3 0h1m3 0h1M7 12h1" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/>
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.75"/>
      <path d="M8 11V7a4 4 0 118 0v4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/>
      <circle cx="12" cy="16" r="1.25" fill="currentColor"/>
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="6" y="2" width="12" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.75"/>
      <path d="M10 6h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/>
      <circle cx="12" cy="18" r="1" fill="currentColor"/>
      <path d="M9 10h1m2 0h1m2 0h1" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/>
    </svg>
  );
}

function BellIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 10a6 6 0 1112 0v3l2 3H4l2-3v-3z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round"/>
      <path d="M10 19a2 2 0 004 0" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/>
    </svg>
  );
}

const SEC_ITEMS = [
  {
    Icon: ShieldIcon,
    heading: "Identity verification (KYC)",
    desc: "Every personal account requires a valid government-issued ID and a selfie, checked against local identity requirements. Your wallet is active once verification passes.",
    steps: ["Upload your ID", "Take a selfie", "Automatic check", "Wallet activated"],
  },
  {
    Icon: BuildingIcon,
    heading: "Business verification (KYB)",
    desc: "Business accounts require company registration documents and verification of beneficial ownership. Requirements vary by company type.",
    steps: ["Provide documents", "Ownership check", "Review", "Account activated"],
  },
  {
    Icon: LockIcon,
    heading: "Data encryption",
    desc: "Your data and transactions are encrypted in transit using TLS 1.3 and at rest using AES-256 industry-standard encryption.",
    steps: [],
  },
  {
    Icon: PhoneIcon,
    heading: "Two-factor authentication",
    desc: "Every sign-in can require a one-time code in addition to your password. Enable 2FA in your account settings.",
    steps: [],
  },
  {
    Icon: BellIcon,
    heading: "Transaction alerts",
    desc: "Every funding, withdrawal, transfer and failed transaction sends an in-app and email notification in real time.",
    steps: [],
  },
];

function KYCStepper({ steps }: { steps: string[] }) {
  if (!steps.length) return null;
  return (
    <div className="mt-5">
      <ol className="flex gap-0 relative">
        {steps.map((s, i) => (
          <li key={s} className="flex-1 relative text-center">
            {i < steps.length - 1 && (
              <div className="absolute top-4 left-1/2 w-full h-0.5 bg-grey-mid" aria-hidden="true">
                <div className="h-full w-1/2 bg-green-brand/40" />
              </div>
            )}
            <div className="relative flex flex-col items-center gap-2">
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold z-10
                ${i < 3 ? "border-green-brand bg-green-brand/10 text-green-deep" : "border-grey-mid text-grey-text"}`}>
                {i < 3 ? (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M2 6l3 3 5-5" stroke="#00D285" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ) : i + 1}
              </div>
              <span className="text-[10px] text-grey-text leading-tight max-w-[60px]">{s}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

const STATS = [
  { value: "TLS 1.3", label: "In-transit encryption" },
  { value: "AES-256", label: "At-rest encryption" },
  { value: "2FA", label: "On every login" },
  { value: "Real-time", label: "Transaction alerts" },
];

export default function SecurityContent() {
  return (
    <>
      {/* Hero - split layout */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          >
            <motion.p
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
              className="text-xs font-semibold text-green-deep uppercase tracking-widest mb-4"
            >
              Security
            </motion.p>
            <motion.h1
              variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
              className="text-4xl sm:text-5xl font-bold text-navy leading-tight tracking-tight mb-6"
            >
              Built to hold<br />your money.
            </motion.h1>
            <motion.p
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
              className="text-grey-text text-lg leading-relaxed mb-10 max-w-lg"
            >
              Your wallet requires identity verification before it is active. Every transaction on your account is encrypted and monitored around the clock.
            </motion.p>

            {/* Stats row */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-5"
            >
              {STATS.map(s => (
                <div key={s.value} className="border border-grey-mid rounded-xl p-4 bg-grey-light">
                  <p className="text-lg font-bold text-navy leading-none mb-1">{s.value}</p>
                  <p className="text-xs text-grey-text">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="overflow-hidden rounded-3xl" style={{ height: 480 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/photos/security-person.jpg"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 rounded-3xl"
                style={{ background: "linear-gradient(to top, rgba(3,27,44,0.45) 0%, transparent 50%)" }}
              />
            </div>
            {/* Floating badge */}
            <div
              className="absolute bottom-6 left-6 bg-white rounded-2xl px-4 py-3"
              style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}
            >
              <div className="flex items-center gap-2 mb-0.5">
                <div className="w-2 h-2 rounded-full bg-green-brand" />
                <p className="text-xs font-semibold text-navy">Identity verified</p>
              </div>
              <p className="text-xs text-grey-text">ID verified · wallet active</p>
            </div>
            {/* Top badge */}
            <div
              className="absolute top-6 right-6 bg-white rounded-2xl px-4 py-3"
              style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}
            >
              <p className="text-xs font-semibold text-navy">256-bit encryption</p>
              <p className="text-xs text-grey-text">Your data is safe</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Security items grid */}
      <section className="py-16 md:py-20" style={{ background: "var(--color-cream)" }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <ScrollReveal>
            <h2 className="text-2xl font-bold text-navy mb-2">How we keep you safe</h2>
            <p className="text-grey-text mb-10">Every layer of CreoHold is designed with your security in mind.</p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SEC_ITEMS.map((item, i) => (
              <ScrollReveal key={item.heading} delay={i * 0.08}>
                <div
                  className="bg-white border border-grey-mid rounded-2xl p-6 h-full card-lift"
                  style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}
                >
                  <div className="w-12 h-12 rounded-xl bg-green-brand/10 text-green-deep flex items-center justify-center mb-4 icon-pop">
                    <item.Icon />
                  </div>
                  <h3 className="text-base font-semibold text-navy mb-2">{item.heading}</h3>
                  <p className="text-sm text-grey-text leading-relaxed">{item.desc}</p>
                  <KYCStepper steps={item.steps} />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trust band */}
      <section className="bg-[#031B2C] py-12">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 text-center">
          <p className="text-xs font-semibold text-green-brand uppercase tracking-widest mb-6">Built on proven standards</p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            {["TLS 1.3 in transit", "AES-256 at rest", "KYC on every account", "Biometric authentication", "Real-time monitoring"].map(item => (
              <div key={item} className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <circle cx="8" cy="8" r="7" stroke="#00D285" strokeWidth="1.5"/>
                  <path d="M5 8l2 2 4-4" stroke="#00D285" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="text-sm text-white/70">{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-8 text-xs text-white/30">
            Operated under [REGULATOR NAME] licence no. [LICENCE NUMBER]
          </p>
        </div>
      </section>
    </>
  );
}
