
export default function ApiHero() {
  return (
    <section className="api-hero relative isolate min-h-[760px] overflow-hidden bg-[var(--color-canvas)] text-[var(--color-text)] lg:min-h-[800px]">
      <style>{`
        :root[data-mode="light"] .api-hero-art {
          mix-blend-mode: screen;
          opacity: 0.75;
        }

        :root[data-mode="light"] .api-hero-description {
          color: #424852;
        }

        :root[data-mode="light"] .api-hero-button {
          border-color: #bfc5ce;
        }

        :root[data-mode="dark"] .api-hero-art {
          mix-blend-mode: normal;
        }
      `}</style>

      {/* Hero artwork */}
      <div
        className="api-hero-art pointer-events-none absolute left-[20%] top-[1%] z-0 aspect-[867/657] w-[68%] max-w-[867px] -rotate-[5deg] bg-contain bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/api/api-hero-art.svg')",
        }}
      />

      {/* Heading */}
      <div className="absolute left-0 right-0 top-[9%] z-10 px-4 text-center">
        <h1 className="flex flex-col items-center font-normal leading-[1.15] tracking-[-0.045em]">
          <span className="whitespace-nowrap text-[clamp(2.25rem,3.3vw,4rem)] text-[#0877ff]">
            INTELLIGENCE
          </span>

          <span className="whitespace-nowrap text-[clamp(2.25rem,3.3vw,4rem)] text-[var(--color-text)]">
            built into your products.
          </span>
        </h1>
      </div>

      {/* Description */}
      <div className="absolute left-1/2 top-[67%] z-10 w-[472px] max-w-[calc(100%-32px)] -translate-x-1/2 text-center">
        <p className="api-hero-description text-[18px] font-light leading-[25px] text-[var(--color-text-secondary)]">
          Exploring the frontiers of artificial intelligence, from
          advanced models and reasoning to autonomous
          agents and intelligent systems.
        </p>
      </div>

      {/* Contact button */}
      <div className="absolute left-1/2 top-[80%] z-10 -translate-x-1/2">
        <a
          href="#api-pricing"
          className="api-hero-button inline-flex h-[52px] w-[310px] max-w-[calc(100vw-40px)] items-center justify-center rounded-full border border-[var(--color-line)] text-[16px] font-semibold text-[var(--color-text)] transition-colors duration-200 hover:border-[#0877ff] hover:bg-[#0877ff] hover:text-white"
        >
          Contact Sales
          <span className="ml-3 text-[23px] font-bold">↗</span>
        </a>
      </div>
    </section>
  );
}
