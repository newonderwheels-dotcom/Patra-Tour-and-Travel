import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import AboutHighlight from "@/components/AboutHighlight";
import FeedbackSection from "@/components/FeedbackSection";
import { BUSINESS_INFO } from "@/lib/business";
import { CarFront, Compass, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Patra Tour & Travel — a trusted transportation and travel service provider based in Baruna, Rajkanika, Kendrapara, Odisha – 754227.",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        badge="About Us"
        title="Travel With Confidence"
        description={`Introducing ${BUSINESS_INFO.name} — your trusted travel partner based in Baruna, Rajkanika, Kendrapara, Odisha.`}
        breadcrumb="About Us"
      />
      <AboutHighlight showLink={false} />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-[#f6f9fc] p-6">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eef7fd] text-[#0e7fc0]">
                <MapPin className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-slate-900">
                Rooted in Kendrapara
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Operating from Baruna, Rajkanika, Kendrapara, Odisha – 754227, we serve nearby
                villages, towns, railway junctions, airports, and outstation routes across the state.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-[#f6f9fc] p-6">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eef9ef] text-[#2c9b38]">
                <CarFront className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-slate-900">
                Vehicles for Every Group Size
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                From compact WagonR and Swift Dzire rides to Ertiga, Bolero, Innova, and spacious
                17, 20, and 25-Seater Tempo Travellers—pick the exact fit for your passengers.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-[#f6f9fc] p-6">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eef7fd] text-[#0e7fc0]">
                <Compass className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-slate-900">
                Simple, Honest Booking
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                We publish clear per-kilometre rates without hidden surprises or unconfirmed extra
                fees. Just send your trip request on WhatsApp 6370962431 to confirm directly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FeedbackSection />
    </>
  );
}
