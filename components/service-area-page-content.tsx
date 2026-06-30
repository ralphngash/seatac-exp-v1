"use client";

import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";

const dailyCities = [
  "Algona", "Arlington", "Auburn", "Ballard", "Bellevue", "Bonney Lake",
  "Bothell", "Bow", "Brier", "Buckley", "Burien", "Carnation", "Covington",
  "Des Moines", "Dupont", "Duvall", "Edmonds", "Enumclaw", "Everett",
  "Fall City", "Federal Way", "Fife", "Frederickson", "Graham", "Issaquah",
  "JB Lewis-McChord", "Kenmore", "Kent", "Kirkland", "Lake Stevens", "Lakewood",
  "Lynnwood", "Maple Valley", "Marysville", "Medina", "Mercer Island",
  "Mill Creek", "Milton", "Monroe", "Mount Lake Terrace", "Mukilteo",
  "Newcastle", "Normandy Park", "North Bend", "Pacific", "Parkland",
  "Preston", "Puyallup", "Redmond", "Renton", "Sammamish", "Seattle",
  "Snohomish", "Snoqualmie", "Spanaway", "Steilacoom", "Sumner",
  "Tacoma", "Tukwila", "University Place", "Woodinville",
];

const tueThuCities = [
  "Anacortes", "Bellingham", "Blaine", "Burlington", "Everson",
  "Ferndale", "Lynden", "Mount Vernon", "Sedro Woolley", "Stanwood", "Sumas",
];

const fridayCities = [
  "Gig Harbor", "Lacey", "Olympia", "Tumwater",
];

