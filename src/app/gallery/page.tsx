import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import GallerySection from "@/components/GallerySection";

export const metadata: Metadata = {
  title: "Vehicle Gallery",
  description:
    "View photos of our Swift Dzire, Ertiga, Innova, Bolero, WagonR, Tempo Traveller, and scenic Odisha travel routes.",
};

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        badge="Gallery"
        title="Vehicle & Route Gallery"
        description="Take a closer look at our vehicle categories and the scenic Odisha roads we travel every day."
        breadcrumb="Gallery"
      />
      <GallerySection />
    </>
  );
}
