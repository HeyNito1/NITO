
export default function AboutHero() {
  return (
    <section
      style={{
        position: "relative",
        isolation: "isolate",
        minHeight: "calc(100svh - var(--header-height, 82px))",
        overflow: "hidden",
        background: "var(--color-canvas)",
        color: "var(--color-text)",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: -1,
          backgroundImage: `
            linear-gradient(90deg,
              var(--color-canvas) 0%,
              color-mix(in srgb, var(--color-canvas) 78%, transparent) 33%,
              transparent 75%
            ),
            url("/assets/about/about-hero.svg")
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      <div
        className="container"
        style={{
          minHeight: "inherit",
          boxSizing: "border-box",
          padding: "clamp(40px, 4.5vw, 72px) 0",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        <p style={{ color: "var(--color-muted)", fontSize: 18, lineHeight: 1.35, margin: 0 }}>
          Neural Intelligence &
          <br />
          Transhuman Omniscience
        </p>

        <h1
          style={{
            maxWidth: 650,
            margin: "clamp(36px, 4vw, 60px) 0 0",
            fontSize: "clamp(36px, 4vw, 62px)",
            lineHeight: 1.2,
            fontWeight: 600,
            letterSpacing: "-0.035em",
            textTransform: "uppercase",
          }}
        >
          Craziest people
          <br />
          in the AI world
        </h1>

        <div
          style={{
            maxWidth: 470,
            marginTop: "clamp(28px, 3vw, 46px)",
            color: "var(--color-muted)",
            fontSize: 18,
            lineHeight: 1.4,
          }}
        >
          <p style={{ margin: "0 0 20px", textAlign: "justify" }}>
            NITO aims to become an integrated AI ecosystem that combines
            intelligent models, applications, APIs, AI agents, and research
            initiatives into one connected platform.
          </p>
          <p style={{ margin: 0, textAlign: "justify" }}>
            Instead of building just one product, NITO is being envisioned as a
            foundation on which individuals, developers, businesses,
            researchers, and creators can build and accomplish more.
          </p>
        </div>

        <a
          href="/discover/research-index"
          className="mt-10 inline-flex min-h-[50px] min-w-[240px] items-center justify-center gap-3 rounded-full border border-[var(--color-line)] px-7 text-base text-[var(--color-text)] transition-colors hover:bg-[var(--color-text)] hover:text-[var(--color-canvas)]"
        >
          Explore Models <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
