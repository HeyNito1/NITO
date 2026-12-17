
export default function InvestHero() {
  return (
    <section className="support-hero relative flex min-h-[calc(100svh-var(--header-height,82px))] flex-col items-center overflow-hidden bg-[var(--color-canvas)] px-5 text-center text-[var(--color-text)]">
      <style>{`
        :root[data-mode="light"] .support-hero-art {
          mix-blend-mode: screen;
          opacity: 0.75;
        }

        :root[data-mode="dark"] .support-hero-art {
          mix-blend-mode: normal;
        }

        :root[data-mode="light"] .support-hero-description {
          color: #424852;
        }

        :root[data-mode="light"] .support-hero-button {
          border-color: #bfc5ce;
          color: var(--color-text);
        }
      `}</style>

      <div
        className="support-hero-art pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "url('/assets/support/electric-blue-planetary-horizon.svg')",
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      />

      <h2 className="absolute left-1/2 top-[10%] z-10 w-full -translate-x-1/2 text-4xl font-medium leading-tight tracking-[-0.035em] sm:text-5xl md:text-6xl">
        INVEST IN
        <br />
        <span className="text-[#0877ff]">TOMORROW</span>
      </h2>

      <div className="absolute bottom-[10%] left-1/2 z-10 w-[85%] max-w-[480px] -translate-x-1/2">
        <p className="support-hero-description text-sm leading-relaxed text-white/90 md:text-base">
          We welcome conversations with investors, technology
          partners, and forward-thinking organizations who share
          our ambition to help build that future.
        </p>

        <a
          href="mailto:invest@nito.ai"
          className="support-hero-button mt-10 inline-flex h-12 w-[260px] items-center justify-center rounded-full border border-white text-sm font-medium text-white transition hover:border-[#0877ff] hover:bg-[#0877ff] hover:text-white"
        >
          Discuss Investments ↗
        </a>
      </div>
    </section>
  );
}
