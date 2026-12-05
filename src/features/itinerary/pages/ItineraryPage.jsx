import { useState } from "react";
import { CalendarDays, Check, ChevronDown, MapPin, Users } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader.jsx";
import { packages } from "../../packages/data/packages.js";
import "../../../components/common/EditorialPages.css";

const sampleTrip =
  packages.find((item) => item.id === "lanterns-of-kyoto") || packages[0];

function readSavedTrip() {
  try {
    return JSON.parse(
      window.localStorage.getItem("vayora:itinerary") || "null",
    );
  } catch {
    return null;
  }
}

export default function ItineraryPage() {
  const [openDay, setOpenDay] = useState(1);
  const [saved, setSaved] = useState(
    () => readSavedTrip()?.packageId === sampleTrip.id,
  );

  function toggleSaved() {
    if (saved) {
      window.localStorage.removeItem("vayora:itinerary");
      setSaved(false);
      return;
    }
    window.localStorage.setItem(
      "vayora:itinerary",
      JSON.stringify({ packageId: sampleTrip.id }),
    );
    setSaved(true);
  }

  return (
    <main className="feature-page itinerary-page">
      <PageHeader
        breadcrumbs={[{ label: "My Itinerary" }]}
        eyebrow="YOUR TRIP, AT YOUR PACE"
        title="The shape of a good week."
        description="A day-by-day look at a sample Vayora journey. Save it to this browser while you make it your own."
      />
      <section className="feature-section">
        <div className="feature-section-inner itinerary-layout">
          <div className="itinerary-main">
            <div className="itinerary-trip-heading">
              <div>
                <p className="feature-kicker">SAMPLE JOURNEY</p>
                <h2>{sampleTrip.title}</h2>
                <p>{sampleTrip.tagline}</p>
              </div>
              <button
                type="button"
                className={`itinerary-save${saved ? " is-saved" : ""}`}
                aria-pressed={saved}
                onClick={toggleSaved}
              >
                {saved ? (
                  <>
                    <Check size={15} /> Saved on this device
                  </>
                ) : (
                  "Save this itinerary"
                )}
              </button>
            </div>
            <div className="itinerary-day-list">
              {sampleTrip.itinerary.map((day) => {
                const expanded = openDay === day.day;
                return (
                  <article
                    className={`itinerary-entry${expanded ? " is-open" : ""}`}
                    key={day.day}
                  >
                    <h3>
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={`trip-day-${day.day}`}
                        onClick={() => setOpenDay(expanded ? null : day.day)}
                      >
                        <span>DAY {String(day.day).padStart(2, "0")}</span>
                        <strong>{day.title}</strong>
                        <ChevronDown size={16} aria-hidden="true" />
                      </button>
                    </h3>
                    {expanded && (
                      <div
                        id={`trip-day-${day.day}`}
                        className="itinerary-entry-copy"
                      >
                        <p>{day.description}</p>
                        <span>
                          <MapPin size={13} aria-hidden="true" /> A thoughtfully
                          paced day in Kyoto
                        </span>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
          <aside className="itinerary-overview">
            <img src={sampleTrip.image} alt={sampleTrip.gallery[0].alt} />
            <p className="feature-kicker">THE TRIP AT A GLANCE</p>
            <h2>Kyoto, Japan</h2>
            <p>{sampleTrip.description}</p>
            <div>
              <CalendarDays size={15} aria-hidden="true" />
              <span>{sampleTrip.durationDays} days, gently planned</span>
            </div>
            <div>
              <Users size={15} aria-hidden="true" />
              <span>{sampleTrip.groupSize}</span>
            </div>
            {saved && (
              <p className="itinerary-saved-note" role="status">
                This itinerary is saved in your browser.
              </p>
            )}
          </aside>
        </div>
      </section>
    </main>
  );
}
