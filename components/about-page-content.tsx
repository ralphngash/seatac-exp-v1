"use client";

import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import Link from "next/link";
import Image from "next/image";

export function AboutPageContent() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* 1. Page Hero */}
        <section className="bg-primary py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-accent font-display font-bold text-sm tracking-widest uppercase">
              OUR STORY
            </span>
            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white tracking-wide mt-4">
              BUILT ON RELIABILITY. RUNNING FOR 45+ YEARS.
            </h1>
            <p className="font-sans text-white/70 text-lg md:text-xl max-w-3xl mx-auto mt-6">
              From a small Seattle operation to one of the Pacific Northwest&apos;s most trusted freight carriers — we&apos;ve been moving cargo since 1979.
            </p>
          </div>
        </section>

        {/* 2. Our Story Section */}
        <section className="bg-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left: Text Content */}
              <div>
                <span className="text-accent font-display font-bold text-sm tracking-widest uppercase">
                  ABOUT US
                </span>
                <h2 className="font-display font-bold text-3xl md:text-4xl text-primary tracking-wide mt-3">
                  Family-Owned. Formally Staffed. Fully Committed.
                </h2>
                <div className="font-sans text-muted-foreground space-y-4 mt-6">
                  <p>
                    Seatac Express was founded in the Seattle-Tacoma area with one goal: move freight reliably, every time. Over 45 years later, that hasn&apos;t changed.
                  </p>
                  <p>
                    What sets us apart isn&apos;t our equipment — though our fleet is second to none. It&apos;s our people. Every driver and dock worker is a formal W-2 employee. We don&apos;t use subcontractors or owner-operators. That means every person handling your freight is trained, vetted, TSA and TWIC certified, and accountable.
                  </p>
                  <p>
                    We operate a 15,000 square foot bonded CFS warehouse right at SeaTac, and our office is open 7am–6pm with dock access 9am–3pm. When you call us, a real person answers.
                  </p>
                </div>
              </div>

              {/* Right: Office Photo */}
              <div className="relative">
                <Image
                  src="/images/office2.jpg"
                  alt="Seatac Express Office"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover rounded-sm shadow-lg"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Stats Row */}
        <section className="bg-accent py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              <div>
                <div className="font-display font-bold text-4xl md:text-5xl text-white tracking-wide">
                  45+
                </div>
                <div className="font-sans text-white/80 text-sm uppercase tracking-wider mt-2">
                  Years in Business
                </div>
              </div>
              <div>
                <div className="font-display font-bold text-4xl md:text-5xl text-white tracking-wide">
                  100%
                </div>
                <div className="font-sans text-white/80 text-sm uppercase tracking-wider mt-2">
                  Formal Employees
                </div>
              </div>
              <div>
                <div className="font-display font-bold text-4xl md:text-5xl text-white tracking-wide">
                  4.9★
                </div>
                <div className="font-sans text-white/80 text-sm uppercase tracking-wider mt-2">
                  Google Rating
                </div>
              </div>
              <div>
                <div className="font-display font-bold text-4xl md:text-5xl text-white tracking-wide">
                  15K sqft
                </div>
                <div className="font-sans text-white/80 text-sm uppercase tracking-wider mt-2">
                  SeaTac Warehouse
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Our Values */}
        <section className="bg-muted py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-accent font-display font-bold text-sm tracking-widest uppercase">
                WHAT WE STAND FOR
              </span>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-primary tracking-wide mt-3">
                The principles that have kept us moving for four decades.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Value 1 */}
              <div className="bg-white p-8 rounded-sm shadow-sm">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="font-display font-bold text-xl text-primary tracking-wide">
                  No Subcontracting
                </h3>
                <p className="font-sans text-muted-foreground mt-3">
                  Every driver wears our name. We hire formally — no gig workers, no owner-operators. Your freight is handled by our people, period.
                </p>
              </div>

              {/* Value 2 */}
              <div className="bg-white p-8 rounded-sm shadow-sm">
                <div className="text-4xl mb-4">🛡️</div>
                <h3 className="font-display font-bold text-xl text-primary tracking-wide">
                  Fully Bonded & Certified
                </h3>
                <p className="font-sans text-muted-foreground mt-3">
                  TSA-certified, TWIC-credentialed, and bonded for customs freight. We meet the strictest port and airport security requirements.
                </p>
              </div>

              {/* Value 3 */}
              <div className="bg-white p-8 rounded-sm shadow-sm">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="font-display font-bold text-xl text-primary tracking-wide">
                  Responsive & Reliable
                </h3>
                <p className="font-sans text-muted-foreground mt-3">
                  Same-day pickups. Real people on the phone. If we commit to a pickup, it gets done. That&apos;s the Seatac Express guarantee.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Certifications Row */}
        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="font-display font-bold text-2xl md:text-3xl text-primary tracking-wide">
                CERTIFICATIONS & CREDENTIALS
              </h2>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {[
                "TSA Certified",
                "TWIC Credentialed",
                "Bonded CFS",
                "Air-Ride Fleet",
                "GPS Tracked",
              ].map((badge) => (
                <div
                  key={badge}
                  className="flex items-center gap-2 border border-border px-5 py-3 rounded-sm"
                >
                  <svg
                    className="w-5 h-5 text-accent flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="font-sans font-medium text-primary text-sm">
                    {badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CTA */}
        <section className="bg-primary py-16 lg:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white tracking-wide">
              QUESTIONS? JUST ASK.
            </h2>
            <p className="font-sans text-white/70 text-lg mt-4">
              We&apos;ve been doing this for 45 years. Whatever your freight needs, we probably have the answer.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <Link
                href="/quote"
                className="bg-accent hover:bg-accent/90 text-white font-display font-bold text-sm tracking-wider px-8 py-3.5 transition-colors w-full sm:w-auto text-center"
              >
                GET A QUOTE
              </Link>
              <a
                href="tel:+12062465420"
                className="border-2 border-white/30 hover:border-white text-white font-display font-bold text-sm tracking-wider px-8 py-3.5 transition-colors w-full sm:w-auto text-center"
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

