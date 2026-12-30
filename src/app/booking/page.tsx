import type { Metadata } from "next";
import { Suspense } from "react";
import PageBanner from "@/components/PageBanner";
import BookingForm from "@/components/BookingForm";
import RatesTable from "@/components/RatesTable";

export const metadata: Metadata = {
  title: "Online Booking",
  description:
    "Book Swift Dzire, Ertiga, Innova, Bolero, WagonR, or 17/20/25-Seater Tempo Traveller online and confirm instantly on WhatsApp 6370962431.",
};

export default function BookingPage() {
  return (
    <>
      <PageBanner
        badge="Online Booking"
        title="Book Your Ride"
        description="Complete the form below to generate a pre-filled WhatsApp booking request sent directly to 6370962431."
        breadcrumb="Book Ride"
      />
      <section className="bg-gradient-to-b from-[#f4f9fd] to-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="h-96 animate-pulse rounded-3xl border border-slate-200 bg-white" />
            }
          >
            <BookingForm />
          </Suspense>

          <div className="mt-12">
            <RatesTable />
          </div>
        </div>
      </section>
    </>
  );
}
