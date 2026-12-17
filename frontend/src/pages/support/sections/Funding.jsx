
import { asset } from "../../research/services/researchAssets";

const funds = [
  "Character Generation",
  "Software Development",
  "Marketing",
  "Content Creation",
];

const programImages = [
  "Futuristic Cyan Topography Grid 1",
  "Futuristic Cyan Topography Grid 2",
  "Futuristic Cyan Topography Grid 3",
  "Futuristic Cyan Topography Grid 4",
];

const description =
  "Blah Blah Blah and also Blah Blah Blah Blah and also Blah Blah Blah.";

export default function Funding() {
  return (
    <section className="bg-[var(--color-surface)] px-5 py-16 text-[var(--color-text)] sm:py-20">
      <div className="container">
        <div className="flex flex-col justify-between gap-5 sm:flex-row">
          <h2 className="text-3xl font-medium md:text-4xl">
            Funding Required
          </h2>

          <p className="text-3xl font-medium md:text-4xl">
            100 CRORE
          </p>
        </div>

        <p className="mt-10 text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {description} {description} {description}
        </p>

        <h2 className="mb-10 mt-16 text-3xl font-medium md:text-4xl">
          Use of Funds
        </h2>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {funds.map((fund, index) => (
            <article key={fund}>
              <img
                src={asset(programImages[index])}
                alt={fund}
                loading="lazy"
                className="aspect-square w-full rounded-xl border border-[var(--color-line)] object-cover"
              />

              <h3 className="mt-6 text-xl font-medium">
                {fund}
              </h3>

              <p className="mt-4 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
