import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import FleetSection from "@/components/FleetSection";
import FaqSection from "@/components/FaqSection";

export const metadata: Metadata = {
  title: "Our Vehicles & Rental Rates",
  description:
    "Compare AC and Non-AC per-kilometre rental rates for Swift Dzire, Ertiga, Innova, Bolero, WagonR, and 17/20/25-Seater Tempo Travellers at Patra Tour & Travel.",
};

export default function VehiclesPage() {
  return (
    <>
      <PageBanner
        badge="Our Fleet"
        title="Vehicles & Per-Km Rental Rates"
        description="Explore our clean AC and Non-AC cars, SUVs, MPVs, and 17 / 20 / 25-Seater Tempo Travellers with transparent per-kilometre rates."
        breadcrumb="Vehicles & Rates"
      />
      <FleetSection showTable />
      <FaqSection />
    </>
  );
}
