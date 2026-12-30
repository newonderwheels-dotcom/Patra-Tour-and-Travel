import { FAQS } from "@/lib/business";

export default function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full bg-[#eef9ef] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1f7a29]">
            Frequently Asked Questions
          </span>
          <h2
            id="faq-heading"
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            Quick Answers Before You Travel
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            Everything you need to know about our vehicles, rates, and WhatsApp booking process.
          </p>
        </div>

        <div className="faq-accordion mt-10 space-y-3">
          {FAQS.map((item) => (
            <details key={item.question} className="group">
              <summary className="text-sm sm:text-base">{item.question}</summary>
              <div className="border-t border-slate-100 px-5 pb-5 pt-3 text-sm leading-relaxed text-slate-600">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
