"use client";

import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";

const services = [
  {
    id: "air-ocean",
    icon: "✈️",
    name: "Air & Ocean Pickups",
    description:
      "Direct pickup from SeaTac Airport and Seattle/Tacoma port facilities. We recover your air freight and ocean containers fast, keeping your supply chain moving.",
    features: [
      "SeaTac airport runs",
      "Port of Seattle/Tacoma",
      "Container de-stuffing",
      "Same-day availability",
    ],
  },
  {
    id: "ltl-ftl",
    icon: "🚛",
    name: "LTL & FTL Freight",
    description:
      "Whether you need to move a pallet or a full truckload, we price it right and move it fast across the Pacific Northwest.",
    features: [
      "Less-than-truckload (LTL)",
      "Full truckload (FTL)",
      "Regional distribution",
      "Competitive rates",
    ],
  },
  {
    id: "cross-dock",
    icon: "🔄",
    name: "Cross Docking",
    description:
      "Unload from one carrier and reload onto another at our SeaTac facility — no storage delays, no unnecessary handling costs.",
    features: [
      "Same-day cross-dock",
      "15,000 sq ft facility",
      "TSA-secure dock",
      "Minimal freight handling",
    ],
  },
  {
    id: "same-day",
    icon: "⚡",
    name: "Same-Day Specials",
    description:
      "When freight can't wait, we move it today. Hot shots, emergency pickups, and rush deliveries are our specialty.",
    features: [
      "Hot shot deliveries",
      "Emergency airport runs",
      "Rush freight",
      "Priority routing",
    ],
  },
  {
    id: "dedicated",
    icon: "🎯",
    name: "Dedicated Hauls",
    description:
      "Exclusive use of a vehicle for your load — your freight doesn't share space with anyone else's shipment.",
    features: [
      "Direct point-to-point",
      "No co-loading",
      "White-glove service",
      "Flexible scheduling",
    ],
  },
  {
    id: "oversize",
    icon: "📦",
    name: "Oversize Loads",
    description:
      "Machinery, equipment, and freight that doesn't fit standard trailers. We have the step decks and the experience.",
    features: [
      "Step-deck trailers",
      "Heavy machinery",
      "Wide/tall loads",
      "Specialized planning",
    ],
  },
  {
    id: "fees",
    icon: "💳",
    name: "Covering Fees Due",
    description:
      "We'll cover airline freight charges or port fees on your behalf and invoice you directly — simplifying your freight pickup process.",
    features: [
      "Airline fee coverage",
      "Port charge collection",
      "Simplified invoicing",
      "Bonded carrier",
    ],
  },
  {
    id: "storage",
    icon: "🔒",
    name: "Secure Storage",
    description:
      "Short or long-term warehousing in our heated, TSA-secured 15,000 sq ft facility right at SeaTac.",
    features: [
      "15,000 sq ft warehouse",
      "TSA-secured",
      "24/7 cameras",
      "CFS bonded facility",
    ],
  },
];

const stats = [
  { value: "45+", label: "Years Experience" },
  { value: "4.9", label: "Star Rating" },
  { value: "15K", label: "Sq Ft Facility" },
  { value: "100%", label: "Employees (No Subcontractors)" },
];

