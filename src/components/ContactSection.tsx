import { MapPin, Phone, Mail, ExternalLink, Building2 } from "lucide-react";
import { BUSINESS_INFO, buildDefaultWhatsAppUrl } from "@/lib/business";
import { WhatsAppIcon } from "./WhatsAppIcon";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-gradient-to-b from-white via-[#f6f9fc] to-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#eef7fd] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0b6ea8]">
            Contact Us
          </span>
          <h2
            id="contact-heading"
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            Get in Touch With{" "}
            <span className="text-[#2c9b38]">Patra Tour &amp; Travel</span>
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            Reach out via WhatsApp for the fastest booking response, or send us a message below.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Cards + Google Map */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef7fd] text-[#0e7fc0]">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Business Name
                    </p>
                    <p className="font-display text-base font-bold text-slate-900">
                      {BUSINESS_INFO.name}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef9ef] text-[#2c9b38]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Address
                    </p>
                    <p className="text-sm font-medium text-slate-800">
                      {BUSINESS_INFO.address}
                    </p>
                    <a
                      href={BUSINESS_INFO.mapDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#0b6ea8] hover:underline"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef9ef] text-[#1fa855]">
                    <WhatsAppIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Primary WhatsApp &amp; Booking
                    </p>
                    <a
                      href={buildDefaultWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display text-lg font-extrabold text-[#1f7a29] hover:underline"
                    >
                      +91 {BUSINESS_INFO.whatsapp}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef7fd] text-[#0e7fc0]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Phone Number
                    </p>
                    <p className="text-sm font-semibold text-slate-800">
                      +91 {BUSINESS_INFO.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef7fd] text-[#0e7fc0]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Email
                    </p>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="break-all text-sm font-semibold text-[#0b6ea8] hover:underline"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <iframe
                title="Patra Tour & Travel location in Baruna, Rajkanika, Kendrapara, Odisha"
                src={BUSINESS_INFO.mapEmbedUrl}
                width="100%"
                height="260"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full border-0"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
