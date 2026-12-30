import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageBannerProps {
  badge: string;
  title: string;
  description: string;
  breadcrumb: string;
}

export default function PageBanner({
  badge,
  title,
  description,
  breadcrumb,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0b5e8f] via-[#0e7fc0] to-[#268432] py-14 text-white sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-[#6bc445]/20 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1.5 text-xs text-sky-100">
          <Link href="/" className="hover:text-white hover:underline">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-75" />
          <span aria-current="page" className="font-semibold text-white">
            {breadcrumb}
          </span>
        </nav>
        <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-50 backdrop-blur-sm">
          {badge}
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-sky-50/95 sm:text-base">
          {description}
        </p>
      </div>
    </section>
  );
}
