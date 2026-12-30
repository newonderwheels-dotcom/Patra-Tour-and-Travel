import { BUSINESS_INFO, buildDefaultWhatsAppUrl } from "@/lib/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

export default function FloatingWhatsApp() {
  return (
    <a
      href={buildDefaultWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with ${BUSINESS_INFO.name} at ${BUSINESS_INFO.whatsapp}`}
      className="whatsapp-float-btn fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white transition-transform duration-200 hover:scale-105 hover:bg-[#1ebe5a] sm:bottom-6 sm:right-6 sm:px-5"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden sm:inline">WhatsApp Booking</span>
    </a>
  );
}
