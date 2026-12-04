import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronDown, Clock3, MapPin, Minus, Star, Users } from 'lucide-react'
import PhotoGallery from '../../../components/common/PhotoGallery.jsx'
import { destinations } from '../../destinations/data/destinations.js'
import { packages } from '../data/packages.js'
import PackageCard from '../components/PackageCard.jsx'
import './packages.css'
import './packageDetails.css'

const destinationById = Object.fromEntries(destinations.map((item) => [item.id, item]))
const currency = (value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)

function MissingPackage() {
  return (
    <main className="package-not-found">
      <p className="package-kicker">A SMALL DETOUR</p>
      <h1>That journey<br /><em>isn’t on our map.</em></h1>
      <p>Take a look at our current collection of thoughtful journeys.</p>
      <Link to="/packages" className="package-detail-primary">Browse all journeys <ArrowRight size={16} /></Link>
    </main>
  )
}

export default function PackageDetailsPage() {
  const { packageId } = useParams()
  const item = packages.find((tour) => tour.id === packageId)
  const [openDay, setOpenDay] = useState(1)
  if (!item) return <MissingPackage />

  const destination = destinationById[item.destinationId]
  const relatedPackages = packages.filter((tour) => tour.id !== item.id && (tour.category === item.category || tour.destinationId === item.destinationId)).slice(0, 3)

  return (
    <main className="package-detail-page">
      <section className="package-detail-hero" style={{ '--package-detail-image': `url("${item.image}")` }} aria-labelledby="package-detail-title">
        <div className="package-detail-hero-shade" />
        <div className="package-detail-hero-content mx-auto max-w-7xl px-6 lg:px-12">
          <nav className="detail-breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/packages">Journeys</Link><span>/</span><span aria-current="page">{item.title}</span></nav>
          <p className="package-kicker"><span /> {item.category.toUpperCase()} · {item.durationDays} DAYS</p>
          <h1 id="package-detail-title">{item.title}</h1>
          <p>{item.tagline}</p>
          <div className="package-detail-hero-meta"><span><MapPin size={14} /> {destination?.name}, {destination?.country}</span><span><Star size={14} fill="currentColor" /> {item.rating.toFixed(1)} <small>({item.reviewCount} reviews)</small></span></div>
        </div>
        <span className="package-detail-hero-caption">A JOURNEY, MADE PERSONAL</span>
      </section>

      <section className="package-detail-main mx-auto max-w-7xl px-6 lg:px-12">
        <div className="package-detail-columns">
          <div className="package-detail-content">
            <div className="package-detail-intro"><p className="package-kicker">THE IDEA BEHIND IT</p><h2>A journey with<br /><em>room to breathe.</em></h2><p>{item.description}</p></div>
            <div className="package-at-a-glance">
              <div><Clock3 size={17} /><span>DURATION</span><strong>{item.durationDays} days</strong></div>
              <div><Users size={17} /><span>GROUP SIZE</span><strong>{item.groupSize}</strong></div>
              <div><CalendarDays size={17} /><span>BEST FOR</span><strong>{item.category}</strong></div>
            </div>
            <div className="package-highlights"><p className="package-kicker">A FEW MOMENTS TO LOOK FORWARD TO</p><ul>{item.highlights.map((highlight) => <li key={highlight}><Check size={15} />{highlight}</li>)}</ul></div>

            <section className="package-itinerary" aria-labelledby="package-itinerary-title">
              <div className="package-detail-section-heading"><p className="package-kicker">DAY BY DAY</p><h2 id="package-itinerary-title">The shape of the journey.</h2></div>
              <div className="itinerary-accordion">
                {item.itinerary.map((stop) => {
                  const expanded = openDay === stop.day
                  return <article className={`itinerary-day ${expanded ? 'is-open' : ''}`} key={stop.day}>
                    <h3><button type="button" aria-expanded={expanded} aria-controls={`itinerary-day-${stop.day}`} onClick={() => setOpenDay(expanded ? null : stop.day)}><span>DAY {String(stop.day).padStart(2, '0')}</span><strong>{stop.title}</strong>{expanded ? <Minus size={16} /> : <ChevronDown size={16} />}</button></h3>
                    {expanded && <div id={`itinerary-day-${stop.day}`} className="itinerary-day-copy"><p>{stop.description}</p></div>}
                  </article>
                })}
              </div>
            </section>

            <section className="package-stay" aria-labelledby="package-stay-title">
              <div className="package-detail-section-heading"><p className="package-kicker">A RESTFUL PLACE TO RETURN TO</p><h2 id="package-stay-title">Where you’ll stay.</h2></div>
              <div className="package-stay-card"><span className="package-stay-mark"><MapPin size={18} /></span><div><h3>{item.accommodation.name}</h3><span>{item.accommodation.style}</span><p>{item.accommodation.detail}</p></div></div>
            </section>

            <section className="package-inclusions" aria-labelledby="package-inclusions-title">
              <div className="package-detail-section-heading"><p className="package-kicker">WHAT’S PART OF THE JOURNEY</p><h2 id="package-inclusions-title">The considered details.</h2></div>
              <div className="package-inclusion-grid"><div><h3><Check size={15} /> Included</h3><ul>{item.inclusions.map((value) => <li key={value}>{value}</li>)}</ul></div><div><h3><Minus size={15} /> Not included</h3><ul>{item.exclusions.map((value) => <li key={value}>{value}</li>)}</ul></div></div>
            </section>

            <section className="package-gallery-section" aria-labelledby="package-gallery-title">
              <div className="package-detail-section-heading"><p className="package-kicker">A GLIMPSE ALONG THE WAY</p><h2 id="package-gallery-title">See it for yourself.</h2></div>
              <PhotoGallery images={item.gallery} label={`${item.title} photo gallery`} />
            </section>

            <section className="package-reviews" aria-labelledby="package-reviews-title">
              <div className="package-detail-section-heading"><p className="package-kicker">NOTES FROM OUR TRAVELERS</p><h2 id="package-reviews-title">The parts they remember.</h2></div>
              <div className="package-review-grid">{item.reviews.map((review) => <article key={review.name}><div className="package-review-stars" aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: review.rating }, (_, index) => <Star size={13} key={index} fill="currentColor" />)}</div><blockquote>“{review.quote}”</blockquote><p>{review.name}<span>{review.place}</span></p></article>)}</div>
            </section>
          </div>

          <aside className="package-booking-panel" aria-label="Book this journey">
            <p className="package-kicker">YOUR PLACE ON THE ROAD</p>
            <span className="package-booking-from">From</span><strong className="package-booking-price">{currency(item.price)}</strong><span className="package-booking-person">per person · twin share</span>
            <div className="package-booking-rule" />
            <p><CalendarDays size={15} /> {item.durationDays} days, thoughtfully paced</p>
            <p><Users size={15} /> {item.groupSize}</p>
            <p><Star size={15} /> {item.rating.toFixed(1)} from {item.reviewCount} traveler notes</p>
            <Link className="package-book-now" to={`/booking/${item.id}`}>Book now <ArrowRight size={16} /></Link>
            <span className="package-booking-note">No payment is taken in this demo. Continue to review your selection.</span>
            <Link className="package-booking-place" to={`/destinations/${item.destinationId}`}>More about {destination?.name} <ArrowUpRight size={14} /></Link>
          </aside>
        </div>
      </section>

      <section className="package-related-section">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="package-detail-section-heading package-related-heading"><div><p className="package-kicker">FOLLOW THE FEELING</p><h2>Another way to wander.</h2></div><Link to="/packages">All journeys <ArrowUpRight size={15} /></Link></div>
          <div className="package-grid">{relatedPackages.map((related) => <PackageCard key={related.id} item={related} destination={destinationById[related.destinationId]} />)}</div>
        </div>
      </section>
    </main>
  )
}
