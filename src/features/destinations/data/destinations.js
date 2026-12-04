const image = (photo, width = 1000) => `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&q=85`

export const destinations = [
  {
    id: 'kyoto-japan', name: 'Kyoto', country: 'Japan', region: 'Asia', category: 'Cultural',
    description: 'Lantern-lit lanes, quiet temples and mornings that begin beneath the cherry blossoms.',
    note: 'Quiet mornings, old soul', image: image('photo-1493976040374-85c8e12f0c0e'), alt: 'Traditional street in Kyoto with a pagoda rising above the rooftops',
    rating: 4.9, reviewCount: 2840, startingPrice: 78500, duration: 7, popularity: 98,
  },
  {
    id: 'marrakech-morocco', name: 'Marrakech', country: 'Morocco', region: 'Africa', category: 'Cultural',
    description: 'A sensory city of spice markets, hidden riads and sun-warmed terracotta walls.',
    note: 'A city alive with colour', image: image('photo-1539020140153-e479b8c22e70'), alt: 'Warm terracotta architecture and rooftops in Marrakech',
    rating: 4.8, reviewCount: 1740, startingPrice: 64200, duration: 6, popularity: 94,
  },
  {
    id: 'amalfi-italy', name: 'Amalfi Coast', country: 'Italy', region: 'Europe', category: 'Beaches',
    description: 'Take the long way to the sea along cliff roads, lemon groves and pastel villages.',
    note: 'The long way to the sea', image: image('photo-1516483638261-f4dbaf036963'), alt: 'Colourful coastal village above the Mediterranean Sea in southern Italy',
    rating: 4.9, reviewCount: 2310, startingPrice: 112000, duration: 8, popularity: 96,
  },
  {
    id: 'rajasthan-india', name: 'Rajasthan', country: 'India', region: 'Asia', category: 'Cultural',
    description: 'Follow the desert light between blue lanes, painted havelis and grand forts.',
    note: 'Palaces in the desert light', image: image('photo-1599661046827-dacff0c0f09a'), alt: 'Ornate palace architecture in Rajasthan, India',
    rating: 4.8, reviewCount: 1980, startingPrice: 38500, duration: 7, popularity: 92,
  },
  {
    id: 'kerala-india', name: 'Kerala Backwaters', country: 'India', region: 'Asia', category: 'Adventure',
    description: 'Drift past palm-fringed waterways, spice gardens and villages waking at the water’s edge.',
    note: 'A slower rhythm of water', image: image('photo-1602216056096-3b40cc0c9944'), alt: 'Houseboat on the lush Kerala backwaters',
    rating: 4.8, reviewCount: 1450, startingPrice: 32800, duration: 6, popularity: 91,
  },
  {
    id: 'ladakh-india', name: 'Ladakh', country: 'India', region: 'Asia', category: 'Mountains',
    description: 'High passes, monastery courtyards and nights beneath a sky full of stars.',
    note: 'Where the mountains open', image: image('photo-1519681393784-d120267933ba'), alt: 'Snowy Himalayan mountain peaks beneath a starry sky',
    rating: 4.9, reviewCount: 1260, startingPrice: 54900, duration: 8, popularity: 93,
  },
  {
    id: 'goa-india', name: 'Goa', country: 'India', region: 'Asia', category: 'Beaches',
    description: 'Find a quieter shore, a Portuguese courtyard and one more hour in the sun.',
    note: 'Salt air, no schedule', image: image('photo-1512343879784-a960bf40e7f2'), alt: 'Palm-lined beach in Goa, India',
    rating: 4.6, reviewCount: 2140, startingPrice: 27900, duration: 5, popularity: 89,
  },
  {
    id: 'varanasi-india', name: 'Varanasi', country: 'India', region: 'Asia', category: 'Cultural',
    description: 'Watch the river change colour from the ghats at first light and after dusk.',
    note: 'First light on the river', image: image('photo-1561361513-2d000a50f0dc'), alt: 'Historic riverside ghats of Varanasi at sunrise',
    rating: 4.7, reviewCount: 980, startingPrice: 23900, duration: 4, popularity: 85,
  },
  {
    id: 'andaman-india', name: 'Andaman Islands', country: 'India', region: 'Asia', category: 'Beaches',
    description: 'Clear water, forest trails and soft white sand at the far edge of the map.',
    note: 'Faraway, and beautifully still', image: image('photo-1519046904884-53103b34b206'), alt: 'Turquoise water and a secluded tropical beach',
    rating: 4.8, reviewCount: 1120, startingPrice: 59700, duration: 7, popularity: 88,
  },
  {
    id: 'kaziranga-india', name: 'Kaziranga', country: 'India', region: 'Asia', category: 'Wildlife',
    description: 'Move through tall grasslands in search of rhinos, elephants and wild mornings.',
    note: 'Wild Assam, at daybreak', image: image('photo-1516026672322-bc52d61a55d5'), alt: 'African elephant in a lush grassland reserve',
    rating: 4.7, reviewCount: 720, startingPrice: 43800, duration: 5, popularity: 83,
  },
  {
    id: 'bali-indonesia', name: 'Bali', country: 'Indonesia', region: 'Asia', category: 'Adventure',
    description: 'Volcanic sunrises, open-air cafés and a green interior made for wandering.',
    note: 'Island days, your own way', image: image('photo-1537996194471-e657df975ab4'), alt: 'Balinese temple surrounded by lush tropical greenery',
    rating: 4.8, reviewCount: 3100, startingPrice: 68900, duration: 8, popularity: 97,
  },
  {
    id: 'swiss-alps', name: 'Swiss Alps', country: 'Switzerland', region: 'Europe', category: 'Mountains',
    description: 'Mountain railways, clear alpine lakes and long walks with a village at the end.',
    note: 'The view is worth the climb', image: image('photo-1531366936337-7c912a4589a7'), alt: 'Alpine mountain range reflected in a calm lake',
    rating: 4.9, reviewCount: 1870, startingPrice: 148000, duration: 8, popularity: 90,
  },
  {
    id: 'serengeti-tanzania', name: 'Serengeti', country: 'Tanzania', region: 'Africa', category: 'Wildlife',
    description: 'Follow the wide horizon through golden plains alive with the great migration.',
    note: 'A horizon that keeps moving', image: image('photo-1516426122078-c23e76319801'), alt: 'Giraffes crossing an open savannah at sunset',
    rating: 4.9, reviewCount: 1540, startingPrice: 189000, duration: 9, popularity: 95,
  },
  {
    id: 'banff-canada', name: 'Banff', country: 'Canada', region: 'North America', category: 'Adventure',
    description: 'Pine-scented trails lead to glacier lakes in impossible shades of blue.',
    note: 'A little closer to wild', image: image('photo-1464822759023-fed622ff2c3b'), alt: 'Dramatic alpine peaks in the Canadian Rockies',
    rating: 4.9, reviewCount: 1630, startingPrice: 158000, duration: 7, popularity: 91,
  },
  {
    id: 'new-york-usa', name: 'New York City', country: 'United States', region: 'North America', category: 'Cities',
    description: 'Make a day of galleries, neighbourhood cafés and the city after dark.',
    note: 'A city for every curiosity', image: image('photo-1496442226666-8d4d0e62e6e9'), alt: 'New York City skyline at sunset',
    rating: 4.7, reviewCount: 2970, startingPrice: 135000, duration: 6, popularity: 93,
  },
  {
    id: 'patagonia-chile', name: 'Patagonia', country: 'Chile', region: 'South America', category: 'Mountains',
    description: 'Walk beneath jagged granite peaks at the end of the world’s open road.',
    note: 'For the long way out', image: image('photo-1464822759023-fed622ff2c3b'), alt: 'Dramatic mountain peaks in Patagonia',
    rating: 4.9, reviewCount: 1010, startingPrice: 177000, duration: 10, popularity: 87,
  },
  {
    id: 'rio-brazil', name: 'Rio de Janeiro', country: 'Brazil', region: 'South America', category: 'Cities',
    description: 'A city of ocean air, hillside views and music that carries into the evening.',
    note: 'Between mountain and sea', image: image('photo-1483729558449-99ef09a8c325'), alt: 'Rio de Janeiro and Sugarloaf Mountain from above',
    rating: 4.7, reviewCount: 1320, startingPrice: 119000, duration: 7, popularity: 86,
  },
  {
    id: 'queenstown-new-zealand', name: 'Queenstown', country: 'New Zealand', region: 'Oceania', category: 'Adventure',
    description: 'A lakeside base for alpine trails, quiet coves and a little more altitude.',
    note: 'A little more altitude', image: image('photo-1507699622108-4be3abd695ad'), alt: 'Lake and mountains near Queenstown, New Zealand',
    rating: 4.8, reviewCount: 1180, startingPrice: 169000, duration: 8, popularity: 89,
  },
]

export const destinationRegions = ['All destinations', 'Asia', 'Europe', 'Africa', 'North America', 'South America', 'Oceania']
export const destinationCategories = ['Mountains', 'Beaches', 'Adventure', 'Cultural', 'Wildlife', 'Cities']
