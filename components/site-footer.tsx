import Link from "next/link";

const serviceLinks = [
  { label: "Services Overview", href: "/services" },
  { label: "Air & Ocean Pickups", href: "/services" },
  { label: "LTL & FTL", href: "/services" },
  { label: "Cross Docking", href: "/services" },
  { label: "Same-Day Specials", href: "/services" },
  { label: "Dedicated Hauls", href: "/services" },
  { label: "Oversize Loads", href: "/services" },
  { label: "Secure Storage", href: "/services" },
  { label: "Service Area", href: "/service-area" },
];

const equipmentLinks = [
  { label: "Warehouse", href: "/equipment" },
  { label: "Straight Trucks", href: "/equipment" },
  { label: "28' Pups", href: "/equipment" },
  { label: "48' Trailers", href: "/equipment" },
  { label: "53' Van Trailers", href: "/equipment" },
  { label: "53' Curtain Vans", href: "/equipment" },
  { label: "48' Stepdeck", href: "/equipment" },
];

const companyLinks = [
  { label: "About Us", href: "/about", external: false },
  { label: "Careers", href: "/careers", external: false },
  { label: "FAQ", href: "/faq", external: false },
  { label: "Get a Quote", href: "/quote", external: false },
  { label: "PayCargo", href: "https://www.paycargo.com/", external: true },
];

export function SiteFooter() {
  return (
    <footer className="bg-primary text-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="block mb-4">
              <span className="font-display font-bold text-xl text-white tracking-widest">
                SEATAC EXPRESS
              </span>
              <span className="block text-accent text-xs tracking-wider mt-0.5">
                TRANSPORTATION & DISTRIBUTION
              </span>
            </Link>
            <div className="font-sans text-sm space-y-1.5 mb-4">
              <p>14221 20th Ave S</p>
              <p>Seattle, WA 98168</p>
              <a href="tel:+12062465420" className="block text-accent hover:text-white transition-colors font-semibold">
                (206) 246-5420
              </a>
              <a href="mailto:seatacexpress@seatacexpress.com" className="block hover:text-white transition-colors break-all">
                seatacexpress@seatacexpress.com
              </a>
            </div>
            <div className="text-xs space-y-0.5">
              <p>Office: 7am – 6pm</p>
              <p>Dock: 9am – 3pm</p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-white text-sm tracking-widest uppercase mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {serviceLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="font-sans text-sm hover:text-white hover:pl-1 transition-all"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Equipment */}
          <div>
            <h4 className="font-display font-bold text-white text-sm tracking-widest uppercase mb-4">
              Equipment
            </h4>
            <ul className="space-y-2">
              {equipmentLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="font-sans text-sm hover:text-white hover:pl-1 transition-all"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-bold text-white text-sm tracking-widest uppercase mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              {companyLinks.map((l) =>
                l.external ? (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-sans text-sm hover:text-white hover:pl-1 transition-all"
                    >
                      {l.label} ↗
                    </a>
                  </li>
                ) : (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="font-sans text-sm hover:text-white hover:pl-1 transition-all"
                    >
                      {l.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <span>© {new Date().getFullYear()} Seatac Express — All Rights Reserved</span>
          <span className="text-white/40">Privacy Policy</span>
        </div>
      </div>
    </footer>
  );
}
