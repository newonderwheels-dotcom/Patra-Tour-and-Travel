import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ServicesSection from "@/components/ServicesSection";
import { BUSINESS_INFO, buildDefaultWhatsAppUrl } from "@/lib/business";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Local taxi service, airport & railway station pickup/drop, outstation cabs, one-way & round-trip taxis, family tours, group travel, corporate & wedding transport, and Tempo Traveller rentals.",
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        badge="Travel Solutions"
        title="Our Services"
        description="Dependable car rental, taxi booking, and Tempo Traveller services across Kendrapara, Rajkanika, and destinations throughout Odisha."
        breadcrumb="Services"
      />
      <ServicesSection expanded />
      <section className="bg-[#f4f9fd] py-14">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Need a custom trip or multiple vehicles?
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
            Message our booking desk on WhatsApp ({BUSINESS_INFO.whatsapp}) with your route and
            date, and we will assist you promptly.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/booking"
              className="rounded-full bg-[#0e7fc0] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0b6ea8]"
            >
              Open Booking Form
            </Link>
            <a
              href={buildDefaultWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1fa855] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#198e47]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp Booking</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
