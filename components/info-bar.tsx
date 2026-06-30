import Link from "next/link";

const items = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 text-accent">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
      </svg>
    ),
    title: "4.9 Stars",
    sub: "Google Reviews — Excellent Rating",
    href: null,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7 text-accent">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="10" r="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "14221 20th Ave S, Seattle WA 98168",
    sub: "Office: 7am–6pm  |  Dock: 9am–3pm",
    href: "https://maps.google.com/?q=14221+20th+Ave+S+Seattle+WA+98168",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7 text-accent">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="22,6 12,13 2,6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "seatacexpress@seatacexpress.com",
    sub: "Order Status & Inquiries",
    href: "mailto:seatacexpress@seatacexpress.com",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7 text-accent">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.61 4.88 2 2 0 0 1 3.58 2.72h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10.5a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "(206) 246-5420",
    sub: "Call for a Quote",
    href: "tel:+12062465420",
  },
];

export function InfoBar() {
  return (
    <div className="bg-primary border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {items.map((item, i) => {
            const inner = (
              <div className="flex items-start gap-4 py-5 px-2 group">
                <div className="flex-shrink-0 mt-0.5">{item.icon}</div>
                <div>
                  <div className="text-white font-sans font-semibold text-sm leading-snug">
                    {item.title}
                  </div>
                  <div className="text-white/50 font-sans text-xs mt-0.5">
                    {item.sub}
                  </div>
                </div>
              </div>
            );

            if (item.href) {
              return (
                <a
                  key={i}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="hover:bg-white/5 transition-colors"
                >
                  {inner}
                </a>
              );
            }
            return <div key={i}>{inner}</div>;
          })}
        </div>
      </div>
    </div>
  );
}
