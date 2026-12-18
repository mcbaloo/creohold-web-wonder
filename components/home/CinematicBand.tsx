export default function CinematicBand() {
  return (
    <div className="bg-white px-4 md:px-8 py-4">
    <section
      className="relative overflow-hidden rounded-3xl"
      style={{ height: 500 }}
      aria-label="Move money without limits"
    >
      {/* Background photo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/photos/cinematic-band.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to right, rgba(3,27,44,0.92) 0%, rgba(3,27,44,0.65) 60%, rgba(3,27,44,0.3) 100%)" }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-5 lg:px-8 flex items-center">
        <div className="max-w-xl">
          <p className="text-xs font-semibold text-green-brand uppercase tracking-widest mb-4">Built for movement</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight tracking-tight mb-6">
            Move money<br />without limits.
          </h2>
          <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-md">
            From your naira balance to any crypto, in seconds. No extra apps, no hidden steps.
          </p>
          <a
            href="https://app.creohold.com/auth/signup"
            className="inline-flex items-center gap-2 border border-white/30 hover:border-white/60 text-white font-semibold px-6 py-3.5 rounded-xl transition-colors text-sm"
          >
            Open your wallet
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
    </div>
  );
}
