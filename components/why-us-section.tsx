const stats = [
  { value: "45+", label: "Years in Business" },
  { value: "100%", label: "Formal Employees — No Subcontracting" },
  { value: "4.9★", label: "Google Rating" },
  { value: "TSA & TWIC", label: "Approved Bonded Trucker" },
];

const advantages = [
  "Next-business-day delivery across the service area",
  "100% uniformed, formal employees — no subcontracting",
  "TSA & TWIC certified for airport freight",
  "Bonded trucker & bonded CFS warehouse",
  "Air-ride equipped tractors and trailers",
  "24/7 secure warehouse with video surveillance",
];

export function WhyUsSection() {
  return (
    <section className="bg-primary py-20 relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 40px, rgba(255,255,255,0.3) 40px, rgba(255,255,255,0.3) 41px)"
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-8 h-0.5 bg-accent" />
            <span className="text-accent font-display font-bold text-sm tracking-widest uppercase">
              Our Difference
            </span>
            <span className="w-8 h-0.5 bg-accent" />
          </div>
          <h2 className="font-display font-bold text-white text-4xl sm:text-5xl lg:text-6xl tracking-wide">
            WHY CHOOSE SEATAC EXPRESS
          </h2>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="border border-accent/30 p-6 text-center bg-white/5"
            >
              <div className="font-display font-bold text-accent text-4xl sm:text-5xl tracking-wide mb-1">
                {stat.value}
              </div>
              <div className="text-white/70 font-sans text-xs sm:text-sm leading-snug">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="font-display font-bold text-white text-2xl sm:text-3xl tracking-wide mb-4">
              WE SUCCEED WHEN YOU SUCCEED
            </h3>
            <p className="text-white/70 font-sans text-base leading-relaxed mb-4">
              Our commitment to you is backed by integrity and reliability. We offer superior quality
              assurance in a rapidly changing global transportation industry — upholding a core position
              that your success drives ours.
            </p>
            <p className="text-white/70 font-sans text-base leading-relaxed">
              We do not subcontract. 100% of our workers are formal employees, allowing us to provide
              quality service with friendly, uniformed drivers — all sharing the goal of contributing
              to your success.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-2">
            {advantages.map((adv, i) => (
              <div key={i} className="flex items-start gap-3 py-2 border-b border-white/10 last:border-0">
                <svg className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span className="text-white/80 font-sans text-sm">{adv}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
