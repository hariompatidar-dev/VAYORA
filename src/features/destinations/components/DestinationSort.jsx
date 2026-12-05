import { ArrowDownWideNarrow } from "lucide-react";

const options = [
  ["popularity", "Most popular"],
  ["rating", "Highest rated"],
  ["priceLow", "Price: low to high"],
  ["priceHigh", "Price: high to low"],
];

export default function DestinationSort({ value, onChange }) {
  return (
    <label className="destination-sort">
      <ArrowDownWideNarrow size={15} aria-hidden="true" />
      <span className="sr-only">Sort destinations</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Sort destinations"
      >
        {options.map(([optionValue, label]) => (
          <option value={optionValue} key={optionValue}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}
