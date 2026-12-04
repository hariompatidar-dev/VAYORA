import { destinations } from '../../destinations/data/destinations.js'

const destinationById = Object.fromEntries(destinations.map((place) => [place.id, place]))

export const hotels = [
  { id: 'sora-house', destinationId: 'kyoto-japan', name: 'The Sora House', style: 'Machiya guesthouse', rating: 4.9, reviews: 186, price: 18500, amenities: ['Courtyard garden', 'Breakfast', 'Tea room'], note: 'A restored townhouse on a quiet lane in Higashiyama.' },
  { id: 'garden-riad', destinationId: 'marrakech-morocco', name: 'Riad Dar Numa', style: 'Garden riad', rating: 4.8, reviews: 142, price: 14200, amenities: ['Plunge pool', 'Roof terrace', 'Airport transfer'], note: 'A calm, leafy courtyard within the old medina.' },
  { id: 'casa-vista', destinationId: 'amalfi-italy', name: 'Casa della Vista', style: 'Cliffside guesthouse', rating: 4.9, reviews: 224, price: 27600, amenities: ['Sea view', 'Garden terrace', 'Breakfast'], note: 'A small family-run stay above the coast path.' },
  { id: 'haveli-gulab', destinationId: 'rajasthan-india', name: 'Haveli Gulab', style: 'Heritage haveli', rating: 4.8, reviews: 198, price: 9800, amenities: ['Heritage rooms', 'Courtyard dining', 'Local guide'], note: 'Hand-painted rooms around a quiet pink courtyard.' },
  { id: 'waterline-house', destinationId: 'kerala-india', name: 'Waterline House', style: 'Backwater lodge', rating: 4.8, reviews: 172, price: 7900, amenities: ['River deck', 'Home cooking', 'Garden'], note: 'A shaded verandah beside a slow-moving canal.' },
  { id: 'casa-serena', destinationId: 'goa-india', name: 'Casa Serena', style: 'Portuguese villa', rating: 4.7, reviews: 157, price: 11200, amenities: ['Pool', 'Garden', 'Beach shuttle'], note: 'A restored village house a short ride from the shore.' },
  { id: 'ubud-earth', destinationId: 'bali-indonesia', name: 'Ubud Earth House', style: 'Garden retreat', rating: 4.8, reviews: 204, price: 13600, amenities: ['Rice-field walks', 'Spa', 'Breakfast'], note: 'An open-air retreat tucked between gardens and rice fields.' },
  { id: 'cedar-house', destinationId: 'banff-canada', name: 'The Cedar House', style: 'Mountain lodge', rating: 4.9, reviews: 148, price: 32800, amenities: ['Fireplace lounge', 'Breakfast', 'Trail host'], note: 'A locally run lodge close to Banff Avenue and the valley trails.' },
].map((hotel) => ({ ...hotel, destination: destinationById[hotel.destinationId], image: destinationById[hotel.destinationId]?.image }))
