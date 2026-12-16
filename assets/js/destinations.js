/* StayEasy destination data.
   Each entry powers destination.html?city=<slug> */

const DESTINATIONS = {

    /* ================= INTERNATIONAL ================= */

    paris: {
        name: "Paris", country: "France", image: "paris.png",
        tagline: "The City of Light, romance and timeless elegance.",
        intro: "Paris is one of the most visited cities in the world, famous for its art, fashion, gastronomy and iconic architecture.",
        about: "From the Eiffel Tower to the Louvre, Paris blends history with modern sophistication. Stroll along the Seine, sip coffee at a sidewalk café or shop along the Champs-Élysées — every corner tells a story.",
        why: "Iconic landmarks, world-class museums, romantic ambiance and exceptional food make Paris a bucket-list destination for travelers of every kind.",
        bestTime: "April – June & September – October",
        topRated: "4.7 ★ average",
        attractions: [
            { name: "Eiffel Tower", icon: "bi bi-building", desc: "The symbol of Paris offering panoramic city views from its observation decks." },
            { name: "Louvre Museum", icon: "bi bi-bank", desc: "The world's largest art museum, home to the Mona Lisa and thousands of masterpieces." },
            { name: "Notre-Dame Cathedral", icon: "bi bi-bricks", desc: "A Gothic masterpiece on Île de la Cité, beloved for over 850 years." },
            { name: "Montmartre", icon: "bi bi-easel", desc: "Charming hilltop district with artists, cafés and sweeping views of the city." }
        ],
        activities: [
            { icon: "bi bi-camera", title: "Sightseeing Cruise", desc: "See Paris from the water on a relaxing Seine river cruise." },
            { icon: "bi bi-bag", title: "Shopping", desc: "Explore luxury boutiques on Rue du Faubourg and vintage finds in Le Marais." },
            { icon: "bi bi-cup-hot", title: "Café Culture", desc: "Enjoy croissants and espresso at classic Parisian cafés." },
            { icon: "bi bi-palette", title: "Art & Museums", desc: "Visit the Musée d'Orsay, Centre Pompidou and more." }
        ],
        hotels: [
            { name: "The Grand Paris Hotel", img: "hotel-grand-paris.png", badge: "Luxury", rating: "4.8", price: "₹12,500", desc: "Elegant stay steps from the Champs-Élysées with rooftop views." },
            { name: "Seine Riverside Suites", img: "seine-riverside.png", badge: "Romantic", rating: "4.6", price: "₹9,800", desc: "Cozy suites overlooking the river, perfect for couples." },
            { name: "Le Marais Boutique", img: "le-maris.png", badge: "Boutique", rating: "4.5", price: "₹7,200", desc: "Charming hotel in the heart of historic Le Marais." }
        ]
    },

    london: {
        name: "London", country: "United Kingdom", image: "amasterdam.png",
        tagline: "A royal city of history, culture and endless energy.",
        intro: "London blends royal heritage, world-class museums and a vibrant modern scene into one unforgettable destination.",
        about: "From Buckingham Palace to the Tower Bridge, London offers iconic sights at every turn. Catch a West End show, explore Borough Market or ride the London Eye for stunning skyline views.",
        why: "Rich history, diverse food scene, iconic landmarks and excellent transport make London ideal for first-time and returning visitors alike.",
        bestTime: "May – September",
        topRated: "4.6 ★ average",
        attractions: [
            { name: "Tower of London", icon: "bi bi-bank", desc: "Historic castle housing the Crown Jewels and centuries of royal history." },
            { name: "London Eye", icon: "bi bi-arrow-repeat", desc: "A giant observation wheel offering panoramic views of the Thames." },
            { name: "British Museum", icon: "bi bi-bank2", desc: "One of the world's greatest museums with over 8 million artifacts." },
            { name: "Buckingham Palace", icon: "bi bi-house", desc: "The official London residence of the British monarch." }
        ],
        activities: [
            { icon: "bi bi-music-note-beamed", title: "West End Shows", desc: "Catch world-famous musicals and theatre productions." },
            { icon: "bi bi-cup-hot", title: "Afternoon Tea", desc: "Enjoy a traditional cream tea at a classic hotel." },
            { icon: "bi bi-bus-front", title: "City Tours", desc: "Hop-on hop-off buses covering all major landmarks." },
            { icon: "bi bi-shop", title: "Shopping", desc: "Explore Oxford Street, Covent Garden and Harrods." }
        ],
        hotels: [
            { name: "Royal London Suites", img: "hotel2.png", badge: "Premium", rating: "4.9", price: "₹16,500", desc: "Luxury suites in Mayfair with butler service." },
            { name: "Thames Grand Hotel", img: "hotel1.png", badge: "City Stay", rating: "4.6", price: "₹11,000", desc: "Central location near the river with skyline views." },
            { name: "Covent Garden Inn", img: "hotel3.png", badge: "Budget", rating: "4.3", price: "₹6,800", desc: "Affordable comfort in the heart of Covent Garden." }
        ]
    },

    tokyo: {
        name: "Tokyo", country: "Japan", image: "ho-chi-minhh.png",
        tagline: "A futuristic metropolis where tradition meets technology.",
        intro: "Tokyo is a city of contrasts — neon-lit skyscrapers beside ancient temples, Michelin-starred dining beside street food stalls.",
        about: "Explore the electric energy of Shibuya, find serenity in Meiji Shrine, shop in Harajuku and discover old-world charm in Asakusa. Tokyo offers an experience unlike anywhere else on Earth.",
        why: "Incredible food, unique culture, efficient transport and endless entertainment make Tokyo a once-in-a-lifetime destination.",
        bestTime: "March – May & October – November",
        topRated: "4.7 ★ average",
        attractions: [
            { name: "Senso-ji Temple", icon: "bi bi-bank", desc: "Tokyo's oldest temple, a vibrant landmark in Asakusa." },
            { name: "Tokyo Skytree", icon: "bi bi-arrow-up-circle", desc: "The world's tallest tower with breathtaking city views." },
            { name: "Meiji Shrine", icon: "bi bi-tree", desc: "A serene Shinto shrine surrounded by a peaceful forest." },
            { name: "Shibuya Crossing", icon: "bi bi-signpost-2", desc: "The world's busiest pedestrian crossing, an icon of modern Tokyo." }
        ],
        activities: [
            { icon: "bi bi-egg-fried", title: "Food Tours", desc: "Taste sushi, ramen and street food in local markets." },
            { icon: "bi bi-bag", title: "Shopping", desc: "Explore Akihabara, Ginza and Harajuku's unique boutiques." },
            { icon: "bi bi-film", title: "Anime & Culture", desc: "Visit manga cafes, arcades and themed districts." },
            { icon: "bi bi-train-front", title: "Day Trips", desc: "Easy rail access to Mount Fuji and Nikko." }
        ],
        hotels: [
            { name: "Tokyo Grand Stay", img: "hotel3.png", badge: "Modern", rating: "4.7", price: "₹10,000", desc: "Stylish rooms with skyline views in Shinjuku." },
            { name: "Asakusa Heritage Inn", img: "hotel1.png", badge: "Traditional", rating: "4.5", price: "₹7,500", desc: "Rustic charm steps from Senso-ji Temple." },
            { name: "Shibuya Smart Hotel", img: "hotel2.png", badge: "City", rating: "4.4", price: "₹6,200", desc: "Compact smart rooms right above the station." }
        ]
    },

    amsterdam: {
        name: "Amsterdam", country: "Netherlands", image: "amasterdam.png",
        tagline: "Canals, bicycles and golden-age art in the heart of Europe.",
        intro: "Amsterdam enchants visitors with its canal-side houses, world-class museums and laid-back café culture.",
        about: "Cruise the UNESCO-listed canals, visit the Van Gogh Museum, wander through the Jordaan district or rent a bike like a local. Amsterdam rewards the curious traveler.",
        why: "Beautiful architecture, famous museums, friendly locals and an easy-to-explore center make Amsterdam a perennial favorite.",
        bestTime: "April – October",
        topRated: "4.6 ★ average",
        attractions: [
            { name: "Anne Frank House", icon: "bi bi-house", desc: "The historic hiding place that tells a powerful story of WWII." },
            { name: "Van Gogh Museum", icon: "bi bi-palette", desc: "The largest collection of Van Gogh's works in the world." },
            { name: "Rijksmuseum", icon: "bi bi-bank", desc: "Dutch national museum with Rembrandt's Night Watch." },
            { name: "Canal Ring", icon: "bi bi-water", desc: "UNESCO-listed 17th-century canals lined with gabled houses." }
        ],
        activities: [
            { icon: "bi bi-water", title: "Canal Cruise", desc: "See the city from the water on a classic canal boat tour." },
            { icon: "bi bi-bicycle", title: "Cycling", desc: "Rent a bike and explore the city like a local." },
            { icon: "bi bi-shop", title: "Shopping", desc: "Browse vintage shops and markets in De Pijp." },
            { icon: "bi bi-cup-hot", title: "Café Hopping", desc: "Relax in cozy brown cafés and canal-side terraces." }
        ],
        hotels: [
            { name: "Canal View Palace", img: "canal-view-palace.png", badge: "Luxury", rating: "4.8", price: "₹14,000", desc: "Five-star canal-side hotel with spa and fine dining." },
            { name: "Jordaan Boutique", img: "jordan-hotel.png", badge: "Boutique", rating: "4.5", price: "₹8,900", desc: "Charming rooms in Amsterdam's most romantic district." },
            { name: "Central Budget Stay", img: "central-budget-stay.png", badge: "Budget", rating: "4.2", price: "₹5,500", desc: "Clean, convenient base near the central station." }
        ]
    },

    dubai: {
        name: "Dubai", country: "United Arab Emirates", image: "dubai.png",
        tagline: "Futuristic skyline, luxury shopping and desert adventures.",
        intro: "Dubai is a city of superlatives — home to the world's tallest building, largest mall and most ambitious man-made islands.",
        about: "Marvel at the Burj Khalifa, shop at the Dubai Mall, experience desert safaris or relax on JBR beach. Dubai blends opulence with adventure like nowhere else.",
        why: "World-class shopping, iconic architecture, year-round sunshine and endless entertainment make Dubai a top global destination.",
        bestTime: "November – March",
        topRated: "4.7 ★ average",
        attractions: [
            { name: "Burj Khalifa", icon: "bi bi-building", desc: "The world's tallest building with observation decks on the 124th floor." },
            { name: "Dubai Mall", icon: "bi bi-shop", desc: "The world's largest shopping mall, home to the Dubai Aquarium." },
            { name: "Palm Jumeirah", icon: "bi bi-water", desc: "An iconic man-made island shaped like a palm tree." },
            { name: "Dubai Marina", icon: "bi bi-stars", desc: "A glittering waterfront promenade with yacht views." }
        ],
        activities: [
            { icon: "bi bi-sun", title: "Desert Safari", desc: "Dune bashing, camel rides and BBQ under the stars." },
            { icon: "bi bi-water", title: "Beach & Pools", desc: "Relax on JBR beach or enjoy hotel infinity pools." },
            { icon: "bi bi-shop", title: "Shopping", desc: "Explore gold souks, malls and luxury boutiques." },
            { icon: "bi bi-airplane", title: "Skyline Views", desc: "Visit the Burj Khalifa or take a helicopter tour." }
        ],
        hotels: [
            { name: "Royal Palm Resort", img: "royal-palm-hotel.png", badge: "Popular", rating: "4.9", price: "₹15,000", desc: "Beachfront resort with private beach and 5-star service." },
            { name: "Marina Skyline Hotel", img: "marina-skyline-hotel.png", badge: "Luxury", rating: "4.7", price: "₹12,000", desc: "Stunning marina views and world-class amenities." },
            { name: "Downtown Comfort Stay", img: "downtown-comfort-stay.png", badge: "City", rating: "4.4", price: "₹7,500", desc: "Great value near Burj Khalifa and Dubai Mall." }
        ]
    },

    bangkok: {
        name: "Bangkok", country: "Thailand", image: "bangkoksuggest.png",
        tagline: "Golden temples, street food and buzzing nightlife.",
        intro: "Bangkok is Thailand's vibrant capital — a city of ornate temples, floating markets and some of the world's best street food.",
        about: "Visit the Grand Palace, cruise the Chao Phraya River, shop at Chatuchak Weekend Market or explore the lively streets of Khao San Road. Bangkok offers an unforgettable sensory experience.",
        why: "Affordable luxury, incredible food, rich culture and nightlife make Bangkok a favorite among budget and luxury travelers alike.",
        bestTime: "November – February",
        topRated: "4.5 ★ average",
        attractions: [
            { name: "Grand Palace", icon: "bi bi-bank", desc: "A dazzling complex housing the Temple of the Emerald Buddha." },
            { name: "Wat Arun", icon: "bi bi-bank2", desc: "The iconic Temple of Dawn, especially beautiful at sunset." },
            { name: "Chatuchak Market", icon: "bi bi-shop", desc: "One of the world's largest weekend markets with thousands of stalls." },
            { name: "Chao Phraya River", icon: "bi bi-water", desc: "The city's lifeline, lined with temples and floating markets." }
        ],
        activities: [
            { icon: "bi bi-egg-fried", title: "Street Food", desc: "Taste pad thai, mango sticky rice and more at local stalls." },
            { icon: "bi bi-water", title: "River Cruise", desc: "Take a longtail boat or dinner cruise along the Chao Phraya." },
            { icon: "bi bi-bank", title: "Temple Tours", desc: "Visit golden temples with a knowledgeable local guide." },
            { icon: "bi bi-moon-stars", title: "Nightlife", desc: "Explore rooftop bars and buzzing night markets." }
        ],
        hotels: [
            { name: "City Lights Hotel", img: "city-light-hotel.png", badge: "City Stay", rating: "4.6", price: "₹6,500", desc: "Modern hotel in the heart of Bangkok's shopping district." },
            { name: "Riverside Grand", img: "riverside-grand.png", badge: "Luxury", rating: "4.8", price: "₹10,500", desc: "Elegant riverside hotel with pool and spa." },
            { name: "Sukhumvit Budget Inn", img: "sukhumvit-inn.png", badge: "Budget", rating: "4.3", price: "₹4,200", desc: "Clean, friendly accommodation near BTS Skytrain." }
        ]
    },

    bali: {
        name: "Bali", country: "Indonesia", image: "bali.png",
        tagline: "Land of the gods — beaches, temples and lush jungles.",
        intro: "Bali is Indonesia's most popular island, known for its stunning beaches, terraced rice paddies, spiritual temples and vibrant arts scene.",
        about: "Relax on Seminyak beach, explore the rice terraces of Ubud, visit the sacred Tirta Empul temple or watch a traditional Kecak dance at Uluwatu. Bali offers something for every traveler.",
        why: "Affordable luxury, beautiful nature, spiritual experiences and a laid-back atmosphere make Bali a top tropical destination.",
        bestTime: "April – October",
        topRated: "4.7 ★ average",
        attractions: [
            { name: "Uluwatu Temple", icon: "bi bi-bank", desc: "Cliff-top temple with stunning sunset views and Kecak dances." },
            { name: "Tegalalang Rice Terraces", icon: "bi bi-tree", desc: "Iconic emerald rice paddies in Ubud, perfect for photos." },
            { name: "Tanah Lot", icon: "bi bi-water", desc: "A picturesque sea temple on a rocky outcrop." },
            { name: "Seminyak Beach", icon: "bi bi-sun", desc: "Popular beach with sunset bars and water sports." }
        ],
        activities: [
            { icon: "bi bi-water", title: "Beach Time", desc: "Swim, surf or relax on Bali's beautiful beaches." },
            { icon: "bi bi-tree", title: "Rice Terrace Walks", desc: "Explore lush green terraces in Ubud." },
            { icon: "bi bi-bank", title: "Temple Visits", desc: "Discover sacred temples with local guides." },
            { icon: "bi bi-flower1", title: "Wellness", desc: "Try yoga, spa treatments and holistic retreats." }
        ],
        hotels: [
            { name: "Tropical Paradise Villa", img: "tropical-paradise-villa.png", badge: "Villa", rating: "4.7", price: "₹8,500", desc: "Private pool villa surrounded by tropical gardens." },
            { name: "Ubud Jungle Resort", img: "ubud-jungle-resort.png", badge: "Eco", rating: "4.6", price: "₹7,200", desc: "Sustainable resort in the heart of Ubud's rice fields." },
            { name: "Seminyak Beach Club", img: "seminyak-beach-club.png", badge: "Beach", rating: "4.5", price: "₹9,800", desc: "Beachfront resort with infinity pool and spa." }
        ]
    },

    maldives: {
        name: "Maldives", country: "Indian Ocean", image: "maldives-inner.png",
        tagline: "Crystal-clear waters and overwater luxury.",
        intro: "The Maldives is a paradise of 1,200 coral islands scattered across the Indian Ocean, famous for crystal-clear waters and luxury resorts.",
        about: "Stay in an overwater villa, snorkel with manta rays, dive with whale sharks or simply relax on a powder-white beach. The Maldives is the ultimate romantic and honeymoon destination.",
        why: "Unparalleled natural beauty, luxury resorts, world-class diving and complete privacy make the Maldives a dream getaway.",
        bestTime: "November – April",
        topRated: "4.9 ★ average",
        attractions: [
            { name: "Overwater Villas", icon: "bi bi-house", desc: "Sleep above the lagoon in iconic stilted villas." },
            { name: "Coral Reefs", icon: "bi bi-water", desc: "Snorkel and dive among vibrant coral gardens." },
            { name: "Manta Rays", icon: "bi bi-water", desc: "Swim alongside these gentle giants in their natural habitat." },
            { name: "Bioluminescent Beach", icon: "bi bi-stars", desc: "Witness glowing plankton on moonlit nights." }
        ],
        activities: [
            { icon: "bi bi-water", title: "Snorkeling", desc: "Explore reefs teeming with marine life." },
            { icon: "bi bi-water", title: "Diving", desc: "World-class dive sites with sharks and rays." },
            { icon: "bi bi-compass", title: "Island Hopping", desc: "Visit local islands and sandbanks." },
            { icon: "bi bi-moon-stars", title: "Romantic Dinners", desc: "Private beach dinners under the stars." }
        ],
        hotels: [
            { name: "Ocean Pearl Resort", img: "hotel-banner.png", badge: "Beach Resort", rating: "5.0", price: "₹22,000", desc: "Ultra-luxury overwater villas with private butlers." },
            { name: "Coral Lagoon Retreat", img: "coraal-lagoon.png", badge: "Diving", rating: "4.8", price: "₹18,000", desc: "PADI center and house reef right off your villa." },
            { name: "Sunset Island Resort", img: "sunset-island-resort.png", badge: "Honeymoon", rating: "4.7", price: "₹15,500", desc: "Adults-only resort perfect for couples." }
        ]
    },

    switzerland: {
        name: "Switzerland", country: "Europe", image: "kashmir.png",
        tagline: "Alpine peaks, pristine lakes and storybook villages.",
        intro: "Switzerland is a land of snow-capped Alps, turquoise lakes and charming villages, offering adventure and luxury year-round.",
        about: "Take the scenic Glacier Express, visit the Matterhorn, cruise Lake Lucerne or ski in Zermatt. Switzerland delivers breathtaking beauty at every turn.",
        why: "Spectacular scenery, efficient transport, world-class skiing and charming towns make Switzerland a top European destination.",
        bestTime: "December – March (ski) & June – September (hiking)",
        topRated: "4.8 ★ average",
        attractions: [
            { name: "Matterhorn", icon: "bi bi-pin-map", desc: "The iconic pyramid peak at the heart of Zermatt." },
            { name: "Jungfraujoch", icon: "bi bi-snow", desc: "Europe's highest railway station with glacier views." },
            { name: "Lake Lucerne", icon: "bi bi-water", desc: "A stunning alpine lake surrounded by mountains." },
            { name: "Lucerne Old Town", icon: "bi bi-bank", desc: "Chapel Bridge and colorful medieval buildings." }
        ],
        activities: [
            { icon: "bi bi-snow", title: "Skiing", desc: "World-class slopes in Zermatt, St. Moritz and more." },
            { icon: "bi bi-person-arms-up", title: "Hiking", desc: "Alpine trails with views of glaciers and peaks." },
            { icon: "bi bi-water", title: "Lake Cruises", desc: "Scenic boat trips on Lake Lucerne and Lake Geneva." },
            { icon: "bi bi-train-front", title: "Scenic Trains", desc: "Ride the Glacier Express through the Alps." }
        ],
        hotels: [
            { name: "Alpine View Hotel", img: "hotel1.png", badge: "Mountain View", rating: "4.8", price: "₹18,000", desc: "Panoramic mountain views with spa and fine dining." },
            { name: "Zermatt Lodge", img: "hotel2.png", badge: "Ski", rating: "4.7", price: "₹16,000", desc: "Ski-in ski-out access to the Matterhorn." },
            { name: "Lucerne Lakeside Inn", img: "hotel3.png", badge: "City", rating: "4.5", price: "₹12,000", desc: "Charming stay near the old town and lake." }
        ]
    },

    ibiza: {
        name: "Ibiza", country: "Spain", image: "ibizasuggest.png",
        tagline: "Beaches, clubs and Mediterranean magic.",
        intro: "Ibiza is the Balearic Islands' party capital, famous for its world-class clubs, stunning beaches and bohemian vibe.",
        about: "Dance at world-famous clubs like Pacha and Amnesia, relax on Cala Comte beach, explore Dalt Vila old town or watch a sunset at Es Vedrà. Ibiza never sleeps.",
        why: "Legendary nightlife, beautiful beaches, unique culture and year-round sunshine make Ibiza a top party destination.",
        bestTime: "May – October",
        topRated: "4.5 ★ average",
        attractions: [
            { name: "Dalt Vila", icon: "bi bi-bank", desc: "UNESCO-listed old town with cobbled streets and views." },
            { name: "Cala Comte", icon: "bi bi-water", desc: "One of the island's most beautiful beaches with crystal water." },
            { name: "Es Vedrà", icon: "bi bi-pin-map", desc: "A mystical rock island off the coast, perfect for boat trips." },
            { name: "Santa Eulalia", icon: "bi bi-tree", desc: "A laid-back town with markets and beach clubs." }
        ],
        activities: [
            { icon: "bi bi-music-note-beamed", title: "Club Nights", desc: "Dance at world-famous clubs and beach parties." },
            { icon: "bi bi-water", title: "Beach Clubs", desc: "Relax at sunset beach clubs like Chiringuito." },
            { icon: "bi bi-water", title: "Boat Trips", desc: "Explore hidden coves and Es Vedrà by boat." },
            { icon: "bi bi-camera", title: "Sunset Views", desc: "Watch the sun set over the Mediterranean." }
        ],
        hotels: [
            { name: "Club Paradise Resort", img: "club-paradise.png", badge: "Luxury", rating: "4.8", price: "₹19,000", desc: "Beachfront resort with private beach and spa." },
            { name: "Dalt Vila Suites", img: "dalt-vila.png", badge: "Boutique", rating: "4.6", price: "₹11,000", desc: "Charming suites in the historic old town." },
            { name: "San Antonio Beach Hotel", img: "san-antonio.png", badge: "Beach", rating: "4.4", price: "₹8,500", desc: "Steps from the famous Sunset Strip." }
        ]
    },

    seychelles: {
        name: "Seychelles & Mauritius", country: "Indian Ocean", image: "seycehellssuggest.png",
        tagline: "Pristine islands and barefoot luxury.",
        intro: "Seychelles and Mauritius are twin paradise destinations in the Indian Ocean, known for granite beaches, rare wildlife and ultra-luxury resorts.",
        about: "Swim with giant tortoises in Seychelles, relax on the white sands of Mauritius or explore vibrant coral reefs. These islands offer the ultimate secluded escape.",
        why: "Unspoiled natural beauty, rare endemic species, luxury resorts and crystal-clear waters make these islands truly special.",
        bestTime: "April – November",
        topRated: "4.8 ★ average",
        attractions: [
            { name: "Anse Source d'Argent", icon: "bi bi-water", desc: "Seychelles' most photographed beach with granite boulders." },
            { name: "Vallee de Mai", icon: "bi bi-tree", desc: "A UNESCO-listed forest home to the rare coco de mer." },
            { name: "Black River Gorges", icon: "bi bi-pin-map", desc: "National park with rare birds and hiking trails." },
            { name: "Mauritius Beaches", icon: "bi bi-sun", desc: "Perfect white-sand beaches like Belle Mare and Flic en Flac." }
        ],
        activities: [
            { icon: "bi bi-water", title: "Snorkeling", desc: "Explore pristine coral reefs and marine life." },
            { icon: "bi bi-tree", title: "Nature Walks", desc: "Hike through lush forests and see endemic species." },
            { icon: "bi bi-water", title: "Island Tours", desc: "Visit smaller islands by boat." },
            { icon: "bi bi-flower1", title: "Wellness", desc: "Relax at world-class spa resorts." }
        ],
        hotels: [
            { name: "Granite Beach Resort", img: "granite-beach.png", badge: "Luxury", rating: "4.9", price: "₹24,000", desc: "Five-star resort with private beach and overwater villas." },
            { name: "Coral Atoll Retreat", img: "coral-atoll.png", badge: "Honeymoon", rating: "4.8", price: "₹20,000", desc: "Adults-only resort perfect for couples." },
            { name: "Island Paradise Lodge", img: "island-paradise.png", badge: "Eco", rating: "4.6", price: "₹14,000", desc: "Eco-friendly lodge with stunning ocean views." }
        ]
    },

    "ho-chi-minh": {
        name: "Ho Chi Minh City", country: "Vietnam", image: "ho-chi-minhh.png",
        tagline: "A buzzing metropolis of history and street food.",
        intro: "Ho Chi Minh City (Saigon) is Vietnam's energetic southern hub, blending French colonial architecture with vibrant street life.",
        about: "Explore the War Remnants Museum, visit the Independence Palace, shop at Ben Thanh Market or take a day trip to the Cu Chi Tunnels. The city's energy is contagious.",
        why: "Affordable prices, incredible food, rich history and vibrant nightlife make Ho Chi Minh City a must-visit in Southeast Asia.",
        bestTime: "December – April",
        topRated: "4.4 ★ average",
        attractions: [
            { name: "War Remnants Museum", icon: "bi bi-bank", desc: "Powerful museum documenting the Vietnam War." },
            { name: "Independence Palace", icon: "bi bi-bank2", desc: "Historic palace where the Vietnam War ended." },
            { name: "Ben Thanh Market", icon: "bi bi-shop", desc: "Bustling market with local crafts, food and souvenirs." },
            { name: "Cu Chi Tunnels", icon: "bi bi-signpost-2", desc: "Underground tunnels used during the Vietnam War." }
        ],
        activities: [
            { icon: "bi bi-egg-fried", title: "Street Food", desc: "Taste pho, banh mi and fresh spring rolls." },
            { icon: "bi bi-car-front", title: "Motorbike Tours", desc: "Explore the city on a guided scooter tour." },
            { icon: "bi bi-water", title: "Mekong Delta", desc: "Day trip to floating markets and river life." },
            { icon: "bi bi-camera", title: "City Walks", desc: "Discover colonial architecture and local life." }
        ],
        hotels: [
            { name: "Saigon Grand Hotel", img: "saigoan-hotel.png", badge: "Luxury", rating: "4.7", price: "₹6,000", desc: "Elegant hotel in District 1 with rooftop pool." },
            { name: "Ben Thanh Stay", img: "ben-thanh.png", badge: "Central", rating: "4.4", price: "₹3,500", desc: "Budget-friendly hotel near the famous market." },
            { name: "Riverside Boutique", img: "riverside-bout.png", badge: "Boutique", rating: "4.5", price: "₹4,200", desc: "Charming hotel with Saigon River views." }
        ]
    },

    phuket: {
        name: "Phuket", country: "Thailand", image: "phuket.png",
        tagline: "Thailand's largest island of beaches and nightlife.",
        intro: "Phuket is Thailand's biggest island, known for its stunning beaches, vibrant nightlife and rich cultural heritage.",
        about: "Relax on Patong or Kata beach, visit the Big Buddha, explore Old Town's colorful streets or take a boat trip to the Phi Phi Islands. Phuket has it all.",
        why: "Beautiful beaches, affordable prices, great food and easy island access make Phuket a top beach destination.",
        bestTime: "November – April",
        topRated: "4.6 ★ average",
        attractions: [
            { name: "Big Buddha", icon: "bi bi-bank", desc: "A 45-meter marble Buddha statue overlooking the island." },
            { name: "Patong Beach", icon: "bi bi-sun", desc: "The island's most famous beach with nightlife." },
            { name: "Old Town", icon: "bi bi-bank2", desc: "Colorful Sino-Portuguese architecture and street art." },
            { name: "Phi Phi Islands", icon: "bi bi-water", desc: "Stunning islands perfect for day trips." }
        ],
        activities: [
            { icon: "bi bi-water", title: "Beach Time", desc: "Swim, sunbathe and enjoy water sports." },
            { icon: "bi bi-water", title: "Island Hopping", desc: "Visit Phi Phi, Similan and Racha islands." },
            { icon: "bi bi-moon-stars", title: "Nightlife", desc: "Explore Patong's bars, clubs and night markets." },
            { icon: "bi bi-bank", title: "Temple Visits", desc: "Discover Phuket's beautiful Buddhist temples." }
        ],
        hotels: [
            { name: "Patong Beach Resort", img: "patong-resort.png", badge: "Beach", rating: "4.6", price: "₹7,000", desc: "Steps from Patong Beach with pool and spa." },
            { name: "Kata Bay Hotel", img: "kata-bey.png", badge: "Family", rating: "4.5", price: "₹5,500", desc: "Quiet beachfront hotel perfect for families." },
            { name: "Old Town Heritage Inn", img: "old-hotel.png", badge: "Boutique", rating: "4.4", price: "₹3,800", desc: "Charming stay in historic Old Town." }
        ]
    },

    krabi: {
        name: "Krabi", country: "Thailand", image: "krabi.png",
        tagline: "Limestone cliffs, emerald waters and island hops.",
        intro: "Krabi is a laid-back province in southern Thailand famous for its dramatic limestone cliffs, clear waters and access to stunning islands.",
        about: "Rock climb at Railay Beach, kayak through mangrove forests, explore the Phi Phi Islands or simply relax on Ao Nang beach. Krabi is paradise for nature lovers.",
        why: "Stunning natural scenery, affordable prices and a relaxed atmosphere make Krabi a favorite among beach lovers.",
        bestTime: "November – March",
        topRated: "4.6 ★ average",
        attractions: [
            { name: "Railay Beach", icon: "bi bi-sun", desc: "World-famous beach with limestone cliffs and rock climbing." },
            { name: "Phi Phi Islands", icon: "bi bi-water", desc: "Iconic islands with crystal-clear waters and Maya Bay." },
            { name: "Tiger Cave Temple", icon: "bi bi-bank", desc: "Temple with 1,237 steps offering panoramic views." },
            { name: "Hong Island", icon: "bi bi-tree", desc: "Lagoon island perfect for kayaking and swimming." }
        ],
        activities: [
            { icon: "bi bi-person-arms-up", title: "Rock Climbing", desc: "World-class climbing on Railay's limestone cliffs." },
            { icon: "bi bi-water", title: "Kayaking", desc: "Paddle through mangroves and lagoons." },
            { icon: "bi bi-water", title: "Island Tours", desc: "Visit Phi Phi, Hong and Chicken islands." },
            { icon: "bi bi-sun", title: "Beach Relaxation", desc: "Unwind on pristine beaches like Ao Nang." }
        ],
        hotels: [
            { name: "Railay Cliff Resort", img: "raily-cliff-resort.png", badge: "Cliff", rating: "4.7", price: "₹6,500", desc: "Cliff-top resort with stunning views and pool." },
            { name: "Ao Nang Beach Hotel", img: "ao-nang-beach-hotel.png", badge: "Beach", rating: "4.5", price: "₹4,800", desc: "Beachfront hotel with easy access to islands." },
            { name: "Krabi Town Inn", img: "karabi-town-inn.png", badge: "Budget", rating: "4.3", price: "₹2,800", desc: "Affordable stay in the heart of Krabi Town." }
        ]
    },

    langkawi: {
        name: "Langkawi", country: "Malaysia", image: "langkawi.png",
        tagline: "Where ancient rainforest meets turquoise sea.",
        intro: "Langkawi is Malaysia's largest archipelago, a duty-free island known for its lush rainforests, mangroves and duty-free shopping.",
        about: "Take the SkyBridge cable car, explore the Kilim Geoforest Park, relax on Pantai Cenang beach or enjoy duty-free shopping. Langkawi is Malaysia's nature paradise.",
        why: "Duty-free shopping, stunning natural beauty, mangrove tours and a relaxed island vibe make Langkawi a perfect getaway.",
        bestTime: "November – March",
        topRated: "4.5 ★ average",
        attractions: [
            { name: "SkyBridge", icon: "bi bi-arrow-up-circle", desc: "Cable car ride with a glass-bottom bridge at the top." },
            { name: "Kilim Geoforest Park", icon: "bi bi-tree", desc: "Mangrove forests and limestone islands by boat." },
            { name: "Pantai Cenang", icon: "bi bi-sun", desc: "The island's most popular beach with resorts." },
            { name: "Underwater World", icon: "bi bi-water", desc: "One of Southeast Asia's largest aquariums." }
        ],
        activities: [
            { icon: "bi bi-water", title: "Mangrove Tours", desc: "Explore Kilim Geoforest by boat." },
            { icon: "bi bi-shop", title: "Duty-Free Shopping", desc: "Shop tax-free at Langkawi's malls." },
            { icon: "bi bi-sun", title: "Beach Time", desc: "Relax on beautiful beaches." },
            { icon: "bi bi-tree", title: "Nature Parks", desc: "Visit Telaga Tujuh and other nature spots." }
        ],
        hotels: [
            { name: "SkyBridge Resort", img: "hotel1.png", badge: "Luxury", rating: "4.7", price: "₹8,000", desc: "Resort with cable car access and pool." },
            { name: "Pantai Beach Hotel", img: "hotel2.png", badge: "Beach", rating: "4.5", price: "₹5,500", desc: "Beachfront resort on Pantai Cenang." },
            { name: "Langkawi Budget Inn", img: "hotel3.png", badge: "Budget", rating: "4.2", price: "₹3,200", desc: "Affordable stay near the airport." }
        ]
    },

    turkey: {
        name: "Turkey", country: "Türkiye", image: "ho-chi-minhh.png",
        tagline: "Where East meets West — history, culture and cuisine.",
        intro: "Turkey straddles Europe and Asia, offering stunning landscapes, ancient ruins, vibrant bazaars and warm hospitality.",
        about: "Explore Istanbul's Hagia Sophia, float in Cappadocia's fairy chimneys, shop in the Grand Bazaar or relax on the Turkish Riviera. Turkey is endlessly fascinating.",
        why: "Rich history, incredible food, unique landscapes and affordable prices make Turkey a top destination for culture lovers.",
        bestTime: "April – June & September – November",
        topRated: "4.6 ★ average",
        attractions: [
            { name: "Hagia Sophia", icon: "bi bi-bank", desc: "Istanbul's iconic mosque-turned-museum with stunning mosaics." },
            { name: "Cappadocia", icon: "bi bi-pin-map", desc: "Fairy chimneys, cave hotels and hot air balloons." },
            { name: "Grand Bazaar", icon: "bi bi-shop", desc: "One of the world's oldest and largest covered markets." },
            { name: "Pamukkale", icon: "bi bi-water", desc: "White travertine terraces and ancient Hierapolis." }
        ],
        activities: [
            { icon: "bi bi-airplane", title: "Hot Air Balloons", desc: "Soar over Cappadocia at sunrise." },
            { icon: "bi bi-cup-hot", title: "Turkish Tea", desc: "Sip tea in a çay bahçesi with locals." },
            { icon: "bi bi-egg-fried", title: "Food Tours", desc: "Taste kebabs, baklava and Turkish delight." },
            { icon: "bi bi-bank", title: "Historical Sites", desc: "Explore ancient ruins and mosques." }
        ],
        hotels: [
            { name: "Istanbul Grand Hotel", img: "hotel1.png", badge: "Luxury", rating: "4.8", price: "₹10,000", desc: "Bosphorus views and Ottoman-inspired luxury." },
            { name: "Cappadocia Cave Suites", img: "hotel2.png", badge: "Unique", rating: "4.7", price: "₹7,500", desc: "Stay in a cave hotel with balloon views." },
            { name: "Ephesus Heritage Inn", img: "hotel3.png", badge: "History", rating: "4.4", price: "₹4,500", desc: "Charming hotel near ancient Ephesus." }
        ]
    },

    /* ================= INDIA ================= */

    goa: {
        name: "Goa", country: "India", image: "goasuggest.png",
        tagline: "Beaches, nightlife and Portuguese charm.",
        intro: "Goa is India's beach capital, famous for its golden beaches, vibrant nightlife, Portuguese heritage and laid-back vibe.",
        about: "Relax on Baga or Calangute beach, explore Old Goa's churches, party at Tito's or take a boat trip to the islands. Goa offers something for everyone.",
        why: "Beautiful beaches, affordable prices, great food and a party atmosphere make Goa India's most popular beach destination.",
        bestTime: "November – February",
        topRated: "4.5 ★ average",
        attractions: [
            { name: "Baga Beach", icon: "bi bi-sun", desc: "The most popular beach with water sports and nightlife." },
            { name: "Basilica of Bom Jesus", icon: "bi bi-bank", desc: "UNESCO-listed church housing St. Francis Xavier's relics." },
            { name: "Old Goa", icon: "bi bi-bank2", desc: "Historic Portuguese quarter with churches and museums." },
            { name: "Dudhsagar Falls", icon: "bi bi-water", desc: "India's tallest waterfall, a spectacular sight." }
        ],
        activities: [
            { icon: "bi bi-water", title: "Beach Time", desc: "Relax, swim and enjoy water sports." },
            { icon: "bi bi-music-note-beamed", title: "Nightlife", desc: "Party at clubs, beach shacks and casinos." },
            { icon: "bi bi-water", title: "Island Trips", desc: "Visit Divar and Grande islands by boat." },
            { icon: "bi bi-bank", title: "Heritage Tours", desc: "Explore Portuguese churches and forts." }
        ],
        hotels: [
            { name: "Baga Beach Resort", img: "baga-beach-resort.png", badge: "Beach", rating: "4.6", price: "₹7,500", desc: "Beachfront resort with pool and nightlife access." },
            { name: "Old Goa Heritage Hotel", img: "old-goa-heritage.png", badge: "Heritage", rating: "4.5", price: "₹6,000", desc: "Charming hotel in the historic quarter." },
            { name: "Calangute Budget Stay", img: "calangate-hotel.png", badge: "Budget", rating: "4.2", price: "₹3,500", desc: "Affordable beachside accommodation." }
        ]
    },

    jaipur: {
        name: "Jaipur", country: "India", image: "jodhpursuggest.png",
        tagline: "The Pink City of royal palaces and bazaars.",
        intro: "Jaipur, Rajasthan's capital, is known as the Pink City for its terracotta-colored buildings, royal palaces and vibrant bazaars.",
        about: "Visit the Hawa Mahal, Amer Fort, City Palace and Jantar Mantar. Shop for textiles, jewelry and handicrafts in the bustling bazaars. Jaipur is India's royal heart.",
        why: "Royal heritage, stunning architecture, vibrant culture and world-famous bazaars make Jaipur a must-visit in India.",
        bestTime: "October – March",
        topRated: "4.5 ★ average",
        attractions: [
            { name: "Hawa Mahal", icon: "bi bi-bank", desc: "The iconic Palace of Winds with 953 ornate windows." },
            { name: "Amer Fort", icon: "bi bi-bank2", desc: "Magnificent hilltop fort with stunning architecture." },
            { name: "City Palace", icon: "bi bi-house", desc: "Royal residence with museums and courtyards." },
            { name: "Jantar Mantar", icon: "bi bi-signpost-2", desc: "UNESCO-listed astronomical observatory." }
        ],
        activities: [
            { icon: "bi bi-camera", title: "Heritage Walks", desc: "Explore the old city's colorful streets." },
            { icon: "bi bi-shop", title: "Bazaars", desc: "Shop for textiles, jewelry and handicrafts." },
            { icon: "bi bi-egg-fried", title: "Rajasthani Food", desc: "Taste dal baati churma and laal maas." },
            { icon: "bi bi-bank", title: "Fort Tours", desc: "Visit Amer, Jaigarh and Nahargarh forts." }
        ],
        hotels: [
            { name: "Hawa Mahal View Palace", img: "hotel1.png", badge: "Luxury", rating: "4.7", price: "₹9,000", desc: "Heritage hotel with views of the Pink City." },
            { name: "Amer Fort Resort", img: "hotel2.png", badge: "Heritage", rating: "4.5", price: "₹6,500", desc: "Resort-style hotel near Amer Fort." },
            { name: "Johari Bazaar Inn", img: "hotel3.png", badge: "Budget", rating: "4.3", price: "₹3,200", desc: "Affordable stay in the old city." }
        ]
    },

    agra: {
        name: "Agra", country: "India", image: "kashmir.png",
        tagline: "Home of the Taj Mahal — India's timeless love story.",
        intro: "Agra is home to the Taj Mahal, one of the Seven Wonders of the World and India's most iconic monument.",
        about: "Visit the Taj Mahal at sunrise, explore Agra Fort, walk through Mehtab Bagh or shop for marble inlay work. Agra is a city of Mughal grandeur.",
        why: "The Taj Mahal alone makes Agra essential, but the city's forts, bazaars and Mughlai cuisine complete the experience.",
        bestTime: "October – March",
        topRated: "4.6 ★ average",
        attractions: [
            { name: "Taj Mahal", icon: "bi bi-bank", desc: "The world's most beautiful mausoleum, a UNESCO wonder." },
            { name: "Agra Fort", icon: "bi bi-bank2", desc: "Massive red sandstone fort with stunning views." },
            { name: "Mehtab Bagh", icon: "bi bi-tree", desc: "Garden with the best view of the Taj Mahal." },
            { name: "Itimad-ud-Daulah", icon: "bi bi-house", desc: "The 'Baby Taj' — a marble masterpiece." }
        ],
        activities: [
            { icon: "bi bi-sun", title: "Sunrise at Taj", desc: "See the Taj Mahal glow at dawn." },
            { icon: "bi bi-shop", title: "Marble Inlay", desc: "Shop for handmade marble crafts." },
            { icon: "bi bi-egg-fried", title: "Mughlai Food", desc: "Try butter chicken and petha." },
            { icon: "bi bi-camera", title: "Photography", desc: "Capture the Taj from different angles." }
        ],
        hotels: [
            { name: "Taj View Resort", img: "hotel1.png", badge: "Luxury", rating: "4.8", price: "₹10,000", desc: "Resort with Taj Mahal views and pool." },
            { name: "Heritage Haveli", img: "hotel2.png", badge: "Heritage", rating: "4.5", price: "₹6,000", desc: "Converted haveli with Mughal charm." },
            { name: "Taj Road Inn", img: "hotel3.png", badge: "Budget", rating: "4.3", price: "₹3,000", desc: "Affordable stay near the monument." }
        ]
    },

    delhi: {
        name: "Delhi", country: "India", image: "mumabi-night.png",
        tagline: "Where ancient history meets modern India.",
        intro: "Delhi is India's capital, a city of contrasts — ancient monuments beside modern skyscrapers, street food beside fine dining.",
        about: "Visit Qutub Minar, Humayun's Tomb, India Gate, Red Fort and Lotus Temple. Explore Old Delhi's bazaars or New Delhi's government buildings. Delhi is India's political and cultural heart.",
        why: "Rich history, diverse cuisine, shopping and excellent connectivity make Delhi the perfect starting point for India.",
        bestTime: "October – March",
        topRated: "4.4 ★ average",
        attractions: [
            { name: "Qutub Minar", icon: "bi bi-bank", desc: "The world's tallest brick minaret, a UNESCO wonder." },
            { name: "Humayun's Tomb", icon: "bi bi-bank2", desc: "Mughal masterpiece that inspired the Taj Mahal." },
            { name: "Red Fort", icon: "bi bi-house", desc: "Massive Mughal fort with stunning architecture." },
            { name: "India Gate", icon: "bi bi-signpost-2", desc: "Iconic war memorial on Rajpath." }
        ],
        activities: [
            { icon: "bi bi-shop", title: "Shopping", desc: "Explore Chandni Chowk and Sarojini Nagar." },
            { icon: "bi bi-egg-fried", title: "Food Tours", desc: "Taste Delhi's famous street food and Mughlai cuisine." },
            { icon: "bi bi-bank", title: "Heritage Walks", desc: "Discover Old Delhi's hidden gems." },
            { icon: "bi bi-water", title: "Boating", desc: "Enjoy boating at India Gate and other lakes." }
        ],
        hotels: [
            { name: "India Gate Grand", img: "hotel1.png", badge: "Luxury", rating: "4.7", price: "₹12,000", desc: "Five-star hotel near the iconic monument." },
            { name: "Connaught Place Suites", img: "hotel2.png", badge: "Central", rating: "4.5", price: "₹8,000", desc: "Modern suites in the heart of CP." },
            { name: "Paharganj Budget Inn", img: "hotel3.png", badge: "Budget", rating: "4.1", price: "₹2,500", desc: "Affordable stay near the railway station." }
        ]
    },

    mumbai: {
        name: "Mumbai", country: "India", image: "mumabi-night.png",
        tagline: "The City of Dreams — Bollywood, beaches and bazaars.",
        intro: "Mumbai is India's financial capital and entertainment hub, famous for Bollywood, the Gateway of India and the vibrant Marine Drive.",
        about: "Visit the Gateway of India, explore the caves at Elephanta Island, shop at Colaba Causeway or watch a Bollywood movie. Mumbai never sleeps.",
        why: "Entertainment, food, shopping and coastal beauty make Mumbai India's most exciting city.",
        bestTime: "October – March",
        topRated: "4.4 ★ average",
        attractions: [
            { name: "Gateway of India", icon: "bi bi-bank", desc: "Iconic monument built to commemorate a royal visit." },
            { name: "Marine Drive", icon: "bi bi-water", desc: "The Queen's Necklace — a beautiful seaside promenade." },
            { name: "Elephanta Caves", icon: "bi bi-bank2", desc: "UNESCO-listed caves with ancient sculptures." },
            { name: "Siddhivinayak Temple", icon: "bi bi-bank", desc: "Famous temple visited by Bollywood stars." }
        ],
        activities: [
            { icon: "bi bi-film", title: "Bollywood", desc: "Tour film studios or catch a movie." },
            { icon: "bi bi-water", title: "Boat Trips", desc: "Visit Elephanta Island by ferry." },
            { icon: "bi bi-shop", title: "Shopping", desc: "Explore Colaba, Linking Road and malls." },
            { icon: "bi bi-egg-fried", title: "Street Food", desc: "Taste vada pav, pav bhaji and more." }
        ],
        hotels: [
            { name: "Marine Drive Grand", img: "marine-drive-grand.png", badge: "Luxury", rating: "4.8", price: "₹15,000", desc: "Five-star hotel with sea views." },
            { name: "Colaba Causeway Suites", img: "colaba-causeway.png", badge: "Central", rating: "4.5", price: "₹9,000", desc: "Boutique suites near the Gateway." },
            { name: "Andheri Budget Stay", img: "andheri-budget.png", badge: "Budget", rating: "4.2", price: "₹4,000", desc: "Affordable accommodation in the suburbs." }
        ]
    },

    hyderabad: {
        name: "Hyderabad", country: "India", image: "hydrabad.png",
        tagline: "The City of Pearls — history, biryani and IT boom.",
        intro: "Hyderabad is a city of contrasts — ancient Charminar beside modern IT hubs, pearl markets beside biryani stalls.",
        about: "Visit the Charminar, explore the Golconda Fort, shop for pearls in Laad Bazaar or taste the famous Hyderabadi biryani. Hyderabad is India's pearl of the Deccan.",
        why: "Rich history, incredible food, pearl shopping and a modern city feel make Hyderabad a top destination.",
        bestTime: "October – February",
        topRated: "4.4 ★ average",
        attractions: [
            { name: "Charminar", icon: "bi bi-bank", desc: "Iconic 16th-century monument at the city's heart." },
            { name: "Golconda Fort", icon: "bi bi-bank2", desc: "Massive fort with stunning acoustics and views." },
            { name: "Laad Bazaar", icon: "bi bi-shop", desc: "Famous pearl and bangle market." },
            { name: "Ramoji Film City", icon: "bi bi-film", desc: "The world's largest film studio complex." }
        ],
        activities: [
            { icon: "bi bi-egg-fried", title: "Biryani", desc: "Taste the famous Hyderabadi dum biryani." },
            { icon: "bi bi-shop", title: "Pearl Shopping", desc: "Buy pearls at Laad Bazaar." },
            { icon: "bi bi-bank", title: "Fort Tours", desc: "Explore Golconda and other forts." },
            { icon: "bi bi-film", title: "Film City", desc: "Visit Ramoji Film City." }
        ],
        hotels: [
            { name: "Charminar Grand Hotel", img: "charminar-grand-hotel.png", badge: "Luxury", rating: "4.7", price: "₹8,000", desc: "Heritage hotel near the iconic monument." },
            { name: "Banjara Hills Suites", img: "banjara-hill-suites.png", badge: "Modern", rating: "4.5", price: "₹6,500", desc: "Contemporary hotel in the trendy district." },
            { name: "Old City Budget Inn", img: "old-city-budget-inn.png", badge: "Budget", rating: "4.2", price: "₹3,000", desc: "Affordable stay near Charminar." }
        ]
    },

    kashmir: {
        name: "Kashmir", country: "India", image: "kashmir.png",
        tagline: "Paradise on Earth — lakes, mountains and gardens.",
        intro: "Kashmir is often called Paradise on Earth, famous for its Dal Lake, snow-capped mountains, Mughal gardens and handicrafts.",
        about: "Stay in a houseboat on Dal Lake, visit the Mughal Gardens, take a shikara ride or explore Gulmarg's ski slopes. Kashmir is India's most beautiful region.",
        why: "Breathtaking scenery, houseboat stays, world-class handicrafts and serene beauty make Kashmir a once-in-a-lifetime trip.",
        bestTime: "March – October",
        topRated: "4.7 ★ average",
        attractions: [
            { name: "Dal Lake", icon: "bi bi-water", desc: "Iconic lake with floating markets and houseboats." },
            { name: "Mughal Gardens", icon: "bi bi-tree", desc: "Shalimar Bagh and Nishat Bagh — stunning Mughal gardens." },
            { name: "Gulmarg", icon: "bi bi-snow", desc: "Ski resort with one of the world's highest gondolas." },
            { name: "Pahalgam", icon: "bi bi-pin-map", desc: "Valley with rivers, meadows and horse riding." }
        ],
        activities: [
            { icon: "bi bi-water", title: "Shikara Rides", desc: "Traditional wooden boat rides on Dal Lake." },
            { icon: "bi bi-snow", title: "Skiing", desc: "World-class slopes in Gulmarg." },
            { icon: "bi bi-tree", title: "Garden Tours", desc: "Visit Mughal gardens and chinars." },
            { icon: "bi bi-shop", title: "Handicrafts", desc: "Shop for pashmina and walnut wood." }
        ],
        hotels: [
            { name: "Dal Lake Houseboat", img: "dal-lake-houseboat.png", badge: "Unique", rating: "4.8", price: "₹8,000", desc: "Stay in a traditional wooden houseboat." },
            { name: "Gulmarg Ski Resort", img: "gulmarg-ski-resort.png", badge: "Ski", rating: "4.7", price: "₹12,000", desc: "Ski-in ski-out resort with mountain views." },
            { name: "Srinagar Heritage Inn", img: "srinagar-heritage.png", badge: "Heritage", rating: "4.5", price: "₹5,000", desc: "Charming hotel in the old city." }
        ]
    },

    shimla: {
        name: "Shimla", country: "India", image: "shimla.png",
        tagline: "The Queen of Hill Stations — colonial charm and mountain air.",
        intro: "Shimla is India's most famous hill station, known for its colonial architecture, toy train and stunning Himalayan views.",
        about: "Walk the Ridge, visit Christ Church, take the toy train to Kalka or enjoy the ice rink. Shimla is a perfect weekend getaway.",
        why: "Cool climate, colonial charm, easy accessibility and beautiful scenery make Shimla India's favorite hill station.",
        bestTime: "March – June & September – November",
        topRated: "4.4 ★ average",
        attractions: [
            { name: "The Ridge", icon: "bi bi-signpost-2", desc: "The heart of Shimla with stunning views." },
            { name: "Christ Church", icon: "bi bi-bank", desc: "Neo-Gothic church with beautiful stained glass." },
            { name: "Toy Train", icon: "bi bi-train-front", desc: "UNESCO-listed narrow-gauge railway to Kalka." },
            { name: "Jakhoo Temple", icon: "bi bi-bank2", desc: "Temple with a giant Hanuman statue." }
        ],
        activities: [
            { icon: "bi bi-tree", title: "Nature Walks", desc: "Explore forests and viewpoints." },
            { icon: "bi bi-train-front", title: "Toy Train", desc: "Ride the scenic Kalka-Shimla railway." },
            { icon: "bi bi-camera", title: "Photography", desc: "Capture colonial architecture and views." },
            { icon: "bi bi-cup-hot", title: "Café Culture", desc: "Relax in cozy hill station cafés." }
        ],
        hotels: [
            { name: "Ridge View Hotel", img: "ridge-view-hotel.png", badge: "Luxury", rating: "4.6", price: "₹8,000", desc: "Colonial-style hotel with mountain views." },
            { name: "Mall Road Inn", img: "mall-road-inn.png", badge: "Central", rating: "4.4", price: "₹5,500", desc: "Charming hotel on the famous Mall Road." },
            { name: "Lakkar Bazar Budget Stay", img: "lakkar-bazar-budget-hotel.png", badge: "Budget", rating: "4.1", price: "₹2,500", desc: "Affordable stay near the market." }
        ]
    },

    manali: {
        name: "Manali", country: "India", image: "manali.png",
        tagline: "Snow-capped peaks, adventure and apple orchards.",
        intro: "Manali is a Himalayan paradise in Himachal Pradesh, famous for its snow-capped mountains, adventure sports and apple orchards.",
        about: "Visit Hadimba Temple, explore Solang Valley, go paragliding or just relax in a café with mountain views. Manali is India's adventure capital.",
        why: "Breathtaking scenery, adventure activities, great food and a relaxed vibe make Manali a top hill station.",
        bestTime: "October – February (snow) & March – June (adventure)",
        topRated: "4.6 ★ average",
        attractions: [
            { name: "Hadimba Temple", icon: "bi bi-bank", desc: "Ancient wooden temple in deodar forests." },
            { name: "Solang Valley", icon: "bi bi-snow", desc: "Adventure hub for paragliding, skiing and ropeways." },
            { name: "Rohtang Pass", icon: "bi bi-pin-map", desc: "High mountain pass with stunning views." },
            { name: "Old Manali", icon: "bi bi-tree", desc: "Charming village with cafés and apple orchards." }
        ],
        activities: [
            { icon: "bi bi-snow", title: "Adventure Sports", desc: "Paragliding, skiing, rafting and more." },
            { icon: "bi bi-person-arms-up", title: "Trekking", desc: "Explore trails to Jogini Falls and beyond." },
            { icon: "bi bi-apple", title: "Apple Orchards", desc: "Visit orchards and taste fresh apples." },
            { icon: "bi bi-cup-hot", title: "Café Culture", desc: "Relax in Old Manali's cafés." }
        ],
        hotels: [
            { name: "Solang Valley Resort", img: "solang-valley-resort.png", badge: "Adventure", rating: "4.7", price: "₹9,000", desc: "Resort with mountain views and adventure access." },
            { name: "Old Manali Cottages", img: "old-manali-cottage.png", badge: "Cottage", rating: "4.5", price: "₹6,500", desc: "Cozy cottages in the apple orchards." },
            { name: "Mall Road Budget Stay", img: "mall-road-inn.png", badge: "Budget", rating: "4.2", price: "₹3,500", desc: "Affordable stay near the main market." }
        ]
    },

    ooty: {
        name: "Ooty", country: "India", image: "ootysuggest.png",
        tagline: "The Queen of Hill Stations — tea gardens and misty mountains.",
        intro: "Ooty (Udhagamandalam) is Tamil Nadu's most famous hill station, known for its tea gardens, botanical gardens and cool climate.",
        about: "Visit the Botanical Gardens, take a ride on the Nilgiri toy train, explore tea estates or enjoy the pleasant weather. Ooty is South India's favorite escape.",
        why: "Pleasant climate, beautiful gardens, tea culture and easy accessibility make Ooty a top weekend destination.",
        bestTime: "March – June & September – November",
        topRated: "4.5 ★ average",
        attractions: [
            { name: "Botanical Gardens", icon: "bi bi-tree", desc: "Famous gardens with rare plants and a fossil tree." },
            { name: "Nilgiri Toy Train", icon: "bi bi-train-front", desc: "UNESCO-listed scenic railway through tea estates." },
            { name: "Tea Estates", icon: "bi bi-cup-hot", desc: "Visit Doddabetta and other tea gardens." },
            { name: "Ooty Lake", icon: "bi bi-water", desc: "Popular lake for boating and picnics." }
        ],
        activities: [
            { icon: "bi bi-train-front", title: "Toy Train", desc: "Ride the scenic Nilgiri Mountain Railway." },
            { icon: "bi bi-tree", title: "Garden Walks", desc: "Explore botanical gardens and tea estates." },
            { icon: "bi bi-water", title: "Boating", desc: "Enjoy boating on Ooty Lake." },
            { icon: "bi bi-egg-fried", title: "Local Food", desc: "Taste South Indian and colonial cuisine." }
        ],
        hotels: [
            { name: "Tea Estate Resort", img: "estate-resort.png", badge: "Luxury", rating: "4.7", price: "₹8,500", desc: "Resort surrounded by tea gardens." },
            { name: "Botanical Gardens Hotel", img: "botanical-garden.png", badge: "Heritage", rating: "4.5", price: "₹6,000", desc: "Colonial-style hotel near the gardens." },
            { name: "Market Road Budget Stay", img: "market-road.png", badge: "Budget", rating: "4.2", price: "₹3,000", desc: "Affordable stay near the main market." }
        ]
    },

    mysore: {
        name: "Mysore", country: "India", image: "mysooresuggest.png",
        tagline: "City of Palaces — royal heritage and silk.",
        intro: "Mysore is Karnataka's cultural capital, famous for its majestic palace, vibrant Dasara festival and silk industry.",
        about: "Visit the Mysore Palace, explore Chamundi Hills, shop for silk sarees or enjoy the illuminated palace on Sundays. Mysore is royal Karnataka at its finest.",
        why: "Royal heritage, beautiful palaces, silk shopping and vibrant festivals make Mysore a top cultural destination.",
        bestTime: "October – February",
        topRated: "4.4 ★ average",
        attractions: [
            { name: "Mysore Palace", icon: "bi bi-bank", desc: "Magnificent Indo-Saracenic palace, lit up on Sundays." },
            { name: "Chamundi Hills", icon: "bi bi-pin-map", desc: "Hilltop temple with a giant Nandi statue." },
            { name: "Brindavan Gardens", icon: "bi bi-tree", desc: "Beautiful gardens with musical fountains." },
            { name: "St. Philomena's Church", icon: "bi bi-bank2", desc: "Neo-Gothic church, one of Asia's tallest." }
        ],
        activities: [
            { icon: "bi bi-camera", title: "Palace Tours", desc: "Explore the majestic Mysore Palace." },
            { icon: "bi bi-shop", title: "Silk Shopping", desc: "Buy authentic Mysore silk sarees." },
            { icon: "bi bi-tree", title: "Garden Visits", desc: "Relax in Brindavan Gardens." },
            { icon: "bi bi-bank", title: "Temple Visits", desc: "Visit Chamundeshwari and other temples." }
        ],
        hotels: [
            { name: "Palace View Hotel", img: "palace-view.png", badge: "Luxury", rating: "4.6", price: "₹7,500", desc: "Heritage hotel with palace views." },
            { name: "Silk City Suites", img: "silk-city.png", badge: "Central", rating: "4.4", price: "₹5,000", desc: "Modern hotel in the city center." },
            { name: "Chamundi Hills Inn", img: "chamundi-hills.png", badge: "Budget", rating: "4.1", price: "₹2,500", desc: "Affordable stay near the hills." }
        ]
    },

    udaipur: {
        name: "Udaipur", country: "India", image: "udaipursuggest.png",
        tagline: "The City of Lakes — Rajasthan's romantic gem.",
        intro: "Udaipur is Rajasthan's most romantic city, famous for its lakes, palaces and sunset views over Lake Pichola.",
        about: "Visit the City Palace, take a boat ride on Lake Pichola, explore Jag Mandir or watch the sunset from Fateh Sagar. Udaipur is India's Venice.",
        why: "Romantic lakeside setting, stunning palaces, boat rides and rich culture make Udaipur a top romantic destination.",
        bestTime: "October – March",
        topRated: "4.7 ★ average",
        attractions: [
            { name: "City Palace", icon: "bi bi-bank", desc: "Magnificent palace complex on Lake Pichola." },
            { name: "Lake Pichola", icon: "bi bi-water", desc: "Iconic lake with boat rides and sunset views." },
            { name: "Jag Mandir", icon: "bi bi-bank2", desc: "Island palace in the middle of the lake." },
            { name: "Fateh Sagar Lake", icon: "bi bi-water", desc: "Second largest lake with Nehru Island." }
        ],
        activities: [
            { icon: "bi bi-water", title: "Boat Rides", desc: "Cruise Lake Pichola at sunset." },
            { icon: "bi bi-bank", title: "Palace Tours", desc: "Explore the City Palace complex." },
            { icon: "bi bi-camera", title: "Sunset Views", desc: "Watch the sun set over the lakes." },
            { icon: "bi bi-tree", title: "Garden Visits", desc: "Relax in Sajjangarh and other gardens." }
        ],
        hotels: [
            { name: "Lake Pichola Palace", img: "lake-pichola.png", badge: "Luxury", rating: "4.9", price: "₹18,000", desc: "Five-star palace hotel with lake views." },
            { name: "Haveli Heritage Hotel", img: "haveli-heritage.png", badge: "Heritage", rating: "4.6", price: "₹8,000", desc: "Converted haveli with Rajasthani charm." },
            { name: "Old City Budget Stay", img: "old-city.png", badge: "Budget", rating: "4.3", price: "₹3,500", desc: "Affordable stay near the lake." }
        ]
    },

    jodhpur: {
        name: "Jodhpur", country: "India", image: "jodhpursuggest.png",
        tagline: "The Blue City — royal forts and vibrant bazaars.",
        intro: "Jodhpur is Rajasthan's second-largest city, famous for its blue-painted old town, massive Mehrangarh Fort and vibrant culture.",
        about: "Visit Mehrangarh Fort, explore the blue streets of the old city, shop in Clock Tower Market or enjoy a desert safari. Jodhpur is royal Rajasthan at its boldest.",
        why: "Stunning forts, unique blue city, vibrant bazaars and royal heritage make Jodhpur a top destination.",
        bestTime: "October – March",
        topRated: "4.5 ★ average",
        attractions: [
            { name: "Mehrangarh Fort", icon: "bi bi-bank", desc: "Massive hilltop fort with stunning architecture." },
            { name: "Blue City", icon: "bi bi-bank2", desc: "The old city's iconic blue-painted houses." },
            { name: "Jaswant Thada", icon: "bi bi-house", desc: "Marble cenotaph with intricate carvings." },
            { name: "Clock Tower Market", icon: "bi bi-shop", desc: "Bustling market with spices, textiles and handicrafts." }
        ],
        activities: [
            { icon: "bi bi-bank", title: "Fort Tours", desc: "Explore Mehrangarh and other forts." },
            { icon: "bi bi-camera", title: "Photography", desc: "Capture the blue city and fort views." },
            { icon: "bi bi-shop", title: "Bazaars", desc: "Shop for spices, textiles and handicrafts." },
            { icon: "bi bi-sun", title: "Desert Safari", desc: "Take a camel safari in the Thar Desert." }
        ],
        hotels: [
            { name: "Fort View Palace", img: "fort-view.png", badge: "Luxury", rating: "4.8", price: "₹11,000", desc: "Heritage hotel with fort views." },
            { name: "Blue City Haveli", img: "blue-haveli.png", badge: "Heritage", rating: "4.6", price: "₹7,000", desc: "Converted haveli in the blue city." },
            { name: "Clock Tower Inn", img: "clock-tower-inn.png", badge: "Budget", rating: "4.2", price: "₹3,000", desc: "Affordable stay near the market." }
        ]
    },

    chandigarh: {
        name: "Chandigarh", country: "India", image: "chandigarhsuggest.png",
        tagline: "India's first planned city — modern architecture and green spaces.",
        intro: "Chandigarh is India's first planned city, designed by Le Corbusier, known for its modern architecture, green spaces and cleanliness.",
        about: "Visit the Rock Garden, explore Sukhna Lake, see the Capitol Complex or enjoy the city's excellent food scene. Chandigarh is a modern Indian gem.",
        why: "World-class architecture, clean streets, excellent food and easy accessibility make Chandigarh a top city destination.",
        bestTime: "October – March",
        topRated: "4.3 ★ average",
        attractions: [
            { name: "Rock Garden", icon: "bi bi-bank", desc: "Unique sculpture garden made from recycled materials." },
            { name: "Sukhna Lake", icon: "bi bi-water", desc: "Artificial lake perfect for boating and walks." },
            { name: "Capitol Complex", icon: "bi bi-bank2", desc: "Le Corbusier's modernist government buildings." },
            { name: "Zakir Hussain Rose Garden", icon: "bi bi-flower1", desc: "Asia's largest rose garden." }
        ],
        activities: [
            { icon: "bi bi-water", title: "Boating", desc: "Enjoy boating on Sukhna Lake." },
            { icon: "bi bi-bank", title: "Architecture Tours", desc: "Explore Le Corbusier's designs." },
            { icon: "bi bi-flower1", title: "Garden Visits", desc: "Relax in the city's beautiful gardens." },
            { icon: "bi bi-egg-fried", title: "Food Scene", desc: "Taste Punjabi cuisine and cafés." }
        ],
        hotels: [
            { name: "Capitol City Hotel", img: "capitol-city.png", badge: "Luxury", rating: "4.6", price: "₹8,500", desc: "Modern hotel with city views." },
            { name: "Sukhna Lake Resort", img: "sukhna-resort.png", badge: "Lake", rating: "4.4", price: "₹6,000", desc: "Resort near the lake with pool." },
            { name: "Sector 17 Budget Inn", img: "sector-budget.png", badge: "Budget", rating: "4.1", price: "₹3,000", desc: "Affordable stay in the commercial center." }
        ]
    },

    "abu-dhabi": {
        name: "Abu Dhabi", country: "UAE", image: "abudhabisuggest.png",
        tagline: "The UAE's capital — culture, luxury and desert grandeur.",
        intro: "Abu Dhabi is the UAE's capital, known for its grand mosques, world-class museums, luxury resorts and desert adventures.",
        about: "Visit the Sheikh Zayed Grand Mosque, explore the Louvre Abu Dhabi, relax on Corniche beach or take a desert safari. Abu Dhabi blends culture with luxury.",
        why: "Iconic architecture, world-class museums, luxury resorts and cultural experiences make Abu Dhabi a top destination.",
        bestTime: "November – March",
        topRated: "4.6 ★ average",
        attractions: [
            { name: "Sheikh Zayed Grand Mosque", icon: "bi bi-bank", desc: "One of the world's most beautiful mosques." },
            { name: "Louvre Abu Dhabi", icon: "bi bi-bank2", desc: "Stunning museum with art from around the world." },
            { name: "Corniche", icon: "bi bi-water", desc: "Beautiful waterfront promenade." },
            { name: "Yas Island", icon: "bi bi-stars", desc: "Theme parks, Formula 1 circuit and beaches." }
        ],
        activities: [
            { icon: "bi bi-bank", title: "Mosque Tours", desc: "Visit the Grand Mosque with a guide." },
            { icon: "bi bi-sun", title: "Desert Safari", desc: "Dune bashing and camel rides." },
            { icon: "bi bi-water", title: "Beach Time", desc: "Relax on Corniche or Yas Beach." },
            { icon: "bi bi-bank2", title: "Museum Visits", desc: "Explore Louvre and other museums." }
        ],
        hotels: [
            { name: "Corniche Grand Resort", img: "corniche-grand.png", badge: "Luxury", rating: "4.8", price: "₹16,000", desc: "Beachfront resort with private beach." },
            { name: "Yas Island Hotel", img: "yas-islnad.png", badge: "Theme", rating: "4.6", price: "₹12,000", desc: "Resort near theme parks and F1 circuit." },
            { name: "City Center Suites", img: "city-center.png", badge: "City", rating: "4.4", price: "₹8,000", desc: "Modern hotel near the Grand Mosque." }
        ]
    }
};
