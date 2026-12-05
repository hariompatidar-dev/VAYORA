import { useState } from "react";
import { ArrowRight, CalendarDays, MapPin, Users } from "lucide-react";
import { useLocalStorage } from "../../../hooks/useLocalStorage.js";

export default function TripFinder() {
  const [destination, setDestination] = useLocalStorage(
    "vayora:trip:destination",
    "",
  );
  const [travelMonth, setTravelMonth] = useLocalStorage(
    "vayora:trip:month",
    "",
  );
  const [travelers, setTravelers] = useLocalStorage(
    "vayora:trip:travelers",
    "2 travelers",
  );
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const place = destination.trim() || "somewhere wonderful";
    setMessage(
      `Your ${travelers.toLowerCase()} escape to ${place} is taking shape. Tell us a little more when you’re ready.`,
    );
  }

  return (
    <div className="finder-wrap" id="plan">
      <form className="trip-finder" onSubmit={handleSubmit}>
        <label className="finder-field finder-field--destination">
          <span className="finder-icon">
            <MapPin size={18} />
          </span>
          <span className="finder-copy">
            <span className="finder-label">I’M DREAMING OF</span>
            <input
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
              placeholder="A place, a feeling…"
              aria-label="Destination"
            />
          </span>
        </label>
        <label className="finder-field">
          <span className="finder-icon">
            <CalendarDays size={18} />
          </span>
          <span className="finder-copy">
            <span className="finder-label">WHEN</span>
            <input
              type="month"
              aria-label="Travel month"
              value={travelMonth}
              onChange={(event) => setTravelMonth(event.target.value)}
            />
          </span>
        </label>
        <label className="finder-field finder-field--travelers">
          <span className="finder-icon">
            <Users size={18} />
          </span>
          <span className="finder-copy">
            <span className="finder-label">WHO’S GOING</span>
            <select
              value={travelers}
              onChange={(event) => setTravelers(event.target.value)}
              aria-label="Number of travelers"
            >
              <option>1 traveler</option>
              <option>2 travelers</option>
              <option>3 travelers</option>
              <option>4+ travelers</option>
            </select>
          </span>
        </label>
        <button
          className="finder-submit"
          type="submit"
          aria-label="Start planning"
        >
          <span>Find your journey</span>
          <ArrowRight size={18} />
        </button>
      </form>
      {message && (
        <p className="finder-feedback" role="status">
          {message}
        </p>
      )}
    </div>
  );
}
