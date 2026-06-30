"use client";

import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";

const benefits = [
  {
    icon: "💼",
    title: "W-2 Employment",
    description:
      "Full formal employment. No 1099, no gig work. Taxes handled, benefits eligible.",
  },
  {
    icon: "🚛",
    title: "Modern Fleet",
    description:
      "Air-ride, GPS-tracked, TSA-certified equipment. You'll always know what you're hauling and where it's going.",
  },
  {
    icon: "📍",
    title: "Local Routes",
    description:
      "Based out of SeaTac — most runs keep you in the Pacific Northwest. Home most nights.",
  },
  {
    icon: "🤝",
    title: "Established Company",
    description:
      "45+ years in business. Stable clients, steady work, and a management team that's been here for decades.",
  },
];

const cdlRequirements = [
  "Valid Class A or B CDL",
  "Clean driving record",
  "TWIC card (or willing to obtain)",
  "TSA clearance eligible",
  "Experience with dock work preferred",
];

const nonCdlRequirements = [
  "Valid WA state driver's license",
  "Able to lift 50+ lbs",
  "Reliable and punctual",
  "Willing to obtain TWIC card",
  "Forklift experience a plus",
];

export function CareersPageContent() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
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
                Join the Team
              </span>
            </div>
            <h1 className="font-display font-bold text-white text-5xl sm:text-7xl tracking-wide mb-6">
              DRIVE WITH SEATAC EXPRESS
            </h1>
            <p className="text-white/70 font-sans text-lg max-w-2xl leading-relaxed">
              We hire formal W-2 employees — not gig drivers or owner-operators.
              Real benefits, real stability, real work.
            </p>
          </div>
        </section>

        {/* ── Why Work Here ── */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="w-8 h-0.5 bg-accent" />
                <span className="text-accent font-display font-bold text-sm tracking-widest uppercase">
                  Why Seatac Express
                </span>
                <span className="w-8 h-0.5 bg-accent" />
              </div>
              <h2 className="font-display font-bold text-primary text-4xl sm:text-5xl tracking-wide mb-6">
                More than a job. A career in freight.
              </h2>
              <p className="text-muted-foreground font-sans text-lg max-w-3xl mx-auto leading-relaxed">
                For over 45 years, Seatac Express has been a trusted employer in
                the Seattle-Tacoma region. We believe in treating our people
                right — which is why every employee is hired formally, paid
                properly, and supported throughout their career.
              </p>
            </div>

            {/* Benefit Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="bg-muted border border-border p-6 hover:border-accent/40 transition-colors"
                >
                  <div className="text-3xl mb-4">{benefit.icon}</div>
                  <h3 className="font-display font-bold text-primary text-xl tracking-wide mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground font-sans text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Open Positions ── */}
        <section className="py-20 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="w-8 h-0.5 bg-accent" />
                <span className="text-accent font-display font-bold text-sm tracking-widest uppercase">
                  Open Positions
                </span>
                <span className="w-8 h-0.5 bg-accent" />
              </div>
              <h2 className="font-display font-bold text-primary text-4xl sm:text-5xl tracking-wide">
                We&apos;re Hiring
              </h2>
            </div>

            {/* Job Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {/* CDL Driver Card */}
              <div className="bg-background border border-border overflow-hidden">
                <div className="p-6">
                  <span className="inline-block bg-accent text-white font-display font-bold text-xs tracking-widest px-3 py-1 mb-4">
                    CDL REQUIRED
                  </span>
                  <h3 className="font-display font-bold text-primary text-2xl tracking-wide mb-3">
                    CDL Driver
                  </h3>
                  <p className="text-muted-foreground font-sans text-sm leading-relaxed mb-6">
                    Full-time route driver handling airport pickups, port runs,
                    LTL deliveries, and dedicated hauls across the
                    Seattle-Tacoma region.
                  </p>

                  <div className="bg-muted p-4 mb-6">
                    <p className="font-display font-bold text-primary text-xs tracking-widest uppercase mb-3">
                      Requirements
                    </p>
                    <ul className="space-y-2">
                      {cdlRequirements.map((req) => (
                        <li key={req} className="flex items-start gap-2">
                          <span className="text-accent mt-0.5 text-sm leading-none">
                            ›
                          </span>
                          <span className="text-foreground/80 font-sans text-sm">
                            {req}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="mailto:seatacexpress@seatacexpress.com?subject=CDL Driver Application"
                    className="inline-block w-full text-center bg-accent hover:bg-accent/90 text-white font-display font-bold text-sm tracking-wider px-6 py-3 transition-colors"
                  >
                    APPLY NOW
                  </a>
                </div>
              </div>

              {/* Non-CDL Driver Card */}
              <div className="bg-background border border-border overflow-hidden">
                <div className="p-6">
                  <span className="inline-block bg-secondary text-secondary-foreground font-display font-bold text-xs tracking-widest px-3 py-1 mb-4">
                    NO CDL NEEDED
                  </span>
                  <h3 className="font-display font-bold text-primary text-2xl tracking-wide mb-3">
                    Non-CDL Driver &amp; Dock Staff
                  </h3>
                  <p className="text-muted-foreground font-sans text-sm leading-relaxed mb-6">
                    Support roles including straight truck driving, dock
                    operations, freight sorting, and warehouse operations at our
                    SeaTac facility.
                  </p>

                  <div className="bg-muted p-4 mb-6">
                    <p className="font-display font-bold text-primary text-xs tracking-widest uppercase mb-3">
                      Requirements
                    </p>
                    <ul className="space-y-2">
                      {nonCdlRequirements.map((req) => (
                        <li key={req} className="flex items-start gap-2">
                          <span className="text-accent mt-0.5 text-sm leading-none">
                            ›
                          </span>
                          <span className="text-foreground/80 font-sans text-sm">
                            {req}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="mailto:seatacexpress@seatacexpress.com?subject=Non-CDL Driver Application"
                    className="inline-block w-full text-center bg-accent hover:bg-accent/90 text-white font-display font-bold text-sm tracking-wider px-6 py-3 transition-colors"
                  >
                    APPLY NOW
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Equal Opportunity Statement ── */}
        <section className="py-12 bg-primary">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-white/70 font-sans text-sm leading-relaxed">
              Seatac Express is an equal opportunity employer. We maintain a
              drug-free workplace and conduct pre-employment drug screening. All
              qualified applicants will receive consideration for employment
              without regard to race, color, religion, sex, national origin,
              disability, or veteran status.
            </p>
          </div>
        </section>

        {/* ── How to Apply ── */}
        <section className="py-20 bg-background">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-8 h-0.5 bg-accent" />
              <span className="text-accent font-display font-bold text-sm tracking-widest uppercase">
                How to Apply
              </span>
              <span className="w-8 h-0.5 bg-accent" />
            </div>
            <h2 className="font-display font-bold text-primary text-4xl sm:text-5xl tracking-wide mb-6">
              Get in touch and let&apos;s talk.
            </h2>
            <p className="text-muted-foreground font-sans text-lg leading-relaxed mb-8">
              Send your resume and a brief note about your experience to our
              hiring team. We review applications and typically respond within a
              few business days.
            </p>

            <div className="space-y-4 mb-6">
              <a
                href="mailto:seatacexpress@seatacexpress.com"
                className="inline-block text-accent hover:text-accent/80 font-display font-bold text-2xl sm:text-3xl tracking-wide transition-colors"
              >
                seatacexpress@seatacexpress.com
              </a>
              <p className="text-muted-foreground font-sans">or call</p>
              <a
                href="tel:+12062465420"
                className="inline-block text-primary hover:text-accent font-display font-bold text-xl tracking-wide transition-colors"
              >
                (206) 246-5420
              </a>
            </div>

            <a
              href="https://assets.macaly-user-data.dev/d7ba0ljkv8ob6kgledfvyhtm/g15256icldrmfh86gkuevnuf/DchhXpCzzvM70TECX2rwf.pdf"
              download="Employment_Verification_SeatacExpress.pdf"
              className="inline-flex items-center gap-2 border border-accent text-accent hover:bg-accent hover:text-white font-display font-bold text-sm tracking-wider px-6 py-3 transition-colors"
            >
              ↓ DOWNLOAD EMPLOYMENT APPLICATION
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
