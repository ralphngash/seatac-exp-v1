import type { Metadata } from "next";
import siteMetadata from "@/app/metadata.json";
import { DocumentsPageContent } from "@/components/documents-page-content";

export const metadata: Metadata = siteMetadata["/documents"];

export default function DocumentsPage() {
  return <DocumentsPageContent />;
}
