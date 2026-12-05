import { destinations } from '../../destinations/data/destinations.js'
import { packages } from '../../packages/data/packages.js'

const destinationById = Object.fromEntries(destinations.map((place) => [place.id, place]))
const reviewMonths = ['November 2026', 'October 2026', 'September 2026', 'August 2026', 'July 2026', 'June 2026']

export const reviews = packages.flatMap((journey, journeyIndex) => {
  const destination = destinationById[journey.destinationId]
  return journey.reviews.map((review, reviewIndex) => ({
    ...review,
    id: `${journey.id}-${reviewIndex}`,
    journeyTitle: journey.title,
    destinationName: destination?.name || 'Somewhere wonderful',
    dateLabel: reviewMonths[(journeyIndex + reviewIndex) % reviewMonths.length],
    dateOrder: journeyIndex * 2 + reviewIndex,
  }))
})
