// Tours data - will be replaced with API fetch: GET /api/tours/
export interface TourItineraryItem {
  time: string
  activity: string
  description?: string
}

export interface TourDay {
  day: number
  title: string
  items: TourItineraryItem[]
  meals: ("breakfast" | "lunch" | "dinner")[]
  accommodation?: string
}

export interface TourReview {
  id: number
  name: string
  country: string
  rating: number
  date: string
  comment: string
  avatar?: string
}

export interface Tour {
  id: number
  slug: string
  name: string
  description: string
  longDescription: string
  duration: string
  price: number
  difficulty: "Easy" | "Moderate" | "Adventure"
  groupSize: string
  languages: string[]
  image: string
  gallery: string[]
  highlights: string[]
  included: string[]
  excluded: string[]
  itinerary: TourDay[]
  reviews: TourReview[]
  faqs: { question: string; answer: string }[]
  mapEmbed?: string
}

export const tours: Tour[] = [
  {
    id: 1,
    slug: "zanzibar-spice-island-day-tour",
    name: "Zanzibar Spice Island Day Tour",
    description: "Immerse yourself in the aromatic world of Zanzibar's legendary spice farms. Walk through plantations of clove, vanilla, cinnamon, and cardamom while learning about the island's rich trading history.",
    longDescription: "Embark on a sensory journey through Zanzibar's legendary spice farms, where the air is thick with the intoxicating scents of clove, vanilla, cinnamon, and cardamom. This immersive experience takes you deep into the heart of the Spice Island's agricultural heritage, walking through lush plantations with expert local guides who share centuries-old knowledge passed down through generations.",
    duration: "1 Day",
    price: 89,
    difficulty: "Easy",
    groupSize: "2-12 guests",
    languages: ["English", "Swahili", "French", "German"],
    image: "/images/Zanzibar-City-Stone-Town-Jozani-Forest-Spice-Farm-Tour-2026-f70b304c9e83df44af690304d6c238c8.jpg",
    gallery: [
      "/images/2026-Zanzibar-Spice-tour-(with-Reviews)-44392e73a59e401f2153184884503601.jpg",
      "/images/Zanzibar-Spice-Farm-and-Stone-Town-Tour-GetYourGuide-f4bdc2778becba1e4ba373c3dda4a600.jpg",
      "/images/Zanzibar-City-Stone-Town-Jozani-Forest-Spice-Farm-Tour-2026-f70b304c9e83df44af690304d6c238c8.jpg",
      "/images/THE-15-BEST-Things-to-Do-in-Zanzibar-Island-(2026)-68c6e18fa0ba43930539cb9d260fbce9.jpg",
    ],
    highlights: ["Visit authentic spice farms", "Traditional Swahili lunch", "Expert local guide", "Spice samples to take home", "Photo opportunities"],
    included: ["Hotel pickup and drop-off", "Professional English-speaking guide", "Traditional Swahili lunch", "All entrance fees", "Bottled water", "Spice samples"],
    excluded: ["Personal expenses", "Tips (optional)", "Travel insurance"],
    itinerary: [
      {
        day: 1,
        title: "Spice Farm Adventure",
        items: [
          { time: "08:30", activity: "Hotel Pickup", description: "Our guide will collect you from your hotel lobby" },
          { time: "09:30", activity: "Spice Farm Arrival", description: "Begin your walking tour through the aromatic plantations" },
          { time: "11:00", activity: "Spice Tasting", description: "Sample fresh spices and learn their medicinal properties" },
          { time: "12:30", activity: "Traditional Lunch", description: "Enjoy an authentic Swahili meal prepared with local spices" },
          { time: "14:00", activity: "Local Village Visit", description: "Meet local farmers and learn about daily life" },
          { time: "15:30", activity: "Return Journey", description: "Head back to your hotel with your spice souvenirs" },
        ],
        meals: ["lunch"],
      },
    ],
    reviews: [
      { id: 1, name: "Emma Wilson", country: "UK", rating: 5, date: "2024-02-15", comment: "Absolutely magical experience! Our guide was incredibly knowledgeable and the lunch was delicious." },
      { id: 2, name: "Hans Mueller", country: "Germany", rating: 5, date: "2024-01-28", comment: "The spice farm visit exceeded all expectations. Highly recommend!" },
    ],
    faqs: [
      { question: "What should I wear?", answer: "Comfortable walking shoes and light, breathable clothing. We recommend long pants to protect from insects." },
      { question: "Is this tour suitable for children?", answer: "Yes! Children of all ages are welcome and usually love the sensory experience of the spice farms." },
    ],
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126848.27542808665!2d39.19269372988282!3d-6.165277800000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x185cd0ba23b63ecb%3A0x52f4fb3e5e7c6f1a!2sZanzibar%20Spice%20Farms!5e0!3m2!1sen!2stz!4v1650000000000!5m2!1sen!2stz",
  },
  {
    id: 2,
    slug: "prison-island-dolphin-swim",
    name: "Prison Island & Dolphin Swim",
    description: "Visit the historic Prison Island to meet giant Aldabra tortoises, then cruise to Mnemba Atoll for an unforgettable dolphin swimming experience in crystal-clear waters.",
    longDescription: "Combine history, wildlife, and adventure in one unforgettable day. Begin at Prison Island, where you'll meet the giant Aldabra tortoises that have called this island home for over a century. Then set sail for the pristine waters of Mnemba Atoll, where pods of wild dolphins swim freely in their natural habitat.",
    duration: "1 Day",
    price: 129,
    difficulty: "Easy",
    groupSize: "4-16 guests",
    languages: ["English", "Swahili", "Italian"],
    image: "/images/Zanzibar-Prison-Island-Nakupenda-Stone-Town-with-Lunch-GetYourGuide-9bca86a05fd32ef0fa988beaf74f4cf3.jpeg",
    gallery: [
      "/images/Zanzibar-Prison-Island-Giant-Tortoise-Encounter-GetYourGuide-68835cbd54624701c96fd4d5816d66de.jpg",
      "/images/Zanzibar-Prison-Island-Nakupenda-Stone-Town-with-Lunch-GetYourGuide-9bca86a05fd32ef0fa988beaf74f4cf3.jpeg",
      "/images/Zanzibar-Stone-Town-and-Prison-Island-Private-with-Lunch-GetYourGuide-59c8d08c2c3c6bbdbd3f415f30dd5c70.jpg",
    ],
    highlights: ["Giant tortoise encounter", "Wild dolphin swimming", "Snorkeling in Mnemba Atoll", "Boat cruise", "Beach time"],
    included: ["Hotel pickup and drop-off", "Boat transfers", "Snorkeling equipment", "Entrance fees", "Bottled water", "Fruit snacks"],
    excluded: ["Lunch", "Personal expenses", "Tips (optional)", "Travel insurance", "Underwater camera rental"],
    itinerary: [
      {
        day: 1,
        title: "Island & Ocean Adventure",
        items: [
          { time: "06:00", activity: "Early Pickup", description: "Collect from hotel for the early morning departure" },
          { time: "07:00", activity: "Dolphin Watching", description: "Head to Kizimkazi for dolphin spotting and swimming" },
          { time: "10:00", activity: "Prison Island", description: "Visit the historic island and meet giant tortoises" },
          { time: "12:30", activity: "Beach Break", description: "Relax on pristine sandy beaches" },
          { time: "14:30", activity: "Snorkeling", description: "Explore vibrant coral reefs" },
          { time: "16:00", activity: "Return", description: "Cruise back to Stone Town" },
        ],
        meals: [],
      },
    ],
    reviews: [
      { id: 1, name: "David Chen", country: "Singapore", rating: 5, date: "2024-02-10", comment: "Swimming with wild dolphins was surreal! The crew knew exactly where to find them." },
    ],
    faqs: [
      { question: "Are dolphins guaranteed?", answer: "Wild dolphins cannot be guaranteed, but our experienced captains have a 95% success rate in locating them." },
      { question: "Do I need to be a strong swimmer?", answer: "Basic swimming ability is required for the dolphin swim. Life jackets are available." },
    ],
  },
  {
    id: 3,
    slug: "stone-town-heritage-walk",
    name: "Stone Town Heritage Walk",
    description: "Wander through UNESCO-listed Stone Town's labyrinthine alleys, discovering carved Swahili doors, ancient mosques, the House of Wonders, and the stories of sultans and traders.",
    longDescription: "Step back in time as you explore the winding streets of Stone Town, a UNESCO World Heritage Site that has witnessed centuries of cultural exchange between African, Arab, Indian, and European civilizations. Our expert guides bring history to life with stories of sultans, slaves, and spice traders.",
    duration: "Half Day",
    price: 49,
    difficulty: "Easy",
    groupSize: "2-10 guests",
    languages: ["English", "Swahili", "French", "Spanish"],
    image: "/images/Zanzibar-City-Stone-Town-Jozani-Forest-Spice-Farm-Tour-2026-f70b304c9e83df44af690304d6c238c8.jpg",
    gallery: [
      "/images/Zanzibar-Stone-Town-and-Prison-Island-Private-with-Lunch-GetYourGuide-59c8d08c2c3c6bbdbd3f415f30dd5c70.jpg",
      "/images/Zanzibar-City-Stone-Town-Jozani-Forest-Spice-Farm-Tour-2026-f70b304c9e83df44af690304d6c238c8.jpg",
    ],
    highlights: ["UNESCO World Heritage Site", "Historic architecture", "Local markets", "Swahili doors", "Cultural insights"],
    included: ["Professional guide", "All entrance fees", "Bottled water", "Local snack tasting"],
    excluded: ["Hotel transport", "Personal purchases", "Tips", "Travel insurance"],
    itinerary: [
      {
        day: 1,
        title: "Historic Stone Town",
        items: [
          { time: "09:00", activity: "Meeting Point", description: "Meet at the Old Fort entrance" },
          { time: "09:30", activity: "Old Fort & House of Wonders", description: "Explore the iconic landmarks" },
          { time: "11:00", activity: "Market Visit", description: "Browse the bustling local markets" },
          { time: "12:00", activity: "Hidden Alleys", description: "Discover secret courtyards and carved doors" },
          { time: "13:00", activity: "Rooftop Tea", description: "End with traditional Zanzibar tea overlooking the town" },
        ],
        meals: [],
      },
    ],
    reviews: [],
    faqs: [
      { question: "Is the walking distance manageable?", answer: "Yes, we walk approximately 3km at a leisurely pace with multiple stops." },
    ],
  },
  {
    id: 4,
    slug: "nungwi-sunset-dhow-cruise",
    name: "Nungwi Sunset Dhow Cruise",
    description: "Sail aboard a traditional wooden dhow as the sun sets over the Indian Ocean. Enjoy fresh seafood, tropical cocktails, and the magic of Zanzibar's golden hour.",
    longDescription: "Experience the romance of Zanzibar aboard a traditional wooden dhow, hand-crafted by local boat builders using techniques passed down for generations. As the African sun paints the sky in shades of gold and crimson, you'll sail along the coast with fresh seafood and tropical drinks.",
    duration: "4 Hours",
    price: 79,
    difficulty: "Easy",
    groupSize: "6-20 guests",
    languages: ["English", "Swahili"],
    image: "/images/Panorama-Zava-Nungwi-hotel-poselok-Nungvi-Yandex-Maps-6e6ffe0a8f96204b68ca636c096e6717.jpg",
    gallery: [
      "/images/Nungwi-Dhow-Sunset-Cruise-from-Zanzibar-2026-Zanzibar-City-BOOK-NOW-ef745b7c083030e4db50747a61b7fbb3.jpg",
      "/images/Zanzibar-Nungwi-and-Kendwa-Sunset-Dhow-Cruise-GetYourGuide-7acd59ff91a0207dd310bb5d74f5246e.jpg",
      "/images/Nungwi-Beach-Tanzania-Vacation-Rentals-(48-out-of-5)-Airbnb-5c41cf010136f946c94fd548f2b710b9.jpeg",
    ],
    highlights: ["Traditional dhow sailing", "Spectacular sunsets", "Fresh seafood dinner", "Tropical cocktails", "Swahili music"],
    included: ["Dhow cruise", "Seafood dinner", "Drinks (beer, wine, soft drinks)", "Live music"],
    excluded: ["Hotel transport", "Premium spirits", "Tips"],
    itinerary: [
      {
        day: 1,
        title: "Sunset Sailing",
        items: [
          { time: "16:00", activity: "Boarding", description: "Board the dhow at Nungwi beach" },
          { time: "16:30", activity: "Set Sail", description: "Begin the journey along the coast" },
          { time: "18:00", activity: "Sunset", description: "Watch the sun dip below the horizon" },
          { time: "18:30", activity: "Dinner", description: "Fresh grilled seafood served on board" },
          { time: "20:00", activity: "Return", description: "Sail back under the stars" },
        ],
        meals: ["dinner"],
      },
    ],
    reviews: [],
    faqs: [],
  },
  {
    id: 5,
    slug: "pemba-island-diving-expedition",
    name: "Pemba Island Diving Expedition",
    description: "Explore the untouched coral reefs of Pemba Island, home to some of East Africa's most pristine dive sites. Perfect for certified divers seeking extraordinary underwater encounters.",
    longDescription: "Pemba Island remains one of diving's best-kept secrets. Far from the tourist crowds, these pristine reefs boast visibility exceeding 40 meters and an extraordinary diversity of marine life. This 3-day expedition includes 8 dives across legendary sites like Misali Island Marine Conservation Area.",
    duration: "3 Days",
    price: 599,
    difficulty: "Adventure",
    groupSize: "4-8 divers",
    languages: ["English", "French"],
    image: "/images/Maldives-newbie-in-great-need-of-advice-Page-2-ScubaBoard-675b789ec6351dd23fe4d1ad0e277c54.jpg",
    gallery: [
      "/images/THE-BEST-Pemba-Island-Scuba-Diving-Snorkeling-(2026)-05a01e414b9419b72719d0dc09273c51.jpg",
      "/images/The-Ultimate-Pemba-Island-Travel-And-Diving-Guide-Johnny-Africa-5770e343e1dd16efa8d88cbbb0a99486.jpg",
      "/images/Maldives-newbie-in-great-need-of-advice-Page-2-ScubaBoard-675b789ec6351dd23fe4d1ad0e277c54.jpg",
    ],
    highlights: ["8 world-class dive sites", "Pristine coral reefs", "Pelagic encounters", "Small group experience", "PADI certified guides"],
    included: ["All diving equipment", "8 boat dives", "2 nights accommodation", "All meals", "Tank and weights", "Dive insurance", "Airport transfers"],
    excluded: ["Flights to Pemba", "Nitrox (available for extra)", "Underwater camera rental", "Tips", "Personal expenses"],
    itinerary: [
      {
        day: 1,
        title: "Arrival & First Dives",
        items: [
          { time: "10:00", activity: "Arrival", description: "Arrive at Pemba airport, transfer to lodge" },
          { time: "12:00", activity: "Briefing & Lunch", description: "Meet your dive team and enjoy lunch" },
          { time: "14:00", activity: "Afternoon Dives", description: "Two check-out dives at Misali Island" },
          { time: "19:00", activity: "Dinner", description: "Fresh seafood dinner at the lodge" },
        ],
        meals: ["lunch", "dinner"],
        accommodation: "Fundu Lagoon Lodge",
      },
      {
        day: 2,
        title: "Full Day Diving",
        items: [
          { time: "06:30", activity: "Sunrise Dive", description: "Early morning dive for pelagic action" },
          { time: "08:30", activity: "Breakfast", description: "Full breakfast at the lodge" },
          { time: "10:30", activity: "Morning Dives", description: "Two dives at different sites" },
          { time: "14:30", activity: "Afternoon Dive", description: "Explore the coral gardens" },
          { time: "17:00", activity: "Night Dive (optional)", description: "Discover nocturnal marine life" },
        ],
        meals: ["breakfast", "lunch", "dinner"],
        accommodation: "Fundu Lagoon Lodge",
      },
      {
        day: 3,
        title: "Final Dives & Departure",
        items: [
          { time: "06:30", activity: "Dawn Dive", description: "Last chance for underwater magic" },
          { time: "09:00", activity: "Breakfast & Checkout", description: "Final breakfast and pack up" },
          { time: "11:00", activity: "Transfer", description: "Return to Pemba airport" },
        ],
        meals: ["breakfast"],
      },
    ],
    reviews: [],
    faqs: [
      { question: "What certification do I need?", answer: "Open Water certification minimum. Advanced recommended for deeper sites." },
      { question: "Can I do a discover scuba dive?", answer: "This expedition is for certified divers only. Contact us for beginner options." },
    ],
  },
  {
    id: 6,
    slug: "kilimanjaro-trek-machame-route",
    name: "Kilimanjaro Trek — Machame Route",
    description: "Conquer Africa's highest peak via the scenic Machame Route. Known as the 'Whiskey Route,' this challenging trek offers breathtaking views and the ultimate sense of achievement.",
    longDescription: "Stand on the roof of Africa at 5,895 meters. The Machame Route, nicknamed the 'Whiskey Route' for its challenging nature, is the most scenic path to Kilimanjaro's summit. Over seven days, you'll traverse five distinct climate zones, from rainforest to arctic conditions, supported by our expert team of guides and porters.",
    duration: "7 Days",
    price: 2499,
    difficulty: "Adventure",
    groupSize: "2-8 climbers",
    languages: ["English", "Swahili"],
    image: "/images/Kilimanjaro-Checklist-Help-Prepping-for-a-Climb-REI-Coop-Journal-Travel-tour-0d5cfbbb4d3ee8616d4b019948d4f538.jpg",
    gallery: [
      "/images/Kilimanjaro-National-Park-(Official-GANP-Page)-18c491d436ea615bebc0d50dabd33ac6.jpg",
      "/images/2026-Private-Full-Day-Tour-to-Kilimanjaro-National-Park-(with-Reviews)-00b2008019cce1830b233e06000b7f65.jpg",
      "/images/Kilimanjaro-Checklist-Help-Prepping-for-a-Climb-REI-Coop-Journal-Travel-tour-0d5cfbbb4d3ee8616d4b019948d4f538.jpg",
    ],
    highlights: ["Summit Africa's highest peak", "Scenic Machame Route", "5 climate zones", "Professional mountain guides", "All equipment included", "98% summit success rate"],
    included: ["Professional mountain guides", "All camping equipment", "All meals on mountain", "Park fees", "Rescue fees", "Porters", "Airport transfers", "1 night hotel before/after"],
    excluded: ["Flights", "Travel insurance (mandatory)", "Tips for crew", "Personal gear", "Sleeping bag rental"],
    itinerary: [
      {
        day: 1,
        title: "Machame Gate to Machame Camp",
        items: [
          { time: "08:00", activity: "Drive to Machame Gate", description: "Transfer from Moshi to the park entrance (1,800m)" },
          { time: "10:00", activity: "Begin Trek", description: "Hike through lush rainforest" },
          { time: "17:00", activity: "Arrive Camp", description: "Reach Machame Camp at 3,000m" },
        ],
        meals: ["lunch", "dinner"],
        accommodation: "Machame Camp (Tented)",
      },
      {
        day: 2,
        title: "Machame Camp to Shira Camp",
        items: [
          { time: "08:00", activity: "Start Hiking", description: "Ascend through moorland" },
          { time: "15:00", activity: "Shira Plateau", description: "Arrive at Shira Camp (3,840m)" },
        ],
        meals: ["breakfast", "lunch", "dinner"],
        accommodation: "Shira Camp (Tented)",
      },
      {
        day: 3,
        title: "Shira Camp to Barranco Camp",
        items: [
          { time: "08:00", activity: "Acclimatization Day", description: "Climb high, sleep low strategy" },
          { time: "12:00", activity: "Lava Tower", description: "Reach 4,630m for acclimatization" },
          { time: "16:00", activity: "Barranco Camp", description: "Descend to camp at 3,960m" },
        ],
        meals: ["breakfast", "lunch", "dinner"],
        accommodation: "Barranco Camp (Tented)",
      },
      {
        day: 4,
        title: "Barranco Camp to Karanga Camp",
        items: [
          { time: "07:00", activity: "Barranco Wall", description: "Scramble up the famous wall" },
          { time: "14:00", activity: "Karanga Camp", description: "Arrive at 4,035m" },
        ],
        meals: ["breakfast", "lunch", "dinner"],
        accommodation: "Karanga Camp (Tented)",
      },
      {
        day: 5,
        title: "Karanga Camp to Barafu Camp",
        items: [
          { time: "08:00", activity: "Final Ascent Camp", description: "Short but steep climb" },
          { time: "13:00", activity: "Barafu Camp", description: "Rest before summit attempt (4,673m)" },
          { time: "18:00", activity: "Early Dinner", description: "Prepare for midnight start" },
        ],
        meals: ["breakfast", "lunch", "dinner"],
        accommodation: "Barafu Camp (Tented)",
      },
      {
        day: 6,
        title: "Summit Day - Uhuru Peak",
        items: [
          { time: "00:00", activity: "Summit Push Begins", description: "Begin the climb under stars" },
          { time: "06:00", activity: "Uhuru Peak", description: "Reach the summit at 5,895m!" },
          { time: "08:00", activity: "Descent", description: "Return via Mweka route" },
          { time: "16:00", activity: "Mweka Camp", description: "Overnight at 3,100m" },
        ],
        meals: ["breakfast", "lunch", "dinner"],
        accommodation: "Mweka Camp (Tented)",
      },
      {
        day: 7,
        title: "Mweka Camp to Mweka Gate",
        items: [
          { time: "08:00", activity: "Final Descent", description: "Hike through rainforest" },
          { time: "12:00", activity: "Mweka Gate", description: "Receive summit certificates" },
          { time: "14:00", activity: "Transfer", description: "Return to Moshi hotel" },
        ],
        meals: ["breakfast", "lunch"],
      },
    ],
    reviews: [
      { id: 1, name: "Marco Rossi", country: "Italy", rating: 5, date: "2024-01-15", comment: "The team made summiting Kilimanjaro possible for me at 58. Every porter, guide, and cook treated us like family. Standing on Uhuru Peak at sunrise — no words." },
    ],
    faqs: [
      { question: "How fit do I need to be?", answer: "Good cardiovascular fitness is essential. We recommend starting training 3-6 months before your climb with hiking, running, and stair climbing." },
      { question: "What about altitude sickness?", answer: "Our guides are trained in altitude sickness prevention and recognition. We use the 'climb high, sleep low' strategy and carry emergency oxygen." },
    ],
  },
  {
    id: 7,
    slug: "serengeti-ngorongoro-safari",
    name: "Serengeti & Ngorongoro Safari",
    description: "Witness the world's greatest wildlife spectacle. Track the Big Five across the endless Serengeti plains and descend into the Ngorongoro Crater, a natural wonder.",
    longDescription: "Experience the pinnacle of African safari adventures. The Serengeti's endless plains host the greatest wildlife show on earth, while the Ngorongoro Crater — a UNESCO World Heritage Site — contains an unparalleled concentration of wildlife in one of the world's largest unbroken calderas.",
    duration: "5 Days",
    price: 1899,
    difficulty: "Moderate",
    groupSize: "2-6 guests",
    languages: ["English", "Swahili", "German", "French"],
    image: "/images/Discover-the-Wonders-of-Ngorongoro-and-Serengeti-National-Park-Luxury-Magazine-60b2fd44a81fde84d77c0319d195eafd.jpg",
    gallery: [
      "/images/2025-5-Days-Luxury-Safari-Through-Tarangire-Serengeti-and-Ngorongoro-(Arusha)-9826044b932e065fcba98437d27ee20b.jpg",
      "/images/2026-5-Days-Tanzania-Private-Safari-Tour-(with-Reviews)-499748143827dd0a431ea0496b85d51c.jpg",
      "/images/5Day-Serengeti-and-Ngorongoro-Safari-BudgetFriendly-d6a7939bf855be3bc55dfc89be9ab2a9.jpg",
      "/images/7-Day-Serengeti-and-Ngorongoro-Adventure-Safari-b42d6f394b07f1ffd6d0d38aef1e8077.jpg",
      "/images/Discover-the-Wonders-of-Ngorongoro-and-Serengeti-National-Park-Luxury-Magazine-60b2fd44a81fde84d77c0319d195eafd.jpg",
    ],
    highlights: ["Big Five game drives", "Ngorongoro Crater descent", "Serengeti National Park", "Luxury tented camps", "Professional wildlife guides"],
    included: ["All park fees", "Game drives in 4x4", "Professional guide", "4 nights accommodation", "All meals", "Airport transfers", "Bottled water"],
    excluded: ["International flights", "Visa", "Tips", "Travel insurance", "Drinks at lodges", "Balloon safari (optional extra)"],
    itinerary: [
      {
        day: 1,
        title: "Arusha to Ngorongoro",
        items: [
          { time: "08:00", activity: "Pickup", description: "Depart from Arusha" },
          { time: "12:00", activity: "Lake Manyara", description: "Game drive and picnic lunch" },
          { time: "17:00", activity: "Crater Rim", description: "Arrive at lodge on crater rim" },
        ],
        meals: ["lunch", "dinner"],
        accommodation: "Ngorongoro Serena Lodge",
      },
      {
        day: 2,
        title: "Ngorongoro Crater",
        items: [
          { time: "06:30", activity: "Crater Descent", description: "Drive down into the caldera" },
          { time: "07:00", activity: "Full Day Safari", description: "Search for Big Five in the crater" },
          { time: "16:00", activity: "Ascent", description: "Return to crater rim lodge" },
        ],
        meals: ["breakfast", "lunch", "dinner"],
        accommodation: "Ngorongoro Serena Lodge",
      },
      {
        day: 3,
        title: "Serengeti National Park",
        items: [
          { time: "07:00", activity: "Drive to Serengeti", description: "Journey to the endless plains" },
          { time: "12:00", activity: "Picnic Lunch", description: "Lunch in the bush" },
          { time: "13:00", activity: "Afternoon Safari", description: "Game drives in central Serengeti" },
        ],
        meals: ["breakfast", "lunch", "dinner"],
        accommodation: "Serengeti Serena Lodge",
      },
      {
        day: 4,
        title: "Full Day Serengeti Safari",
        items: [
          { time: "06:00", activity: "Dawn Drive", description: "Catch predators on the hunt" },
          { time: "09:00", activity: "Breakfast", description: "Return to camp for brunch" },
          { time: "16:00", activity: "Sunset Drive", description: "Evening game viewing" },
        ],
        meals: ["breakfast", "lunch", "dinner"],
        accommodation: "Serengeti Serena Lodge",
      },
      {
        day: 5,
        title: "Return to Arusha",
        items: [
          { time: "07:00", activity: "Final Game Drive", description: "Last chance wildlife spotting" },
          { time: "10:00", activity: "Flight", description: "Bush flight to Arusha (or drive option)" },
          { time: "14:00", activity: "Arrival", description: "Transfer to airport or hotel" },
        ],
        meals: ["breakfast", "lunch"],
      },
    ],
    reviews: [
      { id: 1, name: "Sarah Mitchell", country: "UK", rating: 5, date: "2024-02-20", comment: "Focus Zanzibar delivered beyond our wildest dreams. Our guide Ahmed's knowledge was extraordinary, and we saw all of the Big Five within two days!" },
    ],
    faqs: [
      { question: "When is the best time to visit?", answer: "June-October (dry season) for general wildlife. January-March for calving season. All year is good for Ngorongoro Crater." },
      { question: "Is the balloon safari worth it?", answer: "Absolutely! It's a bucket-list experience, especially during migration season. Book in advance as spots are limited." },
    ],
  },
  {
    id: 8,
    slug: "zanzibar-full-island-explorer",
    name: "Zanzibar Full Island Explorer",
    description: "The ultimate Zanzibar experience. From Stone Town's history to Nungwi's beaches, Jozani Forest's red colobus monkeys to local village visits — discover every facet of the island.",
    longDescription: "This comprehensive 4-day journey reveals Zanzibar in all its diversity. From the historic streets of Stone Town to the pristine beaches of the north, from the ancient Jozani Forest to authentic village experiences, you'll discover why this archipelago has captivated travelers for centuries.",
    duration: "4 Days",
    price: 699,
    difficulty: "Moderate",
    groupSize: "2-8 guests",
    languages: ["English", "Swahili", "French"],
    image: "/images/3-Days-in-Zanzibar-for-First-Timers-Zanzibar-Itineraries-Viatorcom-9368b6823bc426dd08e30bdc3d5f5a71.jpg",
    gallery: [
      "/images/THE-15-BEST-Things-to-Do-in-Zanzibar-Island-(2026)-68c6e18fa0ba43930539cb9d260fbce9.jpg",
      "/images/3-Days-in-Zanzibar-for-First-Timers-Zanzibar-Itineraries-Viatorcom-9368b6823bc426dd08e30bdc3d5f5a71.jpg",
      "/images/Panorama-Zava-Nungwi-hotel-poselok-Nungvi-Yandex-Maps-6e6ffe0a8f96204b68ca636c096e6717.jpg",
      "/images/Emless-Tours-O-que-saber-antes-de-ir-(ATUALIZADO-Junho-2025)-fecc7deb8445d185af40652ab2d0a64e.jpg",
    ],
    highlights: ["Complete island exploration", "Stone Town heritage", "Jozani Forest & monkeys", "Beach relaxation", "Cultural village visits", "Spice farm tour"],
    included: ["3 nights accommodation", "All meals", "All activities listed", "Professional guide", "All transport", "Entrance fees"],
    excluded: ["International flights", "Personal expenses", "Tips", "Travel insurance", "Alcoholic beverages"],
    itinerary: [
      {
        day: 1,
        title: "Stone Town Discovery",
        items: [
          { time: "10:00", activity: "Arrival", description: "Airport pickup and hotel check-in" },
          { time: "14:00", activity: "Stone Town Walk", description: "Guided heritage tour" },
          { time: "18:00", activity: "Forodhani Gardens", description: "Street food dinner at the night market" },
        ],
        meals: ["dinner"],
        accommodation: "Emerson Spice Hotel",
      },
      {
        day: 2,
        title: "Spice Tour & Jozani",
        items: [
          { time: "08:00", activity: "Spice Farm", description: "Morning spice plantation visit" },
          { time: "13:00", activity: "Lunch", description: "Traditional Swahili lunch" },
          { time: "15:00", activity: "Jozani Forest", description: "See red colobus monkeys" },
          { time: "18:00", activity: "Transfer North", description: "Drive to Nungwi beach" },
        ],
        meals: ["breakfast", "lunch", "dinner"],
        accommodation: "Essque Zalu Zanzibar",
      },
      {
        day: 3,
        title: "Beach & Ocean",
        items: [
          { time: "06:00", activity: "Dolphin Swim", description: "Early morning dolphin encounter" },
          { time: "12:00", activity: "Beach Time", description: "Relax at Nungwi beach" },
          { time: "16:00", activity: "Dhow Sunset", description: "Traditional dhow cruise" },
        ],
        meals: ["breakfast", "lunch", "dinner"],
        accommodation: "Essque Zalu Zanzibar",
      },
      {
        day: 4,
        title: "Village & Departure",
        items: [
          { time: "09:00", activity: "Village Visit", description: "Meet local community" },
          { time: "12:00", activity: "Farewell Lunch", description: "Final Swahili feast" },
          { time: "14:00", activity: "Transfer", description: "Airport drop-off" },
        ],
        meals: ["breakfast", "lunch"],
      },
    ],
    reviews: [
      { id: 1, name: "Emma van der Berg", country: "Netherlands", rating: 5, date: "2024-01-30", comment: "Four days wasn't enough — I'm already planning my return. The spice tour awakened my senses, Stone Town captured my heart, and the beaches healed my soul. Pure magic." },
    ],
    faqs: [
      { question: "Can this tour be extended?", answer: "Absolutely! Many guests add extra beach days at the end. Just let us know your preferences." },
    ],
  },
]

