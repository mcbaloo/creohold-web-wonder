const TESTIMONIALS = [
  {
    photo: "/photos/security-person.jpg",
    name: "Adaeze O.",
    location: "Lagos",
    quote: "I convert between naira and crypto in seconds. The rate is locked before I confirm, so there are no surprises.",
  },
  {
    photo: "/photos/testimonial-2.jpg",
    name: "Chukwuemeka N.",
    location: "Abuja",
    quote: "We use the business wallet for payroll. Eight people paid in one batch. It used to take me a whole afternoon.",
  },
  {
    photo: "/photos/testimonial-3.jpg",
    name: "Folake A.",
    location: "Port Harcourt",
    quote: "Electricity, airtime, data, all from one place. I stopped downloading separate apps for each provider.",
  },
];

export default function TestimonialBand() {
  return (
    <section
      className="py-16 md:py-20 bg-white"
      aria-label="What people say"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold text-green-deep uppercase tracking-widest mb-3">People using CreoHold</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy tracking-tight">In their own words.</h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {TESTIMONIALS.map(t => (
            <div
              key={t.name}
              className="bg-white border-[0.2] border-grey-mid rounded-2xl p-6 flex flex-col gap-4 card-lift"
              style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}
            >
              {/* Quote mark */}
              <svg width="24" height="18" viewBox="0 0 24 18" fill="none" aria-hidden="true">
                <path d="M0 18V10.8C0 7.2 1.2 4.2 3.6 1.8L5.4 3.6C4.2 4.6 3.4 5.8 3 7.2H6V18H0ZM13 18V10.8C13 7.2 14.2 4.2 16.6 1.8L18.4 3.6C17.2 4.6 16.4 5.8 16 7.2H19V18H13Z" fill="#00D285" fillOpacity="0.3"/>
              </svg>
              <p className="text-grey-text leading-relaxed text-sm flex-1">
                {t.quote}
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-grey-mid">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={t.photo}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover shrink-0 border border-grey-mid"
                />
                <div>
                  <p className="text-sm font-semibold text-navy">{t.name}</p>
                  <p className="text-xs text-grey-text">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
