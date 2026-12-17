
const researchItems = [
  "NITO Mighty",
  "NITO MATHICA",
  "NITO AI CONFERENCE",
];

const description =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo sed nulla consequat tincidunt. Curabitur feugiat, sapien at posuere gravida, neque augue facilisis magna.";

const images = [
  "/assets/research/cardimage.svg",
  "/assets/research/dark.svg",
  "/assets/research/cardimage.svg",
];

export default function TechnologyResearch() {
  return (
    <section className="bg-[var(--color-surface)] px-5 py-16 text-[var(--color-text)] sm:py-20">
      <div className="container grid gap-12 md:grid-cols-[0.8fr_1.8fr]">
        <div>
          <h2 className="max-w-[300px] text-3xl font-medium leading-tight md:text-4xl">
            Technology &
            <br />
            Research
          </h2>

          <p className="mt-8 max-w-[300px] text-sm leading-relaxed text-[var(--color-text-secondary)] text-justify">
            {description} {description}
          </p>

          <a
            href="mailto:invest@nito.ai"
            className="mt-10 inline-flex h-11 items-center justify-center rounded-full border border-[var(--color-line)] px-7 text-sm transition hover:bg-[var(--color-text)] hover:text-[var(--color-canvas)]"
          >
            Discuss Investments ↗
          </a>
        </div>

        <div className="space-y-10">
          {researchItems.map((item, index) => (
            <article
              key={item}
              className="grid items-start gap-6 sm:grid-cols-[minmax(180px,0.8fr)_1.3fr] sm:gap-10"
            >
              <img
                src={images[index]}
                alt={item}
                className="aspect-square w-full rounded-xl border border-[var(--color-line)] object-cover"
              />

              <div>
                <h3 className="text-2xl font-medium">
                  {item}
                </h3>

                <p className="mt-5 text-sm leading-relaxed text-[var(--color-text-secondary)] text-justify">
                  {description}
                </p>

                <p className="mt-6 text-sm leading-relaxed text-[var(--color-text-secondary)] text-justify">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
