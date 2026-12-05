import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  Star,
} from "lucide-react";
import PageHeader from "../../../components/common/PageHeader.jsx";
import PhotoGallery from "../../../components/common/PhotoGallery.jsx";
import PackageCard from "../../packages/components/PackageCard.jsx";
import { packages } from "../../packages/data/packages.js";
import { destinations } from "../data/destinations.js";
import { destinationDetails } from "../data/destinationDetails.js";
import "../../packages/pages/packages.css";
import "./destinationDetails.css";

const destinationById = Object.fromEntries(
  destinations.map((item) => [item.id, item]),
);
const currency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

function MissingDestination() {
  return (
    <main className="detail-not-found">
      <p className="destination-kicker">A SMALL DETOUR</p>
      <h1>
        We couldn’t find
        <br />
        <em>that place.</em>
      </h1>
      <p>
        It may have moved off the map. There are plenty of other places waiting
        to be found.
      </p>
      <Link className="detail-solid-link" to="/destinations">
        Back to destinations <ArrowRight size={16} />
      </Link>
    </main>
  );
}

function RelatedDestination({ destination }) {
  return (
    <Link
      className="related-destination"
      to={`/destinations/${destination.id}`}
    >
      <img src={destination.image} alt={destination.alt} loading="lazy" />
      <span className="related-destination__region">{destination.region}</span>
      <span className="related-destination__name">{destination.name}</span>
      <span className="related-destination__country">
        {destination.country} <ArrowUpRight size={14} />
      </span>
    </Link>
  );
}

