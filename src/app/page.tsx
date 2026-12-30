import { Suspense } from "react";
import HeroSlider from "@/components/HeroSlider";
import BookingForm from "@/components/BookingForm";
import FleetSection from "@/components/FleetSection";
import ServicesSection from "@/components/ServicesSection";
import AboutHighlight from "@/components/AboutHighlight";
import GallerySection from "@/components/GallerySection";
import OdishaDestinationsSection from "@/components/OdishaDestinationsSection";
import FeedbackSection from "@/components/FeedbackSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";

function BookingFormFallback() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
      <div className="h-8 w-56 animate-pulse rounded-lg bg-slate-200" />
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-12 animate-pulse rounded-xl bg-slate-100" />
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSlider />

      {/* Overlapping Booking Form Section */}
      <section
        id="booking-section"
        aria-label="Online vehicle booking form"
        className="relative z-30 -mt-12 px-4 pb-8 sm:-mt-16 sm:px-6 lg:px-8 scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl">
          <Suspense fallback={<BookingFormFallback />}>
            <BookingForm compact />
          </Suspense>
        </div>
      </section>

      <FleetSection showTable jumpToBookingAnchor />
      <ServicesSection />
      <AboutHighlight />
      <GallerySection />
      <OdishaDestinationsSection />
      <FeedbackSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
