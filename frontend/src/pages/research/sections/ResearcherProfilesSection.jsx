
import { headingStyle, paragraphStyle } from "../researchStyles";
import { lorem } from "../mocks/researchData";
import { asset, contourImage } from "../services/researchAssets";
import ResearchSection from "../components/ResearchSection";

const profiles = ["Banda 20", "Banda 19", "LOL"];

export default function ResearcherProfilesSection() {
  return (
    <ResearchSection gray style={{ minHeight: 1243 }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(220px, 0.8fr) minmax(0, 2fr)",
          columnGap: "clamp(40px, 5vw, 96px)",
          alignItems: "start",
        }}
      >
        {/* LEFT INTRODUCTION */}
        <div style={{ minWidth: 0 }}>
          <h2
            style={{
              ...headingStyle,
              marginTop: 0,
              marginBottom: 36,
            }}
          >
            Who do we
            <br />
            look for?
          </h2>

          <p
            style={{
              ...paragraphStyle,
              fontSize: 22,
              lineHeight: 1.4,
              textAlign: "justify",
            }}
          >
            {lorem} Suspendisse potenti.
          </p>
        </div>

        {/* RIGHT PROFILE LIST */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            rowGap: 48,
            minWidth: 0,
          }}
        >
          {profiles.map((title, index) => (
            <article
              key={title}
              style={{
                display: "grid",
                gridTemplateColumns:
                  "minmax(180px, 0.8fr) minmax(0, 1.2fr)",
                columnGap: "clamp(28px, 3.5vw, 68px)",
                alignItems: "start",
                minWidth: 0,
              }}
            >
              <img
                src={asset(contourImage(index))}
                alt=""
                loading="lazy"
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "1 / 1",
                  objectFit: "cover",
                  borderRadius: 10,
                  border: "1px solid #aaa",
                  boxSizing: "border-box",
                }}
              />

              <div style={{ minWidth: 0 }}>
                <h3
                  style={{
                    fontSize: 32,
                    fontWeight: 400,
                    lineHeight: 1.2,
                    margin: "0 0 18px",
                  }}
                >
                  {title}
                </h3>

                <p
                  style={{
                    ...paragraphStyle,
                    fontSize: 16,
                    lineHeight: 1.4,
                    textAlign: "justify",
                    margin: 0,
                  }}
                >
                  {lorem}
                </p>

                <p
                  style={{
                    ...paragraphStyle,
                    fontSize: 16,
                    lineHeight: 1.4,
                    textAlign: "justify",
                    marginTop: 28,
                  }}
                >
                  at posuere gravida, neque augue facilisis magna,
                  vitae aliquet risus nibh vel erat. Suspendisse
                  potenti.at posuere gravida, neque augue facilisis
                  magna, vitae aliquet risus nibh vel erat.
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </ResearchSection>
  );
}
