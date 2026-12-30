import {
  MapPin,
  Plane,
  TrainFront,
  Route,
  ArrowRightLeft,
  RefreshCw,
  Users,
  Bus,
  Briefcase,
  Heart,
  Compass,
  Smartphone,
} from "lucide-react";
import { SERVICES, ServiceItem, buildServiceWhatsAppUrl } from "@/lib/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

const ICONS: Record<ServiceItem["iconName"], React.ComponentType<{ className?: string }>> = {
  MapPin,
  Plane,
  TrainFront,
  Route,
  ArrowRightLeft,
  RefreshCw,
  Users,
  Bus,
  Briefcase,
  Heart,
  Compass,
  Smartphone,
};

interface ServicesSectionProps {
  expanded?: boolean;
}

export default function ServicesSection({ expanded = false }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#eef7fd] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0b6ea8]">
            Our Services
          </span>
          <h2
            id="services-heading"
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            Complete Travel &amp;{" "}
            <span className="text-[#2c9b38]">Car Rental Solutions</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            From quick local taxi rides in Rajkanika and Kendrapara to airport transfers, family
            tours, weddings, and group Tempo Traveller rentals across Odisha.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SERVICES.map((service, idx) => {
            const Icon = ICONS[service.iconName];
            const blueAccent = idx % 2 === 0;
            return (
              <section
                key={service.id}
                id={service.id}
                aria-labelledby={`service-${service.id}-title`}
                className="reveal-item group flex flex-col rounded-3xl border border-slate-200/85 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0e7fc0]/40 hover:shadow-lg hover:shadow-sky-900/5 scroll-mt-24"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${
                    blueAccent
                      ? "bg-[#eef7fd] text-[#0e7fc0]"
                      : "bg-[#eef9ef] text-[#2c9b38]"
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </div>

                <h3
                  id={`service-${service.id}-title`}
                  className="mt-4 font-display text-lg font-bold text-slate-900"
                >
                  {service.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {expanded ? service.details : service.shortDesc}
                </p>

                {expanded && (
                  <p className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">Suitable Fleet: </span>
                    {service.recommendedVehicles}
                  </p>
                )}

                <div className="mt-4 pt-3 border-t border-slate-100">
                  <a
                    href={buildServiceWhatsAppUrl(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1f7a29] transition-colors hover:text-[#0e7fc0]"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