export default function DestinationDetailsPage() {
  const { destinationId } = useParams();
  const destination = destinationById[destinationId];
  const details = destinationDetails[destinationId];

  if (!destination || !details) return <MissingDestination />;

  const destinationPackages = packages.filter(
    (item) => item.destinationId === destination.id,
  );
  const relatedDestinations = destinations
    .filter(
      (item) =>
        item.id !== destination.id &&
        (item.region === destination.region ||
          item.category === destination.category),
    )
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 3);

  return (
    <main className="destination-detail-page">
      <PageHeader
        breadcrumbs={[
          { label: "Destinations", href: "/destinations" },
          { label: destination.name },
        ]}
        eyebrow={`${destination.region.toUpperCase()} · ${destination.category.toUpperCase()}`}
        title={`${destination.name}, ${destination.country}`}
        description={`${destination.note}.`}
        accentImage={destination.image}
        accentAlt={destination.alt}
      >
        <a className="destination-hero-jump" href="#destination-story">
          Read the field notes <ArrowRight size={15} />
        </a>
      </PageHeader>

      <section className="destination-detail-story" id="destination-story">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="destination-story-grid">
            <div>
              <p className="destination-kicker">A SENSE OF PLACE</p>
              <h2>
                Somewhere to
                <br />
                <em>settle into.</em>
              </h2>
            </div>
            <div className="destination-story-copy">
              <p>{details.intro}</p>
              <p className="destination-story-footnote">
                Considered journeys, made around the way you want to feel.
              </p>
            </div>
          </div>
          <div className="destination-overview-strip">
            <div>
              <Star size={17} />
              <span>TRAVELER RATING</span>
              <strong>
                {destination.rating.toFixed(1)}{" "}
                <small>
                  ({destination.reviewCount.toLocaleString("en-IN")} reviews)
                </small>
              </strong>
            </div>
            <div>
              <Clock3 size={17} />
              <span>IDEAL STAY</span>
              <strong>{destination.duration} days</strong>
            </div>
            <div>
              <MapPin size={17} />
              <span>REGION</span>
              <strong>{destination.region}</strong>
            </div>
            <div>
              <CalendarDays size={17} />
              <span>TRIPS FROM</span>
              <strong>{currency(destination.startingPrice)}</strong>
            </div>
          </div>

          <section
            className="destination-travel-section"
            aria-labelledby="destination-travel-title"
          >
            <div className="destination-section-heading">
              <p className="destination-kicker">THE DETAILS THAT HELP</p>
              <h2 id="destination-travel-title">Travel, at your pace.</h2>
              <p>
                A few useful things to know as you begin imagining the journey.
              </p>
            </div>
            <div className="destination-travel-grid">
              <div className="destination-travel-note">
                <span>WHEN TO COME</span>
                <h3>Best time to visit</h3>
                <p>{details.bestTime}</p>
              </div>
              <div className="destination-travel-facts">
                {Object.entries(details.travelInfo).map(([key, value]) => (
                  <div key={key}>
                    <span>
                      {key === "gettingAround"
                        ? "GETTING AROUND"
                        : key
                            .replace(/[A-Z]/g, (letter) => ` ${letter}`)
                            .toUpperCase()}
                    </span>
                    <p>{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section
            className="destination-discover-section"
            aria-labelledby="destination-discover-title"
          >
            <div className="destination-section-heading">
              <p className="destination-kicker">A FEW PLACES TO START</p>
              <h2 id="destination-discover-title">Find your way around.</h2>
            </div>
            <div className="destination-discover-grid">
              <div className="destination-list-block">
                <h3>Worth a little wandering</h3>
                <ul>
                  {details.attractions.map((place) => (
                    <li key={place}>{place}</li>
                  ))}
                </ul>
              </div>
              <div className="destination-list-block destination-list-block--gold">
                <h3>Things to do</h3>
                <ul>
                  {details.thingsToDo.map((activity) => (
                    <li key={activity}>{activity}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section
            className="destination-gallery-section"
            aria-labelledby="destination-gallery-title"
          >
            <div className="destination-section-heading destination-gallery-heading">
              <div>
                <p className="destination-kicker">A FEW FRAMES FROM HERE</p>
                <h2 id="destination-gallery-title">A feeling, in pictures.</h2>
              </div>
              <span>Open any photograph to take a closer look.</span>
            </div>
            <PhotoGallery
              images={details.gallery}
              label={`${destination.name} photo gallery`}
            />
          </section>
        </div>
      </section>

      <section
        className="destination-journeys-section"
        aria-labelledby="destination-journeys-title"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="destination-section-heading destination-journeys-heading">
            <div>
              <p className="destination-kicker">MADE FOR THIS PLACE</p>
              <h2 id="destination-journeys-title">
                A journey that starts here.
              </h2>
            </div>
            <Link to="/packages">
              See all journeys <ArrowUpRight size={15} />
            </Link>
          </div>
          {destinationPackages.length ? (
            <div className="destination-packages-grid">
              {destinationPackages.map((item) => (
                <PackageCard
                  key={item.id}
                  item={item}
                  destination={destination}
                />
              ))}
            </div>
          ) : (
            <div className="destination-no-packages">
              <p>
                We’re shaping a few thoughtful ways to explore{" "}
                {destination.name}.
              </p>
              <Link to="/packages">
                Browse all journeys <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </div>
      </section>

      <section
        className="destination-reviews-section"
        aria-labelledby="destination-reviews-title"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="destination-section-heading">
            <p className="destination-kicker">NOTES FROM THE ROAD</p>
            <h2 id="destination-reviews-title">Travelers remember.</h2>
          </div>
          <div className="destination-review-grid">
            {details.reviews.map((review) => (
              <article
                className="destination-review"
                key={`${review.name}-${review.place}`}
              >
                <div
                  className="destination-review-stars"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }, (_, index) => (
                    <Star key={index} size={14} fill="currentColor" />
                  ))}
                </div>
                <blockquote>“{review.quote}”</blockquote>
                <p>
                  {review.name}
                  <span>{review.place}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="destination-related-section"
        aria-labelledby="destination-related-title"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="destination-section-heading destination-related-heading">
            <div>
              <p className="destination-kicker">
                KEEP FOLLOWING YOUR CURIOSITY
              </p>
              <h2 id="destination-related-title">A few places nearby.</h2>
            </div>
            <Link to="/destinations">
              All destinations <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="related-destinations-grid">
            {relatedDestinations.map((item) => (
              <RelatedDestination destination={item} key={item.id} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
