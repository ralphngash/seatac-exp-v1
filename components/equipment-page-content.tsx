"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";

const fleet = [
  {
    id: "straight-trucks",
    name: "Straight Trucks",
    img: "/images/m2_drawing.jpg",
    dims: { length: '286"', width: '98"', height: '97"' },
    cbm: "9 CBM",
    capacity: "~26,000 lbs",
    tag: "Air Freight & Local",
    features: [
      "Ideal for SeaTac airport pickups",
      "Same-day local delivery",
      "Air freight & ocean recovery",
      "Tight access & urban routes",
    ],
    badge: "DAILY FREIGHT",
  },
  {
    id: "28-pup",
    name: "28' Pup Trailer",
    img: "/images/28_closed_van.png",
    dims: { length: '327"', width: '96"', height: '102"' },
    cbm: "12 CBM",
    capacity: "~28,000 lbs",
    tag: "LTL & Cross-Dock",
    features: [
      "Perfect for LTL shipments",
      "Cross-dock operations",
      "Regional distribution",
      "Flexible load configurations",
    ],
    badge: "LTL READY",
  },
  {
    id: "48-van",
    name: "48' Van Trailer",
    img: "/images/48_closed_van.png",
    dims: { length: '566"', width: '96"', height: '102"' },
    cbm: "24 CBM",
    capacity: "~42,000 lbs",
    tag: "Full Truckload",
    features: [
      "Full truckload capacity",
      "Long-haul or regional",
      "Secured dry freight",
      "Ocean container recovery",
    ],
    badge: "FTL",
  },
  {
    id: "53-van",
    name: "53' Van Trailer",
    img: "/images/53_closed_van.png",
    dims: { length: '626"', width: '96"', height: '102"' },
    cbm: "26 CBM",
    capacity: "~44,000 lbs",
    tag: "Max Capacity",
    features: [
      "Largest dry van available",
      "Dedicated hauls",
      "High-volume shippers",
      "Standard pallet optimization",
    ],
    badge: "DEDICATED",
  },
  {
    id: "curtain-van",
    name: "53' Curtain Van",
    img: "/images/curtainside.jpg",
    dims: { length: '626"', width: '96"', height: '102"' },
    cbm: "26 CBM",
    capacity: "~44,000 lbs",
    tag: "Side-Load Access",
    features: [
      "Open from either side",
      "Fork-lift loadable anywhere",
      "Ideal for palletized goods",
      "Faster load/unload times",
    ],
    badge: "FLEXIBLE",
  },
  {
    id: "stepdeck",
    name: "48' Stepdeck",
    img: "/images/step_deck.jpg",
    dims: { length: '576"', width: '96"', height: "Varies" },
    cbm: "Special",
    capacity: "~48,000 lbs",
    tag: "Oversize Loads",
    features: [
      "Upper & lower deck levels",
      "Oversized & tall freight",
      "Heavy machinery & equipment",
      "Specialized load planning",
    ],
    badge: "OVERSIZE",
  },
];

const features = [
  { label: "Air-Ride Suspension", icon: "✦" },
  { label: "TSA & TWIC Certified", icon: "✦" },
  { label: "Bonded Truck & CFS", icon: "✦" },
  { label: "E-Track Cargo Rails", icon: "✦" },
  { label: "GPS Fleet Tracking", icon: "✦" },
  { label: "Regular Maintenance", icon: "✦" },
];

