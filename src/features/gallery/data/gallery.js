import { destinations } from '../../destinations/data/destinations.js'
import { packages } from '../../packages/data/packages.js'

const destinationById = Object.fromEntries(destinations.map((place) => [place.id, place]))

export const galleryPhotos = packages.map((journey) => {
  const destination = destinationById[journey.destinationId]
  const cover = journey.gallery[0]
  return {
    src: cover.src,
    alt: `${cover.alt} — ${destination?.name || 'Vayora'}${destination?.country ? `, ${destination.country}` : ''}`,
  }
})
