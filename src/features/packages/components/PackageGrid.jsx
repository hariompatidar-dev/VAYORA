import PackageCard from "./PackageCard.jsx";

export default function PackageGrid({ packages, destinationById }) {
  if (!packages.length) {
    return (
      <div className="package-empty-state">
        <span>NO JOURNEYS FOUND</span>
        <h3>Let’s open the map a little wider.</h3>
        <p>Try a different search or clear one of your filters.</p>
      </div>
    );
  }

  return (
    <div className="package-grid">
      {packages.map((item) => (
        <PackageCard
          key={item.id}
          item={item}
          destination={destinationById[item.destinationId]}
        />
      ))}
    </div>
  );
}
