import { useState } from "react";
import { indexCards } from "../mocks/researchData";

export function useResearchFilters() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);

  function toggleCategory(category) {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category]
    );
  }

  const visible =
    selectedCategories.length === 0
      ? indexCards
      : indexCards.filter((card) =>
          selectedCategories.includes(card.category)
        );

  function reset() {
    setSelectedCategories([]);
  }

  return {
    visible,
    filtersOpen,
    setFiltersOpen,
    selectedCategories,
    toggleCategory,
    reset,
  };
}