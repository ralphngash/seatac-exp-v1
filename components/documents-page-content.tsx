"use client";

import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";

function IconShipping() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
      <line x1="10" y1="9" x2="8" y2="9"/>
    </svg>
  );
}

function IconCredit() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
      <line x1="1" y1="10" x2="23" y2="10"/>
    </svg>
  );
}

function IconLegal() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  );
}

function IconEmployment() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  );
}

const documents = [
  {
    Icon: IconShipping,
    category: "Shipping",
    title: "Bill of Lading Form",
    description:
      "Standard bill of lading for documenting freight shipments. Required for all Seatac Express pickups.",
    fileName: "bill of Lading for.pdf",
    href: "/docs/bill of Lading for.pdf",
  },
  {
    Icon: IconCredit,
    category: "Billing",
    title: "Credit Application",
    description:
      "Apply for a credit account with Seatac Express. Complete and return to set up net billing terms.",
    fileName: "credit application form.pdf",
    href: "/docs/credit application form.pdf",
  },
  {
    Icon: IconLegal,
    category: "Legal",
    title: "Cargo Liability Limits",
    description:
      "Our standard cargo liability terms and limits. Review before shipping high-value freight.",
    fileName: "liability_limits.pdf",
    href: "/docs/liability_limits.pdf",
  },
  {
    Icon: IconEmployment,
    category: "Employment",
    title: "Employment Verification Form",
    description:
      "Apply to join the Seatac Express team. Print, complete, and email or drop off at our SeaTac facility.",
    fileName: "emloyment form.pdf",
    href: "/docs/emloyment form.pdf",
  },
];

export function DocumentsPageContent() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* ── Hero ── */}
        <section className="bg-primary relative overflow-hidden">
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
                Forms & Downloads
              </span>
            </div>
            <h1 className="font-display font-bold text-white text-5xl sm:text-7xl tracking-wide mb-6">
              DOCUMENTS
            </h1>
            <p className="text-white/70 font-sans text-lg max-w-2xl leading-relaxed">
              Download, print, and return any of the forms below. Questions?
              Call us at{" "}
              <a
                href="tel:+12062465420"
                className="text-accent hover:text-white transition-colors font-semibold"
              >
                (206) 246-5420
              </a>{" "}
              or email{" "}
              <a
                href="mailto:seatacexpress@seatacexpress.com"
                className="text-accent hover:text-white transition-colors font-semibold"
              >
                seatacexpress@seatacexpress.com
              </a>
              .
            </p>
          </div>
        </section>

        {/* ── Document Cards ── */}
        <section className="py-20 bg-background">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {documents.map((doc) => (
                <div
                  key={doc.title}
                  className="bg-muted border border-border hover:border-accent/50 transition-colors group flex flex-col"
                >
                  {/* Card header */}
                  <div className="p-6 flex-1">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="mt-0.5 shrink-0">
                        <doc.Icon />
                      </div>
                      <div>
                        <span className="inline-block bg-accent/10 text-accent font-display font-bold text-xs tracking-widest px-2 py-0.5 mb-2 uppercase">
                          {doc.category}
                        </span>
                        <h2 className="font-display font-bold text-primary text-xl tracking-wide">
                          {doc.title}
                        </h2>
                      </div>
                    </div>
                    <p className="text-muted-foreground font-sans text-sm leading-relaxed">
                      {doc.description}
                    </p>
                  </div>

                  {/* Card footer */}
                  <div className="border-t border-border p-4 flex gap-3">
                    <a
                      href={doc.href}
                      download={doc.fileName}
                      className="flex-1 text-center bg-accent hover:bg-accent/90 text-white font-display font-bold text-sm tracking-wider px-4 py-2.5 transition-colors"
                    >
                      ↓ DOWNLOAD
                    </a>
                    <a
                      href={doc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center border border-primary text-primary hover:bg-primary hover:text-white font-display font-bold text-sm tracking-wider px-4 py-2.5 transition-colors"
                    >
                      VIEW PDF ↗
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Need Help ── */}
        <section className="py-16 bg-primary">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display font-bold text-white text-3xl sm:text-4xl tracking-wide mb-4">
              NEED A DIFFERENT FORM?
            </h2>
            <p className="text-white/70 font-sans text-lg leading-relaxed mb-8">
              If you need a document that isn&apos;t listed here, give us a call
              or send us an email and we&apos;ll get it to you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:seatacexpress@seatacexpress.com"
                className="bg-accent hover:bg-accent/90 text-white font-display font-bold text-sm tracking-wider px-8 py-3.5 transition-colors"
              >
                EMAIL US
              </a>
              <a
                href="tel:+12062465420"
                className="border border-white text-white hover:bg-white hover:text-primary font-display font-bold text-sm tracking-wider px-8 py-3.5 transition-colors"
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



