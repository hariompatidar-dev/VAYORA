import { useMemo, useState } from "react";
import { ArrowRight, BedDouble, MapPin, Star } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader.jsx";
import { hotels } from "../data/hotels.js";
import "../../../components/common/EditorialPages.css";

const destinations = [
  ...new Map(
    hotels.map((hotel) => [hotel.destinationId, hotel.destination]),
  ).values(),
];
const currency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export default function HotelsPage() {
  const [query, setQuery] = useState("");
  const [destinationId, setDestinationId] = useState("all");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [search, setSearch] = useState({ query: "", destinationId: "all" });
  const [selectedHotel, setSelectedHotel] = useState(null);
  const results = useMemo(
    () =>
      hotels.filter((hotel) => {
        const matchesDestination =
          search.destinationId === "all" ||
          hotel.destinationId === search.destinationId;
        const text =
          `${hotel.name} ${hotel.destination?.name} ${hotel.destination?.country} ${hotel.style}`.toLowerCase();
        return matchesDestination && text.includes(search.query.toLowerCase());
      }),
    [search],
  );

  function submitSearch(event) {
    event.preventDefault();
    setSearch({ query: query.trim(), destinationId });
    setSelectedHotel(null);
  }

  return (
    <main className="feature-page hotels-page">
      <PageHeader
        breadcrumbs={[{ label: "Hotels" }]}
        eyebrow="A GOOD PLACE TO LAND"
        title="Stay somewhere with a story."
        description="Thoughtful small hotels, guesthouses and hideaways selected for the feeling of being there."
      />
      <section className="feature-section">
        <div className="feature-section-inner">
          <form className="feature-search-panel" onSubmit={submitSearch}>
            <div className="feature-search-heading">
              <div>
                <p className="feature-kicker">FIND YOUR PLACE</p>
                <h2>Make yourself at home.</h2>
              </div>
              <BedDouble size={21} aria-hidden="true" />
            </div>
            <div className="feature-form-grid feature-form-grid--hotels">
              <label className="feature-field feature-field--wide">
                <span>Hotel or place</span>
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Try Kyoto, a riad, or a garden stay"
                />
              </label>
              <label className="feature-field">
                <span>Destination</span>
                <select
                  value={destinationId}
                  onChange={(event) => setDestinationId(event.target.value)}
                >
                  <option value="all">Anywhere</option>
                  {destinations.map((place) => (
                    <option value={place.id} key={place.id}>
                      {place.name}, {place.country}
                    </option>
                  ))}
                </select>
              </label>
              <label className="feature-field">
                <span>Check in</span>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(event) => setCheckIn(event.target.value)}
                />
              </label>
              <label className="feature-field">
                <span>Check out</span>
                <input
                  type="date"
                  min={checkIn || undefined}
                  value={checkOut}
                  onChange={(event) => setCheckOut(event.target.value)}
                />
              </label>
              <label className="feature-field">
                <span>Guests</span>
                <select
                  value={guests}
                  onChange={(event) => setGuests(event.target.value)}
                >
                  <option value="1">1 guest</option>
                  <option value="2">2 guests</option>
                  <option value="3">3 guests</option>
                  <option value="4">4 guests</option>
                </select>
              </label>
              <button className="feature-submit" type="submit">
                Find a stay <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </form>

          <div className="feature-results-heading">
            <div>
              <p className="feature-kicker">STAYS WITH CHARACTER</p>
              <h2>{results.length} considered stays</h2>
            </div>
            <p>
              {checkIn && checkOut
                ? `${checkIn} — ${checkOut} · ${guests} ${guests === "1" ? "guest" : "guests"}`
                : "Rates shown per room, per night"}
            </p>
          </div>
          <div className="hotel-results-grid">
            {results.map((hotel) => (
              <article className="hotel-result-card" key={hotel.id}>
                <div className="hotel-result-image">
                  <img
                    src={hotel.image}
                    alt={hotel.destination?.alt || hotel.name}
                    loading="lazy"
                  />
                  <span>{hotel.style}</span>
                </div>
                <div className="hotel-result-copy">
                  <p className="hotel-result-location">
                    <MapPin size={13} aria-hidden="true" />
                    {hotel.destination?.name}, {hotel.destination?.country}
                  </p>
                  <div className="hotel-result-title">
                    <h3>{hotel.name}</h3>
                    <span aria-label={`${hotel.rating} out of 5 stars`}>
                      <Star size={14} fill="currentColor" aria-hidden="true" />
                      {hotel.rating} <small>({hotel.reviews})</small>
                    </span>
                  </div>
                  <p className="hotel-result-note">{hotel.note}</p>
                  <ul className="hotel-amenities">
                    {hotel.amenities.map((amenity) => (
                      <li key={amenity}>{amenity}</li>
                    ))}
                  </ul>
                  <div className="hotel-result-bottom">
                    <span>
                      From <strong>{currency(hotel.price)}</strong>
                      <small> / night</small>
                    </span>
                    <button
                      type="button"
                      aria-pressed={selectedHotel === hotel.id}
                      onClick={() =>
                        setSelectedHotel(
                          selectedHotel === hotel.id ? null : hotel.id,
                        )
                      }
                    >
                      {selectedHotel === hotel.id
                        ? "Added to your stay"
                        : "Choose stay"}{" "}
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
            {!results.length && (
              <div className="feature-empty-state">
                <p className="feature-kicker">NO STAYS FOUND</p>
                <h2>Try a different place.</h2>
                <p>Clear the destination or search for another hotel style.</p>
              </div>
            )}
          </div>
          {selectedHotel && (
            <p className="feature-status" role="status">
              Stay saved for this browser session. You can keep exploring before
              you decide.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
