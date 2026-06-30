import Link from "next/link";

export function QuoteCta() {
  return (
    <section className="bg-accent py-16 relative overflow-hidden">
      {/* Diagonal stripes decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: "repeating-linear-gradient(-45deg, transparent, transparent 20px, rgba(0,0,0,0.3) 20px, rgba(0,0,0,0.3) 22px)"
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display font-bold text-white text-4xl sm:text-5xl lg:text-6xl tracking-wide mb-4">
          READY TO SHIP?
        </h2>
        <p className="text-white/85 font-sans text-lg mb-8 max-w-xl mx-auto">
          Get a competitive rate quote today. Serving the Seattle–Tacoma region for over 45 years.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/quote"
            className="bg-white text-accent hover:bg-white/90 font-display font-bold text-base tracking-wider px-8 py-3.5 transition-colors"
          >
            REQUEST A QUOTE
          </Link>
          <a
            href="tel:+12062465420"
            className="border-2 border-white text-white hover:bg-white hover:text-accent font-display font-bold text-base tracking-wider px-8 py-3.5 transition-colors"
          >
            CALL (206) 246-5420
          </a>
        </div>
      </div>
    </section>
  );
}
