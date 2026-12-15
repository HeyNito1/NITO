
const cards = [
  { title: "Mighty NITO", photoLabel: "recent work card 1" },
  { title: "Research", photoLabel: "recent work card 2" },
  { title: "Mighty NITO", photoLabel: "recent work card 3" },
  { title: "Mighty NITO", photoLabel: "recent work card 4" },
];

export default function RecentWork() {
  return (
    <section
      id="support"
      className="flex min-h-[calc(100svh-var(--header-height,82px))] items-center bg-[var(--color-surface)] py-16 text-[var(--color-text)]"
    >
      <div className="container">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center md:mb-16">
          <h2 className="text-3xl font-medium md:text-4xl">
            Our Recent Work
          </h2>

          <a
            href="#support"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[var(--color-line)] px-8 text-[var(--color-text)] transition-colors hover:bg-[var(--color-text)] hover:text-[var(--color-canvas)]"
          >
            Support Us ↗
          </a>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {cards.map((card, index) => (
            <article key={`${card.title}-${index}`}>
              <img
                src={
                    index % 2 === 0
                    ? "/assets/research/cardimage.svg"
                    : "/assets/research/dark.svg"
                }
                alt={card.title}
                className="aspect-square min-h-[220px] w-full rounded-xl object-cover"
                />

              <h3 className="mb-4 mt-6 text-2xl font-medium md:text-3xl">
                {card.title}
              </h3>

              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                Blah Blah Blah and also Blah Blah Blah Blah and also Blah Blah
                Blah.
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