// Helper to find tour by ID or slug
export function getTourById(id: number): Tour | undefined {
  return tours.find((t) => t.id === id)
}

export function getTourBySlug(slug: string): Tour | undefined {
  return tours.find((t) => t.slug === slug)
}

export const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    country: "United Kingdom",
    tour: "Serengeti & Ngorongoro Safari",
    rating: 5,
    quote: "Focus Zanzibar delivered beyond our wildest dreams. Our guide Ahmed's knowledge was extraordinary, and we saw all of the Big Five within two days. The luxury camp under the stars was unforgettable.",
  },
  {
    id: 2,
    name: "Marco Rossi",
    country: "Italy",
    tour: "Kilimanjaro Trek — Machame Route",
    rating: 5,
    quote: "The team's attention to safety and detail made summiting Kilimanjaro possible for me at 58. Every porter, guide, and cook treated us like family. Standing on Uhuru Peak at sunrise — no words.",
  },
  {
    id: 3,
    name: "Emma van der Berg",
    country: "Netherlands",
    tour: "Zanzibar Full Island Explorer",
    rating: 5,
    quote: "Four days wasn't enough — I'm already planning my return. The spice tour awakened my senses, Stone Town captured my heart, and the beaches healed my soul. Pure magic.",
  },
  {
    id: 4,
    name: "David Chen",
    country: "Singapore",
    tour: "Prison Island & Dolphin Swim",
    rating: 5,
    quote: "Swimming alongside wild dolphins in their natural habitat was surreal. The crew knew exactly where to find them and respected the animals throughout. A highlight of our honeymoon.",
  },
  {
    id: 5,
    name: "Amelie Dubois",
    country: "France",
    tour: "Nungwi Sunset Dhow Cruise",
    rating: 5,
    quote: "The sunset, the dhow, the fresh lobster, the Swahili songs... I felt transported to another era. The crew's warmth and the captain's stories made it truly special.",
  },
  {
    id: 6,
    name: "James & Lisa Thompson",
    country: "Australia",
    tour: "Pemba Island Diving Expedition",
    rating: 5,
    quote: "We've dived the Great Barrier Reef, the Red Sea, and the Maldives — Pemba rivals them all. The coral health, the fish diversity, the visibility. Focus Zanzibar's dive masters were world-class.",
  },
]

