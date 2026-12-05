import { useCallback, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { useLocalStorage } from "../../../hooks/useLocalStorage.js";
import PageHeader from "../../../components/common/PageHeader.jsx";
import DestinationFilters from "../components/DestinationFilters.jsx";
import DestinationGrid from "../components/DestinationGrid.jsx";
import DestinationSearch from "../components/DestinationSearch.jsx";
import DestinationSort from "../components/DestinationSort.jsx";
import {
  destinations,
  destinationCategories,
  destinationRegions,
} from "../data/destinations.js";
import useDestinationFilters from "../hooks/useDestinationFilters.js";
import "./destinations.css";

export default function DestinationsPage() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [wishlist, setWishlist] = useLocalStorage("vayora:wishlist", []);
  const discovery = useDestinationFilters(destinations);
  const closeFilters = useCallback(() => setFiltersOpen(false), []);
  const activeFilterCount =
    discovery.filters.categories.length +
    Number(discovery.filters.region !== "All destinations") +
    Number(
      discovery.filters.minBudget > 0 ||
        discovery.filters.maxBudget !== Infinity,
    ) +
    Number(
      discovery.filters.minDuration > 1 || discovery.filters.maxDuration < 30,
    ) +
    Number(discovery.filters.minRating > 0);

  const toggleFavorite = (id) =>
    setWishlist((current) => {
      const saved = Array.isArray(current) ? current : [];
      return saved.includes(id)
        ? saved.filter((item) => item !== id)
        : [...saved, id];
    });

  const toggleCategory = (category) => {
    const categories = discovery.filters.categories.includes(category)
      ? discovery.filters.categories.filter((item) => item !== category)
      : [...discovery.filters.categories, category];
    discovery.updateFilter("categories", categories);
  };

  return (
    <main className="destinations-page">
      <PageHeader
        breadcrumbs={[{ label: "Destinations" }]}
        eyebrow="A WORLD OF YOUR OWN MAKING"
        title="Find your kind of elsewhere."
        description="The places that stay with you have a way of finding you. Start somewhere that feels like yours."
      >
        <DestinationSearch
          value={discovery.query}
          onChange={discovery.setSearch}
        />
      </PageHeader>

      <section id="destination-discovery" className="destination-discovery">
        <div className="destination-discovery-inner mx-auto max-w-7xl px-6 lg:px-12">
          <div className="destination-intro-row">
            <div>
              <p className="destination-kicker">
                A LITTLE FURTHER, A LITTLE CLOSER
              </p>
              <h2>Browse by region.</h2>
            </div>
            <p>
              For the faraway feeling, the familiar rhythm, and everything you
              haven’t imagined yet.
            </p>
          </div>

          <nav
            className="destination-region-nav"
            aria-label="Browse destinations by region"
          >
            {destinationRegions.map((region) => (
              <button
                type="button"
                key={region}
                className={
                  discovery.filters.region === region ? "is-active" : ""
                }
                aria-pressed={discovery.filters.region === region}
                onClick={() => discovery.updateFilter("region", region)}
              >
                {region}
              </button>
            ))}
          </nav>

          <div
            className="destination-category-row"
            aria-label="Filter by experience"
          >
            <span>Find your feeling</span>
            {destinationCategories.map((category) => (
              <button
                type="button"
                key={category}
                className={
                  discovery.filters.categories.includes(category)
                    ? "is-selected"
                    : ""
                }
                aria-pressed={discovery.filters.categories.includes(category)}
                onClick={() => toggleCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="destination-results-layout">
            <DestinationFilters
              filters={discovery.filters}
              updateFilter={discovery.updateFilter}
              onClear={discovery.clearFilters}
              open={filtersOpen}
              onClose={closeFilters}
            />
            <div className="destination-results">
              <div className="destination-results-toolbar">
                <div className="destination-results-count">
                  <span className="destination-kicker">YOUR NEXT STORY</span>
                  <p>
                    <strong>{discovery.filteredDestinations.length}</strong>{" "}
                    {discovery.filteredDestinations.length === 1
                      ? "destination"
                      : "destinations"}{" "}
                    to explore
                  </p>
                </div>
                <div className="destination-results-controls">
                  <button
                    className="destination-mobile-filter-button"
                    type="button"
                    onClick={() => setFiltersOpen(true)}
                    aria-haspopup="dialog"
                  >
                    <SlidersHorizontal size={16} /> Filters
                    {activeFilterCount > 0 && <span>{activeFilterCount}</span>}
                  </button>
                  <DestinationSort
                    value={discovery.sortBy}
                    onChange={discovery.setSortBy}
                  />
                </div>
              </div>
              <DestinationGrid
                destinations={discovery.visibleDestinations}
                wishlist={Array.isArray(wishlist) ? wishlist : []}
                onFavorite={toggleFavorite}
                hasMore={discovery.hasMore}
                onLoadMore={discovery.loadMore}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
