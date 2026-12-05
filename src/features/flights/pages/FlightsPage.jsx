import { useMemo, useState } from "react";
import { ArrowRight, Plane, PlaneTakeoff } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader.jsx";
import { airports, flights } from "../data/flights.js";
import "../../../components/common/EditorialPages.css";

const airportByCode = Object.fromEntries(
  airports.map((airport) => [airport.code, airport]),
);
const currency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export default function FlightsPage() {
  const [origin, setOrigin] = useState("DEL");
  const [destination, setDestination] = useState("BOM");
  const [departure, setDeparture] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [sortBy, setSortBy] = useState("recommended");
  const [search, setSearch] = useState({ origin: "DEL", destination: "BOM" });
  const [selectedFlight, setSelectedFlight] = useState(null);
  const results = useMemo(
    () =>
      flights
        .filter(
          (flight) =>
            flight.origin === search.origin &&
            flight.destination === search.destination,
        )
        .sort((a, b) =>
          sortBy === "price"
            ? a.price - b.price
            : a.depart.localeCompare(b.depart),
        ),
    [search, sortBy],
  );

  function submitSearch(event) {
    event.preventDefault();
    setSearch({ origin, destination });
    setSelectedFlight(null);
  }

  return (
    <main className="feature-page flights-page">
      <PageHeader
        breadcrumbs={[{ label: "Flights" }]}
        eyebrow="THE WAY THERE, THOUGHTFULLY CHOSEN"
        title="A good journey starts in the air."
        description="Compare a small selection of sample routes and find a flight that leaves room for the trip ahead."
      />
      <section className="feature-section">
        <div className="feature-section-inner">
          <form className="feature-search-panel" onSubmit={submitSearch}>
            <div className="feature-search-heading">
              <div>
                <p className="feature-kicker">FLIGHT FINDER</p>
                <h2>Where are you headed?</h2>
              </div>
              <PlaneTakeoff size={21} aria-hidden="true" />
            </div>
            <div className="feature-form-grid feature-form-grid--flights">
              <label className="feature-field">
                <span>From</span>
                <select
                  required
                  value={origin}
                  onChange={(event) => setOrigin(event.target.value)}
                >
                  {airports.map((airport) => (
                    <option value={airport.code} key={airport.code}>
                      {airport.city} · {airport.code}
                    </option>
                  ))}
                </select>
              </label>
              <label className="feature-field">
                <span>To</span>
                <select
                  required
                  value={destination}
                  onChange={(event) => setDestination(event.target.value)}
                >
                  {airports.map((airport) => (
                    <option value={airport.code} key={airport.code}>
                      {airport.city} · {airport.code}
                    </option>
                  ))}
                </select>
              </label>
              <label className="feature-field">
                <span>Departure</span>
                <input
                  type="date"
                  value={departure}
                  onChange={(event) => setDeparture(event.target.value)}
                />
              </label>
              <label className="feature-field">
                <span>Return</span>
                <input
                  type="date"
                  min={departure || undefined}
                  value={returnDate}
                  onChange={(event) => setReturnDate(event.target.value)}
                />
              </label>
              <label className="feature-field">
                <span>Passengers</span>
                <select
                  value={passengers}
                  onChange={(event) => setPassengers(event.target.value)}
                >
                  <option value="1">1 passenger</option>
                  <option value="2">2 passengers</option>
                  <option value="3">3 passengers</option>
                  <option value="4">4 passengers</option>
                </select>
              </label>
              <button className="feature-submit" type="submit">
                Search flights <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </form>

          <div className="feature-results-heading">
            <div>
              <p className="feature-kicker">SAMPLE FARES · ECONOMY</p>
              <h2>{results.length} flights to compare</h2>
            </div>
            <label className="feature-sort">
              Sort by{" "}
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
              >
                <option value="recommended">Departure time</option>
                <option value="price">Lowest price</option>
              </select>
            </label>
          </div>
          <div className="flight-results-list">
            {results.map((flight) => {
              const from = airportByCode[flight.origin];
              const to = airportByCode[flight.destination];
              return (
                <article className="flight-result-card" key={flight.id}>
                  <div className="flight-airline-mark">
                    <Plane size={18} aria-hidden="true" />
                    <span>{flight.airline}</span>
                    <small>{flight.flightNo}</small>
                  </div>
                  <div className="flight-route">
                    <div>
                      <strong>{flight.depart}</strong>
                      <span>{from.city}</span>
                      <small>{from.code}</small>
                    </div>
                    <div className="flight-route-line">
                      <span>{flight.duration}</span>
                      <i />
                      <small>{flight.stops}</small>
                    </div>
                    <div>
                      <strong>{flight.arrive}</strong>
                      <span>{to.city}</span>
                      <small>{to.code}</small>
                    </div>
                  </div>
                  <div className="flight-price">
                    <span>{flight.cabin}</span>
                    <strong>{currency(flight.price)}</strong>
                    <small>per passenger, one way</small>
                    <button
                      type="button"
                      aria-pressed={selectedFlight === flight.id}
                      onClick={() =>
                        setSelectedFlight(
                          selectedFlight === flight.id ? null : flight.id,
                        )
                      }
                    >
                      {selectedFlight === flight.id
                        ? "Selected"
                        : "Select flight"}{" "}
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
            {!results.length && (
              <div className="feature-empty-state">
                <p className="feature-kicker">NO SAMPLE FARES</p>
                <h2>Try another route.</h2>
                <p>
                  These frontend demo routes are limited to the destinations in
                  the menu.
                </p>
              </div>
            )}
          </div>
          {selectedFlight && (
            <p className="feature-status" role="status">
              Flight selected for {passengers}{" "}
              {passengers === "1" ? "passenger" : "passengers"}
              {departure ? ` · departing ${departure}` : ""}
              {returnDate ? ` · returning ${returnDate}` : ""}. No booking has
              been made.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
