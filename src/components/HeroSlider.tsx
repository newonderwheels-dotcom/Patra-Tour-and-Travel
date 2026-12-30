"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  CarFront,
  ShieldCheck,
  MapPin,
  Sparkles,
} from "lucide-react";
import { BUSINESS_INFO, HERO_SLIDES, buildDefaultWhatsAppUrl } from "@/lib/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [paused]);

  const goPrev = () =>
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      aria-label="Welcome to Patra Tour & Travel"
      className="relative isolate min-h-[560px] overflow-hidden bg-slate-900 sm:min-h-[600px] lg:min-h-[640px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Automatic Background Image Slider */}
      {HERO_SLIDES.map((slide, index) => {
        const active = index === current;
        return (
          <div
            key={slide.image}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              active ? "z-0 opacity-100" : "-z-10 opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              sizes="100vw"
              priority={index === 0}
              fetchPriority={index === 0 ? "high" : "low"}
              loading={index === 0 ? "eager" : "lazy"}
              className={`object-cover object-center ${
                active ? "hero-slide-active" : ""
              }`}
            />
          </div>
        );
      })}

      {/* Brand-harmonised readable overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-slate-950/82 via-slate-900/58 to-[#0b4f78]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-slate-950/60 to-transparent"
      />

      {/* Foreground Content */}
      <div className="relative z-20 mx-auto flex max-w-7xl flex-col justify-center px-4 pb-24 pt-16 sm:px-6 sm:pb-28 sm:pt-20 lg:min-h-[640px] lg:px-8 lg:pb-32 lg:pt-24">
        <div className="max-w-2xl">
          {/* Dynamic Slide Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#f6c90e]" />
            <span>{HERO_SLIDES[current].badge}</span>
          </div>

          {/* Required Main Heading */}
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
            Your Journey,{" "}
            <span className="bg-gradient-to-r from-[#58c2ff] to-[#7ce063] bg-clip-text text-transparent">
              Our Responsibility
            </span>
          </h1>

          {/* Required Subtitle */}
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-100 sm:text-lg">
            {BUSINESS_INFO.heroSubtitle}
          </p>

          {/* 3 Required Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#booking-section"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0e7fc0] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky-900/30 transition-all hover:-translate-y-0.5 hover:bg-[#0b6ea8]"
            >
              <span>Book Your Ride</span>
            </a>
            <Link
              href="/vehicles"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/15 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white hover:text-slate-900"
            >
              <CarFront className="h-4 w-4" />
              <span>Explore Our Vehicles</span>
            </Link>
            <a
              href={buildDefaultWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1fa855] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-950/30 transition-all hover:-translate-y-0.5 hover:bg-[#198e47]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp Booking</span>
            </a>
          </div>

          {/* Factual Quick Trust Indicators */}
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-100/95 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#58c2ff]" />
              Baruna, Rajkanika, Kendrapara
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#7ce063]" />
              AC &amp; Non-AC · Clear Per-Km Rates
            </span>
          </div>
        </div>
      </div>

      {/* Slider Controls */}
      <div className="absolute bottom-6 right-4 z-20 flex items-center gap-2 sm:bottom-8 sm:right-6 lg:right-8">
        <div className="mr-2 flex items-center gap-2" role="group" aria-label="Hero slides">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.badge}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Show slide ${idx + 1}: ${slide.badge}`}
              aria-current={idx === current ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all ${
                idx === current
                  ? "w-8 bg-[#58c2ff]"
                  : "w-2.5 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-slate-950/35 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-slate-900"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-slate-950/35 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-slate-900"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
