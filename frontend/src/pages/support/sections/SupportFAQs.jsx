
import { useState } from "react";

const questions = [
  "How can I invest in NITO?",
  "What is NITO's business model?",
  "How will the funding be utilized?",
  "What are NITO's future plans?",
  "Can I become a strategic partner?",
  "How can I contact the NITO team?",
];

export default function SupportFAQs() {
  const [open, setOpen] = useState(-1);

  return (
    <section className="bg-[var(--color-canvas)] px-5 py-16 text-[var(--color-text)] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[820px]">
        <h2 className="mb-10 text-center text-3xl font-medium md:text-4xl">
          FAQs
        </h2>

        <div className="space-y-4">
          {questions.map((question, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-full border border-[var(--color-line)]"
            >
              <button
                type="button"
                aria-expanded={open === index}
                onClick={() =>
                  setOpen(open === index ? -1 : index)
                }
                className="flex min-h-11 w-full items-center justify-between px-5 text-left text-sm transition hover:bg-[var(--color-surface)]"
              >
                {question}

                <span
                  className={`ml-3 transition-transform ${
                    open === index ? "rotate-180" : ""
                  }`}
                >
                  ⌄
                </span>
              </button>

              {open === index && (
                <p className="px-5 pb-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  For investment-related enquiries and further
                  information about NITO, please contact our team
                  directly.
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="mailto:invest@nito.ai"
            className="inline-flex min-h-10 items-center justify-center rounded-full border border-[var(--color-line)] px-10 text-sm transition hover:border-[#0877ff]"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
