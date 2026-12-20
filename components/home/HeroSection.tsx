"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const TXS = [
  { label: "Bank deposit",       time: "Today",      amount: "+₦50,000",     pos: true  },
  { label: "Electricity, EKEDC", time: "Yesterday",  amount: "−₦12,000",     pos: false },
  { label: "BTC received",       time: "2 days ago", amount: "+0.00124 BTC",  pos: true  },
];

function WalletCard() {
  return (
    <div
      className="bg-navy border border-white/10 rounded-2xl overflow-hidden w-72 max-w-full"
      style={{ boxShadow: "0 20px 60px rgba(3,27,44,0.35)" }}
    >
      <div className="px-5 py-4 border-b border-white/8">
        <p className="text-xs text-white/40 mb-0.5">My wallet</p>
        <p className="text-2xl font-bold text-white tabular-nums">₦125,000.00</p>
        <p className="text-xs text-green-brand mt-1">+₦50,000 this week</p>
      </div>
      <div className="grid grid-cols-2 gap-2 px-5 py-3 border-b border-white/8">
        <div className="bg-green-brand/10 border border-green-brand/25 text-green-brand text-xs font-semibold py-2.5 rounded-xl text-center">Add money</div>
        <div className="bg-white/5 border border-white/10 text-white/55 text-xs font-semibold py-2.5 rounded-xl text-center">Withdraw</div>
      </div>
      <div className="px-5 py-3 space-y-3">
        {TXS.map(tx => (
          <div key={tx.label} className="flex justify-between items-center">
            <div>
              <p className="text-xs font-medium text-white">{tx.label}</p>
              <p className="text-[10px] text-white/35">{tx.time}</p>
            </div>
            <span className={`text-xs font-semibold tabular-nums ${tx.pos ? "text-green-brand" : "text-white/40"}`}>
              {tx.amount}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const STATS = [
  { value: "5",   label: "Currencies" },
  { value: "0%",  label: "Hidden fees" },
  { value: "30s", label: "Rate lock" },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  // Tracks scroll progress while the hero section is in view
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Each layer moves at a different rate - creates depth
  const photoY    = useTransform(scrollYProgress, [0, 1], [0, -100]); // photo lags behind
  const textY     = useTransform(scrollYProgress, [0, 1], [0,  -55]); // text lifts gently
  const cardY     = useTransform(scrollYProgress, [0, 1], [0,   50]); // card falls away slowly
  const badgeY    = useTransform(scrollYProgress, [0, 1], [0,  -80]); // badge rises fastest

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden pt-16 min-h-screen flex items-center bg-white"
      aria-label="Introduction"
    >
      {/* Subtle green radial - top right */}
      <div
        className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,210,133,0.05) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-16 md:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: text - scroll transform wrapper + entry animation wrapper */}
          <motion.div style={{ y: textY }}>
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            >
              <motion.div
                variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
                className="inline-flex items-center gap-2 text-xs font-semibold text-green-deep bg-green-brand/8 border border-green-brand/20 px-3 py-1.5 rounded-full mb-6"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green-brand shrink-0" aria-hidden="true" />
                Available in select markets
              </motion.div>

              <motion.h1
                variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
                className="text-5xl sm:text-6xl lg:text-7xl font-bold text-navy leading-[1.02] tracking-tight mb-6"
              >
                Hold value,<br />
                <span className="text-green-brand">move freely.</span>
              </motion.h1>

              <motion.p
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
                className="text-lg text-grey-text max-w-md mb-8 leading-relaxed"
              >
                Hold local currency and crypto in one wallet. Send, convert and pay bills without switching apps.
              </motion.p>

              <motion.div
                variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
                className="flex flex-wrap gap-4 mb-10"
              >
                <a
                  href="https://app.creohold.com/auth/signup"
                  className="inline-flex items-center gap-2 bg-green-brand hover:bg-green-muted text-navy font-semibold px-6 py-3.5 rounded-full transition-colors text-sm btn-lift"
                >
                  Open your wallet
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
                <a
                  href="https://app.creohold.com/auth/signin"
                  className="inline-flex items-center gap-2 border border-grey-mid hover:border-navy/40 text-navy font-medium px-6 py-3.5 rounded-full transition-colors text-sm btn-lift"
                >
                  Sign in
                </a>
              </motion.div>

              <motion.div
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.5, ease: EASE } } }}
                className="flex items-center gap-6 pt-8 border-t border-grey-mid"
              >
                {STATS.map((s, i) => (
                  <div key={s.label} className="flex items-center gap-6">
                    <div>
                      <p className="text-2xl font-bold text-navy tabular-nums">{s.value}</p>
                      <p className="text-xs text-grey-text mt-0.5">{s.label}</p>
                    </div>
                    {i < STATS.length - 1 && (
                      <div className="w-px h-10 bg-grey-mid" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right: photo + floating cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">

              {/* Photo container - overflow hidden clips the parallax movement */}
              <div
                className="hidden lg:block relative overflow-hidden rounded-3xl"
                style={{ width: 340, height: 440 }}
              >
                {/* Inner div is taller so parallax shift doesn't reveal white space */}
                <motion.div
                  className="absolute inset-x-0 -top-8 -bottom-8"
                  style={{ y: photoY }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/photos/hero-person.jpg"
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover object-center"
                  />
                </motion.div>
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(3,27,44,0.65) 0%, transparent 55%)" }}
                />
              </div>

              {/* Wallet card - scroll: drifts down. Entry: fades up */}
              <motion.div
                className="lg:absolute lg:-bottom-8 lg:-left-20 lg:z-10"
                style={{ y: cardY }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.8 }}
                >
                  <WalletCard />
                </motion.div>
              </motion.div>

              {/* BTC badge - scroll: rises fastest. Entry: drops in */}
              <motion.div
                className="absolute -top-4 -right-6 z-20 hidden lg:block"
                style={{ y: badgeY }}
              >
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE, delay: 1.0 }}
                >
                  <div className="bg-navy border border-green-brand/25 rounded-xl px-3 py-2 shadow-xl">
                    <p className="text-[9px] font-semibold text-green-brand mb-0.5">BTC received</p>
                    <p className="text-[10px] text-white/60">+0.00124 BTC</p>
                  </div>
                </motion.div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-b from-transparent to-[#F7F9FC] pointer-events-none" aria-hidden="true" />
    </section>
  );
}
