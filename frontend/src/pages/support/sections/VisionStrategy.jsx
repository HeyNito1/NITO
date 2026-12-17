
export default function VisionStrategy() {
  return (
    <section className="flex min-h-[calc(100svh-var(--header-height,82px))] flex-col items-center bg-[var(--color-canvas)] px-5 py-16 text-center text-[var(--color-text)]">
      <h1 className="text-3xl font-medium leading-tight tracking-[-0.035em] md:text-4xl">
        NITO’s Vision
        <br />
        & Strategy
      </h1>

      <div className="relative mt-14 aspect-[1.65/1] w-full max-w-[805px] overflow-hidden rounded-xl border border-[var(--color-line)]">
        <img
          src="/assets/api/api-video.webp"
          alt="NITO vision and strategy"
          className="h-full w-full object-cover"
        />

        <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-black/40 text-2xl text-white">
          ▶
        </span>
      </div>

      <p className="mt-14 max-w-[420px] text-sm leading-relaxed text-[var(--color-text-secondary)]">
        Exploring the frontiers of artificial intelligence, from
        advanced models and reasoning to autonomous
        agents and intelligent systems.
      </p>
    </section>
  );
}
