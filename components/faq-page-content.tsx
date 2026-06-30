"use client";

import { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";

const faqData = [
  {
    category: "General",
    items: [
      {
        question: "What time do you run pickups?",
        answer:
          "Our scheduled airport pickup runs are Monday through Friday. For same-day or special pickups, call us at (206) 246-5420 — we'll work out the details.",
      },
      {
        question: "What area do you service?",
        answer:
          "We serve the extended Seattle-Tacoma metro area — from the US/Canadian border in the north to Olympia, WA in the south. Check our Service Area page for a full list of cities and schedules.",
      },
      {
        question: "Do you offer same-day delivery?",
        answer:
          "Yes. Same-day and rush deliveries are available depending on your location and cargo type. Call us first thing in the morning to arrange a same-day run. Additional charges may apply.",
      },
      {
        question: "Can you handle dangerous goods?",
        answer:
          "We do not transport dangerous goods, hazardous materials, or HAZMAT freight. For these shipments, please contact a certified hazmat carrier.",
      },
    ],
  },
  {
    category: "Credentials & Compliance",
    items: [
      {
        question: "What is a bonded trucker?",
        answer:
          "A bonded trucker is licensed and authorized by US Customs & Border Protection to transport bonded (in-transit) freight between bonded facilities without paying import duties at each stop. Seatac Express is a fully licensed bonded carrier.",
      },
      {
        question: "What is a bonded warehouse?",
        answer:
          "A bonded warehouse is a secure facility authorized by US Customs to store imported goods before duties are paid. Our 15,000 sq ft SeaTac facility is a bonded CFS (Container Freight Station), allowing us to devan, stage, and distribute ocean freight legally and securely.",
      },
      {
        question: "Do you handle refrigerated goods?",
        answer:
          "No — our fleet is not refrigerated. We specialize in dry freight. For temperature-controlled shipments, you'll need a reefer carrier.",
      },
      {
        question: "What is drayage?",
        answer:
          "Drayage is the short-distance transport of shipping containers — usually from a port or rail yard to a nearby warehouse or distribution center. Seatac Express performs regular drayage runs from the Port of Seattle and Port of Tacoma.",
      },
    ],
  },
  {
    category: "Rates & Process",
    items: [
      {
        question: "How do I get a rate quote?",
        answer:
          "Fill out our online quote form or call us at (206) 246-5420. We'll need pickup/delivery locations, freight description, approximate weight, and any special requirements.",
      },
      {
        question: "Do you use subcontractors?",
        answer:
          "Never. Every driver and dock worker at Seatac Express is a formal W-2 employee — TSA and TWIC certified. We do not use owner-operators or gig drivers.",
      },
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept check, ACH/EFT, and PayCargo for freight billing. Contact our office at (206) 246-5420 for billing questions.",
      },
      {
        question: "What are your operating hours?",
        answer:
          "Our office is open 7am – 6pm, Monday through Friday. Dock hours are 9am – 3pm. For after-hours pickups, call ahead and we'll make arrangements.",
      },
    ],
  },
];

function AccordionItem({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <div className="border-b border-border last:border-b-0">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between py-5 text-left group cursor-pointer"
        aria-expanded={isOpen}
      >
        <span className="font-display font-bold text-primary text-lg tracking-wide pr-4 group-hover:text-accent transition-colors">
          {question}
        </span>
        <span
          className={`flex-shrink-0 w-8 h-8 flex items-center justify-center border border-border bg-muted font-display font-bold text-primary transition-all duration-200 ${
            isOpen ? "bg-accent border-accent text-white rotate-0" : ""
          }`}
        >
          {isOpen ? "−" : "+"}
        </span>
      </button>
      {isOpen && (
        <div className="pb-5">
          <p className="font-sans text-muted-foreground leading-relaxed">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}

export function FAQPageContent() {
  const [openItem, setOpenItem] = useState<string | null>(null);

  const handleClick = (key: string) => {
    setOpenItem(openItem === key ? null : key);
  };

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
                Support
              </span>
            </div>
            <h1 className="font-display font-bold text-white text-5xl sm:text-7xl tracking-wide mb-6">
              FREQUENTLY ASKED QUESTIONS
            </h1>
            <p className="text-white/70 font-sans text-lg max-w-2xl leading-relaxed">
              Everything you need to know about shipping with Seatac Express.
            </p>
          </div>
        </section>

        {/* ── FAQ Accordion ── */}
        <section className="py-20 bg-background">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            {faqData.map((section) => (
              <div key={section.category} className="mb-12 last:mb-0">
                <h2 className="font-display font-bold text-accent text-sm tracking-widest uppercase mb-6">
                  {section.category}
                </h2>
                <div className="bg-background border border-border">
                  {section.items.map((item, index) => {
                    const key = `${section.category}-${index}`;
                    return (
                      <AccordionItem
                        key={key}
                        question={item.question}
                        answer={item.answer}
                        isOpen={openItem === key}
                        onClick={() => handleClick(key)}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Still have questions? ── */}
        <section className="py-20 bg-muted">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-8 h-0.5 bg-accent" />
              <span className="text-accent font-display font-bold text-sm tracking-widest uppercase">
                Contact Us
              </span>
              <span className="w-8 h-0.5 bg-accent" />
            </div>
            <h2 className="font-display font-bold text-primary text-4xl sm:text-5xl tracking-wide mb-6">
              CAN&apos;T FIND WHAT YOU&apos;RE LOOKING FOR?
            </h2>
            <p className="text-muted-foreground font-sans text-lg leading-relaxed mb-8 max-w-xl mx-auto">
              Call us directly — we&apos;ve been in the business 45 years and can
              answer anything freight-related.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
              <a
                href="tel:+12062465420"
                className="inline-block bg-accent hover:bg-accent/90 text-white font-display font-bold text-2xl tracking-wider px-8 py-4 transition-colors"
              >
                (206) 246-5420
              </a>
            </div>

            <a
              href="mailto:seatacexpress@seatacexpress.com"
              className="inline-block text-muted-foreground hover:text-accent font-sans text-sm transition-colors mb-8"
            >
              seatacexpress@seatacexpress.com
            </a>

            <div className="pt-6 border-t border-border">
              <p className="text-muted-foreground font-sans text-sm mb-4">
                Or request a quote online:
              </p>
              <Link
                href="/quote"
                className="inline-block bg-primary hover:bg-primary/90 text-white font-display font-bold text-sm tracking-wider px-7 py-3.5 transition-colors"
              >
                REQUEST A QUOTE →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
