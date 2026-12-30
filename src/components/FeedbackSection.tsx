import { MessageSquareHeart, ShieldCheck, CheckCircle2, Route } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/lib/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

export default function FeedbackSection() {
  const feedbackUrl = buildWhatsAppUrl(
    `Hello Patra Tour & Travel, I recently travelled with you and would like to share my feedback:`
  );

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-[#eef7fd] via-white to-[#eef9ef] p-6 shadow-sm sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0b6ea8] shadow-xs ring-1 ring-slate-200">
                <MessageSquareHeart className="h-3.5 w-3.5 text-[#2c9b38]" />
                Customer Testimonials &amp; Feedback
              </span>
              <h2
                id="testimonials-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
              >
                Real Traveller Reviews,{" "}
                <span className="text-[#0e7fc0]">Never Fabricated</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                At {BUSINESS_INFO.name}, we believe trust starts with honesty. We only publish
                genuine reviews shared directly by passengers who have travelled with us. Travelled
                with our team recently? Share your experience on WhatsApp so future passengers can
                read real feedback from our community.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  {
                    icon: ShieldCheck,
                    label: "Honest Pricing",
                    text: "Exact per-km rates listed upfront",
                  },
                  {
                    icon: CheckCircle2,
                    label: "Verified Feedback",
                    text: "Zero invented reviews or ratings",
                  },
                  {
                    icon: Route,
                    label: "Direct Support",
                    text: "Speak directly with our booking desk",
                  },
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.label}
                      className="rounded-2xl border border-slate-200/80 bg-white/90 p-3.5"
                    >
                      <Icon className="h-5 w-5 text-[#2c9b38]" />
                      <p className="mt-2 font-display text-sm font-bold text-slate-900">
                        {card.label}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">{card.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-lg shadow-sky-900/5 sm:p-7">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#eef9ef] text-[#2c9b38]">
                  <MessageSquareHeart className="h-7 w-7" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
                  Travelled With Us?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Your honest feedback helps us improve our vehicles and service for every family
                  and group across Kendrapara &amp; Odisha.
                </p>
                <a
                  href={feedbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1fa855] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#198e47]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Share Feedback on WhatsApp</span>
                </a>
                <p className="mt-3 text-xs text-slate-500">
                  Or email us at{" "}
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="font-semibold text-[#0b6ea8] hover:underline"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
