
const description = [
  "Character Generation",
  "Story & World Building",
  "Multimodal Content Creation",
];

export default function WhatWeDo() {
  return (
    <section className="bg-[var(--color-canvas)] px-5 py-16 text-[var(--color-text)] sm:py-20">
      <div className="container">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row">
          <h2 className="max-w-[320px] text-3xl font-medium leading-tight md:text-4xl">
            What we do
            <br />
            differently?
          </h2>

          <a
            href="mailto:invest@nito.ai"
            className="inline-flex h-11 items-center justify-center rounded-full border border-[var(--color-line)] px-10 text-sm transition hover:bg-[var(--color-text)] hover:text-[var(--color-canvas)]"
          >
            Discuss Investments ↗
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <article className="group relative min-h-[350px] overflow-hidden rounded-2xl border border-[var(--color-line)] md:row-span-2 md:min-h-[435px]">
            <img
              src="/assets/research/cardimage.svg"
              alt="Character generation"
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            <h3 className="absolute bottom-6 right-6 text-xl font-medium text-white md:text-2xl">
              {description[0]} →
            </h3>
          </article>

          <article className="group relative min-h-[205px] overflow-hidden rounded-2xl border border-[var(--color-line)]">
            <img
              src="/assets/research/dark.svg"
              alt="Story and world building"
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            <h3 className="absolute bottom-6 right-6 text-xl font-medium text-white">
              {description[1]} →
            </h3>
          </article>

          <article className="group relative min-h-[205px] overflow-hidden rounded-2xl border border-[var(--color-line)]">
            <img
              src="/assets/research/cardimage.svg"
              alt="Multimodal content creation"
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            <h3 className="absolute bottom-6 right-6 text-xl font-medium text-white">
              {description[2]} →
            </h3>
          </article>
        </div>
      </div>
    </section>
  );
}
