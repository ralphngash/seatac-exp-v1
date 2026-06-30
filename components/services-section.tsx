import Link from "next/link";

const services = [
  {
    icon: "✈️",
    title: "Air & Ocean Recovery",
    desc: "TSA & TWIC approved bonded trucker. Daily freight service to/from SeaTac Airport (SEA) and Ocean CFS warehouses. Additional air pickup on Saturdays.",
  },
  {
    icon: "🚛",
    title: "LTL & Full Truckload",
    desc: "24', 48' and 53' vans to handle your smallest and largest cargo. Clean, well-maintained trailers providing the highest level of freight protection.",
  },
  {
    icon: "🔄",
    title: "Cross Docking",
    desc: "Incoming or outgoing freight? We'll pick up and hold it, or receive and stage it for your next move — seamless freight transfer.",
  },
  {
    icon: "💰",
    title: "Covering Fees Due",
    desc: "Caught off-guard by unexpected airport or dock fees? We'll get them paid and your freight released — no more hunting for a courier.",
  },
  {
    icon: "⚡",
    title: "Same-Day Specials",
    desc: "Delivering faster than your competitor can increase your sales and gain loyal customers. We'll make it happen when capacity allows.",
  },
  {
    icon: "🏗️",
    title: "Dedicated Hauls",
    desc: "Exclusive use of our equipment for your scheduled routes. Predictable, reliable service tailored to your operational needs.",
  },
  {
    icon: "📦",
    title: "Oversize Loads",
    desc: "Special equipment including step-deck trailers for freight that won't fit standard configurations. We handle what others can't.",
  },
  {
    icon: "🏭",
    title: "Secure Storage",
    desc: "15,000 sq ft heated warehouse. TSA secure with 24/7 full video surveillance. Professional staff provide great care to every piece of freight.",
  },
];

export function ServicesSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-8 h-0.5 bg-accent" />
            <span className="text-accent font-display font-bold text-sm tracking-widest uppercase">
              What We Do
            </span>
            <span className="w-8 h-0.5 bg-accent" />
          </div>
          <h2 className="font-display font-bold text-primary text-4xl sm:text-5xl lg:text-6xl tracking-wide">
            OUR SERVICES
          </h2>
          <p className="text-muted-foreground font-sans text-lg mt-4 max-w-2xl mx-auto">
            Comprehensive transportation and logistics solutions for the Seattle–Tacoma region.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc, i) => (
            <div
              key={i}
              className="bg-background border border-border p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-200 group"
            >
              <div className="text-3xl mb-4">{svc.icon}</div>
              <h3 className="font-display font-bold text-primary text-xl tracking-wide mb-2 group-hover:text-accent transition-colors">
                {svc.title}
              </h3>
              <p className="text-muted-foreground font-sans text-sm leading-relaxed">
                {svc.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white font-display font-bold text-sm tracking-wider px-7 py-3 transition-colors"
          >
            VIEW ALL SERVICES
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
