import { useRef } from "react";
import { font, headingStyle, paragraphStyle } from "../researchStyles";
import { shortCopy } from "../mocks/researchData";
import { asset } from "../services/researchAssets";
import ResearchAction from "./ResearchAction";

export default function ResearchCard({
  image,
  title,
  description = shortCopy,
  large = false,
  ratio = "1.05 / 1",
  imageHeight,
}) {
  const dialog = useRef(null);

  return (
    <article style={{ minWidth: 0 }}>
      <button
        type="button"
        aria-label={`Read ${title}`}
        onClick={() => dialog.current?.showModal()}
        style={{
          display: "block",
          width: "100%",
          padding: 0,
          border: 0,
          background: "none",
          color: "inherit",
          font: "inherit",
          textAlign: "left",
          cursor: "pointer",
        }}
      >
        <img
          src={asset(image || "cardimage")}
          alt=""
          loading="lazy"
          style={{
            display: "block",
            width: "100%",
            height: imageHeight || "auto",
            aspectRatio: imageHeight ? undefined : ratio,
            objectFit: "cover",
            objectPosition: "center",
            borderRadius: 9,
            border: "1px solid #888",
            boxSizing: "border-box",
          }}
        />

        <h3
          style={{
            margin: "18px 3px 10px",
            fontWeight: 400,
            fontSize: large ? 32 : 22,
            lineHeight: 1.2,
          }}
        >
          {title}
        </h3>
      </button>

      <p
        style={{
          ...paragraphStyle,
          margin: "0 3px",
          fontSize: large ? 22 : 14,
          lineHeight: 1.4,
          textAlign: large ? "justify" : "left",
        }}
      >
        {description}
      </p>

      <dialog
        ref={dialog}
        aria-label={title}
        style={{
          margin: "auto",
          width: "min(560px, calc(100% - 40px))",
          maxHeight: "80dvh",
          overflowY: "auto",
          padding: 28,
          border: "1px solid #777",
          borderRadius: 20,
          color: "#fff",
          background: "#141414",
          fontFamily: font,
        }}
      >
        <h2 style={{ ...headingStyle, fontSize: 28 }}>
          {title}
        </h2>

        <p style={{ ...paragraphStyle, margin: "20px 0" }}>
          {description}
        </p>

        <p style={{ ...paragraphStyle, marginBottom: 24 }}>
          Full research details will be added here.
        </p>

        <ResearchAction onClick={() => dialog.current?.close()}>
          Close
        </ResearchAction>
      </dialog>
    </article>
  );
}