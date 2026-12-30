"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  CarFront,
  User,
  Phone,
  CheckCircle2,
  Copy,
  Check,
  X,
  AlertCircle,
  Snowflake,
  Wind,
} from "lucide-react";
import {
  AcPreference,
  BOOKING_VEHICLE_OPTIONS,
  BUSINESS_INFO,
  BookingDetails,
  buildBookingMessage,
  buildWhatsAppUrl,
  getRateForSelection,
} from "@/lib/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface BookingFormProps {
  compact?: boolean;
  defaultVehicle?: string;
  defaultAc?: AcPreference;
  id?: string;
}

export default function BookingForm({
  compact = false,
  defaultVehicle,
  defaultAc,
  id = "booking-form",
}: BookingFormProps) {
  const searchParams = useSearchParams();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const pickupId = useId();
  const dropId = useId();
  const dateId = useId();
  const timeId = useId();
  const vehicleId = useId();
  const passengersId = useId();
  const nameId = useId();
  const mobileId = useId();

  const [formData, setFormData] = useState<BookingDetails>(() => {
    const qVehicle = searchParams.get("vehicle");
    const qAc = searchParams.get("ac");
    const matched = qVehicle
      ? BOOKING_VEHICLE_OPTIONS.find(
          (v) => v.value.toLowerCase() === qVehicle.toLowerCase()
        )
      : undefined;
    const initialVehicle = matched?.value || defaultVehicle || "Swift Dzire";
    const initialOption = BOOKING_VEHICLE_OPTIONS.find(
      (v) => v.value === initialVehicle
    );
    const initialAc: AcPreference =
      qAc === "Non-AC" || qAc === "AC" ? qAc : defaultAc || "AC";
    return {
      pickupLocation: "",
      dropLocation: "",
      pickupDate: "",
      pickupTime: "",
      vehicle: initialVehicle,
      acPreference: initialAc,
      passengers: initialOption && initialVehicle.includes("Traveller")
        ? String(initialOption.maxPassengers)
        : "4",
      customerName: "",
      mobileNumber: "",
    };
  });

  const [confirmed, setConfirmed] = useState<BookingDetails | null>(null);
  const [copied, setCopied] = useState(false);

  // Listen for custom pre-select event from FleetSection cards on the homepage
  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<{ vehicle: string; acPreference: AcPreference }>;
      if (!custom.detail) return;
      const matched = BOOKING_VEHICLE_OPTIONS.find(
        (v) => v.value.toLowerCase() === custom.detail.vehicle.toLowerCase()
      );
      if (!matched) return;
      setFormData((prev) => ({
        ...prev,
        vehicle: matched.value,
        acPreference: custom.detail.acPreference,
        passengers: String(
          matched.value.includes("Traveller")
            ? matched.maxPassengers
            : Math.min(matched.maxPassengers, Number(prev.passengers) || 4)
        ),
      }));
    };
    window.addEventListener("patra:select-vehicle", handler);
    return () => window.removeEventListener("patra:select-vehicle", handler);
  }, []);

  // Compute today's date string safely for min attribute (hydrated cleanly with suppressHydrationWarning)
  const todayIso =
    typeof window !== "undefined"
      ? (() => {
          const now = new Date();
          return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
            2,
            "0"
          )}-${String(now.getDate()).padStart(2, "0")}`;
        })()
      : undefined;

  // Fallback for browsers without <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const selectedOption =
    BOOKING_VEHICLE_OPTIONS.find((v) => v.value === formData.vehicle) ||
    BOOKING_VEHICLE_OPTIONS[0];
  const liveRate = getRateForSelection(formData.vehicle, formData.acPreference);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    const snapshot: BookingDetails = {
      ...formData,
      customerName: formData.customerName.trim(),
      mobileNumber: formData.mobileNumber.trim(),
      pickupLocation: formData.pickupLocation.trim(),
      dropLocation: formData.dropLocation.trim(),
    };

    setConfirmed(snapshot);
    setCopied(false);

    // Open confirmation dialog cleanly
    dialogRef.current?.showModal();

    // Also launch WhatsApp directly when user submits booking
    const waUrl = buildWhatsAppUrl(buildBookingMessage(snapshot));
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopySummary = async () => {
    if (!confirmed) return;
    try {
      await navigator.clipboard.writeText(buildBookingMessage(confirmed));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const confirmedWaUrl = confirmed ? buildWhatsAppUrl(buildBookingMessage(confirmed)) : "#";

  const inputBaseClass =
    "mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-xs transition-colors focus:border-[#0e7fc0] focus:outline-none focus:ring-2 focus:ring-[#0e7fc0]/20";

  return (
    <>
      <form
        id={id}
        onSubmit={handleSubmit}
        noValidate={false}
        className={`rounded-3xl border border-slate-200/90 bg-white shadow-xl shadow-slate-200/60 ${
          compact ? "p-5 sm:p-6" : "p-6 sm:p-8"
        }`}
      >
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef7fd] px-3 py-1 text-xs font-bold text-[#0b6ea8]">
              <WhatsAppIcon className="h-3.5 w-3.5 text-[#1fa855]" />
              Instant WhatsApp Booking
            </span>
            <h2 className="mt-2 font-display text-xl font-bold text-slate-900 sm:text-2xl">
              Book Your Vehicle Online
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
              Fill in your trip details — your request opens directly on WhatsApp{" "}
              <span className="font-semibold text-slate-700">{BUSINESS_INFO.whatsapp}</span>.
            </p>
          </div>
          {liveRate !== null && (
            <div className="rounded-2xl border border-emerald-200 bg-[#eef9ef] px-4 py-2 text-right">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#1f7a29]">
                Listed {formData.acPreference} Rate
              </p>
              <p className="font-display text-2xl font-extrabold text-[#1f7a29]">
                ₹{liveRate}
                <span className="text-sm font-semibold text-slate-600">/km</span>
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Pickup Location */}
          <div>
            <label htmlFor={pickupId} className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <MapPin className="h-3.5 w-3.5 text-[#0e7fc0]" />
              Pickup Location *
            </label>
            <input
              id={pickupId}
              name="pickupLocation"
              type="text"
              required
              autoComplete="street-address"
              placeholder="e.g., Baruna, Rajkanika"
              value={formData.pickupLocation}
              onChange={(e) => setFormData((p) => ({ ...p, pickupLocation: e.target.value }))}
              className={inputBaseClass}
            />
            <span className="field-error">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              Enter your pickup location.
            </span>
          </div>

          {/* Drop Location */}
          <div>
            <label htmlFor={dropId} className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <MapPin className="h-3.5 w-3.5 text-[#2c9b38]" />
              Drop Location *
            </label>
            <input
              id={dropId}
              name="dropLocation"
              type="text"
              required
              placeholder="e.g., Bhubaneswar Airport"
              value={formData.dropLocation}
              onChange={(e) => setFormData((p) => ({ ...p, dropLocation: e.target.value }))}
              className={inputBaseClass}
            />
            <span className="field-error">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              Enter your destination.
            </span>
          </div>

          {/* Pickup Date */}
          <div>
            <label htmlFor={dateId} className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <Calendar className="h-3.5 w-3.5 text-[#0e7fc0]" />
              Pickup Date *
            </label>
            <input
              id={dateId}
              name="pickupDate"
              type="date"
              required
              min={todayIso}
              suppressHydrationWarning
              value={formData.pickupDate}
              onChange={(e) => setFormData((p) => ({ ...p, pickupDate: e.target.value }))}
              className={inputBaseClass}
            />
            <span className="field-error">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              Choose your travel date.
            </span>
          </div>

          {/* Pickup Time */}
          <div>
            <label htmlFor={timeId} className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <Clock className="h-3.5 w-3.5 text-[#0e7fc0]" />
              Pickup Time *
            </label>
            <input
              id={timeId}
              name="pickupTime"
              type="time"
              required
              value={formData.pickupTime}
              onChange={(e) => setFormData((p) => ({ ...p, pickupTime: e.target.value }))}
              className={inputBaseClass}
            />
            <span className="field-error">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              Choose your pickup time.
            </span>
          </div>

          {/* Vehicle Selection */}
          <div className="sm:col-span-2 lg:col-span-2">
            <label htmlFor={vehicleId} className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <CarFront className="h-3.5 w-3.5 text-[#0e7fc0]" />
              Select Vehicle *
            </label>
            <select
              id={vehicleId}
              name="vehicle"
              required
              value={formData.vehicle}
              onChange={(e) => {
                const nextVehicle = e.target.value;
                const found = BOOKING_VEHICLE_OPTIONS.find((v) => v.value === nextVehicle);
                setFormData((p) => ({
                  ...p,
                  vehicle: nextVehicle,
                  passengers: found
                    ? String(Math.min(Number(p.passengers) || 1, found.maxPassengers))
                    : p.passengers,
                }));
              }}
              className={inputBaseClass}
            >
              {BOOKING_VEHICLE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label} — Non-AC ₹{opt.nonAcRate}/km | AC ₹{opt.acRate}/km
                </option>
              ))}
            </select>
          </div>

          {/* AC / Non-AC Preference */}
          <div>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <Snowflake className="h-3.5 w-3.5 text-[#0e7fc0]" />
              AC / Non-AC *
            </span>
            <div className="mt-1 grid grid-cols-2 gap-1.5 rounded-xl border border-slate-300 bg-slate-50 p-1">
              {(["AC", "Non-AC"] as AcPreference[]).map((pref) => {
                const active = formData.acPreference === pref;
                return (
                  <button
                    key={pref}
                    type="button"
                    onClick={() => setFormData((p) => ({ ...p, acPreference: pref }))}
                    aria-pressed={active}
                    className={`inline-flex items-center justify-center gap-1 rounded-lg px-2.5 py-2 text-xs font-bold transition-all ${
                      active
                        ? pref === "AC"
                          ? "bg-[#0e7fc0] text-white shadow-xs"
                          : "bg-[#2c9b38] text-white shadow-xs"
                        : "text-slate-600 hover:bg-white hover:text-slate-900"
                    }`}
                  >
                    {pref === "AC" ? (
                      <Snowflake className="h-3.5 w-3.5" />
                    ) : (
                      <Wind className="h-3.5 w-3.5" />
                    )}
                    <span>{pref}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Number of Passengers */}
          <div>
            <label htmlFor={passengersId} className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <Users className="h-3.5 w-3.5 text-[#0e7fc0]" />
              Passengers (Max {selectedOption.maxPassengers}) *
            </label>
            <input
              id={passengersId}
              name="passengers"
              type="number"
              min={1}
              max={selectedOption.maxPassengers}
              required
              value={formData.passengers}
              onChange={(e) => setFormData((p) => ({ ...p, passengers: e.target.value }))}
              className={inputBaseClass}
            />
            <span className="field-error">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              Enter 1 to {selectedOption.maxPassengers} passengers.
            </span>
          </div>

          {/* Customer Name */}
          <div className="lg:col-span-2">
            <label htmlFor={nameId} className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <User className="h-3.5 w-3.5 text-[#0e7fc0]" />
              Customer Name *
            </label>
            <input
              id={nameId}
              name="customerName"
              type="text"
              required
              autoComplete="name"
              placeholder="Enter your full name"
              value={formData.customerName}
              onChange={(e) => setFormData((p) => ({ ...p, customerName: e.target.value }))}
              className={inputBaseClass}
            />
            <span className="field-error">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              Please enter your full name.
            </span>
          </div>

          {/* Mobile Number */}
          <div className="lg:col-span-2">
            <label htmlFor={mobileId} className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <Phone className="h-3.5 w-3.5 text-[#2c9b38]" />
              Mobile Number *
            </label>
            <input
              id={mobileId}
              name="mobileNumber"
              type="tel"
              required
              autoComplete="tel"
              pattern="[0-9+\-\s]{10,15}"
              placeholder="10-digit mobile number"
              value={formData.mobileNumber}
              onChange={(e) => setFormData((p) => ({ ...p, mobileNumber: e.target.value }))}
              className={inputBaseClass}
            />
            <span className="field-error">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              Enter a valid 10-digit mobile number.
            </span>
          </div>
        </div>

        {/* Submit Row */}
        <div className="mt-6 flex flex-col items-stretch justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
          <p className="text-xs leading-relaxed text-slate-500">
            Submitting opens a confirmation summary and sends your booking request directly to{" "}
            <strong className="text-slate-700">WhatsApp {BUSINESS_INFO.whatsapp}</strong>. Only
            confirmed per-km rates are shown; final trip terms are confirmed on WhatsApp.
          </p>
          <button
            type="submit"
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#1fa855] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5 hover:bg-[#198e47]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>Confirm &amp; Book on WhatsApp</span>
          </button>
        </div>
      </form>

      {/* Native Accessible Booking Confirmation Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        {...({ closedby: "any" } as Record<string, string>)}
        className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-0 shadow-2xl"
      >
        {confirmed && (
          <div className="overflow-hidden rounded-3xl">
            <div className="flex items-start justify-between gap-4 bg-gradient-to-r from-[#0e7fc0] to-[#2c9b38] px-6 py-5 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20">
                  <CheckCircle2 className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 id={titleId} className="font-display text-xl font-bold leading-tight">
                    Booking Request Ready!
                  </h1>
                  <p className="text-xs text-sky-50">
                    Review your details and send on WhatsApp to confirm availability.
                  </p>
                </div>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  aria-label="Close confirmation dialog"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30"
                >
                  <X className="h-4 w-4" />
                </button>
              </form>
            </div>

            <div className="space-y-4 p-6">
              <dl className="grid grid-cols-1 gap-2.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-slate-500">Customer Name</dt>
                  <dd className="font-semibold text-slate-900">{confirmed.customerName}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">Mobile Number</dt>
                  <dd className="font-semibold text-slate-900">{confirmed.mobileNumber}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">Pickup Location</dt>
                  <dd className="font-semibold text-slate-900">{confirmed.pickupLocation}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">Destination</dt>
                  <dd className="font-semibold text-slate-900">{confirmed.dropLocation}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">Travel Date &amp; Time</dt>
                  <dd className="font-semibold text-slate-900">
                    {confirmed.pickupDate} at {confirmed.pickupTime}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">Passengers</dt>
                  <dd className="font-semibold text-slate-900">{confirmed.passengers}</dd>
                </div>
                <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2.5">
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Vehicle &amp; Preference</dt>
                    <dd className="font-bold text-[#0b6ea8]">
                      {confirmed.vehicle} ({confirmed.acPreference})
                    </dd>
                  </div>
                  {getRateForSelection(confirmed.vehicle, confirmed.acPreference) !== null && (
                    <span className="rounded-full bg-[#eef9ef] px-3 py-1 text-sm font-extrabold text-[#1f7a29]">
                      ₹{getRateForSelection(confirmed.vehicle, confirmed.acPreference)}/km
                    </span>
                  )}
                </div>
              </dl>

              <p className="text-xs text-slate-500">
                If WhatsApp did not open automatically, click the green button below to send this
                message to <strong className="text-slate-700">+91 {BUSINESS_INFO.whatsapp}</strong>.
              </p>

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={confirmedWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1fa855] px-5 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#198e47]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Send on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#2c9b38]" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Details</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
