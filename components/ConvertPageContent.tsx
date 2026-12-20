"use client";
import { motion } from "framer-motion";
import ConvertCalculator from "@/components/widgets/ConvertCalculator";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const FEATURES = [
  {
    heading: "Live rates",
    desc: "Rates are fetched in real time from the market. What you see is what the market is trading at.",
  },
  {
    heading: "30-second lock",
    desc: "When you open your wallet to convert, the rate is locked for 30 seconds so you can confirm without the number moving.",
  },
  {
    heading: "Low, transparent fees",
    desc: "Fees are shown before you confirm. No hidden charges or surprise deductions after the fact.",
  },
  {
    heading: "Five assets",
    desc: "Convert between naira, Bitcoin, Ethereum, USDT and USDC in any direction.",
  },
];

export default function ConvertPageContent() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="max-w-xl mb-12"
          >
            <motion.p
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
              className="text-xs font-semibold text-green-deep uppercase tracking-widest mb-4"
            >
              Convert
            </motion.p>
            <motion.h1
              variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
              className="text-4xl sm:text-5xl font-bold text-navy leading-tight tracking-tight mb-5"
            >
              See what your<br />money converts to.
            </motion.h1>
            <motion.p
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
              className="text-grey-text text-lg leading-relaxed"
            >
              Live indicative rates. The exact rate is locked for 30 seconds when you convert inside your wallet.
            </motion.p>
          </motion.div>

          {/* Calculator + features */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Calculator */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
            >
              <ConvertCalculator className="w-full max-w-sm" />
            </motion.div>

            {/* Feature list */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
              className="space-y-6 pt-2"
            >
              {FEATURES.map((f, i) => (
                <motion.div
                  key={f.heading}
                  variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE, delay: i * 0.08 } } }}
                  className="flex gap-4"
                >
                  <div className="w-8 h-8 rounded-lg bg-green-brand/10 text-green-deep flex items-center justify-center shrink-0 mt-0.5">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M2.5 7l3 3 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy mb-1">{f.heading}</p>
                    <p className="text-sm text-grey-text leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-[#031B2C] py-14">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Ready to convert for real?</h2>
          <p className="text-white/50 mb-8">Open a wallet to get the actual locked rate and complete your conversion.</p>
          <a
            href="https://app.creohold.com/auth/signup"
            className="inline-flex items-center gap-2 bg-green-brand hover:bg-green-muted text-navy font-semibold px-6 py-3 rounded-full text-sm transition-colors btn-lift"
          >
            Open your wallet
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M3 7h8m-3-3 3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </section>
    </>
  );
}
