
export default function ApiIntro() {
  return (
    <section className="relative z-10 rounded-t-[32px] border-t border-[var(--color-line)] bg-[var(--color-surface)] px-5 py-16 text-center shadow-[0_-20px_60px_rgba(0,0,0,0.12)] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[900px]">
        <h2 className="text-[24px] font-medium uppercase leading-snug tracking-[-0.025em] text-[var(--color-text)] sm:text-[30px]">
          From idea to production
          <br />
          all under control
        </h2>

        <div className="relative mx-auto mt-20 aspect-[1.65/1] w-full max-w-[590px] overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-panel)] shadow-[0_15px_60px_rgba(0,0,0,.12)]">
          <img
            src="/assets/api/api-video.webp"
            alt="Creative production in a live event environment"
            className="h-full w-full object-cover"
          />

          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-black/50 text-xl text-white backdrop-blur-sm"
          >
            ▶
          </span>
        </div>

        <p className="mx-auto mt-8 max-w-[430px] text-xs leading-relaxed text-[var(--color-text-secondary)]">
          Exploring the frontiers of artificial intelligence, from advanced
          models and reasoning to autonomous agents and intelligent systems.
        </p>
      </div>
    </section>
  );
}
