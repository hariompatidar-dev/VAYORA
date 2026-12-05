import { useMemo, useState } from "react";

const initialFilters = {
  destinationId: "all",
  duration: "all",
  budget: "all",
  category: "all",
};

export default function usePackageFilters(packageList) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState(initialFilters);
  const [sortBy, setSortBy] = useState("popular");

  const visiblePackages = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const matched = packageList.filter((item) => {
      const matchesQuery =
        !normalizedQuery ||
        [
          item.title,
          item.destinationName,
          item.tagline,
          item.description,
          item.category,
        ].some((value) => value?.toLowerCase().includes(normalizedQuery));
      const matchesDestination =
        filters.destinationId === "all" ||
        item.destinationId === filters.destinationId;
      const duration = item.durationDays;
      const matchesDuration =
        filters.duration === "all" ||
        (filters.duration === "short" && duration <= 5) ||
        (filters.duration === "week" && duration >= 6 && duration <= 8) ||
        (filters.duration === "long" && duration >= 9);
      const price = item.price;
      const matchesBudget =
        filters.budget === "all" ||
        (filters.budget === "under75" && price < 75000) ||
        (filters.budget === "75to150" && price >= 75000 && price <= 150000) ||
        (filters.budget === "150to225" && price > 150000 && price <= 225000) ||
        (filters.budget === "over225" && price > 225000);
      const matchesCategory =
        filters.category === "all" || item.category === filters.category;
      return (
        matchesQuery &&
        matchesDestination &&
        matchesDuration &&
        matchesBudget &&
        matchesCategory
      );
    });

    const sorters = {
      popular: (a, b) => b.popularity - a.popularity,
      rating: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
      priceLow: (a, b) => a.price - b.price,
      priceHigh: (a, b) => b.price - a.price,
      duration: (a, b) => a.durationDays - b.durationDays,
    };
    return matched.sort(sorters[sortBy] ?? sorters.popular);
  }, [packageList, query, filters, sortBy]);

  const clearFilters = () => {
    setQuery("");
    setFilters(initialFilters);
    setSortBy("popular");
  };

  return {
    query,
    setQuery,
    filters,
    setFilters,
    sortBy,
    setSortBy,
    visiblePackages,
    clearFilters,
  };
}