export function ServiceAreaPageContent() {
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
                Coverage
              </span>
            </div>
            <h1 className="font-display font-bold text-white text-5xl sm:text-7xl tracking-wide mb-6">
              SERVICE AREA
            </h1>
            <p className="text-white/70 font-sans text-lg max-w-2xl leading-relaxed">
              Routes across 75+ cities — from the US/Canadian border down to Olympia, WA.
            </p>
          </div>
        </section>

        {/* ── Map Section ── */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Left: Map */}
              <div className="relative">
                <div className="aspect-[4/3] relative bg-muted border border-border overflow-hidden">
                  <Image
                    src="/images/sa_map.jpg"
                    alt="Seatac Express delivery coverage area"
                    fill
                    className="object-contain"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <p className="text-muted-foreground font-sans text-sm mt-3 text-center">
                  Seatac Express delivery coverage area
                </p>
              </div>

              {/* Right: Content */}
              <div>
                <div className="inline-flex items-center gap-2 mb-4">
                  <span className="w-8 h-0.5 bg-accent" />
                  <span className="text-accent font-display font-bold text-sm tracking-widest uppercase">
                    Our Coverage Zone
                  </span>
                </div>
                <h2 className="font-display font-bold text-primary text-4xl sm:text-5xl tracking-wide mb-6">
                  Pacific Northwest Freight Delivery
                </h2>
                <p className="text-muted-foreground font-sans text-lg leading-relaxed mb-8">
                  We run scheduled daily delivery routes throughout the greater Seattle-Tacoma metro, covering over 50 cities from Bellingham in the north to Olympia in the south. Our drivers know these roads.
                </p>

                {/* Schedule Callouts */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3 bg-muted border border-border p-4">
                    <span className="text-accent text-lg">✅</span>
                    <div>
                      <p className="font-display font-bold text-primary text-sm tracking-wide uppercase">
                        Daily Routes (Mon–Fri)
                      </p>
                      <p className="text-muted-foreground font-sans text-sm">
                        Seattle Metro, Eastside, South Sound
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-muted border border-border p-4">
                    <span className="text-accent text-lg">📅</span>
                    <div>
                      <p className="font-display font-bold text-primary text-sm tracking-wide uppercase">
                        Tue & Thu Only
                      </p>
                      <p className="text-muted-foreground font-sans text-sm">
                        North Sound cities (Bellingham, Anacortes, etc.)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-muted border border-border p-4">
                    <span className="text-accent text-lg">📅</span>
                    <div>
                      <p className="font-display font-bold text-primary text-sm tracking-wide uppercase">
                        Fridays Only
                      </p>
                      <p className="text-muted-foreground font-sans text-sm">
                        South Sound cities (Gig Harbor, Olympia, Tumwater)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Full City List ── */}
        <section className="py-20 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="w-8 h-0.5 bg-accent" />
                <span className="text-accent font-display font-bold text-sm tracking-widest uppercase">
                  Served Cities
                </span>
                <span className="w-8 h-0.5 bg-accent" />
              </div>
              <h2 className="font-display font-bold text-primary text-4xl sm:text-5xl tracking-wide mb-4">
                Find Your City
              </h2>
              <p className="text-muted-foreground font-sans text-lg max-w-2xl mx-auto">
                All cities are served Monday–Friday unless otherwise noted.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Standard Daily Routes */}
              <div className="bg-background border border-border p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-accent">✅</span>
                  <h3 className="font-display font-bold text-primary text-lg tracking-wide uppercase">
                    Standard Daily Routes
                  </h3>
                </div>
                <p className="text-muted-foreground font-sans text-sm mb-4">
                  Mon–Fri service to all listed cities
                </p>
                <div className="flex flex-wrap gap-2">
                  {dailyCities.map((city) => (
                    <span
                      key={city}
                      className="font-sans text-sm px-3 py-1 rounded-full border border-border bg-muted"
                    >
                      {city}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tuesday & Thursday Only */}
              <div className="bg-background border border-border p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-accent">📅</span>
                  <h3 className="font-display font-bold text-primary text-lg tracking-wide uppercase">
                    Tuesday & Thursday Only
                  </h3>
                </div>
                <p className="text-muted-foreground font-sans text-sm mb-4">
                  North Sound region service
                </p>
                <div className="flex flex-wrap gap-2">
                  {tueThuCities.map((city) => (
                    <span
                      key={city}
                      className="font-sans text-sm px-3 py-1 rounded-full border border-accent/30 bg-accent/5 text-accent"
                    >
                      {city}
                    </span>
                  ))}
                </div>
              </div>

              {/* Friday Only */}
              <div className="bg-background border border-border p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-accent">📅</span>
                  <h3 className="font-display font-bold text-primary text-lg tracking-wide uppercase">
                    Friday Only
                  </h3>
                </div>
                <p className="text-muted-foreground font-sans text-sm mb-4">
                  South Sound region service
                </p>
                <div className="flex flex-wrap gap-2">
                  {fridayCities.map((city) => (
                    <span
                      key={city}
                      className="font-sans text-sm px-3 py-1 rounded-full border border-accent/30 bg-accent/5 text-accent"
                    >
                      {city}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Note */}
            <div className="mt-8 text-center">
              <p className="text-muted-foreground font-sans text-sm">
                Don&apos;t see your city? Call us — we may be able to accommodate with a dedicated haul.
              </p>
            </div>
          </div>
        </section>

        {/* ── Out of Area CTA ── */}
        <section className="py-20 bg-primary relative overflow-hidden">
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

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="font-display font-bold text-white text-4xl sm:text-5xl tracking-wide mb-6">
              DON&apos;T SEE YOUR CITY?
            </h2>
            <p className="text-white/70 font-sans text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
              Our standard routes cover most of Western Washington. For deliveries outside our normal coverage area, call us — we may be able to accommodate with a dedicated haul.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:+12062465420"
                className="inline-block bg-accent hover:bg-accent/90 text-white font-display font-bold text-sm tracking-wider px-7 py-3.5 transition-colors"
              >
                CALL (206) 246-5420
              </a>
              <Link
                href="/quote"
                className="inline-block border border-white/30 hover:border-white text-white font-display font-bold text-sm tracking-wider px-7 py-3.5 transition-colors"
              >
                REQUEST A QUOTE
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

