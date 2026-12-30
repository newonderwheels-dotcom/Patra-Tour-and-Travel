import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight, Share2 } from "lucide-react";
import { BUSINESS_INFO, SERVICES, buildDefaultWhatsAppUrl } from "@/lib/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

export default function SiteFooter() {
  const year = 2026;
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      {/* Top Conversion Strip */}
      <div className="border-b border-slate-800/90 bg-gradient-to-r from-[#0b5e8f] via-[#0e7fc0] to-[#268432]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-100">
              Plan Your Trip Today
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Ready to travel across Kendrapara &amp; Odisha?
            </h2>
            <p className="mt-1 text-sm text-sky-50/95">
              Send your trip details directly on WhatsApp for quick vehicle confirmation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/booking"
              className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#0b6ea8] shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-sky-50"
            >
              Book Online
            </Link>
            <a
              href={buildDefaultWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1fa855] px-5 py-2.5 text-sm font-bold text-white shadow-sm ring-1 ring-white/25 transition-transform hover:-translate-y-0.5 hover:bg-[#198e47]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp Booking</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {/* Brand Column */}
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-white/25 bg-white">
              <Image
                src="/images/logo.jpg"
                alt={`${BUSINESS_INFO.name} logo`}
                fill
                sizes="56px"
                loading="lazy"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-display text-lg font-bold text-white">{BUSINESS_INFO.name}</p>
              <p className="text-xs font-medium text-sky-300">{BUSINESS_INFO.tagline}</p>
            </div>
          </Link>
          <p className="text-sm leading-relaxed text-slate-400">
            Online taxi booking, car rental, and tour &amp; travel services based in{" "}
            {BUSINESS_INFO.address}. Clean AC &amp; Non-AC vehicles for local rides, outstation
            journeys, family tours, and group travel.
          </p>
          {/* Social Media Integration */}
          <div className="flex items-center gap-2.5 pt-1">
            <a
              href={buildDefaultWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect with Patra Tour & Travel on WhatsApp"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-slate-200 transition-colors hover:bg-[#1fa855] hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
            <a
              href={BUSINESS_INFO.socialLinks.email}
              aria-label="Email Patra Tour & Travel"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-slate-200 transition-colors hover:bg-[#0e7fc0] hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(
                `Check out Patra Tour & Travel for taxi booking & car rental in Kendrapara, Odisha. WhatsApp: ${BUSINESS_INFO.whatsapp}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share Patra Tour & Travel on WhatsApp"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-slate-200 transition-colors hover:bg-[#2c9b38] hover:text-white"
            >
              <Share2 className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { href: "/", label: "Home" },
              { href: "/vehicles", label: "Our Vehicles & Rates" },
              { href: "/services", label: "Our Services" },
              { href: "/booking", label: "Online Booking" },
              { href: "/gallery", label: "Vehicle Gallery" },
              { href: "/about", label: "About Us" },
              { href: "/contact", label: "Contact Us" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-sky-300"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Popular Services */}
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Travel Services
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SERVICES.slice(0, 7).map((service) => (
              <li key={service.id}>
                <Link
                  href={`/services#${service.id}`}
                  className="text-slate-400 transition-colors hover:text-emerald-300"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Contact Details
          </h3>
          <ul className="mt-4 space-y-3.5 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#3aa9e8]" />
              <span>{BUSINESS_INFO.address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#4ade80]" />
              <div>
                <p className="text-xs text-slate-400">Primary WhatsApp &amp; Booking</p>
                <a
                  href={buildDefaultWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white transition-colors hover:text-emerald-300"
                >
                  +91 {BUSINESS_INFO.whatsapp}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#3aa9e8]" />
              <div>
                <p className="text-xs text-slate-400">Phone Number</p>
                <span className="font-medium text-slate-200">+91 {BUSINESS_INFO.phone}</span>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#3aa9e8]" />
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="break-all text-slate-300 transition-colors hover:text-sky-300"
              >
                {BUSINESS_INFO.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-slate-800/80 bg-slate-950/90">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {year} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>Baruna, Rajkanika, Kendrapara, Odisha – 754227</p>
        </div>
      </div>
    </footer>
  );
}
