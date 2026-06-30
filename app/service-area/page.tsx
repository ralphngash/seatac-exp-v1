import type { Metadata } from "next";
import siteMetadata from "@/app/metadata.json";
import { ServiceAreaPageContent } from "@/components/service-area-page-content";

export const metadata: Metadata = siteMetadata["/service-area"];

export default function ServiceAreaPage() {
  return <ServiceAreaPageContent />;
}
