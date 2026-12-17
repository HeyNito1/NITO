
const businessModels = [
  {
    title: "NITO API",
    image: "/assets/research/cardimage.svg",
  },
  {
    title: "NITO+",
    image: "/assets/research/dark.svg",
  },
  {
    title: "ENTERPRISE",
    image: "/assets/research/cardimage.svg",
  },
  {
    title: "Partnerships",
    image: "/assets/research/dark.svg",
  },
];

const description =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo sed nulla consequat tincidunt. Curabitur feugiat, sapien at posuere gravida, neque augue facilisis magna.";

export default function BusinessModel() {
  return (
    <section className="flex min-h-[calc(100svh-var(--header-height,82px))] items-center bg-[var(--color-canvas)] px-5 py-16 text-[var(--color-text)]">
      <div className="container">
        <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row">
          <h2 className="text-3xl font-medium leading-tight md:text-4xl">
            NITO’s
            <br />
            Business Model
          </h2>

          <a
            href="mailto:invest@nito.ai"
            className="inline-flex h-11 items-center justify-center rounded-full border border-[var(--color-line)] px-10 text-sm transition hover:bg-[var(--color-text)] hover:text-[var(--color-canvas)]"
          >
            Discuss Investments ↗
          </a>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {businessModels.map((model) => (
            <article key={model.title}>
              <img
                src={model.image}
                alt={model.title}
                className="aspect-square w-full rounded-xl border border-[var(--color-line)] object-cover"
              />

              <h3 className="mb-2 mt-6 text-2xl font-medium">
                {model.title}
              </h3>

              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] text-justify">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
