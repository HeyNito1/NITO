
const placeholderCopy =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo sed nulla consequat tincidunt. Curabitur feugiat, sapien at posuere gravida, neque augue facilisis magna, vitae aliquet risus nibh vel erat. Suspendisse potenti.";

function ImagePlaceholder({ label }) {
  return (
    <div
      role="img"
      aria-label={`${label} image placeholder`}
      className="grid aspect-[570/306] w-full place-items-center rounded-xl border border-[var(--color-line)] bg-[var(--color-canvas)] p-4 text-center text-sm text-[var(--color-muted)]"
    >
      Add {label.toLowerCase()} image here
    </div>
  );
}

function ContentBlock({ title, align = "left" }) {
  return (
    <div style={{ textAlign: align }}>
      <h2 className="mb-4 text-2xl font-medium uppercase leading-tight md:text-3xl">
        {title}
      </h2>
      <p className="text-sm leading-relaxed text-[var(--color-muted)] md:text-base" style={{ textAlign: "justify" }}>
        {placeholderCopy}
      </p>
    </div>
  );
}

export default function VisionMissionSplit() {
  return (
    <section className="flex min-h-[calc(100svh-var(--header-height,82px))] items-center bg-[var(--color-surface)] py-8 text-[var(--color-text)] md:py-10">
      <div className="container grid w-full grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
        <div className="flex flex-col justify-center gap-5">
          <ContentBlock title="The Vision" />
          <ImagePlaceholder label="Vision" />
        </div>

        <div className="flex flex-col justify-center gap-5">
          <ContentBlock title="The Mission" align="left" />
          <ImagePlaceholder label="Mission" />
        </div>
      </div>
    </section>
  );
}
