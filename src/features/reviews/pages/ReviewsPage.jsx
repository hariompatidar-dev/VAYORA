import { useMemo, useState } from 'react'
import { Star } from 'lucide-react'
import PageHeader from '../../../components/common/PageHeader.jsx'
import { reviews } from '../data/reviews.js'
import '../../../components/common/EditorialPages.css'

export default function ReviewsPage() {
  const [rating, setRating] = useState('all')
  const [sortBy, setSortBy] = useState('recent')
  const filteredReviews = useMemo(() => reviews
    .filter((review) => rating === 'all' || review.rating === Number(rating))
    .sort((a, b) => sortBy === 'rating' ? b.rating - a.rating || b.dateOrder - a.dateOrder : b.dateOrder - a.dateOrder), [rating, sortBy])

  return (
    <main className="feature-page reviews-page">
      <PageHeader
        breadcrumbs={[{ label: 'Reviews' }]}
        eyebrow="NOTES FROM THE ROAD"
        title="The moments they remember."
        description="A few honest reflections from travelers who found their own way through the world with Vayora."
      />
      <section className="feature-section">
        <div className="feature-section-inner">
          <div className="review-toolbar">
            <div><p className="feature-kicker">TRAVELER NOTES</p><h2>{filteredReviews.length} stories shared</h2></div>
            <div className="review-controls">
              <label>Rating <select value={rating} onChange={(event) => setRating(event.target.value)}><option value="all">All ratings</option><option value="5">5 stars</option><option value="4">4 stars</option></select></label>
              <label>Sort <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}><option value="recent">Most recent</option><option value="rating">Highest rated</option></select></label>
            </div>
          </div>
          <div className="review-card-grid">
            {filteredReviews.map((review) => (
              <article className="editorial-review-card" key={review.id}>
                <div className="editorial-review-rating" aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: review.rating }, (_, index) => <Star size={13} fill="currentColor" key={index} aria-hidden="true" />)}<span>{review.rating}.0</span></div>
                <blockquote>“{review.quote}”</blockquote>
                <div className="editorial-review-meta"><strong>{review.name}</strong><span>{review.place}</span></div>
                <div className="editorial-review-trip"><span>{review.journeyTitle}</span><span>{review.destinationName} · {review.dateLabel}</span></div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
