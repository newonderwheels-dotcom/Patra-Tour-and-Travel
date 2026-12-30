"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Users, Check, Snowflake, Wind, ArrowRight } from "lucide-react";
import {
  AcPreference,
  TRAVELLER_OPTIONS,
  VEHICLES,
  Vehicle,
  VehicleCategory,
} from "@/lib/business";
import RatesTable from "./RatesTable";

type FilterValue = "all" | VehicleCategory;

interface FleetSectionProps {
  showTable?: boolean;
  jumpToBookingAnchor?: boolean;
}

export default function FleetSection({
  showTable = true,
  jumpToBookingAnchor = false,
}: FleetSectionProps) {
  const router = useRouter();
  const [filter, setFilter] = useState<FilterValue>("all");
  const [preferredAc, setPreferredAc] = useState<AcPreference>("AC");
  const [travellerSize, setTravellerSize] = useState<string>("17-Seater Traveller");

  const filtered =
    filter === "all" ? VEHICLES : VEHICLES.filter((v) => v.category === filter);

  const handleBookVehicle = (vehicle: Vehicle) => {
    const selectedName =
      vehicle.id === "traveller" ? travellerSize : vehicle.name;

    if (jumpToBookingAnchor && document.getElementById("booking-section")) {
      window.dispatchEvent(
        new CustomEvent("patra:select-vehicle", {
          detail: { vehicle: selectedName, acPreference: preferredAc },
        })
      );
      document.getElementById("booking-section")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    router.push(
      `/booking?vehicle=${encodeURIComponent(selectedName)}&ac=${encodeURIComponent(preferredAc)}`
    );
  };

  return (
    <section
      id="vehicles"
      aria-labelledby="vehicles-heading"
      className="bg-gradient-to-b from-white via-[#f4f9fd] to-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#eef9ef] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1f7a29]">
              Our Fleet &amp; Rental Rates
            </span>
            <h2
              id="vehicles-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            >
              Our Vehicles &amp;{" "}
              <span className="text-[#0e7fc0]">Per-Km Rates</span>
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-slate-600">
              Choose from well-maintained hatchbacks, sedans, SUVs, MPVs, and 17 / 20 / 25-Seater
              Tempo Travellers—available in both Non-AC and AC options.
            </p>
          </div>

          {/* Highlight Rate Toggle */}
          <div className="inline-flex items-center rounded-full border border-slate-200 bg-white p-1 shadow-xs">
            {(["Non-AC", "AC"] as AcPreference[]).map((mode) => {
              const active = preferredAc === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setPreferredAc(mode)}
                  aria-pressed={active}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                    active
                      ? mode === "AC"
                        ? "bg-[#0e7fc0] text-white shadow-sm"
                        : "bg-[#2c9b38] text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {mode === "AC" ? (
                    <Snowflake className="h-3.5 w-3.5" />
                  ) : (
                    <Wind className="h-3.5 w-3.5" />
                  )}
                  <span>Highlight {mode}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Chips */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter vehicles by category"
        >
          {[
            { value: "all" as FilterValue, label: "All Vehicles (6)" },
            { value: "sedan-hatchback" as FilterValue, label: "Sedans & Hatchbacks" },
            { value: "suv-mpv" as FilterValue, label: "SUVs & MPVs" },
            { value: "traveller" as FilterValue, label: "Tempo Travellers" },
          ].map((tab) => {
            const active = filter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setFilter(tab.value)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? "bg-slate-900 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-[#0e7fc0]/40 hover:text-[#0e7fc0]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Vehicle Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((vehicle) => {
            const isTraveller = vehicle.id === "traveller";
            return (
              <article
                key={vehicle.id}
                className="reveal-item group flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0e7fc0]/40 hover:shadow-xl hover:shadow-sky-900/10"
              >
                {/* Vehicle Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={vehicle.image}
                    alt={vehicle.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                    <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-slate-900 shadow-xs backdrop-blur-sm">
                      {vehicle.categoryLabel}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                      <Users className="h-3.5 w-3.5 text-[#58c2ff]" />
                      {isTraveller ? travellerSize.replace(" Traveller", "") : vehicle.seatsLabel}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-xl font-extrabold text-slate-900">
                      {vehicle.displayName}
                    </h3>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {vehicle.shortDesc}
                  </p>

                  {/* Traveller Capacity Selector */}
                  {isTraveller && (
                    <div className="mt-4">
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Select Traveller Capacity
                      </span>
                      <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                        {TRAVELLER_OPTIONS.map((opt) => {
                          const selected = travellerSize === opt.label;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setTravellerSize(opt.label)}
                              aria-pressed={selected}
                              className={`cursor-pointer rounded-xl border px-2 py-2 text-center text-xs font-bold transition-all ${
                                selected
                                  ? "border-[#0e7fc0] bg-[#eef7fd] text-[#0b6ea8] shadow-xs"
                                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                              }`}
                            >
                              {opt.seats}-Seater
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Pricing Boxes — Both Non-AC & AC ALWAYS clearly visible */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <div
                      className={`rounded-2xl border p-3 transition-all ${
                        preferredAc === "Non-AC"
                          ? "border-[#2c9b38] bg-[#eef9ef] ring-2 ring-[#2c9b38]/20"
                          : "border-slate-200 bg-slate-50/70"
                      }`}
                    >
                      <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-slate-600">
                        <Wind className="h-3 w-3 text-[#2c9b38]" />
                        Non-AC
                      </span>
                      <p className="mt-0.5 font-display text-xl font-extrabold text-[#1f7a29]">
                        ₹{vehicle.nonAcRate}
                        <span className="text-xs font-semibold text-slate-500">/km</span>
                      </p>
                    </div>
                    <div
                      className={`rounded-2xl border p-3 transition-all ${
                        preferredAc === "AC"
                          ? "border-[#0e7fc0] bg-[#eef7fd] ring-2 ring-[#0e7fc0]/20"
                          : "border-slate-200 bg-slate-50/70"
                      }`}
                    >
                      <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-slate-600">
                        <Snowflake className="h-3 w-3 text-[#0e7fc0]" />
                        AC
                      </span>
                      <p className="mt-0.5 font-display text-xl font-extrabold text-[#0b6ea8]">
                        ₹{vehicle.acRate}
                        <span className="text-xs font-semibold text-slate-500">/km</span>
                      </p>
                    </div>
                  </div>

                  {/* Quick Highlights */}
                  <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
                    {vehicle.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#2c9b38]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Card Footer Action */}
                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => handleBookVehicle(vehicle)}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white transition-all hover:bg-[#0e7fc0]"
                    >
                      <span>
                        Book {isTraveller ? travellerSize : vehicle.name} ({preferredAc})
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Full Clear Pricing Table */}
        {showTable && (
          <div className="reveal-item mt-14">
            <RatesTable />
            <p className="mt-3 text-center text-xs text-slate-500">
              * Published rates are per kilometre for AC and Non-AC options. No unconfirmed fees
              are listed online—please confirm full trip terms directly on WhatsApp (6370962431).
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
