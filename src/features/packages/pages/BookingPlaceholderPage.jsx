import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  MapPin,
} from "lucide-react";
import { destinations } from "../../destinations/data/destinations.js";
import { packages } from "../data/packages.js";
import "./bookingPlaceholder.css";

const currency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export default function BookingPlaceholderPage() {
  const { packageId } = useParams();
  const item = packages.find((tour) => tour.id === packageId);
  if (!item) {
    return (
      <main className="booking-placeholder">
        <div className="booking-placeholder-card">
          <p className="package-kicker">NOT ON THIS MAP</p>
          <h1>
            We couldn’t find
            <br />
            <em>that journey.</em>
          </h1>
          <Link to="/packages" className="booking-placeholder-primary">
            Browse journeys <ArrowRight size={16} />
          </Link>
        </div>
      </main>
    );
  }
  const destination = destinations.find(
    (place) => place.id === item.destinationId,
  );

  return (
    <main className="booking-placeholder">
      <div className="booking-placeholder-card">
        <span className="booking-placeholder-icon">
          <Check size={20} />
        </span>
        <p className="package-kicker">A FRONTEND BOOKING PREVIEW</p>
        <h1>
          Your journey
          <br />
          <em>is ready to review.</em>
        </h1>
        <p className="booking-placeholder-copy">
          Your selection is here, but no reservation has been made and no
          payment is being collected in this demo.
        </p>
        <div className="booking-selection">
          <img src={item.image} alt={item.gallery[0].alt} />
          <div>
            <span>
              <MapPin size={12} /> {destination?.name}, {destination?.country}
            </span>
            <strong>{item.title}</strong>
            <small>
              <CalendarDays size={13} /> {item.durationDays} days · From{" "}
              {currency(item.price)} per person
            </small>
          </div>
        </div>
        <div className="booking-placeholder-actions">
          <Link
            to={`/packages/${item.id}`}
            className="booking-placeholder-back"
          >
            <ArrowLeft size={15} /> Back to journey
          </Link>
          <Link to="/packages" className="booking-placeholder-primary">
            Explore more journeys <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </main>
  );
}
