export const siteNavigation = [
  { label: 'Destinations', href: '/destinations' },
  { label: 'Tour Packages', href: '/packages', activePaths: ['/booking'] },
  {
    label: 'Stay & Flights',
    href: '/hotels',
    children: [
      { label: 'Hotels', href: '/hotels' },
      { label: 'Flights', href: '/flights' },
    ],
  },
  { label: 'My Itinerary', href: '/itinerary' },
  {
    label: 'Explore',
    href: '/gallery',
    children: [
      { label: 'Gallery', href: '/gallery' },
      { label: 'Reviews', href: '/reviews' },
    ],
  },
]

export const adminNavigation = [
  { label: 'Overview', href: '/admin' },
]