export function ServicesPageContent() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* ── Hero Section ── */}
        <section className="bg-primary relative overflow-hidden">
          {/* Diagonal accent lines */}
          <div className="absolute inset-0 pointer-events-none opacity-5">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, hsl(var(--accent)) 0, hsl(var(--accent)) 1px, transparent 0, transparent 50%)",
                backgroundSize: "60px 60px",
              }}
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative z-10">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-8 h-0.5 bg-accent" />
              <span className="text-accent font-display font-bold text-sm tracking-widest uppercase">
                Our Services
              </span>
            </div>
            <h1 className="font-display font-bold text-white text-5xl sm:text-6xl lg:text-7xl tracking-wide mb-6">
              FREIGHT SOLUTIONS
              <br />
              <span className="text-accent">FOR EVERY NEED</span>
            </h1>
            <p className="text-white/70 font-sans text-lg max-w-2xl leading-relaxed mb-8">
              From same-day airport pickups to oversized dedicated hauls — SeaTac
              Express handles it all. We&apos;re your single-source freight partner
              in the Pacific Northwest.
            </p>

            {/* Service feature tags */}
            <div className="flex flex-wrap gap-3">
              {[
                "Air-Ride Equipped",
                "TSA Certified",
                "TWIC Access",
                "Bonded CFS",
                "GPS Tracked",
              ].map((tag) => (
                <div
                  key={tag}
                  className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2"
                >
                  <span className="text-accent text-xs">✦</span>
                  <span className="text-white/80 font-sans text-sm">{tag}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Services Grid ── */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="w-8 h-0.5 bg-accent" />
                <span className="text-accent font-display font-bold text-sm tracking-widest uppercase">
                  What We Do
                </span>
                <span className="w-8 h-0.5 bg-accent" />
              </div>
              <h2 className="font-display font-bold text-primary text-4xl sm:text-5xl tracking-wide">
                COMPREHENSIVE SERVICES
              </h2>
              <p className="text-muted-foreground font-sans text-lg mt-4 max-w-2xl mx-auto">
                From airport pickups to oversized hauls, we have the equipment
                and expertise to handle your freight.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="bg-background border border-border rounded-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden group"
                >
                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <span className="text-4xl group-hover:scale-110 transition-transform duration-300">
                        {service.icon}
                      </span>
                      <div>
                        <h3 className="font-display font-bold text-primary text-xl tracking-wide">
                          {service.name}
                        </h3>
                      </div>
                    </div>
                    <p className="text-muted-foreground font-sans text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <ul className="space-y-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <span className="text-accent mt-0.5 text-sm">›</span>
                          <span className="text-foreground/80 font-sans text-sm">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Stats Strip ── */}
        <section className="bg-accent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-accent-foreground/20">
              {stats.map((stat) => (
                <div key={stat.label} className="py-8 px-4 text-center">
                  <p className="font-display font-bold text-white text-3xl md:text-4xl tracking-wide">
                    {stat.value}
                  </p>
                  <p className="text-white/80 font-sans text-xs mt-1 tracking-wide uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Coverage Section ── */}
        <section className="py-20 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 mb-4">
                  <span className="w-8 h-0.5 bg-accent" />
                  <span className="text-accent font-display font-bold text-sm tracking-widest uppercase">
                    Coverage
                  </span>
                </div>
                <h2 className="font-display font-bold text-primary text-4xl sm:text-5xl tracking-wide mb-6">
                  SERVICE AREA COVERAGE
                </h2>
                <p className="text-muted-foreground font-sans text-lg leading-relaxed mb-6">
                  We serve the extended Seattle-Tacoma metro — from the US/Canadian
                  border down to Olympia, WA. Daily routes across 50+ cities keep
                  your freight moving throughout the Pacific Northwest.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    { label: "50+", desc: "Cities Served" },
                    { label: "Border to Olympia", desc: "Coverage Range" },
                    { label: "Daily Routes", desc: "Regular Service" },
                    { label: "Local Expertise", desc: "45+ Years" },
                  ].map((item) => (
                    <div key={item.label} className="border border-border p-4 bg-background">
                      <p className="font-display font-bold text-primary text-xl tracking-wide">
                        {item.label}
                      </p>
                      <p className="text-muted-foreground font-sans text-sm mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
                <Link
                  href="/service-area"
                  className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white font-display font-bold text-sm tracking-wider px-7 py-3.5 transition-colors"
                >
                  View Service Area
                  <span>→</span>
                </Link>
              </div>

              {/* Visual block */}
              <div className="bg-primary relative overflow-hidden aspect-[4/3] lg:aspect-auto lg:h-full min-h-[400px]">
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                  <p className="font-display font-bold text-accent text-6xl sm:text-7xl tracking-wider">
                    PNW
                  </p>
                  <p className="font-display font-bold text-white text-2xl tracking-widest mt-2">
                    REGIONAL COVERAGE
                  </p>
                  <p className="text-white/60 font-sans text-sm mt-3 max-w-xs">
                    From Bellingham to Olympia — we cover the entire Seattle-Tacoma metro and beyond
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-3 w-full max-w-xs">
                    {["Seattle", "Tacoma", "Bellevue", "Everett"].map(
                      (city) => (
                        <div
                          key={city}
                          className="border border-white/20 text-white/70 font-sans text-xs py-2 text-center"
                        >
                          {city}
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA Section ── */}
        <section className="bg-primary py-20 relative overflow-hidden">
          {/* Diagonal stripes decoration */}
          <div className="absolute inset-0 opacity-5">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(-45deg, hsl(var(--accent)) 0, hsl(var(--accent)) 1px, transparent 0, transparent 50%)",
                backgroundSize: "60px 60px",
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display font-bold text-white text-4xl sm:text-5xl lg:text-6xl tracking-wide mb-4">
              READY TO MOVE YOUR FREIGHT?
            </h2>
            <p className="text-white/70 font-sans text-lg mb-10 max-w-xl mx-auto">
              Get a competitive rate quote today. Serving the Seattle–Tacoma
              region for over 45 years.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/quote"
                className="bg-accent hover:bg-accent/90 text-white font-display font-bold text-base tracking-wider px-8 py-3.5 transition-colors"
              >
                REQUEST A QUOTE
              </Link>
              <a
                href="tel:+12062465420"
                className="border-2 border-white text-white hover:bg-white hover:text-primary font-display font-bold text-base tracking-wider px-8 py-3.5 transition-colors"
              >
                CALL (206) 246-5420
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

