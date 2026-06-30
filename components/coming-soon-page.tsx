import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";

interface ComingSoonPageProps {
  title: string;
  description?: string;
}

export function ComingSoonPage({ title, description }: ComingSoonPageProps) {
  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100vh-10rem)] flex items-center justify-center bg-muted">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-8 h-0.5 bg-accent" />
            <span className="text-accent font-display font-bold text-sm tracking-widest uppercase">
              Coming Soon
            </span>
            <span className="w-8 h-0.5 bg-accent" />
          </div>
          <h1 className="font-display font-bold text-primary text-5xl sm:text-6xl lg:text-7xl tracking-wide mb-4">
            {title}
          </h1>
          <p className="text-muted-foreground font-sans text-lg mb-8">
            {description || "We're building this page. Check back soon or contact us directly for information."}
          </p>

          {/* Contact info */}
          <div className="bg-background border border-border p-6 mb-8 text-left inline-block w-full max-w-sm mx-auto">
            <p className="font-display font-bold text-primary text-sm tracking-widest mb-3">CONTACT US DIRECTLY</p>
            <div className="space-y-2 font-sans text-sm">
              <a href="tel:+12062465420" className="flex items-center gap-2 text-accent hover:text-primary transition-colors font-semibold">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.61 4.88 2 2 0 0 1 3.58 2.72h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10.5a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                (206) 246-5420
              </a>
              <a href="mailto:seatacexpress@seatacexpress.com" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeLinecap="round" strokeLinejoin="round" />
                  <polyline points="22,6 12,13 2,6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                seatacexpress@seatacexpress.com
              </a>
            </div>
          </div>

          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-primary text-white hover:bg-secondary font-display font-bold text-sm tracking-wider px-7 py-3 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
              BACK TO HOME
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
