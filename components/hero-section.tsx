"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

const slides = [
  {
    img: "/images/slide1.jpg",
    headline: "SAFE AND SECURE FREIGHT",
    sub: "Your cargo is always protected — our guard is always up",
    badge: "TRUSTED FOR 45+ YEARS",
  },
  {
    img: "/images/slide2.jpg",
    headline: "RELIABLE SERVICES",
    sub: "Consistent, on-time delivery that makes your job easier",
    badge: "NEXT-BUSINESS-DAY DELIVERY",
  },
  {
    img: "/images/slide3.jpg",
    headline: "DAILY AIR & OCEAN PICKUPS",
    sub: "TSA & TWIC approved — serving SeaTac Airport daily",
    badge: "BONDED TRUCKER & CFS",
  },
  {
    img: "/images/slide4.jpg",
    headline: "COMPETITIVE RATES",
    sub: "Honest pricing with no subcontracting — our promise to you",
    badge: "SEATTLE–TACOMA REGION",
  },
];

export function HeroSection() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  const prev = () => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 5500);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <div className="relative w-full h-[calc(100vh-4rem)] lg:h-[calc(100vh-5rem)] min-h-[600px] overflow-hidden">
      {/* Background image */}
      <div
        key={current}
        className="absolute inset-0 bg-cover bg-center hero-slide-active"
        style={{ backgroundImage: `url(${slide.img})` }}
      />
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/25" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="w-8 h-0.5 bg-accent" />
              <span className="text-accent font-display font-bold text-sm tracking-widest uppercase">
                {slide.badge}
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display font-bold text-white text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-none tracking-wide mb-4">
              {slide.headline}
            </h1>

            {/* Subtext */}
            <p className="text-white/80 font-sans text-lg sm:text-xl mb-8 max-w-lg">
              {slide.sub}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/quote"
                className="bg-accent hover:bg-accent/90 text-white font-display font-bold text-base tracking-wider px-7 py-3.5 transition-colors text-center"
              >
                REQUEST A QUOTE
              </Link>
              <a
                href="tel:+12062465420"
                className="border-2 border-white text-white hover:bg-white hover:text-primary font-display font-bold text-base tracking-wider px-7 py-3.5 transition-colors text-center"
              >
                CALL (206) 246-5420
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center bg-black/30 hover:bg-accent text-white transition-colors"
        aria-label="Previous slide"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center bg-black/30 hover:bg-accent text-white transition-colors"
        aria-label="Next slide"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-300 ${i === current ? "w-8 h-2 bg-accent" : "w-2 h-2 bg-white/50 hover:bg-white"}`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

