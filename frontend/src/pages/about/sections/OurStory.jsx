
const storyCopy =
  "Blah Blah Blah and also Blah Blah Blah Blah and also Blah Blah Blah and also Blah Blah Blah.";

export default function OurStory() {
  return (
    <section className="flex min-h-[calc(100svh-var(--header-height,82px))] items-center bg-[var(--color-canvas)] py-16 text-[var(--color-text)]">
      <div className="container">
        <h2 className="mb-8 text-3xl font-medium md:mb-10 md:text-4xl">
          Our Story
        </h2>

        <p className="mb-6 text-base leading-relaxed text-[var(--color-muted)]">
          {storyCopy}
        </p>

        <p className="text-base leading-relaxed text-[var(--color-muted)]">
          {storyCopy}
        </p>

        <div
          role="img"
          aria-label="Team photograph placeholder"
          className="mt-12 grid aspect-[1332/600] min-h-[220px] place-items-center rounded-t-[32px] border border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-muted)] md:mt-16 md:min-h-[300px] md:rounded-t-[48px]"
        >
          Add team photo here
        </div>
      </div>
    </section>
  );
}
