import type { Metadata } from "next";
import siteMetadata from "@/app/metadata.json";
import { CareersPageContent } from "@/components/careers-page-content";

export const metadata: Metadata = siteMetadata["/careers"];

export default function CareersPage() {
  return <CareersPageContent />;
}
