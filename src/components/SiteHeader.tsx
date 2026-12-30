"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BUSINESS_INFO, buildDefaultWhatsAppUrl } from "@/lib/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/vehicles", label: "Vehicles & Rates" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-md"
          : "border-b border-slate-100 bg-white/95 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Brand Logo & Wordmark */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 rounded-xl py-0.5 focus-visible:outline-offset-4"
        >
          <div className="relative h-12 w-12 overflow-hidden rounded-full border border-slate-200 bg-white shadow-xs transition-transform duration-300 group-hover:scale-105 sm:h-13 sm:w-13">
            <Image
              src="/images/logo.jpg"
              alt={`${BUSINESS_INFO.name} logo`}
              fill
              sizes="56px"
              priority
              className="object-cover"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-base font-bold tracking-tight text-slate-900 sm:text-lg">
              Patra <span className="text-[#0e7fc0]">Tour</span> &amp;{" "}
              <span className="text-[#2c9b38]">Travel</span>
            </span>
            <span className="text-[11px] font-medium tracking-wide text-slate-500">
              {BUSINESS_INFO.tagline}
            </span>
          </div>
        </Link>

        {/* Single Semantic Navigation Landmark */}
        <nav aria-label="Primary" className="flex items-center gap-2 lg:gap-6">
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                      active
                        ? "bg-[#eef7fd] text-[#0b6ea8] after:absolute after:bottom-1 after:left-3.5 after:right-3.5 after:h-0.5 after:rounded-full after:bg-[#2c9b38]"
                        : "text-slate-700 hover:bg-slate-50 hover:text-[#0e7fc0]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Primary WhatsApp Action (No Call Now buttons per instructions) */}
          <div className="hidden items-center gap-2.5 sm:flex">
            <Link
              href="/booking"
              className="rounded-full border border-[#0e7fc0]/25 bg-[#eef7fd] px-4 py-2 text-sm font-semibold text-[#0b6ea8] transition-colors hover:border-[#0e7fc0] hover:bg-[#0e7fc0] hover:text-white"
            >
              Book Ride
            </Link>
            <a
              href={buildDefaultWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1fa855] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#198e47] hover:shadow-md"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 transition-colors hover:bg-slate-50 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                      active
                        ? "border-l-4 border-[#2c9b38] bg-[#eef7fd] text-[#0b6ea8]"
                        : "text-slate-700 hover:bg-slate-50 hover:text-[#0e7fc0]"
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-4 sm:hidden">
            <Link
              href="/booking"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center rounded-xl bg-[#0e7fc0] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0b6ea8]"
            >
              Book Your Ride
            </Link>
            <a
              href={buildDefaultWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#1fa855] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#198e47]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp Booking ({BUSINESS_INFO.whatsapp})</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
