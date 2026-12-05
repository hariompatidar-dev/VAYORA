const image = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85`;

const profile = (destination, details) => ({
  ...details,
  gallery: [
    { src: destination.image, alt: destination.alt },
    ...details.gallery.map(([id, alt]) => ({ src: image(id), alt })),
  ],
  reviews: [
    {
      name: "Aisha M.",
      place: "Mumbai, India",
      rating: 5,
      quote: `The local recommendations helped us experience ${destination.name} at a lovely, unhurried pace.`,
    },
    {
      name: "Rohan T.",
      place: "Singapore",
      rating: 5,
      quote: `We came home with a deeper appreciation for ${destination.name} and the people who call it home.`,
    },
  ],
});

export const destinationDetails = {
  "kyoto-japan": profile(
    {
      name: "Kyoto",
      image: image("photo-1493976040374-85c8e12f0c0e"),
      alt: "Traditional Kyoto street",
    },
    {
      intro:
        "A city that reveals itself in small moments: a temple gate in morning light, the hush of a garden, a narrow lane turning gold at dusk. Kyoto rewards a slower pace and a little curiosity.",
      bestTime:
        "March to May for cherry blossoms and mild days; October to November for clear skies and autumn colour.",
      travelInfo: {
        language: "Japanese",
        currency: "Japanese yen (JPY)",
        timeZone: "Japan Standard Time (UTC+9)",
        gettingAround: "Walk, local buses and the efficient rail network.",
      },
      attractions: [
        "Fushimi Inari Taisha",
        "Kiyomizu-dera",
        "Arashiyama and the Katsura River",
        "Nishiki Market",
      ],
      thingsToDo: [
        "Join a tea ceremony with a local host",
        "Walk the Philosopher’s Path in spring",
        "Explore the covered market before lunch",
        "Take a quiet evening stroll through Gion",
      ],
      gallery: [
        ["photo-1478436127897-769e1b3f0f36", "Autumn leaves at a Kyoto temple"],
        ["photo-1528360983277-13d401cdc186", "A forest path in Japan"],
      ],
    },
  ),
  "marrakech-morocco": profile(
    {
      name: "Marrakech",
      image: image("photo-1539020140153-e479b8c22e70"),
      alt: "Marrakech rooftops",
    },
    {
      intro:
        "Marrakech is a city of thresholds: the quiet shade of a riad, the lively medina beyond its door, and the open Atlas horizon just beyond the walls. Follow the colours, then take time to pause.",
      bestTime:
        "March to May and September to November, when days are warm and evenings are comfortable.",
      travelInfo: {
        language: "Moroccan Arabic, Amazigh and French",
        currency: "Moroccan dirham (MAD)",
        timeZone: "Western European Time (UTC+1)",
        gettingAround:
          "Walk within the medina; use licensed taxis or a private driver for longer journeys.",
      },
      attractions: [
        "Jemaa el-Fnaa",
        "Bahia Palace",
        "The Majorelle Garden",
        "Medina souks",
      ],
      thingsToDo: [
        "Share mint tea in a courtyard",
        "Visit a small spice or textile workshop",
        "Take a guided medina walk",
        "Make a day trip into the Atlas foothills",
      ],
      gallery: [
        ["photo-1489749798305-4fea3ae63d43", "Patterned Moroccan courtyard"],
        ["photo-1509316785289-025f5b846b35", "Sahara dunes at dusk"],
      ],
    },
  ),
  "amalfi-italy": profile(
    {
      name: "Amalfi Coast",
      image: image("photo-1516483638261-f4dbaf036963"),
      alt: "Colourful Italian coastal village",
    },
    {
      intro:
        "Along this storied stretch of southern Italy, each village has its own rhythm. Walk the old paths, follow the scent of lemons, and let the water decide how long lunch should last.",
      bestTime:
        "April to June and September to October for pleasant walking weather and a gentler coastal pace.",
      travelInfo: {
        language: "Italian",
        currency: "Euro (EUR)",
        timeZone: "Central European Time (UTC+1)",
        gettingAround:
          "Ferries, local buses and private transfers; village lanes are best explored on foot.",
      },
      attractions: [
        "Ravello’s garden villas",
        "Amalfi’s cathedral and harbour",
        "The Path of the Gods",
        "Positano’s upper lanes",
      ],
      thingsToDo: [
        "Walk a lemon-grove path",
        "Take a small boat between villages",
        "Learn to make fresh pasta",
        "Swim at a quiet cove",
      ],
      gallery: [
        ["photo-1533587851505-d119e13fa0d7", "Pastel homes above the sea"],
        ["photo-1510414842594-a61c69b5ae57", "A quiet Mediterranean beach"],
      ],
    },
  ),
  "rajasthan-india": profile(
    {
      name: "Rajasthan",
      image: image("photo-1599661046827-dacff0c0f09a"),
      alt: "Rajasthan palace architecture",
    },
    {
      intro:
        "Rajasthan moves between grand scale and intimate detail: sandstone forts on the horizon, hand-painted doors, and everyday life unfolding in a shaded bazaar. Give the road between cities as much attention as the palaces.",
      bestTime:
        "October to March, when mornings are clear and daytime temperatures are more comfortable.",
      travelInfo: {
        language: "Hindi, Rajasthani and English in visitor areas",
        currency: "Indian rupee (INR)",
        timeZone: "India Standard Time (UTC+5:30)",
        gettingAround:
          "Private car for intercity travel; walk with a local guide in historic centres.",
      },
      attractions: [
        "Amber Fort, Jaipur",
        "Mehrangarh Fort, Jodhpur",
        "City Palace, Udaipur",
        "Jaisalmer Fort",
      ],
      thingsToDo: [
        "Meet a block-printing artisan",
        "Watch sunrise over the old city",
        "Take a lake boat in Udaipur",
        "Share a home-cooked Rajasthani meal",
      ],
      gallery: [
        ["photo-1477587458883-47145ed94245", "A colourful Rajasthani street"],
        ["photo-1577083552431-6e5fd01aa342", "A palace by a lake"],
      ],
    },
  ),
  "kerala-india": profile(
    {
      name: "Kerala Backwaters",
      image: image("photo-1602216056096-3b40cc0c9944"),
      alt: "Kerala houseboat on the backwaters",
    },
    {
      intro:
        "In Kerala, the journey often follows the water. Coconut palms edge the canals, spice gardens perfume the hills, and a houseboat carries you through a landscape that asks you to slow down.",
      bestTime:
        "September to March for drier weather; June to August brings the monsoon and a lush, quieter landscape.",
      travelInfo: {
        language: "Malayalam and English",
        currency: "Indian rupee (INR)",
        timeZone: "India Standard Time (UTC+5:30)",
        gettingAround:
          "Private car between regions, with ferries and small boats in the backwaters.",
      },
      attractions: [
        "Alleppey canals",
        "Fort Kochi",
        "Munnar tea country",
        "Kumarakom bird sanctuary",
      ],
      thingsToDo: [
        "Take a village canoe ride",
        "Visit a spice garden with its grower",
        "Try a traditional Kerala lunch",
        "Walk a tea-estate path in Munnar",
      ],
      gallery: [
        ["photo-1593693397690-362cb9666fc2", "Palms beside a Kerala waterway"],
        ["photo-1609766857041-ed402ea8069a", "Green tea hills in Kerala"],
      ],
    },
  ),
  "ladakh-india": profile(
    {
      name: "Ladakh",
      image: image("photo-1519681393784-d120267933ba"),
      alt: "Himalayan peaks under a starry sky",
    },
    {
      intro:
        "Ladakh is a high desert of immense skies, quiet monasteries and villages held close to the Indus. The best journeys here leave room to acclimatise and let the altitude set the pace.",
      bestTime:
        "June to September for most road journeys; winter visits are possible with specialist planning and local guidance.",
      travelInfo: {
        language: "Ladakhi, Hindi and English",
        currency: "Indian rupee (INR)",
        timeZone: "India Standard Time (UTC+5:30)",
        gettingAround:
          "Private 4x4 with an experienced local driver; allow time for altitude acclimatisation.",
      },
      attractions: [
        "Thiksey Monastery",
        "Leh Palace",
        "Pangong Lake",
        "Nubra Valley",
      ],
      thingsToDo: [
        "Visit a monastery with a local guide",
        "Walk through an Indus-side village",
        "Watch sunrise at Pangong",
        "Share butter tea with a Ladakhi family",
      ],
      gallery: [
        [
          "photo-1464822759023-fed622ff2c3b",
          "A rugged Himalayan mountain range",
        ],
        [
          "photo-1500530855697-b586d89ba3ee",
          "A mountain valley in evening light",
        ],
      ],
    },
  ),
  "goa-india": profile(
    {
      name: "Goa",
      image: image("photo-1512343879784-a960bf40e7f2"),
      alt: "Palm-lined Goan beach",
    },
    {
      intro:
        "Beyond its best-known beaches, Goa is a patchwork of old neighbourhoods, rice fields and small coastal villages. Find a base that feels right, then let the days stretch out.",
      bestTime:
        "November to February for dry beach days; the monsoon season from June to September is green and atmospheric.",
      travelInfo: {
        language: "Konkani, Marathi, Hindi and English",
        currency: "Indian rupee (INR)",
        timeZone: "India Standard Time (UTC+5:30)",
        gettingAround:
          "Pre-arranged car or taxi for longer distances; walk and cycle in beach villages.",
      },
      attractions: [
        "Fontainhas, Panaji",
        "Basilica of Bom Jesus",
        "Chandor heritage homes",
        "Palolem and Agonda beaches",
      ],
      thingsToDo: [
        "Walk the old Latin Quarter",
        "Try a seasonal Goan thali",
        "Visit a family-run spice farm",
        "Find a quiet beach for sunset",
      ],
      gallery: [
        ["photo-1500375592092-40eb2168fd21", "Gentle surf on a tropical shore"],
        ["photo-1519046904884-53103b34b206", "A secluded beach under palms"],
      ],
    },
  ),
  "varanasi-india": profile(
    {
      name: "Varanasi",
      image: image("photo-1561361513-2d000a50f0dc"),
      alt: "Varanasi ghats at sunrise",
    },
    {
      intro:
        "At the edge of the Ganges, Varanasi is at once deeply lived-in and deeply symbolic. Its ghats are best encountered with a local guide and a respectful, unhurried presence.",
      bestTime:
        "October to March for cooler mornings and more comfortable walks along the river.",
      travelInfo: {
        language: "Hindi and Bhojpuri; English is common with local guides",
        currency: "Indian rupee (INR)",
        timeZone: "India Standard Time (UTC+5:30)",
        gettingAround:
          "Walk the old lanes with a guide; use a licensed boat operator on the river.",
      },
      attractions: [
        "Dashashwamedh Ghat",
        "Assi Ghat",
        "Kashi Vishwanath corridor",
        "Sarnath",
      ],
      thingsToDo: [
        "Take a sunrise boat ride",
        "Walk the ghats with a local storyteller",
        "Visit Sarnath with a guide",
        "Try a quiet breakfast in the old city",
      ],
      gallery: [
        ["photo-1561361513-2d000a50f0dc", "Riverside steps at first light"],
        [
          "photo-1500530855697-b586d89ba3ee",
          "A warm evening sky above the river",
        ],
      ],
    },
  ),
  "andaman-india": profile(
    {
      name: "Andaman Islands",
      image: image("photo-1519046904884-53103b34b206"),
      alt: "Turquoise water beside an island beach",
    },
    {
      intro:
        "The Andamans reward travellers who arrive gently. Between forested islands, clear water and small coastal settlements, there is time to notice how much of the day can belong to the sea.",
      bestTime:
        "November to April for calmer seas and clear-water activities; ferry schedules can shift during monsoon months.",
      travelInfo: {
        language: "Hindi, Bengali, Tamil and English",
        currency: "Indian rupee (INR)",
        timeZone: "India Standard Time (UTC+5:30)",
        gettingAround:
          "Scheduled ferries connect the islands; confirm crossings locally and travel with a flexible plan.",
      },
      attractions: [
        "Radhanagar Beach",
        "Cellular Jail",
        "Mahatma Gandhi Marine National Park",
        "Elephant Beach",
      ],
      thingsToDo: [
        "Snorkel with a reef naturalist",
        "Take a low-impact boat trip",
        "Walk a forest trail with a local guide",
        "Spend an unplanned afternoon by the water",
      ],
      gallery: [
        [
          "photo-1500375592092-40eb2168fd21",
          "Clear blue water meeting white sand",
        ],
        ["photo-1510414842594-a61c69b5ae57", "A quiet tropical shoreline"],
      ],
    },
  ),
  "kaziranga-india": profile(
    {
      name: "Kaziranga",
      image: image("photo-1516026672322-bc52d61a55d5"),
      alt: "Wildlife moving across a grassland",
    },
    {
      intro:
        "Kaziranga’s floodplain grasslands are shaped by the Brahmaputra and home to remarkable wildlife. Explore with trained naturalists and follow park guidance to keep the experience respectful.",
      bestTime:
        "November to April, when the park is generally open and grasslands are easier to explore.",
      travelInfo: {
        language: "Assamese, Hindi and English",
        currency: "Indian rupee (INR)",
        timeZone: "India Standard Time (UTC+5:30)",
        gettingAround:
          "Park-authorised vehicles and guides; safaris operate in designated zones.",
      },
      attractions: [
        "Central Range at Kohora",
        "Eastern Range at Agaratoli",
        "Brahmaputra river edge",
        "Nearby tea gardens",
      ],
      thingsToDo: [
        "Join a guided wildlife drive",
        "Walk a tea-estate trail",
        "Visit a local weaving collective",
        "Learn about floodplain conservation",
      ],
      gallery: [
        ["photo-1549366021-9f761d450615", "Elephants in a wide grassland"],
        [
          "photo-1516426122078-c23e76319801",
          "Wildlife at sunset across the plains",
        ],
      ],
    },
  ),
  "bali-indonesia": profile(
    {
      name: "Bali",
      image: image("photo-1537996194471-e657df975ab4"),
      alt: "Balinese temple among tropical greenery",
    },
    {
      intro:
        "Bali is more than one kind of island. Forested interior villages, volcanic slopes and a varied coastline all have their own pace. A little time away from the busiest routes brings its everyday beauty into focus.",
      bestTime:
        "April to October for the drier season; shoulder months can offer a quieter stay.",
      travelInfo: {
        language: "Indonesian and Balinese",
        currency: "Indonesian rupiah (IDR)",
        timeZone: "Central Indonesia Time (UTC+8)",
        gettingAround:
          "A local driver is useful between regions; walk or cycle within villages and resort areas.",
      },
      attractions: [
        "Ubud and its art villages",
        "Mount Batur",
        "Tirta Empul",
        "North Bali coastline",
      ],
      thingsToDo: [
        "Walk a rice-field path",
        "Visit a family-run craft studio",
        "Take a sunrise hike with a local guide",
        "Share a Balinese cooking session",
      ],
      gallery: [
        ["photo-1518548419970-58e3b4079ab2", "Rice terraces in a green valley"],
        [
          "photo-1510414842594-a61c69b5ae57",
          "A quiet beach on a tropical island",
        ],
      ],
    },
  ),
  "swiss-alps": profile(
    {
      name: "Swiss Alps",
      image: image("photo-1531366936337-7c912a4589a7"),
      alt: "Lake and mountain peaks in the Alps",
    },
    {
      intro:
        "The Swiss Alps reward slow travel: a valley train, a village bakery, a path that ends at a mountain lake. Build each day around the weather and the view rather than the number of stops.",
      bestTime:
        "June to September for hiking; December to March for snow-season stays and winter walks.",
      travelInfo: {
        language: "German, French, Italian and Romansh by region",
        currency: "Swiss franc (CHF)",
        timeZone: "Central European Time (UTC+1)",
        gettingAround:
          "The national rail and mountain transport network is reliable and scenic.",
      },
      attractions: [
        "Lauterbrunnen Valley",
        "Lake Oeschinen",
        "Zermatt and the Matterhorn",
        "Lucerne lakeside",
      ],
      thingsToDo: [
        "Ride a regional mountain railway",
        "Walk a meadow trail with a guide",
        "Take a lake-side picnic",
        "Visit a village market",
      ],
      gallery: [
        [
          "photo-1500530855697-b586d89ba3ee",
          "A broad alpine valley at evening",
        ],
        ["photo-1464822759023-fed622ff2c3b", "Snow-lined mountain peaks"],
      ],
    },
  ),
  "serengeti-tanzania": profile(
    {
      name: "Serengeti",
      image: image("photo-1516426122078-c23e76319801"),
      alt: "Giraffes on the Serengeti plains",
    },
    {
      intro:
        "The Serengeti is a living landscape, not a single sighting. Its seasonal wildlife movements are best experienced with a knowledgeable naturalist and a camp that keeps its footprint light.",
      bestTime:
        "June to October for dry-season viewing; January to March for calving season in the south. Wildlife patterns vary year to year.",
      travelInfo: {
        language: "Swahili and English",
        currency: "Tanzanian shilling (TZS)",
        timeZone: "East Africa Time (UTC+3)",
        gettingAround:
          "Park-authorised 4x4 safaris with a professional guide; distances are long.",
      },
      attractions: [
        "Seronera Valley",
        "Grumeti River region",
        "Ngorongoro Conservation Area",
        "Seasonal migration corridors",
      ],
      thingsToDo: [
        "Take a guided game drive",
        "Learn animal tracking with a naturalist",
        "Watch sunrise from camp",
        "Visit a community conservation project",
      ],
      gallery: [
        [
          "photo-1516026672322-bc52d61a55d5",
          "Wildlife in green savannah grass",
        ],
        ["photo-1549366021-9f761d450615", "Elephants moving across the plains"],
      ],
    },
  ),
  "banff-canada": profile(
    {
      name: "Banff",
      image: image("photo-1464822759023-fed622ff2c3b"),
      alt: "Dramatic alpine peaks in the Canadian Rockies",
    },
    {
      intro:
        "Banff is a place to step outside, breathe deeply and let the Rockies set the scale. Beyond the famous lake views, quieter valley trails and local naturalists offer a fuller sense of the landscape.",
      bestTime:
        "June to September for hiking and lake access; December to March for snow-season experiences.",
      travelInfo: {
        language: "English and French",
        currency: "Canadian dollar (CAD)",
        timeZone: "Mountain Time (UTC−7)",
        gettingAround:
          "Regional shuttles, park buses and guided transfers help reduce private-car use.",
      },
      attractions: [
        "Lake Louise",
        "Moraine Lake",
        "Bow Valley Parkway",
        "Banff townsite",
      ],
      thingsToDo: [
        "Join a naturalist-led trail walk",
        "Paddle a glacier-fed lake",
        "Take a scenic gondola",
        "Explore a quieter valley route",
      ],
      gallery: [
        [
          "photo-1511497584788-876760111969",
          "Evergreen forest beneath mountain slopes",
        ],
        [
          "photo-1464822759023-fed622ff2c3b",
          "A high mountain range above a trail",
        ],
      ],
    },
  ),
  "new-york-usa": profile(
    {
      name: "New York City",
      image: image("photo-1496442226666-8d4d0e62e6e9"),
      alt: "New York City skyline in evening light",
    },
    {
      intro:
        "New York changes block by block. Spend less time crossing the whole city and more time in one neighbourhood: its cafés, galleries, corner shops and late-evening energy.",
      bestTime:
        "April to June and September to November for comfortable walking weather and a lively cultural calendar.",
      travelInfo: {
        language: "English; many languages are spoken across the city",
        currency: "US dollar (USD)",
        timeZone: "Eastern Time (UTC−5)",
        gettingAround:
          "Subway and walking are usually the easiest ways to move around.",
      },
      attractions: [
        "The Metropolitan Museum of Art",
        "Central Park",
        "Brooklyn Bridge",
        "High Line",
      ],
      thingsToDo: [
        "Take a neighbourhood food walk",
        "Visit a small gallery in Chelsea",
        "Spend a morning in Central Park",
        "See a live performance downtown",
      ],
      gallery: [
        [
          "photo-1518391846015-55a9cc003b25",
          "Manhattan streets at golden hour",
        ],
        ["photo-1519608487953-e999c86e7455", "The city skyline after sunset"],
      ],
    },
  ),
  "patagonia-chile": profile(
    {
      name: "Patagonia",
      image: image("photo-1464822759023-fed622ff2c3b"),
      alt: "Dramatic mountain peaks in Patagonia",
    },
    {
      intro:
        "At the southern edge of the continent, Patagonia is a landscape of sharp peaks, open steppe and weather that can change its mind by the hour. Plan flexibly and walk with experienced local guides.",
      bestTime:
        "November to March for longer daylight and most hiking routes; shoulder-season conditions can be variable.",
      travelInfo: {
        language: "Spanish",
        currency: "Chilean peso (CLP)",
        timeZone: "Chile Standard Time (UTC−4)",
        gettingAround:
          "Regional buses and private transfers connect trail towns; distances are substantial.",
      },
      attractions: [
        "Torres del Paine National Park",
        "Grey Glacier",
        "Puerto Natales",
        "Patagonian steppe",
      ],
      thingsToDo: [
        "Walk a guided day trail",
        "Take a boat toward a glacier",
        "Visit a working estancia",
        "Watch the weather change over the peaks",
      ],
      gallery: [
        ["photo-1500530855697-b586d89ba3ee", "Open mountain country at dusk"],
        [
          "photo-1531366936337-7c912a4589a7",
          "A still lake beneath a mountain range",
        ],
      ],
    },
  ),
  "rio-brazil": profile(
    {
      name: "Rio de Janeiro",
      image: image("photo-1483729558449-99ef09a8c325"),
      alt: "Rio de Janeiro and Sugarloaf Mountain",
    },
    {
      intro:
        "Rio brings mountain, city and sea into the same view. Let a local guide introduce the neighbourhoods, then leave an afternoon for the beach and the sound of the city settling into evening.",
      bestTime:
        "May to October for milder days; December to March is warmer and busier, with a festive summer atmosphere.",
      travelInfo: {
        language: "Portuguese",
        currency: "Brazilian real (BRL)",
        timeZone: "Brasília Time (UTC−3)",
        gettingAround:
          "Metro and licensed taxis for city travel; use local guidance for neighbourhood walks.",
      },
      attractions: [
        "Sugarloaf Mountain",
        "Christ the Redeemer",
        "Santa Teresa",
        "Ipanema and Copacabana",
      ],
      thingsToDo: [
        "Walk Santa Teresa with a local host",
        "Take a cable car to Sugarloaf",
        "Listen to live samba",
        "Spend a slow afternoon by the sea",
      ],
      gallery: [
        [
          "photo-1516307365426-bea591f05011",
          "Rio’s coastline and surrounding mountains",
        ],
        ["photo-1500375592092-40eb2168fd21", "Waves along a tropical beach"],
      ],
    },
  ),
  "queenstown-new-zealand": profile(
    {
      name: "Queenstown",
      image: image("photo-1507699622108-4be3abd695ad"),
      alt: "Lake and mountains near Queenstown",
    },
    {
      intro:
        "Queenstown is a lakeside base for getting outdoors, but it can be as gentle as you need it to be. Choose a trail, a small winery, a quiet bay or simply a table with a view.",
      bestTime:
        "December to March for long summer days; June to August for winter scenery and snow-season stays.",
      travelInfo: {
        language: "English and te reo Māori",
        currency: "New Zealand dollar (NZD)",
        timeZone: "New Zealand Standard Time (UTC+12)",
        gettingAround:
          "Walk in town; use local buses, shuttles or a guided transfer for trailheads.",
      },
      attractions: [
        "Lake Wakatipu",
        "Queenstown Gardens",
        "Glenorchy",
        "Arrowtown",
      ],
      thingsToDo: [
        "Walk a lakeside trail",
        "Take a small boat across the lake",
        "Visit a nearby vineyard",
        "Explore the quiet road to Glenorchy",
      ],
      gallery: [
        [
          "photo-1531366936337-7c912a4589a7",
          "Mountain reflections across a lake",
        ],
        ["photo-1464822759023-fed622ff2c3b", "A dramatic alpine ridgeline"],
      ],
    },
  ),
};
