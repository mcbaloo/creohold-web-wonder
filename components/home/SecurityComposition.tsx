"use client";
import Link from "next/link";
import { motion } from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

export default function SecurityComposition() {
  return (
    <section
      className="py-16 md:py-24"
      aria-label="Security"
      style={{ background: "#F7F9FC" }}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative"
          >
            {/* Photo */}
            <div className="overflow-hidden rounded-3xl" style={{ aspectRatio: "4/5", maxHeight: 540 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/photos/security-person.jpg"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 rounded-3xl"
                style={{ background: "linear-gradient(to top, rgba(247,249,252,0.3) 0%, transparent 55%)" }} />
            </div>

            {/* Floating: identity verified */}
            <div className="absolute top-6 -right-3 lg:-right-6 bg-white border border-grey-mid rounded-xl px-3.5 py-2.5 shadow-lg z-10">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-green-brand/10 flex items-center justify-center shrink-0">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                    <path d="M2 5l2.5 2.5 3.5-4" stroke="#00D285" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-navy leading-none mb-0.5">Identity verified</p>
                  <p className="text-[9px] text-grey-text">NIN · wallet active</p>
                </div>
              </div>
            </div>

            {/* Floating: transaction alert */}
            <div className="absolute bottom-10 -left-3 lg:-left-6 bg-white border border-grey-mid rounded-xl px-3.5 py-2.5 shadow-lg z-10">
              <p className="text-[9px] font-semibold text-green-deep mb-1 uppercase tracking-wide">Alert sent</p>
              <p className="text-[10px] text-navy font-medium">+₦50,000 received</p>
              <p className="text-[9px] text-grey-text mt-0.5">Just now · in-app and email</p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          >
            <motion.p variants={fadeUp} className="text-xs font-semibold text-green-deep uppercase tracking-widest mb-4">Security</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-navy leading-tight tracking-tight mb-6">
              Built with your<br />money in mind.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-grey-text leading-relaxed mb-6">
              Identity verification before your wallet activates. Every transaction is encrypted end-to-end. Two-factor authentication at every sign-in. Real-time alerts the moment anything moves.
            </motion.p>
            <motion.p variants={fadeUp} className="text-xs text-grey-text/60 mb-6">
              Operated under [REGULATOR NAME] licence no. [LICENCE NUMBER]
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link href="/security"
                className="inline-flex items-center gap-2 border border-grey-mid hover:border-navy/40 text-navy text-sm font-medium px-5 py-3 rounded-xl transition-colors">
                Read more about security
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