export const faqs = [
  {
    question: "How do I book a tour with Focus Zanzibar?",
    answer: "You can book directly through our website using the booking form, or reach us instantly via WhatsApp. Our team responds within 1 hour and is available 7 days a week. For group bookings or custom itineraries, we recommend chatting with us directly.",
  },
  {
    question: "What should I pack for a Zanzibar trip?",
    answer: "Essential items include lightweight, breathable clothing (modest dress for cultural sites), reef-safe sunscreen, insect repellent, comfortable walking shoes, swimwear, and a light rain jacket. For safaris, bring neutral-colored clothing. We provide detailed packing lists for each tour upon booking.",
  },
  {
    question: "Is it safe to travel in Tanzania and Zanzibar?",
    answer: "Yes, Tanzania is one of Africa's safest travel destinations. Our guides are certified and know the terrain intimately. All our vehicles are well-maintained, and we carry emergency communication equipment. We also provide comprehensive travel insurance recommendations.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept major credit cards (Visa, Mastercard, Amex), bank transfers, and mobile payments including M-Pesa. A 30% deposit secures your booking, with the balance due 7 days before departure. We never share your payment details with third parties.",
  },
  {
    question: "What is your cancellation policy?",
    answer: "Full refund for cancellations 30+ days before departure. 50% refund for 14-29 days. 25% refund for 7-13 days. No refund within 7 days, though we're happy to reschedule where possible. We strongly recommend travel insurance for peace of mind.",
  },
  {
    question: "Are your tours suitable for children?",
    answer: "Many of our tours are family-friendly, including the Spice Tour, Stone Town Walk, and Safari experiences. Some activities like diving and the Kilimanjaro trek have age restrictions. Contact us with your children's ages and we'll recommend the perfect itinerary.",
  },
  {
    question: "Do you offer private or custom tours?",
    answer: "Absolutely. While we run scheduled group tours, many clients prefer private experiences. We can customize any tour to your preferences, pace, and interests — from romantic honeymoon itineraries to multi-generational family adventures.",
  },
  {
    question: "What languages do your guides speak?",
    answer: "All our guides are fluent in English and Swahili. We also have guides who speak French, German, Italian, and Spanish. Please let us know your language preference when booking.",
  },
]

export const destinations = [
  "Zanzibar",
  "Stone Town",
  "Nungwi",
  "Kendwa",
  "Pemba Island",
  "Serengeti",
  "Ngorongoro",
  "Kilimanjaro",
  "Dar es Salaam",
  "Mafia Island",
]

export const experiences = [
  {
    icon: "Waves",
    title: "Ocean & Diving",
    description: "Crystal clear Indian Ocean adventures with pristine coral reefs and marine life.",
  },
  {
    icon: "Leaf",
    title: "Spice & Culture",
    description: "Authentic Swahili heritage experiences through spice farms and Stone Town.",
  },
  {
    icon: "Compass",
    title: "Safari & Wildlife",
    description: "Tanzania's world-famous game parks and the legendary Big Five.",
  },
  {
    icon: "Shield",
    title: "Safe & Trusted",
    description: "Licensed, insured, and backed by 500+ five-star reviews.",
  },
]
