import Link from "next/link";
import { VEHICLES } from "@/lib/business";

export default function RatesTable() {
  return (
    <div
      tabIndex={0}
      role="region"
      aria-labelledby="rental-rates-caption"
      className="rates-table-wrapper shadow-sm"
    >
      <table className="rates-table text-left text-sm">
        <caption
          id="rental-rates-caption"
          className="border-b border-slate-200 bg-gradient-to-r from-[#eef7fd] via-white to-[#eef9ef] px-5 py-3.5 text-left font-display text-base font-bold text-slate-900"
        >
          Confirmed Per-Kilometre Rental Rates (AC &amp; Non-AC)
        </caption>
        <thead>
          <tr className="bg-slate-900 text-xs font-bold uppercase tracking-wider text-white">
            <th scope="col" className="px-5 py-3.5">
              Vehicle
            </th>
            <th scope="col" className="px-5 py-3.5">
              Seating
            </th>
            <th scope="col" className="px-5 py-3.5">
              Category
            </th>
            <th scope="col" className="px-5 py-3.5 text-emerald-300">
              Non-AC
            </th>
            <th scope="col" className="px-5 py-3.5 text-sky-300">
              AC
            </th>
            <th scope="col" className="px-5 py-3.5 text-right">
              Book
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {VEHICLES.map((v) => {
            const bookingValue = v.id === "traveller" ? "17-Seater Traveller" : v.name;
            return (
              <tr
                key={v.id}
                className="transition-colors hover:bg-[#f6fbff]"
              >
                <th scope="row" className="bg-white px-5 py-4 font-display text-base font-bold text-slate-900">
                  {v.name}
                  {v.id === "traveller" && (
                    <span className="mt-0.5 block font-sans text-xs font-medium text-slate-500">
                      17-Seater · 20-Seater · 25-Seater
                    </span>
                  )}
                </th>
                <td className="px-5 py-4 font-medium text-slate-700">{v.seatsLabel}</td>
                <td className="px-5 py-4">
                  <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                    {v.categoryLabel}
                  </span>
                </td>
                <td className="px-5 py-4 font-display text-base font-extrabold text-[#1f7a29]">
                  ₹{v.nonAcRate}/km
                </td>
                <td className="px-5 py-4 font-display text-base font-extrabold text-[#0b6ea8]">
                  ₹{v.acRate}/km
                </td>
                <td className="px-5 py-4 text-right">
                  <Link
                    href={`/booking?vehicle=${encodeURIComponent(bookingValue)}&ac=AC`}
                    className="inline-flex w-full items-center justify-center rounded-full bg-[#0e7fc0] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0b6ea8] sm:w-auto"
                  >
                    Book {v.name}
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
