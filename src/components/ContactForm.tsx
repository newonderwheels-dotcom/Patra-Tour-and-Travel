"use client";

import { useId, useState } from "react";
import { AlertCircle, CheckCircle2, Mail, Send } from "lucide-react";
import {
  BUSINESS_INFO,
  buildContactMessage,
  buildWhatsAppUrl,
} from "@/lib/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

export default function ContactForm() {
  const nameId = useId();
  const phoneId = useId();
  const emailId = useId();
  const subjectId = useId();
  const msgId = useId();

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    subject: "Vehicle Booking Enquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const el = e.currentTarget;
    if (!el.checkValidity()) {
      el.querySelector<HTMLElement>(":invalid")?.focus();
      return;
    }
    const url = buildWhatsAppUrl(buildContactMessage(form));
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputClass =
    "mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-xs transition-colors focus:border-[#0e7fc0] focus:outline-none focus:ring-2 focus:ring-[#0e7fc0]/20";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 className="font-display text-2xl font-bold text-slate-900">
        Send Us a Message
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Have a question about routes, Tempo Traveller availability, or group trips? Reach us
        directly via WhatsApp.
      </p>

      {submitted && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-[#eef9ef] p-3.5 text-sm text-[#1f7a29]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-bold">Enquiry prepared for WhatsApp!</p>
            <p className="text-xs text-emerald-800">
              If WhatsApp did not open, click the button below or email{" "}
              <a href={`mailto:${BUSINESS_INFO.email}`} className="underline">
                {BUSINESS_INFO.email}
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={nameId} className="block text-xs font-semibold text-slate-700">
            Your Name *
          </label>
          <input
            id={nameId}
            type="text"
            required
            autoComplete="name"
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            className={inputClass}
          />
          <span className="field-error">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            Please enter your name.
          </span>
        </div>

        <div>
          <label htmlFor={phoneId} className="block text-xs font-semibold text-slate-700">
            Mobile Number *
          </label>
          <input
            id={phoneId}
            type="tel"
            required
            autoComplete="tel"
            pattern="[0-9+\-\s]{10,15}"
            placeholder="10-digit mobile number"
            value={form.mobile}
            onChange={(e) => setForm((p) => ({ ...p, mobile: e.target.value }))}
            className={inputClass}
          />
          <span className="field-error">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            Enter a valid mobile number.
          </span>
        </div>

        <div>
          <label htmlFor={emailId} className="block text-xs font-semibold text-slate-700">
            Email Address (Optional)
          </label>
          <input
            id={emailId}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            className={inputClass}
          />
          <span className="field-error">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            Enter a valid email address.
          </span>
        </div>

        <div>
          <label htmlFor={subjectId} className="block text-xs font-semibold text-slate-700">
            Enquiry Type *
          </label>
          <select
            id={subjectId}
            value={form.subject}
            onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
            className={inputClass}
          >
            <option>Vehicle Booking Enquiry</option>
            <option>Tempo Traveller (17 / 20 / 25 Seater)</option>
            <option>Airport / Railway Station Transfer</option>
            <option>Family Tour / Outstation Trip</option>
            <option>Wedding &amp; Event Transportation</option>
            <option>Feedback / Review</option>
            <option>General Question</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={msgId} className="block text-xs font-semibold text-slate-700">
            Message *
          </label>
          <textarea
            id={msgId}
            rows={4}
            required
            placeholder="Share your pickup, destination, travel date, or question..."
            value={form.message}
            onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
            className={inputClass}
          />
          <span className="field-error">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            Please enter your message.
          </span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1fa855] px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#198e47]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>Send via WhatsApp</span>
          <Send className="h-3.5 w-3.5" />
        </button>
        <a
          href={`mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
            form.subject
          )}&body=${encodeURIComponent(form.message)}`}
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-[#0e7fc0] hover:text-[#0e7fc0]"
        >
          <Mail className="h-4 w-4" />
          <span>Send via Email</span>
        </a>
      </div>
    </form>
  );
}
