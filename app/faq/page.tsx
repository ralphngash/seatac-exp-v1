import type { Metadata } from "next";
import siteMetadata from "@/app/metadata.json";
import { FAQPageContent } from "@/components/faq-page-content";

export const metadata: Metadata = siteMetadata["/faq"];

export default function FAQPage() {
  return <FAQPageContent />;
}
