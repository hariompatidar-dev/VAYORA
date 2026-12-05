import { Clock3, MapPin, Star } from "lucide-react";
import { Link } from "react-router-dom";

const price = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export default function PackageCard({ item, destination }) {
  return (
    <article className="package-card">
      <Link
        className="package-card__image"
        to={`/packages/${item.id}`}
        aria-label={`View ${item.title} tour package`}
      >
        <img src={item.image} alt={item.gallery[0].alt} loading="lazy" />
        <span className="package-card__category">{item.category}</span>
      </Link>
      <div className="package-card__body">
        <div className="package-card__topline">
          <span>
            <MapPin size={12} /> {destination?.name}, {destination?.country}
          </span>
          <strong>
            <Star size={14} fill="currentColor" /> {item.rating.toFixed(1)}{" "}
            <small>({item.reviewCount})</small>
          </strong>
        </div>
        <h3>
          <Link to={`/packages/${item.id}`}>{item.title}</Link>
        </h3>
        <p className="package-card__tagline">{item.tagline}</p>
        <div className="package-card__meta">
          <span>
            <Clock3 size={14} /> {item.durationDays} days
          </span>
          <span>
            From <strong>{price(item.price)}</strong>
          </span>
        </div>
        <Link className="package-card__link" to={`/packages/${item.id}`}>
          Explore this journey <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
