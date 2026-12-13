
import { asset } from "../../research/services/researchAssets";

const capabilities = [
  "Character Generation",
  "Software Development",
  "Marketing",
  "Content Creation",
  "Advertising Campaigns",
  "Business Growth",
  "Marketing",
  "Content Creation",
];

const programImages = [
  "Futuristic Cyan Topography Grid 1",
  "Futuristic Cyan Topography Grid 2",
  "Futuristic Cyan Topography Grid 3",
  "Futuristic Cyan Topography Grid 4",
];

const description =
  "Blah Blah Blah and also Blah Blah Blah Blah and also Blah Blah Blah Blah and also Blah Blah Blah.";

export default function ApiCapabilities() {
  return (
    <section
      className="bg-black text-white"
      style={{ padding: "clamp(56px, 5.2vw, 100px) 0" }}
    >
      <div className="mx-auto w-[calc(100%-48px)]" style={{ maxWidth: 1076 }}>
        <div
          className="flex items-center justify-between gap-4"
          style={{ marginBottom: 52 }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: "clamp(28px, 2.35vw, 36px)",
              fontWeight: 400,
              lineHeight: 1.2,
              letterSpacing: "-1.5px",
            }}
          >
            Capabilities
          </h2>

          <a
            href="#api-powered"
            className="rounded-full border border-white/50 px-5 py-2 text-[11px] transition hover:border-[#0877ff]"
          >
            View all ↗
          </a>
        </div>

        <div
          className="grid grid-cols-2 sm:grid-cols-4"
          style={{
            columnGap: 54,
            rowGap: 68,
            width: "100%",
            alignItems: "start",
          }}
        >
          {capabilities.map((title, index) => (
            <article key={`${title}-${index}`} style={{ minWidth: 0 }}>
              <div
                className="overflow-hidden"
                style={{
                  aspectRatio: "1.05 / 1",
                  borderRadius: 9,
                  border: "1px solid #888",
                }}
              >
                <img
                  src={asset(programImages[index % 4])}
                  alt={title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>

              <h3
                style={{
                  margin: "18px 3px 10px",
                  fontWeight: 400,
                  fontSize: 22,
                  lineHeight: 1.2,
                }}
              >
                {title}
              </h3>

              <p
                style={{
                  margin: "0 3px",
                  fontSize: 14,
                  lineHeight: 1.4,
                  color: "#999",
                }}
              >
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
