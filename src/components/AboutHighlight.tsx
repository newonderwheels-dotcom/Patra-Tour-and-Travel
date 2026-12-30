import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Wallet, Smartphone, Smile, ArrowRight, MapPin, User } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/business";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Comfortable Vehicles",
    desc: "Clean, well-kept hatchbacks, sedans, MPVs, SUVs, and 17 / 20 / 25-Seater Tempo Travellers.",
    color: "text-[#0e7fc0] bg-[#eef7fd]",
  },
  {
    icon: Wallet,
    title: "Transparent Per-Km Rates",
    desc: "Clear published Non-AC and AC per-kilometre pricing so you know the rate before booking.",
    color: "text-[#2c9b38] bg-[#eef9ef]",
  },
  {
    icon: Smartphone,
    title: "Convenient Online Booking",
    desc: "Submit your trip details online and connect directly with WhatsApp 6370962431.",
    color: "text-[#0e7fc0] bg-[#eef7fd]",
  },
  {
    icon: Smile,
    title: "Customer Satisfaction",
    desc: "Focused on punctual pickups, polite service, and smooth journeys for every family and group.",
    color: "text-[#2c9b38] bg-[#eef9ef]",
  },
];

export default function AboutHighlight({ showLink = true }: { showLink?: boolean }) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-travel-pattern relative overflow-hidden bg-[#f6f9fc] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Visual Composition */}
          <div className="reveal-item relative lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-sky-900/10">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/images/hero-odisha-coast.jpg"
                  alt="Scenic coastal drive in Odisha representing Patra Tour & Travel journeys"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center gap-3 border-t border-slate-100 bg-white p-4">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-slate-200">
                  <Image
                    src="/images/logo.jpg"
                    alt={`${BUSINESS_INFO.name} official logo`}
                    fill
                    sizes="56px"
                    loading="lazy"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-display text-base font-bold text-slate-900">
                    {BUSINESS_INFO.name}
                  </p>
                  <p className="flex items-center gap-1 text-xs font-medium text-slate-600">
                    <MapPin className="h-3.5 w-3.5 text-[#0e7fc0]" />
                    Baruna, Rajkanika, Kendrapara, Odisha
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="reveal-item lg:col-span-7">
            <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0b6ea8] shadow-xs ring-1 ring-slate-200">
              About Us
            </span>
            <h2
              id="about-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            >
              Trusted Local &amp; Outstation Travel From{" "}
              <span className="text-[#2c9b38]">Kendrapara</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              <strong>Patra Tour &amp; Travel</strong> is a dedicated transportation and travel
              service provider based in <strong>Baruna, Rajkanika, Kendrapara, Odisha – 754227</strong>.
              Whether you need a reliable ride for a local errand, an on-time Bhubaneswar airport or
              railway station drop, a relaxing family tour, or a spacious Tempo Traveller for a
              wedding or group trip, we make every journey simple and dependable.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              We focus on comfortable AC and Non-AC vehicles, honest per-kilometre pricing, easy
              online booking via WhatsApp, and attentive customer care from pickup to destination.
            </p>
            <div className="mt-5 inline-flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm shadow-xs">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#eef7fd] text-[#0e7fc0]">
                <User className="h-4 w-4" />
              </span>
              <span>
                <span className="text-slate-500">Owner: </span>
                <strong className="font-display font-bold text-slate-900">
                  Asish Kumar Patra
                </strong>
              </span>
            </div>

            {/* 4 Pillars */}
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs"
                  >
                    <div
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {showLink && (
              <div className="mt-7">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0e7fc0] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#0b6ea8]"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
