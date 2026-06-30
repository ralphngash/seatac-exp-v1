import type { Metadata } from "next";
import siteMetadata from "@/app/metadata.json";
import QuotePageContent from "@/components/quote-page-content";

export const metadata: Metadata = siteMetadata["/quote"];

export default function QuotePage() {
  return <QuotePageContent />;
}
