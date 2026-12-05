const photo = (id, width = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const tour = (details) => ({ ...details, image: details.gallery[0].src });

export const packages = [
  tour({
    id: "lanterns-of-kyoto",
    destinationId: "kyoto-japan",
    title: "Kyoto, slowly",
    category: "Cultural",
    tagline: "An old capital, found one quiet lane at a time.",
    description:
      "A considered week in Japan’s former capital, balancing its celebrated temples with the neighbourhoods and rituals that make daily life here feel timeless.",
    rating: 4.9,
    reviewCount: 186,
    price: 92500,
    durationDays: 7,
    groupSize: "2–8 guests",
    popularity: 97,
    highlights: [
      "A private early visit to Fushimi Inari",
      "Tea with a local host in Gion",
      "A day among Arashiyama’s riverside paths",
    ],
    gallery: [
      {
        src: photo("photo-1493976040374-85c8e12f0c0e"),
        alt: "A lantern-lit traditional Kyoto street",
      },
      {
        src: photo("photo-1478436127897-769e1b3f0f36"),
        alt: "Autumn colours across a Kyoto temple garden",
      },
      {
        src: photo("photo-1528360983277-13d401cdc186"),
        alt: "A quiet path beneath Japanese maple trees",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive into old Kyoto",
        description:
          "Settle into your machiya-inspired stay, then take a gentle orientation walk through the lanes of Higashiyama.",
      },
      {
        day: 2,
        title: "A city before it wakes",
        description:
          "Visit Fushimi Inari with a local guide in the early morning, followed by an unhurried afternoon around the Kamo River.",
      },
      {
        day: 3,
        title: "Tea, craft and Gion",
        description:
          "Meet a tea practitioner for a private introduction before exploring small workshops and the preserved streets of Gion.",
      },
      {
        day: 4,
        title: "The river path west",
        description:
          "Spend the day in Arashiyama, walking the bamboo grove early and meeting a maker in the foothills.",
      },
      {
        day: 5,
        title: "A garden day",
        description:
          "Choose between a guided temple-garden walk or a slow morning at the Nishiki Market, with time set aside for your own discoveries.",
      },
      {
        day: 6,
        title: "The quieter north",
        description:
          "Visit a pair of northern temples and enjoy a seasonal lunch before returning to the city centre.",
      },
      {
        day: 7,
        title: "One last cup of tea",
        description:
          "A relaxed breakfast and private transfer to the station for your onward journey.",
      },
    ],
    accommodation: {
      name: "The Sora House",
      style: "Boutique machiya stay",
      detail:
        "Seven nights in a restored townhouse with a courtyard garden, daily breakfast and a calm residential setting.",
    },
    inclusions: [
      "6 nights boutique accommodation",
      "Daily breakfast",
      "Private arrival and departure transfers",
      "English-speaking local guide on 3 days",
      "Tea ceremony and craft visit",
    ],
    exclusions: [
      "International flights",
      "Lunches and dinners unless noted",
      "Personal purchases and gratuities",
    ],
    reviews: [
      {
        name: "Mira S.",
        place: "Bengaluru, India",
        rating: 5,
        quote:
          "The early start at Fushimi Inari was worth every minute. The rest of the week felt wonderfully unhurried.",
      },
      {
        name: "Daniel R.",
        place: "Singapore",
        rating: 5,
        quote:
          "Our host made Kyoto feel personal. There was always space in the day to follow our curiosity.",
      },
    ],
  }),
  tour({
    id: "riads-and-dunes",
    destinationId: "marrakech-morocco",
    title: "Riads & the red road",
    category: "Cultural",
    tagline: "From the medina’s first call to the desert’s wide silence.",
    description:
      "A richly textured journey from Marrakech’s hidden courtyards into the Atlas foothills, with time for the medina and a night under Saharan skies.",
    rating: 4.8,
    reviewCount: 142,
    price: 78900,
    durationDays: 6,
    groupSize: "2–10 guests",
    popularity: 91,
    highlights: [
      "A private medina walk with a storyteller",
      "Berber villages in the High Atlas",
      "A night in a small desert camp",
    ],
    gallery: [
      {
        src: photo("photo-1539020140153-e479b8c22e70"),
        alt: "Terracotta rooftops across Marrakech",
      },
      {
        src: photo("photo-1489749798305-4fea3ae63d43"),
        alt: "An intricate courtyard fountain in Morocco",
      },
      {
        src: photo("photo-1509316785289-025f5b846b35"),
        alt: "Sand dunes at the edge of the Sahara",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Welcome to the medina",
        description:
          "Arrive at your riad and meet your host for a short orientation through the nearby souks.",
      },
      {
        day: 2,
        title: "Marrakech by senses",
        description:
          "Explore the old city with a local storyteller, pausing for mint tea, spice and the quiet of a courtyard.",
      },
      {
        day: 3,
        title: "Into the High Atlas",
        description:
          "Travel by private car through mountain villages, with a home-cooked lunch and a short walk above the valley.",
      },
      {
        day: 4,
        title: "The road to the dunes",
        description:
          "Cross the changing landscape to a small desert camp, arriving in time to watch the light leave the sand.",
      },
      {
        day: 5,
        title: "A desert morning",
        description:
          "Wake early for a quiet sunrise, then return to Marrakech with a stop in a palm oasis.",
      },
      {
        day: 6,
        title: "A final courtyard breakfast",
        description:
          "Enjoy a slow breakfast at the riad before your private transfer to the airport.",
      },
    ],
    accommodation: {
      name: "Riad Dar Numa",
      style: "Family-run riad and desert camp",
      detail:
        "Four nights in an intimate medina riad and one night at a low-impact desert camp with private ensuite tents.",
    },
    inclusions: [
      "5 nights accommodation",
      "Daily breakfast and 2 lunches",
      "Private ground transfers",
      "Local medina guide",
      "Desert camp dinner and sunrise walk",
    ],
    exclusions: [
      "International flights",
      "Dinners in Marrakech",
      "Travel insurance and gratuities",
    ],
    reviews: [
      {
        name: "Aarav K.",
        place: "Mumbai, India",
        rating: 5,
        quote:
          "The riad felt like a little world of its own, and the mountain day gave the trip a beautiful sense of space.",
      },
      {
        name: "Sofia L.",
        place: "Lisbon, Portugal",
        rating: 4,
        quote:
          "The medina walk was thoughtful and warm. I loved having a real conversation with our local host.",
      },
    ],
  }),
  tour({
    id: "amalfi-by-sea",
    destinationId: "amalfi-italy",
    title: "The Amalfi Coast by sea",
    category: "Coastal",
    tagline: "Lemon groves, little harbours and a slower Mediterranean.",
    description:
      "Follow the coast by boat and foot, staying in a small cliffside hotel and leaving generous room for long lunches and swims.",
    rating: 4.9,
    reviewCount: 224,
    price: 144000,
    durationDays: 7,
    groupSize: "2–6 guests",
    popularity: 95,
    highlights: [
      "A small-boat day along the coast",
      "A guided lemon-grove walk",
      "A private cooking table in a family home",
    ],
    gallery: [
      {
        src: photo("photo-1516483638261-f4dbaf036963"),
        alt: "Colourful village set above the Ligurian coast",
      },
      {
        src: photo("photo-1533587851505-d119e13fa0d7"),
        alt: "Pastel homes overlooking the Mediterranean",
      },
      {
        src: photo("photo-1510414842594-a61c69b5ae57"),
        alt: "A quiet beach along the southern Italian coast",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Settle above the sea",
        description:
          "Arrive at your family-run hotel and take a short walk to the nearest viewpoint.",
      },
      {
        day: 2,
        title: "The old coastal path",
        description:
          "Walk with a local guide through lemon terraces and quiet hamlets, ending with lunch at a family farm.",
      },
      {
        day: 3,
        title: "By boat to hidden coves",
        description:
          "Spend an easy day on the water with time to swim, pause in a small harbour and see the coast from the sea.",
      },
      {
        day: 4,
        title: "A day in Ravello",
        description:
          "Explore its garden villas and music-filled lanes before a relaxed afternoon back at the hotel.",
      },
      {
        day: 5,
        title: "Cook the coast",
        description:
          "Shop for seasonal ingredients with a local cook and share a long lunch around a family table.",
      },
      {
        day: 6,
        title: "A day left open",
        description:
          "Take the ferry to a nearby village or stay close to the water. Your Vayora host will help with either.",
      },
      {
        day: 7,
        title: "Ciao, for now",
        description:
          "A leisurely breakfast before a private transfer to Naples.",
      },
    ],
    accommodation: {
      name: "Casa della Vista",
      style: "Small cliffside hotel",
      detail:
        "Six nights in a sea-view room with breakfast, a garden terrace and easy access to the village footpaths.",
    },
    inclusions: [
      "6 nights accommodation with breakfast",
      "Private arrival and departure transfers",
      "Coastal boat day",
      "Guided lemon-grove walk",
      "Cooking experience and lunch",
    ],
    exclusions: [
      "International flights",
      "Most meals and drinks",
      "Local visitor tax and gratuities",
    ],
    reviews: [
      {
        name: "Elena P.",
        place: "Delhi, India",
        rating: 5,
        quote:
          "The boat day and the cooking lunch were highlights. It never felt like we were rushing to the next stop.",
      },
      {
        name: "Thomas B.",
        place: "Copenhagen, Denmark",
        rating: 5,
        quote:
          "The hotel, local host and open day made this feel like a real holiday rather than a checklist.",
      },
    ],
  }),
  tour({
    id: "royal-rajasthan",
    destinationId: "rajasthan-india",
    title: "The colours of Rajasthan",
    category: "Cultural",
    tagline: "Fort cities, desert roads and warm haveli courtyards.",
    description:
      "A private journey through Rajasthan’s most characterful cities, pairing iconic architecture with small local experiences and restful heritage stays.",
    rating: 4.8,
    reviewCount: 198,
    price: 68900,
    durationDays: 8,
    groupSize: "2–8 guests",
    popularity: 94,
    highlights: [
      "A sunrise walk through Jaipur’s old lanes",
      "A heritage stay in Jodhpur",
      "A guided visit to Udaipur’s lakeside palaces",
    ],
    gallery: [
      {
        src: photo("photo-1599661046827-dacff0c0f09a"),
        alt: "Ornate palace architecture in Rajasthan",
      },
      {
        src: photo("photo-1477587458883-47145ed94245"),
        alt: "Colourful narrow street in an Indian desert city",
      },
      {
        src: photo("photo-1577083552431-6e5fd01aa342"),
        alt: "A palace reflected in a lake in Rajasthan",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Jaipur, the pink city",
        description:
          "Arrive and settle into a restored haveli before a gentle evening walk through the old city.",
      },
      {
        day: 2,
        title: "Jaipur at first light",
        description:
          "See the city wake with a local guide, then visit the Amber Fort and a small block-printing workshop.",
      },
      {
        day: 3,
        title: "Across the desert road",
        description:
          "Travel to Jodhpur with time for a village stop and lunch en route.",
      },
      {
        day: 4,
        title: "Blue city, old stories",
        description:
          "Explore Mehrangarh Fort and the blue lanes below it, then return to your heritage hotel.",
      },
      {
        day: 5,
        title: "The lake country",
        description:
          "Continue to Udaipur, pausing at a rural craft centre on the way.",
      },
      {
        day: 6,
        title: "Udaipur by water",
        description:
          "Visit the City Palace with a guide and take a late afternoon boat ride on Lake Pichola.",
      },
      {
        day: 7,
        title: "A day to choose",
        description:
          "Spend the day at your own pace with a suggested cooking visit or an easy garden walk.",
      },
      {
        day: 8,
        title: "Departure",
        description:
          "A relaxed breakfast followed by a private transfer to the airport.",
      },
    ],
    accommodation: {
      name: "Haveli & Lake House",
      style: "Heritage hotels",
      detail:
        "Seven nights in hand-restored heritage properties, selected for thoughtful hosts, character and a restful location.",
    },
    inclusions: [
      "7 nights accommodation with breakfast",
      "Private air-conditioned vehicle",
      "Local guides in Jaipur, Jodhpur and Udaipur",
      "Fort entries listed in itinerary",
      "Lake Pichola boat ride",
    ],
    exclusions: [
      "Flights and visas",
      "Lunches and dinners",
      "Shopping, gratuities and personal expenses",
    ],
    reviews: [
      {
        name: "Nisha R.",
        place: "Pune, India",
        rating: 5,
        quote:
          "The heritage stays were beautiful, and our driver made the long road days feel easy.",
      },
      {
        name: "Felix M.",
        place: "Berlin, Germany",
        rating: 4,
        quote:
          "Our guide brought the architecture to life and gave us room to explore the markets at our own pace.",
      },
    ],
  }),
  tour({
    id: "backwaters-and-spice",
    destinationId: "kerala-india",
    title: "Backwaters & spice gardens",
    category: "Slow travel",
    tagline: "A gentle passage through green Kerala.",
    description:
      "Move from the hills of Munnar to the palm-lined waterways of Alleppey, staying close to local life and travelling at a softer pace.",
    rating: 4.8,
    reviewCount: 172,
    price: 54500,
    durationDays: 6,
    groupSize: "2–8 guests",
    popularity: 90,
    highlights: [
      "A guided spice-garden walk",
      "One night aboard a private houseboat",
      "A home-style Kerala cooking session",
    ],
    gallery: [
      {
        src: photo("photo-1602216056096-3b40cc0c9944"),
        alt: "A houseboat travelling through Kerala backwaters",
      },
      {
        src: photo("photo-1593693397690-362cb9666fc2"),
        alt: "Palm trees and calm water in Kerala",
      },
      {
        src: photo("photo-1609766857041-ed402ea8069a"),
        alt: "A green tea plantation in the Kerala hills",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive in Cochin",
        description:
          "Meet your driver and settle into a heritage home near Fort Kochi’s old quarter.",
      },
      {
        day: 2,
        title: "Tea country",
        description:
          "Travel into Munnar’s hills, stopping for a quiet walk through tea gardens.",
      },
      {
        day: 3,
        title: "Spice and hillside air",
        description:
          "Visit a small spice garden with its grower, then enjoy an open afternoon among the hills.",
      },
      {
        day: 4,
        title: "Down to the water",
        description:
          "Continue to Alleppey and board your private houseboat for an overnight passage.",
      },
      {
        day: 5,
        title: "A village morning",
        description:
          "Step ashore for a short village walk and a home-style cooking session before returning to Cochin.",
      },
      {
        day: 6,
        title: "Farewell Kerala",
        description: "Enjoy breakfast and a private transfer to the airport.",
      },
    ],
    accommodation: {
      name: "Green House & Waterline",
      style: "Heritage bungalow and houseboat",
      detail:
        "Four nights in small local stays and one night aboard a private houseboat with a dedicated crew.",
    },
    inclusions: [
      "5 nights accommodation",
      "Daily breakfast and houseboat meals",
      "Private ground transfers",
      "Spice-garden visit",
      "Cooking experience",
    ],
    exclusions: [
      "Flights",
      "Meals not listed",
      "Personal expenses and gratuities",
    ],
    reviews: [
      {
        name: "Pooja A.",
        place: "Hyderabad, India",
        rating: 5,
        quote:
          "The houseboat night was peaceful, and the spice garden visit was much more personal than a usual tour.",
      },
      {
        name: "James W.",
        place: "Melbourne, Australia",
        rating: 5,
        quote:
          "A gentle itinerary with lovely hosts. Kerala’s food and waterways were a joy.",
      },
    ],
  }),
  tour({
    id: "high-road-ladakh",
    destinationId: "ladakh-india",
    title: "The high road to Ladakh",
    category: "Adventure",
    tagline: "Monasteries, mountain passes and big Himalayan skies.",
    description:
      "A thoughtfully paced high-altitude journey with time to acclimatise, meet local hosts and explore Ladakh’s stark mountain landscapes.",
    rating: 4.9,
    reviewCount: 131,
    price: 89500,
    durationDays: 8,
    groupSize: "2–6 guests",
    popularity: 92,
    highlights: [
      "A gradual acclimatisation plan",
      "A private visit to Thiksey Monastery",
      "A day beside the indigo waters of Pangong",
    ],
    gallery: [
      {
        src: photo("photo-1519681393784-d120267933ba"),
        alt: "High Himalayan peaks beneath a starry sky",
      },
      {
        src: photo("photo-1464822759023-fed622ff2c3b"),
        alt: "Rugged high-altitude mountain landscape",
      },
      {
        src: photo("photo-1500530855697-b586d89ba3ee"),
        alt: "A wide, quiet mountain valley at sunset",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Land and rest",
        description:
          "Arrive in Leh and keep the day deliberately quiet to begin acclimatising.",
      },
      {
        day: 2,
        title: "First steps in Leh",
        description:
          "Take a short guided walk around the old town and visit a local family home for tea.",
      },
      {
        day: 3,
        title: "Monastery morning",
        description:
          "Explore Thiksey and Shey at a gentle pace, with the afternoon left open.",
      },
      {
        day: 4,
        title: "Along the Indus",
        description:
          "Drive through the Indus valley, pausing at village viewpoints and a riverside lunch.",
      },
      {
        day: 5,
        title: "The high road east",
        description:
          "Travel to Pangong Lake with an experienced driver and plenty of breaks along the pass.",
      },
      {
        day: 6,
        title: "A lake-side dawn",
        description:
          "Watch sunrise over Pangong, then return to Leh by the scenic route.",
      },
      {
        day: 7,
        title: "A last day in the valley",
        description:
          "Choose an easy local walk or spend the day browsing the old market and artisan workshops.",
      },
      {
        day: 8,
        title: "Depart from Leh",
        description: "A private airport transfer after breakfast.",
      },
    ],
    accommodation: {
      name: "Stone & Sky Lodge",
      style: "Locally owned guesthouses",
      detail:
        "Seven nights in carefully chosen stays with warm hosts, heating and private bathrooms. A simple lakeside camp is used at Pangong.",
    },
    inclusions: [
      "7 nights accommodation",
      "Daily breakfast and 4 dinners",
      "Private 4x4 with local driver",
      "Inner line permits",
      "Acclimatisation support and local guide",
    ],
    exclusions: [
      "Flights to Leh",
      "Travel insurance with altitude cover",
      "Meals not listed and personal expenses",
    ],
    reviews: [
      {
        name: "Kabir M.",
        place: "Chandigarh, India",
        rating: 5,
        quote:
          "The pace felt safe and considered. Our driver knew exactly when to stop and let the landscape do the talking.",
      },
      {
        name: "Mei T.",
        place: "Kuala Lumpur, Malaysia",
        rating: 5,
        quote:
          "A remarkable trip, made better by our local guide’s stories and the thoughtful acclimatisation days.",
      },
    ],
  }),
  tour({
    id: "south-goa-slow-days",
    destinationId: "goa-india",
    title: "South Goa, slow days",
    category: "Coastal",
    tagline: "Quiet beaches, old Portuguese lanes and long lunches.",
    description:
      "A five-day coastal pause based in a small beachside retreat, with heritage walks, market stops and room to let the day unfold.",
    rating: 4.7,
    reviewCount: 157,
    price: 42900,
    durationDays: 5,
    groupSize: "2–8 guests",
    popularity: 87,
    highlights: [
      "A heritage walk in Chandor",
      "A market visit with a local cook",
      "Two open beach afternoons",
    ],
    gallery: [
      {
        src: photo("photo-1512343879784-a960bf40e7f2"),
        alt: "A palm-lined beach in Goa",
      },
      {
        src: photo("photo-1500375592092-40eb2168fd21"),
        alt: "Gentle waves across a quiet tropical beach",
      },
      {
        src: photo("photo-1519046904884-53103b34b206"),
        alt: "A secluded beach under palms",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "A warm Goan welcome",
        description:
          "Arrive at your beachside retreat and enjoy a relaxed dinner close to the water.",
      },
      {
        day: 2,
        title: "Old houses, old stories",
        description:
          "Explore Chandor’s heritage homes with a local guide, followed by an afternoon at leisure.",
      },
      {
        day: 3,
        title: "Market to table",
        description:
          "Visit a morning market with a local cook and prepare a seasonal Goan lunch together.",
      },
      {
        day: 4,
        title: "Choose your shore",
        description:
          "Keep the day open for a beach, a short kayak or a late breakfast at the retreat.",
      },
      {
        day: 5,
        title: "One last swim",
        description: "Enjoy breakfast and a private transfer to the airport.",
      },
    ],
    accommodation: {
      name: "Casa Maré",
      style: "Small beachside retreat",
      detail:
        "Four nights in a garden-facing room with breakfast, a pool and a short walk to the quieter southern shore.",
    },
    inclusions: [
      "4 nights accommodation with breakfast",
      "Airport transfers",
      "Chandor heritage walk",
      "Market and cooking experience",
    ],
    exclusions: [
      "Flights",
      "Most lunches and dinners",
      "Water sports and gratuities",
    ],
    reviews: [
      {
        name: "Rhea D.",
        place: "Bengaluru, India",
        rating: 5,
        quote:
          "Just the right mix of planned moments and open afternoons. The house and staff were lovely.",
      },
      {
        name: "Owen C.",
        place: "London, UK",
        rating: 4,
        quote:
          "A very easy few days by the sea, with a genuinely memorable cooking afternoon.",
      },
    ],
  }),
  tour({
    id: "andaman-blue",
    destinationId: "andaman-india",
    title: "Andaman blue",
    category: "Coastal",
    tagline: "Island air, reef mornings and a softer kind of escape.",
    description:
      "A week across Port Blair and Havelock, designed around clear-water days, comfortable island stays and respectful reef experiences.",
    rating: 4.8,
    reviewCount: 109,
    price: 97500,
    durationDays: 7,
    groupSize: "2–6 guests",
    popularity: 89,
    highlights: [
      "A guided snorkel with a reef naturalist",
      "A slow evening at Radhanagar Beach",
      "Private boat access to a quiet cove",
    ],
    gallery: [
      {
        src: photo("photo-1519046904884-53103b34b206"),
        alt: "Turquoise water along a secluded Andaman beach",
      },
      {
        src: photo("photo-1500375592092-40eb2168fd21"),
        alt: "Clear ocean water meeting white sand",
      },
      {
        src: photo("photo-1510414842594-a61c69b5ae57"),
        alt: "A quiet shoreline with tropical greenery",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive in Port Blair",
        description:
          "Meet your host and rest after your journey, with an optional waterfront walk before dinner.",
      },
      {
        day: 2,
        title: "Across to Havelock",
        description:
          "Take the ferry to Havelock and settle into your island stay.",
      },
      {
        day: 3,
        title: "Reef time",
        description:
          "Join a reef naturalist for a small-group snorkel, with an afternoon left open.",
      },
      {
        day: 4,
        title: "A beach at your pace",
        description:
          "Visit Radhanagar Beach early or stay close to the hotel and enjoy a quiet day.",
      },
      {
        day: 5,
        title: "By boat to a cove",
        description:
          "Head out with a local boat crew for a low-impact swim and shoreline picnic.",
      },
      {
        day: 6,
        title: "Return to Port Blair",
        description:
          "Take the ferry back and enjoy a final evening near the harbour.",
      },
      {
        day: 7,
        title: "Island goodbye",
        description: "Private transfer to the airport after breakfast.",
      },
    ],
    accommodation: {
      name: "Coral House",
      style: "Island eco-stay",
      detail:
        "Six nights in comfortable, locally managed stays with air-conditioning, breakfast and easy access to the shore.",
    },
    inclusions: [
      "6 nights accommodation with breakfast",
      "Port Blair and ferry transfers",
      "Guided reef snorkel",
      "Private boat excursion",
      "Local island host",
    ],
    exclusions: [
      "Flights",
      "Meals other than breakfast",
      "Equipment rental and personal expenses",
    ],
    reviews: [
      {
        name: "Ananya G.",
        place: "Chennai, India",
        rating: 5,
        quote:
          "The reef guide was wonderful and careful. It felt like a privilege to spend time in the water.",
      },
      {
        name: "Sam P.",
        place: "Auckland, New Zealand",
        rating: 5,
        quote:
          "Beautiful islands and the right amount of help with ferries, leaving us free to enjoy the quiet.",
      },
    ],
  }),
  tour({
    id: "bali-volcano-and-village",
    destinationId: "bali-indonesia",
    title: "Volcano mornings, village nights",
    category: "Adventure",
    tagline: "Bali beyond the beach, with time to breathe.",
    description:
      "Travel from Ubud’s greener edges to a quiet northern coast, meeting makers and walking through volcanic landscapes along the way.",
    rating: 4.8,
    reviewCount: 204,
    price: 105000,
    durationDays: 8,
    groupSize: "2–8 guests",
    popularity: 96,
    highlights: [
      "A sunrise walk near Mount Batur",
      "A family-run village homestay",
      "A private Balinese cooking table",
    ],
    gallery: [
      {
        src: photo("photo-1537996194471-e657df975ab4"),
        alt: "A Balinese temple beside tropical gardens",
      },
      {
        src: photo("photo-1518548419970-58e3b4079ab2"),
        alt: "A lush green rice terrace in Bali",
      },
      {
        src: photo("photo-1510414842594-a61c69b5ae57"),
        alt: "A quiet beach with tropical palms",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive in Ubud",
        description:
          "Settle into a garden hideaway and meet your local host over a welcome drink.",
      },
      {
        day: 2,
        title: "Ubud on foot",
        description:
          "Walk a village path with a local guide before exploring Ubud’s small galleries and cafés.",
      },
      {
        day: 3,
        title: "Rice fields and makers",
        description:
          "Visit a family-run rice farm and a nearby craft workshop.",
      },
      {
        day: 4,
        title: "A volcano before dawn",
        description:
          "Take a guided sunrise walk near Mount Batur, followed by a restful afternoon.",
      },
      {
        day: 5,
        title: "North to the village",
        description:
          "Drive through the island’s interior to a small northern village and meet your homestay hosts.",
      },
      {
        day: 6,
        title: "A day by the water",
        description:
          "Enjoy the quiet coast, with an optional boat trip or a long afternoon at the stay.",
      },
      {
        day: 7,
        title: "Cook together",
        description:
          "Shop for spices with your host and prepare a Balinese meal together.",
      },
      {
        day: 8,
        title: "Departure",
        description: "Private transfer to the airport after breakfast.",
      },
    ],
    accommodation: {
      name: "Ubud Garden House & North Shore Stay",
      style: "Boutique stays and village homestay",
      detail:
        "Seven nights split between a garden hideaway and an intimate family-run northern village stay.",
    },
    inclusions: [
      "7 nights accommodation",
      "Daily breakfast and 2 dinners",
      "Private driver and transfers",
      "Local walking guide",
      "Cooking session",
    ],
    exclusions: [
      "International flights",
      "Lunches and dinners not listed",
      "Volcano walking equipment and gratuities",
    ],
    reviews: [
      {
        name: "Priya S.",
        place: "Singapore",
        rating: 5,
        quote:
          "Our village hosts welcomed us like friends. The trip showed us a quieter, more generous side of Bali.",
      },
      {
        name: "Leo F.",
        place: "Paris, France",
        rating: 5,
        quote:
          "The sunrise walk was a highlight, and the rest of the journey gave us time to recover and explore.",
      },
    ],
  }),
  tour({
    id: "alpine-rail-and-trails",
    destinationId: "swiss-alps",
    title: "Alpine rail & trail",
    category: "Adventure",
    tagline: "Mountain air, lake paths and beautifully slow trains.",
    description:
      "A rail-led journey through the Swiss Alps with guided valley walks, restful village stays and plenty of time for the view.",
    rating: 4.9,
    reviewCount: 167,
    price: 189000,
    durationDays: 8,
    groupSize: "2–8 guests",
    popularity: 90,
    highlights: [
      "Scenic rail journeys between villages",
      "A guided lake-and-meadow walk",
      "A flexible mountain day with local support",
    ],
    gallery: [
      {
        src: photo("photo-1531366936337-7c912a4589a7"),
        alt: "A lake beneath the Swiss Alps",
      },
      {
        src: photo("photo-1500530855697-b586d89ba3ee"),
        alt: "A mountain valley in golden evening light",
      },
      {
        src: photo("photo-1464822759023-fed622ff2c3b"),
        alt: "Jagged alpine peaks above a trail",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive in Lucerne",
        description:
          "Check into a lakeside stay and take an easy orientation walk through the old town.",
      },
      {
        day: 2,
        title: "Lake and mountain",
        description:
          "Take a short boat and rail journey into the surrounding foothills.",
      },
      {
        day: 3,
        title: "Into the Bernese Oberland",
        description:
          "Ride the scenic train to your next village, with a stop for a valley walk.",
      },
      {
        day: 4,
        title: "A guided alpine path",
        description:
          "Walk with a local mountain guide along a route chosen for the season and weather.",
      },
      {
        day: 5,
        title: "A day above the valley",
        description:
          "Choose a cable car viewpoint, a longer hike or an easy village day.",
      },
      {
        day: 6,
        title: "The slower rail route",
        description:
          "Travel to a smaller mountain town and settle in for two nights.",
      },
      {
        day: 7,
        title: "Make the mountains yours",
        description:
          "Keep the day flexible with local suggestions from your Vayora host.",
      },
      {
        day: 8,
        title: "Depart by rail",
        description: "Breakfast and a rail transfer for your onward journey.",
      },
    ],
    accommodation: {
      name: "Alpine House Collection",
      style: "Family-run mountain hotels",
      detail:
        "Seven nights in village hotels with breakfast, private bathrooms and easy rail access.",
    },
    inclusions: [
      "7 nights accommodation with breakfast",
      "Swiss rail pass for listed route",
      "Guided alpine walk",
      "Arrival orientation and host support",
    ],
    exclusions: [
      "Flights",
      "Lunches, dinners and drinks",
      "Optional cable cars and personal expenses",
    ],
    reviews: [
      {
        name: "Maya P.",
        place: "Mumbai, India",
        rating: 5,
        quote:
          "The train journey was part of the holiday. We loved how easy the itinerary felt even with so much to see.",
      },
      {
        name: "Chris N.",
        place: "Toronto, Canada",
        rating: 5,
        quote:
          "Our mountain guide adjusted the walk to the weather and our pace. Every day felt considered.",
      },
    ],
  }),
  tour({
    id: "serengeti-great-migration",
    destinationId: "serengeti-tanzania",
    title: "Serengeti, in season",
    category: "Wildlife",
    tagline: "A close, careful encounter with the living savannah.",
    description:
      "A small-group safari with expert naturalists, low-impact camps and flexible game drives planned around the season and the animals.",
    rating: 4.9,
    reviewCount: 119,
    price: 268000,
    durationDays: 9,
    groupSize: "2–6 guests",
    popularity: 98,
    highlights: [
      "Daily game drives with a naturalist",
      "Season-matched migration route",
      "Two nights at a small conservation camp",
    ],
    gallery: [
      {
        src: photo("photo-1516426122078-c23e76319801"),
        alt: "Giraffes moving through open savannah",
      },
      {
        src: photo("photo-1516026672322-bc52d61a55d5"),
        alt: "Wildlife on a green African plain",
      },
      {
        src: photo("photo-1549366021-9f761d450615"),
        alt: "Elephants walking across the grasslands",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive in Arusha",
        description:
          "Meet your safari host, rest and have a short briefing with your naturalist.",
      },
      {
        day: 2,
        title: "The first open plains",
        description:
          "Travel into the Serengeti with a game drive along the way.",
      },
      {
        day: 3,
        title: "Follow the season",
        description:
          "Spend a full day in the landscape where the migration is moving this time of year.",
      },
      {
        day: 4,
        title: "A quiet safari morning",
        description:
          "Head out at first light, return to camp for a long lunch and take an optional late drive.",
      },
      {
        day: 5,
        title: "Across the grasslands",
        description:
          "Move to a second small camp, exploring a new section of the park as you travel.",
      },
      {
        day: 6,
        title: "Predator country",
        description:
          "Look for the wildlife that gathers along rivers and rocky outcrops with your naturalist.",
      },
      {
        day: 7,
        title: "One last full day",
        description:
          "Choose a relaxed camp morning or another full day in the field.",
      },
      {
        day: 8,
        title: "Return to Arusha",
        description:
          "Take a final morning drive before returning to Arusha for the night.",
      },
      {
        day: 9,
        title: "Onward journey",
        description: "Breakfast and transfer for your onward flight.",
      },
    ],
    accommodation: {
      name: "Wilderness Notes Camps",
      style: "Small conservation-led tented camps",
      detail:
        "Eight nights across a lodge in Arusha and two mobile-style camps selected according to seasonal wildlife movement.",
    },
    inclusions: [
      "8 nights accommodation",
      "All meals on safari",
      "Private 4x4 and professional naturalist",
      "Park fees and conservation levies",
      "Airport transfers in Arusha",
    ],
    exclusions: [
      "International flights and visas",
      "Travel insurance",
      "Alcohol, gratuities and optional balloon safari",
    ],
    reviews: [
      {
        name: "Sanjay V.",
        place: "Delhi, India",
        rating: 5,
        quote:
          "Our guide understood the land, not just the sightings. The camps were comfortable and beautifully quiet.",
      },
      {
        name: "Elise M.",
        place: "Brussels, Belgium",
        rating: 5,
        quote:
          "A thoughtful safari with a small footprint. We saw so much and never felt hurried.",
      },
    ],
  }),
  tour({
    id: "banff-lake-country",
    destinationId: "banff-canada",
    title: "Banff lake country",
    category: "Adventure",
    tagline: "Glacier water, evergreen trails and clear mountain mornings.",
    description:
      "A small-group mountain escape based in Banff, with guided walks, flexible lake days and a local host to help you find quieter trailheads.",
    rating: 4.9,
    reviewCount: 148,
    price: 221000,
    durationDays: 7,
    groupSize: "2–8 guests",
    popularity: 91,
    highlights: [
      "A guided walk beside a glacier lake",
      "Early access to a quiet trailhead",
      "A day with a local mountain naturalist",
    ],
    gallery: [
      {
        src: photo("photo-1464822759023-fed622ff2c3b"),
        alt: "Dramatic alpine peaks in the Canadian Rockies",
      },
      {
        src: photo("photo-1511497584788-876760111969"),
        alt: "Evergreen trees across a mountain forest",
      },
      {
        src: photo("photo-1464822759023-fed622ff2c3b"),
        alt: "High peaks surrounding a mountain trail",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Welcome to Banff",
        description:
          "Settle into your lodge and meet your local host for a walk through town.",
      },
      {
        day: 2,
        title: "The lakes before the crowds",
        description:
          "Set out early with a guide for a lakeside walk, returning for an open afternoon.",
      },
      {
        day: 3,
        title: "A naturalist’s view",
        description:
          "Spend the day with a mountain naturalist learning to read the forest and its wildlife.",
      },
      {
        day: 4,
        title: "A day on your terms",
        description:
          "Choose an easy canoe, a longer trail or time to rest at the lodge.",
      },
      {
        day: 5,
        title: "The Bow Valley",
        description:
          "Follow a quiet section of the Bow Valley trail and stop at a small local café.",
      },
      {
        day: 6,
        title: "A final mountain day",
        description:
          "Your host will suggest a trail suited to the day’s conditions and your energy.",
      },
      {
        day: 7,
        title: "Depart from the Rockies",
        description: "Breakfast and a private transfer to Calgary.",
      },
    ],
    accommodation: {
      name: "The Cedar House",
      style: "Mountain lodge",
      detail:
        "Six nights in a locally run lodge with breakfast, a lounge fireplace and a short walk from Banff Avenue.",
    },
    inclusions: [
      "6 nights accommodation with breakfast",
      "Calgary transfers",
      "Guided lake walk",
      "Naturalist day",
      "National park pass",
    ],
    exclusions: ["Flights", "Lunches and dinners", "Canoe hire and gratuities"],
    reviews: [
      {
        name: "Arjun P.",
        place: "Pune, India",
        rating: 5,
        quote:
          "The early start let us enjoy the lake in a way we never would have managed alone.",
      },
      {
        name: "Nora H.",
        place: "Dublin, Ireland",
        rating: 5,
        quote:
          "The guide made every trail feel accessible, and there was still plenty of time to wander on our own.",
      },
    ],
  }),
];

export const packageCategories = [
  "All journeys",
  ...new Set(packages.map((item) => item.category)),
];
