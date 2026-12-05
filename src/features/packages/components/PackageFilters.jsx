import { destinations } from "../../destinations/data/destinations.js";
import { packageCategories } from "../data/packages.js";

export default function PackageFilters({ filters, onChange, onClear }) {
  const setFilter = (key, value) =>
    onChange((current) => ({ ...current, [key]: value }));

  return (
    <aside className="package-filter-panel" aria-label="Tour package filters">
      <div className="package-filter-heading">
        <p className="package-kicker">FIND YOUR FIT</p>
        <h2>A few good filters.</h2>
      </div>
      <label className="package-filter-label" htmlFor="package-destination">
        Destination
      </label>
      <select
        id="package-destination"
        value={filters.destinationId}
        onChange={(event) => setFilter("destinationId", event.target.value)}
      >
        <option value="all">All destinations</option>
        {destinations.map((destination) => (
          <option key={destination.id} value={destination.id}>
            {destination.name}, {destination.country}
          </option>
        ))}
      </select>

      <label className="package-filter-label" htmlFor="package-duration">
        Duration
      </label>
      <select
        id="package-duration"
        value={filters.duration}
        onChange={(event) => setFilter("duration", event.target.value)}
      >
        <option value="all">Any duration</option>
        <option value="short">5 days or less</option>
        <option value="week">6–8 days</option>
        <option value="long">9 days or more</option>
      </select>

      <label className="package-filter-label" htmlFor="package-budget">
        Budget per person
      </label>
      <select
        id="package-budget"
        value={filters.budget}
        onChange={(event) => setFilter("budget", event.target.value)}
      >
        <option value="all">Any budget</option>
        <option value="under75">Under ₹75,000</option>
        <option value="75to150">₹75,000–₹1,50,000</option>
        <option value="150to225">₹1,50,000–₹2,25,000</option>
        <option value="over225">Over ₹2,25,000</option>
      </select>

      <label className="package-filter-label" htmlFor="package-category">
        Travel style
      </label>
      <select
        id="package-category"
        value={filters.category}
        onChange={(event) => setFilter("category", event.target.value)}
      >
        {packageCategories.map((category, index) => (
          <option key={category} value={index === 0 ? "all" : category}>
            {category}
          </option>
        ))}
      </select>
      <button className="package-filter-clear" type="button" onClick={onClear}>
        Clear filters
      </button>
    </aside>
  );
}
