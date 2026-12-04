import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Clock3, MapPin, Star, X } from 'lucide-react'
import DestinationCard from './DestinationCard.jsx'

export default function DestinationGrid({ destinations, wishlist, onFavorite, hasMore, onLoadMore }) {
  const [selectedDestination, setSelectedDestination] = useState(null)

  useEffect(() => {
    if (!selectedDestination) return undefined
    const handleKeyDown = (event) => { if (event.key === 'Escape') setSelectedDestination(null) }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedDestination])

  return (
    <>
      {destinations.length > 0 ? (
        <motion.div className="destination-results-grid" layout>
          {destinations.map((destination, index) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              index={index}
              variant="listing"
              isFavorite={wishlist.includes(destination.id)}
              onFavorite={onFavorite}
              onView={setSelectedDestination}
            />
          ))}
        </motion.div>
      ) : (
        <div className="destination-empty-state">
          <span>NO MATCHES, FOR NOW</span>
          <h3>Your next elsewhere is still out there.</h3>
          <p>Try widening your search or clearing a filter to see more places.</p>
        </div>
      )}

      {hasMore && <div className="destination-load-more-wrap"><button className="destination-load-more" type="button" onClick={onLoadMore}>Load more places <ArrowUpRight size={16} /></button></div>}

      <AnimatePresence>
        {selectedDestination && (
          <motion.div className="destination-detail-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedDestination(null) }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.section className="destination-detail-dialog" role="dialog" aria-modal="true" aria-labelledby="destination-detail-title" initial={{ opacity: 0, y: 18, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: .98 }}>
              <button className="destination-detail-close" type="button" aria-label="Close destination details" onClick={() => setSelectedDestination(null)}><X size={19} /></button>
              <img src={selectedDestination.image} alt={selectedDestination.alt} />
              <div className="destination-detail-copy">
                <p className="destination-kicker">{selectedDestination.region} · {selectedDestination.category}</p>
                <h2 id="destination-detail-title">{selectedDestination.name}</h2>
                <p className="destination-detail-country"><MapPin size={14} /> {selectedDestination.country}</p>
                <p>{selectedDestination.description}</p>
                <div className="destination-detail-meta"><span><Star size={15} fill="currentColor" /> {selectedDestination.rating.toFixed(1)} · {selectedDestination.reviewCount.toLocaleString('en-IN')} reviews</span><span><Clock3 size={15} /> {selectedDestination.duration} days</span></div>
                <strong>Trips from {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(selectedDestination.startingPrice)} per person</strong>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
