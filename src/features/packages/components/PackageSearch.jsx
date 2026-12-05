import { Search, X } from "lucide-react";

export default function PackageSearch({ value, onChange }) {
  return (
    <label className="package-search">
      <Search size={18} aria-hidden="true" />
      <span className="sr-only">Search journeys</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Try a place, a feeling, a way to travel"
        aria-label="Search journeys"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear journey search"
        >
          <X size={16} />
        </button>
      )}
    </label>
  );
}
