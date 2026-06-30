import type { Metadata } from "next";
import siteMetadata from "@/app/metadata.json";
import { EquipmentPageContent } from "@/components/equipment-page-content";

export const metadata: Metadata = siteMetadata["/equipment"];

export default function EquipmentPage() {
  return <EquipmentPageContent />;
}
