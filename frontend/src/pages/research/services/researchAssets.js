export const asset = (name) =>
  `/assets/research/${encodeURIComponent(name)}.svg`;

export const contourImage = (index) =>
  index % 2 === 0
    ? "Screenshot 2026-10-15 70833 4"
    : "dark";