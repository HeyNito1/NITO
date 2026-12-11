export default function ResearchGrid({
  children,
  gap = 68,
  index = false,
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
        columnGap: 54,
        rowGap: gap,
        width: "100%",
        alignItems: "start",
      }}
    >
      {children}
    </div>
  );
}