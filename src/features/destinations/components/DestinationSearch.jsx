import { Search, X } from "lucide-react";

export default function DestinationSearch({ value, onChange, className = "" }) {
  return (
    <label className={`destination-search ${className}`}>
      <Search aria-hidden="true" size={18} />
      <span className="sr-only">Search destinations</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Where would you like to go?"
        aria-label="Search destinations"
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange("")}
        >
          <X size={16} />
        </button>
      )}
    </label>
  );
}
