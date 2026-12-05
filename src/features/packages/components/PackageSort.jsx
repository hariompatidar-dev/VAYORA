import { ArrowDownWideNarrow } from "lucide-react";

const sortOptions = [
  ["popular", "Most loved"],
  ["rating", "Highest rated"],
  ["priceLow", "Price: low to high"],
  ["priceHigh", "Price: high to low"],
  ["duration", "Shortest first"],
];

export default function PackageSort({ value, onChange }) {
  return (
    <label className="package-sort">
      <ArrowDownWideNarrow size={15} aria-hidden="true" />
      <span className="sr-only">Sort journeys</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Sort journeys"
      >
        {sortOptions.map(([option, label]) => (
          <option value={option} key={option}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}
