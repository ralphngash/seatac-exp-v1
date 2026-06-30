import "./globals.css";
import type { Metadata } from "next";
import { Barlow_Condensed, DM_Sans } from "next/font/google";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Seatac Express | Transportation & Distribution Solutions",
  description:
    "Seatac Express offers freight transportation, air/ocean recovery, LTL/FTL, cross docking, and warehousing in the Seattle-Tacoma area. 45+ years of reliable service. Call (206) 246-5420.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${barlowCondensed.variable} ${dmSans.variable} font-sans antialiased`}
        suppressHydrationWarning={true}
      >
        {children}
      </body>
    </html>
  );
}
