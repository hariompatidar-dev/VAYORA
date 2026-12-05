import { ArrowDown, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import DestinationCard from "../../destinations/components/DestinationCard.jsx";
import { destinations } from "../../destinations/data/destinations.js";
import TripFinder from "../components/TripFinder.jsx";

export default function HomePage() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div
          className="hero__image"
          role="img"
          aria-label="A quiet mountain landscape at first light"
        >
          <img
            src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2400&q=90"
            alt=""
            fetchpriority="high"
          />
        </div>
        <div className="hero__shade" />
        <div className="hero__content mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <p className="eyebrow hero__eyebrow">
              <span /> THE ART OF GOING FURTHER
            </p>
            <h1 id="hero-title">
              Discover the world
              <br /> <em>your way.</em>
            </h1>
            <p className="hero__description">
              Places that move you. Journeys that stay with you.
              <br className="desktop-break" /> A more considered way to see the
              world.
            </p>
            <div className="hero__actions">
              <a className="button button--gold" href="#places">
                Explore our journeys <ArrowRight size={17} />
              </a>
              <a className="film-link" href="#approach">
                <span className="film-link__play">
                  <Play size={12} fill="currentColor" />
                </span>{" "}
                Get to know Vayora
              </a>
            </div>
          </motion.div>
        </div>
        <div className="hero__caption">
          <span>DOLOMITES, ITALY</span>
          <span>46° 28’ N &nbsp; 11° 52’ E</span>
        </div>
        <TripFinder />
      </section>

      <section className="destinations section-pad" id="places">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="section-heading">
            <div>
              <p className="eyebrow eyebrow--dark">
                <span /> SOMEWHERE TO BEGIN
              </p>
              <h2>
                Find your <em>kind</em>
                <br className="heading-break" /> of elsewhere.
              </h2>
            </div>
            <div className="section-heading__aside">
              <p>
                From faraway stillness to the hum of a city waking up. Every
                place has a way of finding you.
              </p>
              <Link className="text-link" to="/destinations">
                See all destinations <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
          <div className="destination-grid">
            {destinations.map((destination, index) => (
              <DestinationCard
                destination={destination}
                index={index}
                key={destination.name}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="approach" id="approach">
        <div className="approach__visual">
          <img
            src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1400&q=85"
            alt="A winding coastal village with colourful houses above the sea"
            loading="lazy"
          />
          <span className="image-note">A SLOW AFTERNOON IN LIGURIA</span>
        </div>
        <div className="approach__copy">
          <p className="eyebrow eyebrow--dark">
            <span /> A DIFFERENT WAY TO WANDER
          </p>
          <h2>
            Less itinerary.
            <br />
            <em>More intuition.</em>
          </h2>
          <p className="approach__body">
            We believe the best journeys leave room for the unexpected. Our
            travel designers pair local knowledge with your own sense of wonder,
            shaping each detail around the way you want to feel.
          </p>
          <a className="text-link" href="#plan">
            How we make it personal <ArrowUpRight size={15} />
          </a>
          <div className="approach__signature">
            <span className="signature-line" />{" "}
            <span>Travel, thoughtfully.</span>
          </div>
        </div>
      </section>

      <section className="closing-note">
        <p className="eyebrow eyebrow--gold">A WORLD OF YOUR OWN</p>
        <h2>
          Come back with
          <br />
          <em>more than memories.</em>
        </h2>
        <a className="button button--outline" href="#plan">
          Let’s plan something <ArrowRight size={17} />
        </a>
        <span className="closing-note__orbit" aria-hidden="true">
          V
        </span>
      </section>
    </main>
  );
}
