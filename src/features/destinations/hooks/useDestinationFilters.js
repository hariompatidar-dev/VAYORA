import { useMemo, useState } from "react";

const initialFilters = {
  region: "All destinations",
  categories: [],
  minBudget: 0,
  maxBudget: Infinity,
  minDuration: 1,
  maxDuration: 30,
  minRating: 0,
};

export default function useDestinationFilters(destinationList) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState(initialFilters);
  const [sortBy, setSortBy] = useState("popularity");
  const [visibleCount, setVisibleCount] = useState(6);

  const updateFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }));
    setVisibleCount(6);
  };

  const setSearch = (value) => {
    setQuery(value);
    setVisibleCount(6);
  };

  const filteredDestinations = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const results = destinationList.filter((destination) => {
      const matchesQuery =
        !normalizedQuery ||
        [
          destination.name,
          destination.country,
          destination.region,
          destination.category,
          destination.description,
        ].some((value) => value.toLowerCase().includes(normalizedQuery));
      const matchesRegion =
        filters.region === "All destinations" ||
        destination.region === filters.region;
      const matchesCategory =
        filters.categories.length === 0 ||
        filters.categories.includes(destination.category);
      return (
        matchesQuery &&
        matchesRegion &&
        matchesCategory &&
        destination.startingPrice >= filters.minBudget &&
        destination.startingPrice <= filters.maxBudget &&
        destination.duration >= filters.minDuration &&
        destination.duration <= filters.maxDuration &&
        destination.rating >= filters.minRating
      );
    });

    const sorters = {
      popularity: (a, b) => b.popularity - a.popularity,
      rating: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
      priceLow: (a, b) => a.startingPrice - b.startingPrice,
      priceHigh: (a, b) => b.startingPrice - a.startingPrice,
    };
    return results.sort(sorters[sortBy] ?? sorters.popularity);
  }, [destinationList, filters, query, sortBy]);

  const visibleDestinations = filteredDestinations.slice(0, visibleCount);
  const clearFilters = () => {
    setQuery("");
    setFilters(initialFilters);
    setSortBy("popularity");
    setVisibleCount(6);
  };

  return {
    query,
    setSearch,
    filters,
    setFilters,
    updateFilter,
    sortBy,
    setSortBy,
    filteredDestinations,
    visibleDestinations,
    visibleCount,
    hasMore: visibleCount < filteredDestinations.length,
    loadMore: () => setVisibleCount((count) => count + 6),
    clearFilters,
  };
}
