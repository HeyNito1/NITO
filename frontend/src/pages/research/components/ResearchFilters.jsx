import { categories } from "../mocks/researchData";

export default function ResearchFilters({
  filtersOpen,
  setFiltersOpen,
  selectedCategories,
  toggleCategory,
  reset,
}) {
  return (
    <div
      style={{
        position: "relative",
        marginBottom: 58,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        <h1
          style={{
            margin: 0,
            color: "#fff",
            fontSize: 44,
            lineHeight: 1.2,
            fontWeight: 400,
          }}
        >
          Research
        </h1>

        <button
          type="button"
          aria-expanded={filtersOpen}
          aria-controls="research-filters"
          onClick={() => setFiltersOpen((open) => !open)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: 0,
            border: 0,
            background: "transparent",
            color: "#fff",
            fontFamily: "inherit",
            fontSize: 24,
            cursor: "pointer",
          }}
        >
          Filter

          <svg
            width="25"
            height="25"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M3 6h18M3 12h18M3 18h18M8 3v6M16 9v6M9 15v6" />
          </svg>
        </button>
      </div>

      {filtersOpen && (
        <div
          id="research-filters"
          style={{
            position: "absolute",
            top: 56,
            right: 0,
            zIndex: 20,
            width: 351,
            height: 516,
            boxSizing: "border-box",
            padding: "20px 24px",
            borderRadius: 9,
            background: "#141414",
            color: "#fff",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxShadow: "0 8px 30px rgba(0,0,0,0.35)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 9,
            }}
          >
            {categories.map((category) => (
              <label
                key={category}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  minHeight: 23,
                  color: "#fff",
                  fontSize: 21,
                  lineHeight: 1.2,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => toggleCategory(category)}
                  style={{
                    width: 20,
                    height: 20,
                    minWidth: 20,
                    margin: 0,
                    accentColor: "#168BFF",
                    cursor: "pointer",
                  }}
                />

                {category}
              </label>
            ))}
          </div>

          <button
            type="button"
            onClick={reset}
            style={{
              alignSelf: "flex-end",
              padding: "4px 8px",
              border: 0,
              background: "transparent",
              color: "#fff",
              fontFamily: "inherit",
              fontSize: 20,
              cursor: "pointer",
            }}
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
}