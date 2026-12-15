import AboutHero from "./sections/AboutHero";
import VisionMissionSplit from "./sections/VisionMissionSplit";
import OurStory from "./sections/OurStory";
import RecentWork from "./sections/RecentWork";

export default function AboutPage() {
  return (
    <main className="relative isolate bg-[var(--color-canvas)] text-[var(--color-text)]">
      {/* Sticky hero stays visible as the next section scrolls over it. */}
      <div
        className="relative z-0"
        style={{
          position: "sticky",
          top: "min(var(--header-height, 0px), calc(100svh - clamp(650px, 48.6vw, 933px)))",
          zIndex: 0,
        }}
      >
        <AboutHero />
      </div>

      <div className="relative z-10 bg-[var(--color-surface)]">
        <VisionMissionSplit />
        <OurStory />
        <RecentWork />
      </div>
    </main>
  );
}