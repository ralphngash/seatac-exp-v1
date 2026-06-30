"use client";

import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { InfoBar } from "@/components/info-bar";
import { ServicesSection } from "@/components/services-section";
import { WhyUsSection } from "@/components/why-us-section";
import { EquipmentPreview } from "@/components/equipment-preview";
import { QuoteCta } from "@/components/quote-cta";
import { SiteFooter } from "@/components/site-footer";

export default function HomePageContent() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <InfoBar />
      <ServicesSection />
      <WhyUsSection />
      <EquipmentPreview />
      <QuoteCta />
      <SiteFooter />
    </>
  );
}
