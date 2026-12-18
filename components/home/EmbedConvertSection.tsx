"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function ConvertCard() {
  return (
    <div className="bg-navy rounded-2xl p-5 w-full max-w-sm shadow-xl border border-white/8">
      <p className="text-[10px] font-semibold text-white/25 uppercase tracking-widest mb-4">Currency conversion</p>
      <div className="bg-white/5 border border-white/8 rounded-xl p-4 mb-2">
        <div className="flex justify-between items-center mb-2">
          <p className="text-xs text-white/40">From</p>
          <span className="text-xs bg-white/8 text-white/50 px-2.5 py-1 rounded-lg font-medium">NGN</span>
        </div>
        <p className="text-2xl font-bold text-white tabular-nums">₦50,000</p>
      </div>
      <div className="flex justify-center my-2">
        <div className="w-8 h-8 rounded-full bg-green-brand/10 border border-green-brand/20 flex items-center justify-center">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M6 1v10M2.5 7.5L6 11l3.5-3.5M2.5 4.5L6 1l3.5 3.5" stroke="#00D285" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
      <div className="bg-white/5 border border-white/8 rounded-xl p-4 mb-4">
        <div className="flex justify-between items-center mb-2">
          <p className="text-xs text-white/40">To</p>
          <span className="text-xs bg-orange-500/10 text-orange-400 px-2.5 py-1 rounded-lg font-medium">BTC</span>
        </div>
        <p className="text-2xl font-bold text-green-brand tabular-nums">0.00031562</p>
      </div>
      <div className="flex justify-between items-center text-xs mb-4 px-1 gap-x-2">
        <span className="text-white/30">1 BTC = ₦158,432,500</span>
        <span className="text-white/40 bg-white/5 border border-white/8 px-2.5 py-1 rounded-full">Locked 30s</span>
      </div>
      <Link
        href="/convert"
        className="block bg-green-brand text-navy font-semibold py-3 rounded-xl text-sm text-center hover:bg-green-muted transition-colors"
      >
        Try the converter
      </Link>
    </div>
  );
}

export default function EmbedConvertSection() {
  return (
    <section className="py-16 md:py-24 bg-white" aria-label="Currency conversion">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">

        {/* Left: text */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.p
            variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
            className="text-xs font-semibold text-green-deep uppercase tracking-widest mb-4"
          >
            Convert
          </motion.p>
          <motion.h2
            variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
            className="text-3xl sm:text-4xl font-bold text-navy leading-tight tracking-tight mb-6"
          >
            See what your money<br />converts to.
          </motion.h2>
          <motion.p
            variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
            className="text-grey-text leading-relaxed"
          >
            Live indicative rates. The exact rate is locked for 30 seconds when you convert inside your wallet.
          </motion.p>
        </motion.div>

        {/* Right: photo + floating ConvertCard */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative">
            <div className="hidden lg:block overflow-hidden rounded-3xl" style={{ width: 340, height: 440 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/photos/convert-person.jpg"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 rounded-3xl"
                style={{ background: "linear-gradient(to top, rgba(3,27,44,0.5) 0%, transparent 55%)" }}
              />
            </div>
            {/* ConvertCard: floats over photo on desktop, standalone on mobile */}
            <div className="lg:absolute lg:-bottom-6 lg:-left-20 lg:z-10">
              <ConvertCard />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
