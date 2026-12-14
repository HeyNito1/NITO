
import ApiHero from "./sections/ApiHero";
import ApiIntro from "./sections/ApiIntro";
import ApiCapabilities from "./sections/ApiCapabilities";
import ApiPoweredBy from "./sections/ApiPoweredBy";
import ApiTrust from "./sections/ApiTrust";
import ApiPricing from "./sections/ApiPricing";
import ApiFAQs from "./sections/ApiFAQs";

export default function ApiPage() {
  return (
    <main className="relative isolate bg-[var(--color-canvas)] text-[var(--color-text)]">
      {/* Sticky hero */}
      <div
        className="relative z-0"
        style={{
          position: "sticky",
          top: "min(var(--header-height, 0px), calc(100svh - clamp(650px, 48.6vw, 933px)))",
          zIndex: 0,
        }}
      >
        <ApiHero />
      </div>

      {/* Sections scroll over the hero */}
      <div className="relative z-10 bg-[var(--color-surface)]">
        <ApiIntro />
        <ApiCapabilities />
        <ApiPoweredBy />
        <ApiTrust />
        <ApiPricing />
        <ApiFAQs />
      </div>
    </main>
  );
}
