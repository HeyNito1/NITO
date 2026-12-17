
import VisionStrategy from "./sections/VisionStrategy";
import BusinessModel from "./sections/BusinessModel";
import TechnologyResearch from "./sections/TechnologyResearch";
import WhatWeDo from "./sections/WhatWeDo";
import Funding from "./sections/Funding";
import SupportFAQs from "./sections/SupportFAQs";
import InvestHero from "./sections/InvestHero";

export default function SupportUsPage() {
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
            <InvestHero />
          </div>
    
          {/* Sections scroll over the hero */}
          <div className="relative z-10 bg-[var(--color-surface)]">
            <VisionStrategy />
            <BusinessModel />
            <TechnologyResearch />
            <WhatWeDo />
            <Funding />
            <SupportFAQs />
          </div>
        </main>
  );
}


