import { useEffect } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import {
  destinationCategories,
  destinationRegions,
} from "../data/destinations.js";

const budgetOptions = [
  [0, "No minimum"],
  [25000, "₹25,000"],
  [50000, "₹50,000"],
  [75000, "₹75,000"],
  [100000, "₹1,00,000"],
  [150000, "₹1,50,000"],
];
const maximumOptions = [
  [Infinity, "No maximum"],
  [50000, "₹50,000"],
  [75000, "₹75,000"],
  [100000, "₹1,00,000"],
  [150000, "₹1,50,000"],
  [250000, "₹2,50,000"],
];
const durations = [1, 3, 5, 7, 10, 14, 21, 30];

function FilterFields({ filters, updateFilter, onClear, onClose, idSuffix }) {
  const toggleCategory = (category) => {
    const categories = filters.categories.includes(category)
      ? filters.categories.filter((item) => item !== category)
      : [...filters.categories, category];
    updateFilter("categories", categories);
  };

  return (
    <>
      <div className="destination-filter-heading">
        <div>
          <p className="destination-kicker">MAKE IT YOURS</p>
          <h2>Refine your search</h2>
        </div>
        {onClose && (
          <button
            className="filter-close"
            type="button"
            onClick={onClose}
            aria-label="Close filters"
          >
            <X size={20} />
          </button>
        )}
      </div>
      <label className="filter-label" htmlFor={`filter-region-${idSuffix}`}>
        Region
      </label>
      <select
        id={`filter-region-${idSuffix}`}
        className="filter-select"
        value={filters.region}
        onChange={(event) => updateFilter("region", event.target.value)}
      >
        {destinationRegions.map((region) => (
          <option key={region}>{region}</option>
        ))}
      </select>

      <fieldset className="filter-fieldset">
        <legend className="filter-label">Experience</legend>
        <div className="filter-checks">
          {destinationCategories.map((category) => (
            <label className="filter-check" key={category}>
              <input
                type="checkbox"
                checked={filters.categories.includes(category)}
                onChange={() => toggleCategory(category)}
              />
              <span>{category}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="filter-fieldset">
        <legend className="filter-label">Budget per person</legend>
        <div className="filter-range-row">
          <label>
            <span>From</span>
            <select
              className="filter-select"
              value={filters.minBudget}
              onChange={(event) =>
                updateFilter("minBudget", Number(event.target.value))
              }
              aria-label="Minimum budget"
            >
              {budgetOptions.map(([value, label]) => (
                <option value={value} key={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>To</span>
            <select
              className="filter-select"
              value={filters.maxBudget === Infinity ? "any" : filters.maxBudget}
              onChange={(event) =>
                updateFilter(
                  "maxBudget",
                  event.target.value === "any"
                    ? Infinity
                    : Number(event.target.value),
                )
              }
              aria-label="Maximum budget"
            >
              {maximumOptions.map(([value, label]) => (
                <option value={value === Infinity ? "any" : value} key={label}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </fieldset>

      <fieldset className="filter-fieldset">
        <legend className="filter-label">Trip duration</legend>
        <div className="filter-range-row">
          <label>
            <span>At least</span>
            <select
              className="filter-select"
              value={filters.minDuration}
              onChange={(event) =>
                updateFilter("minDuration", Number(event.target.value))
              }
              aria-label="Minimum trip duration"
            >
              {durations.slice(0, -1).map((days) => (
                <option value={days} key={days}>
                  {days} days
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Up to</span>
            <select
              className="filter-select"
              value={filters.maxDuration}
              onChange={(event) =>
                updateFilter("maxDuration", Number(event.target.value))
              }
              aria-label="Maximum trip duration"
            >
              {durations.slice(2).map((days) => (
                <option value={days} key={days}>
                  {days} days
                </option>
              ))}
            </select>
          </label>
        </div>
      </fieldset>

      <fieldset className="filter-fieldset">
        <legend className="filter-label">Minimum guest rating</legend>
        <div className="rating-options">
          {[0, 4.5, 4.7, 4.9].map((rating) => (
            <button
              type="button"
              className={filters.minRating === rating ? "is-selected" : ""}
              key={rating}
              onClick={() => updateFilter("minRating", rating)}
              aria-pressed={filters.minRating === rating}
            >
              {rating === 0 ? "Any" : `${rating}+`}
            </button>
          ))}
        </div>
      </fieldset>
      <button className="filter-clear" type="button" onClick={onClear}>
        Clear all filters
      </button>
    </>
  );
}

export default function DestinationFilters({
  filters,
  updateFilter,
  onClear,
  open = false,
  onClose,
}) {
  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <>
      <aside
        className="destination-filter-sidebar"
        aria-label="Destination filters"
      >
        <FilterFields
          filters={filters}
          updateFilter={updateFilter}
          onClear={onClear}
          idSuffix="desktop"
        />
      </aside>
      {open && (
        <div
          className="filter-drawer-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <aside
            className="destination-filter-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Filter destinations"
          >
            <FilterFields
              filters={filters}
              updateFilter={updateFilter}
              onClear={onClear}
              onClose={onClose}
              idSuffix="mobile"
            />
            <button className="filter-apply" type="button" onClick={onClose}>
              <SlidersHorizontal size={16} /> Show destinations
            </button>
          </aside>
        </div>
      )}
    </>
  );
}
