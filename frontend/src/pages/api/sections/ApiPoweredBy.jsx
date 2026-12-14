
const products = [
  ["Mighty NITO", "topography"],
  ["NITO BLAZE", "contours"],
  ["NITOMANIA", "topography"],
];

const copy =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo sed nulla consequat tincidunt. Curabitur feugiat, sapien at posuere gravida, neque augue facilisis magna.\n\nat posuere gravida, neque augue facilisis magna, vitae aliquet risus nibh vel erat. Suspendisse potenti.";

export default function ApiPoweredBy() {
  return (
    <section
      id="api-powered"
      className="bg-[var(--color-surface)] px-5 py-16 text-[var(--color-text)] sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1320px] gap-10 md:grid-cols-[.72fr_1.55fr] md:gap-14">
        <div>
          <h2 className="max-w-[280px] text-2xl leading-tight tracking-[-0.035em] sm:text-3xl">
            NITO API’s
            <br />
            Powered By
          </h2>

          <p className="mt-6 max-w-[290px] text-xs leading-[1.55] text-[var(--color-text-secondary)]">
            {copy}
          </p>
        </div>

        <div className="space-y-8">
          {products.map(([name, image]) => (
            <article
              key={name}
              className="grid gap-5 sm:grid-cols-[210px_1fr] sm:gap-8"
            >
              <div className="aspect-square overflow-hidden rounded-lg border border-[var(--color-line)]">
                <img
                  src={`/assets/api/api-${image}.webp`}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="pt-1">
                <h3 className="text-xl font-medium">{name}</h3>

                <p className="mt-3 whitespace-pre-line text-xs leading-[1.55] text-[var(--color-text-secondary)]">
                  {copy}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
