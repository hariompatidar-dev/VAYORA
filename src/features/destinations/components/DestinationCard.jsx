import { ArrowUpRight, Clock3, Heart, MapPin, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const MotionLink = motion.create(Link);

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

export default function DestinationCard({
  destination,
  index = 0,
  variant = "editorial",
  isFavorite = false,
  onFavorite,
  onView,
}) {
  if (variant === "listing") {
    return (
      <motion.article
        className="destination-listing-card"
        layout
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, delay: (index % 6) * 0.04 }}
      >
        <div className="listing-card-image-wrap">
          <img src={destination.image} alt={destination.alt} loading="lazy" />
          <span className="listing-card-region">{destination.region}</span>
          <button
            className={`listing-favorite ${isFavorite ? "is-favorite" : ""}`}
            type="button"
            aria-label={`${isFavorite ? "Remove" : "Add"} ${destination.name} to wishlist`}
            aria-pressed={isFavorite}
            onClick={() => onFavorite?.(destination.id)}
          >
            <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
          </button>
        </div>
        <div className="listing-card-content">
          <div className="listing-card-title-row">
            <div>
              <p className="listing-card-country">
                <MapPin size={12} /> {destination.country}
              </p>
              <h3>{destination.name}</h3>
            </div>
            <span className="listing-card-rating">
              <Star size={14} fill="currentColor" />{" "}
              {destination.rating.toFixed(1)}
              <small>({destination.reviewCount.toLocaleString("en-IN")})</small>
            </span>
          </div>
          <p className="listing-card-description">{destination.description}</p>
          <div className="listing-card-bottom">
            <span className="listing-card-duration">
              <Clock3 size={14} /> {destination.duration} days
            </span>
            <span className="listing-card-price">
              <small>From</small>
              <strong>{formatPrice(destination.startingPrice)}</strong>
            </span>
          </div>
          <div className="listing-card-actions">
            <Link
              className="listing-card-view"
              to={`/destinations/${destination.id}`}
            >
              View destination <ArrowUpRight size={16} />
            </Link>
            <button
              className="listing-card-quick"
              type="button"
              onClick={() => onView?.(destination)}
            >
              Quick look
            </button>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <MotionLink
      className="destination-card"
      to={`/destinations/${destination.id}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <img src={destination.image} alt={destination.alt} loading="lazy" />
      <span className="destination-card__veil" />
      <span className="destination-card__top">
        <span>{destination.region}</span>
        <ArrowUpRight size={18} />
      </span>
      <span className="destination-card__bottom">
        <span className="destination-card__name">{destination.name}</span>
        <span className="destination-card__note">{destination.note}</span>
      </span>
    </MotionLink>
  );
}
