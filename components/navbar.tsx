"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Equipment", href: "/equipment" },
  { label: "Documents", href: "/documents" },
  { label: "About Us", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Service Area", href: "/service-area" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-primary sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
            <span className="font-display font-bold text-xl lg:text-2xl text-white tracking-widest group-hover:text-accent transition-colors">
              SEATAC EXPRESS
            </span>
            <span className="text-accent text-xs font-sans tracking-wider mt-0.5">
              TRANSPORTATION & DISTRIBUTION
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/80 hover:text-accent font-sans text-sm font-medium tracking-wide transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-200" />
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+12062465420"
              className="text-accent font-display font-bold text-lg tracking-wide hover:text-white transition-colors"
            >
              (206) 246-5420
            </a>
            <Link
              href="/quote"
              className="bg-accent hover:bg-accent/90 text-white font-display font-bold text-sm tracking-wider px-5 py-2.5 transition-colors"
            >
              GET A QUOTE
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white p-2 focus:outline-none"
            aria-label="Toggle menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={`block h-0.5 bg-white transition-transform duration-200 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`}
              />
              <span
                className={`block h-0.5 bg-white transition-opacity duration-200 ${mobileOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 bg-white transition-transform duration-200 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`}
              />
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/10 pb-4">
            <div className="flex flex-col gap-1 pt-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white/80 hover:text-accent font-sans text-sm font-medium px-2 py-2.5 hover:bg-white/5 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-col gap-2 mt-3 px-2">
                <a
                  href="tel:+12062465420"
                  className="text-accent font-display font-bold text-lg tracking-wide"
                >
                  (206) 246-5420
                </a>
                <Link
                  href="/quote"
                  className="bg-accent text-white font-display font-bold text-sm tracking-wider px-5 py-2.5 text-center"
                  onClick={() => setMobileOpen(false)}
                >
                  GET A QUOTE
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
