
import { useState } from "react";

const questions = [
  "How to become a researcher",
  "How to become a researcher",
  "How to become a researcher",
  "How to become a researcher",
  "How to become a researcher",
];

export default function ApiFAQs() {
  const [open, setOpen] = useState(-1);

  return (
    <section className="bg-[var(--color-canvas)] px-5 py-16 text-[var(--color-text)] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[800px]">
        <h2 className="mb-9 text-center text-2xl tracking-[-0.035em] sm:text-3xl">
          FAQs
        </h2>

        <div className="space-y-3">
          {questions.map((question, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-full border border-[var(--color-line)]"
            >
              <button
                type="button"
                aria-expanded={open === index}
                onClick={() => setOpen(open === index ? -1 : index)}
                className="flex min-h-11 w-full items-center justify-between px-5 text-left text-xs transition hover:bg-[var(--color-surface)]"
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
                <p className="px-5 pb-4 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                  Explore the NITO developer documentation to learn about API
                  access, integration, and available tools.
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="mailto:hello@nito.ai"
            className="inline-flex rounded-full border border-[var(--color-line)] px-8 py-2 text-xs transition hover:border-[#0877ff]"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