export function EquipmentPageContent() {
  const [lightbox, setLightbox] = useState<{ src: string; name: string } | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLightbox(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="bg-background text-foreground">
      {/* ── Lightbox ── */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-5 text-white/70 hover:text-white text-4xl font-light leading-none"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            ×
          </button>
          <div
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightbox.src}
              alt={lightbox.name}
              className="w-full max-h-[80vh] object-contain"
            />
            <p className="text-center text-white/70 font-display font-bold tracking-widest text-sm mt-4 uppercase">
              {lightbox.name}
            </p>
          </div>
        </div>
      )}

      <Navbar />

      {/* ── Hero ── */}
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
              Our Fleet
            </span>
          </div>
          <h1 className="font-display font-bold text-white text-5xl sm:text-7xl tracking-wide mb-6">
            EQUIPMENT
          </h1>
          <p className="text-white/70 font-sans text-lg max-w-2xl leading-relaxed">
            Air-ride equipped tractors and trailers for every job — from
            next-business-day air freight to oversized dedicated hauls. Every
            unit is maintained, GPS-tracked, and TSA-certified.
          </p>

          {/* Quick features */}
          <div className="flex flex-wrap gap-4 mt-8">
            {features.map((f) => (
              <div
                key={f.label}
                className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2"
              >
                <span className="text-accent text-xs">{f.icon}</span>
                <span className="text-white/80 font-sans text-sm">
                  {f.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Fleet count strip ── */}
      <div className="bg-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-accent-foreground/20">
            {[
              { value: "6", label: "Equipment Types" },
              { value: "45+", label: "Years of Service" },
              { value: "100%", label: "Formal Employees" },
              { value: "15k sqft", label: "Secure Warehouse" },
            ].map((stat) => (
              <div key={stat.label} className="py-5 px-6 text-center">
                <p className="font-display font-bold text-white text-3xl tracking-wide">
                  {stat.value}
                </p>
                <p className="text-white/80 font-sans text-xs mt-0.5 tracking-wide">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Fleet Cards ── */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-8 h-0.5 bg-accent" />
              <span className="text-accent font-display font-bold text-sm tracking-widest uppercase">
                The Fleet
              </span>
              <span className="w-8 h-0.5 bg-accent" />
            </div>
            <h2 className="font-display font-bold text-primary text-4xl sm:text-5xl tracking-wide">
              VEHICLES & TRAILERS
            </h2>
            <p className="text-muted-foreground font-sans text-lg mt-4 max-w-xl mx-auto">
              Every trailer is air-ride equipped — protecting your freight from
              vibration and shock on every mile.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fleet.map((eq) => (
              <div
                key={eq.id}
                className="bg-background border border-border group hover:border-accent/40 hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Image — click to expand, hover to pop-out */}
                <div className="relative">
                  <div
                    className="aspect-[16/9] bg-muted overflow-hidden flex items-center justify-center p-4 cursor-zoom-in"
                    onClick={() => setLightbox({ src: eq.img, name: eq.name })}
                  >
                    <img
                      src={eq.img}
                      alt={eq.name}
                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-125 group-hover:drop-shadow-2xl"
                    />
                  </div>
                  <span className="absolute top-3 right-3 bg-accent text-white font-display font-bold text-xs tracking-widest px-3 py-1">
                    {eq.badge}
                  </span>
                  {/* Magnify hint */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="bg-black/50 rounded-full p-3">
                      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8"/>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                        <line x1="11" y1="8" x2="11" y2="14"/>
                        <line x1="8" y1="11" x2="14" y2="11"/>
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-display font-bold text-primary text-2xl tracking-wide">
                        {eq.name}
                      </h3>
                      <p className="text-accent font-sans text-sm font-semibold mt-0.5">
                        {eq.tag}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-display font-bold text-primary text-lg">
                        {eq.cbm}
                      </p>
                      <p className="text-muted-foreground text-xs font-sans">
                        cubic meters
                      </p>
                    </div>
                  </div>

                  {/* Dimensions table */}
                  <div className="bg-muted border border-border p-3 mb-4">
                    <p className="text-xs font-display font-bold text-muted-foreground tracking-widest uppercase mb-2">
                      Interior Dimensions
                    </p>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div>
                        <p className="font-display font-bold text-primary text-lg">
                          {eq.dims.length}
                        </p>
                        <p className="text-muted-foreground font-sans text-xs">
                          Length
                        </p>
                      </div>
                      <div className="border-x border-border">
                        <p className="font-display font-bold text-primary text-lg">
                          {eq.dims.width}
                        </p>
                        <p className="text-muted-foreground font-sans text-xs">
                          Width
                        </p>
                      </div>
                      <div>
                        <p className="font-display font-bold text-primary text-lg">
                          {eq.dims.height}
                        </p>
                        <p className="text-muted-foreground font-sans text-xs">
                          Height
                        </p>
                      </div>
                    </div>
                    <div className="mt-2 pt-2 border-t border-border text-center">
                      <p className="font-sans text-sm text-muted-foreground">
                        Capacity:{" "}
                        <span className="font-semibold text-foreground">
                          {eq.capacity}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-1.5">
                    {eq.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span className="text-accent mt-0.5 text-sm leading-none">
                          ›
                        </span>
                        <span className="text-foreground/80 font-sans text-sm">
                          {f}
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

      {/* ── Warehouse & Storage ── */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: copy */}
            <div>
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="w-8 h-0.5 bg-accent" />
                <span className="text-accent font-display font-bold text-sm tracking-widest uppercase">
                  Storage
                </span>
              </div>
              <h2 className="font-display font-bold text-primary text-4xl sm:text-5xl tracking-wide mb-6">
                WAREHOUSE &amp; STORAGE
              </h2>
              <p className="text-muted-foreground font-sans text-lg leading-relaxed mb-6">
                Our 15,000 sq ft heated warehouse at our SeaTac facility is TSA
                secure with 24/7 video surveillance. Whether you need overnight
                staging or longer-term freight storage, we&apos;ve got the
                space.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { label: "15,000 sq ft", desc: "Heated facility" },
                  { label: "TSA Secure", desc: "Airport-certified" },
                  { label: "24/7 Cameras", desc: "Full surveillance" },
                  { label: "CFS Bonded", desc: "Ocean freight staging" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="border border-border p-4 bg-muted"
                  >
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
                href="/quote"
                className="inline-block bg-accent hover:bg-accent/90 text-white font-display font-bold text-sm tracking-wider px-7 py-3.5 transition-colors"
              >
                REQUEST STORAGE QUOTE
              </Link>
            </div>

            {/* Right: visual block */}
            <div className="bg-primary relative overflow-hidden aspect-[4/3]">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                <p className="font-display font-bold text-accent text-7xl sm:text-8xl tracking-wider">
                  15K
                </p>
                <p className="font-display font-bold text-white text-2xl tracking-widest mt-2">
                  SQUARE FEET
                </p>
                <p className="text-white/60 font-sans text-sm mt-3 max-w-xs">
                  Heated, TSA-secured, 24/7 monitored warehouse in SeaTac, WA
                </p>
                <div className="mt-6 grid grid-cols-2 gap-3 w-full max-w-xs">
                  {["Short-Term", "Long-Term", "Cross-Dock", "Secure Staging"].map(
                    (t) => (
                      <div
                        key={t}
                        className="border border-white/20 text-white/70 font-sans text-xs py-2 text-center"
                      >
                        {t}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── All Equipment Features ── */}
      <section className="py-16 bg-muted border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-primary text-3xl sm:text-4xl tracking-wide">
              EVERY UNIT, EVERY TIME
            </h2>
            <p className="text-muted-foreground font-sans mt-3 max-w-xl mx-auto">
              Standard on our entire fleet — no exceptions.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { icon: "⚡", title: "Air-Ride", desc: "Protects every load" },
              { icon: "📍", title: "GPS Tracked", desc: "Real-time visibility" },
              { icon: "🔒", title: "TSA Certified", desc: "Airport-compliant" },
              {
                icon: "🛡️",
                title: "TWIC Cards",
                desc: "Secure port access",
              },
              {
                icon: "🔧",
                title: "Maintained",
                desc: "Regular inspection",
              },
              {
                icon: "👷",
                title: "Bonded Drivers",
                desc: "Formal employees only",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-background border border-border p-5 text-center hover:border-accent/40 transition-colors"
              >
                <p className="text-3xl mb-2">{item.icon}</p>
                <p className="font-display font-bold text-primary text-sm tracking-wide">
                  {item.title}
                </p>
                <p className="text-muted-foreground font-sans text-xs mt-1">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-accent py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display font-bold text-white text-4xl sm:text-5xl tracking-wide mb-4">
            READY TO MOVE YOUR FREIGHT?
          </h2>
          <p className="text-white/80 font-sans text-lg mb-8 max-w-2xl mx-auto">
            Tell us what you need and we&apos;ll match you with the right
            equipment. Serving the Seattle–Tacoma region for over 45 years.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quote"
              className="bg-white text-accent hover:bg-white/90 font-display font-bold text-sm tracking-wider px-8 py-4 transition-colors"
            >
              REQUEST A QUOTE
            </Link>
            <a
              href="tel:+12062465420"
              className="border-2 border-white text-white hover:bg-white hover:text-accent font-display font-bold text-sm tracking-wider px-8 py-4 transition-colors"
            >
              CALL (206) 246-5420
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}









