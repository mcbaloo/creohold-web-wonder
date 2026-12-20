"use client";
import { motion } from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function CTABand() {
  return (
    <section
      className="relative overflow-hidden py-16 md:py-24"
      aria-label="Get started"
      style={{ background: "#0A0A0A" }}
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
        style={{ background: "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(0,210,133,0.08), transparent)" }} />
      <motion.div
        className="relative max-w-7xl mx-auto px-5 lg:px-8 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.h2
          variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6"
        >
          Hold value,<br />
          <span className="text-green-brand">move freely.</span>
        </motion.h2>
        <motion.p
          variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
          className="text-white/50 max-w-sm mx-auto mb-10 leading-relaxed"
        >
          Personal and business accounts. Available in select markets.
        </motion.p>
        <motion.div
          variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <a
            href="https://app.creohold.com/auth/signup"
            className="inline-flex items-center gap-2 bg-green-brand hover:bg-green-muted text-navy font-semibold px-8 py-4 rounded-full transition-colors text-sm btn-lift"
          >
            Open your wallet
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a
            href="https://app.creohold.com/auth/signup"
            className="inline-flex items-center gap-2 border border-white/15 hover:border-white/30 text-white/70 hover:text-white font-medium px-8 py-4 rounded-full transition-colors text-sm btn-lift"
          >
            Open a business account
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
