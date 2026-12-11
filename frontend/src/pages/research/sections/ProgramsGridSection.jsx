
import { programNames } from "../mocks/researchData";
import ResearchSection from "../components/ResearchSection";
import ResearchSectionHeading from "../components/ResearchSectionHeading";
import ResearchCard from "../components/ResearchCard";
import ResearchGrid from "../components/ResearchGrid";

const programImages = [
  "Futuristic Cyan Topography Grid 1",
  "Futuristic Cyan Topography Grid 2",
  "Futuristic Cyan Topography Grid 3",
  "Futuristic Cyan Topography Grid 4",
];

export default function ProgramsGridSection() {
  return (
    <ResearchSection id="programs" style={{ minHeight: 1246 }}>
      <ResearchSectionHeading style={{ marginBottom: 52 }}>
        NITO’s Research Programs
      </ResearchSectionHeading>

      <ResearchGrid gap={68}>
        {programNames.map((title, index) => (
          <ResearchCard
            key={index}
            title={title}
            image={programImages[index % 4]}
          />
        ))}
      </ResearchGrid>
    </ResearchSection>
  );
}
