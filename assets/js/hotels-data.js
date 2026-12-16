/* StayEasy hotel categories + hotel data.
   Powers hotel-type.html?type=<slug> and hotel.html?id=<slug> */

const HOTEL_TYPES = {
    luxury: {
        name: "Luxury Hotels",
        tagline: "Experience comfort and elegance.",
        description: "Indulge in world-class luxury with five-star amenities, impeccable service, stunning views and premium experiences. Our luxury hotels offer the finest accommodations for discerning travelers.",
        features: ["Five-star service", "Fine dining restaurants", "Spa & wellness centers", "Infinity pools", "Concierge service", "Premium locations"],
        image: "luxury-hotel.png"
    },
    "beach-resort": {
        name: "Beach Resorts",
        tagline: "Relax beside beautiful beaches.",
        description: "Wake up to the sound of waves and spend your days on pristine beaches. Our beach resorts offer direct beach access, water sports, sunset views and the ultimate tropical escape.",
        features: ["Private beaches", "Water sports", "Seafood restaurants", "Sunset views", "Beachside spas", "Island access"],
        image: "beach-resorts.png"
    },
    "mountain-hotel": {
        name: "Mountain Hotels",
        tagline: "Enjoy peaceful mountain views.",
        description: "Escape to the mountains and enjoy crisp air, stunning vistas and peaceful surroundings. Our mountain hotels offer cozy accommodations perfect for nature lovers and adventure seekers.",
        features: ["Mountain views", "Hiking access", "Bonfire nights", "Adventure sports", "Fresh mountain air", "Cozy fireplace rooms"],
        image: "mountain-hotel.png"
    },
    boutique: {
        name: "Boutique Hotels",
        tagline: "Discover unique and stylish stays.",
        description: "Experience personalized hospitality in uniquely designed boutique hotels. Each property offers character, charm and attention to detail that larger hotels can't match.",
        features: ["Unique design", "Personalized service", "Central locations", "Local artwork", "Rooftop bars", "Boutique dining"],
        image: "boutique-hotels.png"
    },
    budget: {
        name: "Budget Hotels",
        tagline: "Comfortable stays at great prices.",
        description: "Travel smart without compromising on comfort. Our budget hotels offer clean rooms, essential amenities and excellent locations at prices that won't break the bank.",
        features: ["Great value", "Clean rooms", "Free WiFi", "Central locations", "24/7 front desk", "Breakfast options"],
        image: "budget-hotels.png"
    },
    "spa-wellness": {
        name: "Spa & Wellness Hotels",
        tagline: "Relax, refresh and recharge.",
        description: "Rejuvenate your mind, body and soul at our spa and wellness hotels. Enjoy world-class treatments, yoga sessions, meditation and holistic therapies.",
        features: ["Luxury spas", "Yoga & meditation", "Wellness retreats", "Healthy cuisine", "Therapy sessions", "Peaceful settings"],
        image: "spa-wellness-hotel.png"
    }
};

const HOTELS = [
    {
        id: "grand-paris",
        name: "The Grand Paris Hotel",
        location: "Paris, France",
        types: ["luxury", "boutique"],
        rating: 4.8,
        reviews: 1240,
        price: "₹12,500",
        badge: "Luxury",
        tagline: "Elegant Parisian luxury steps from the Champs-Élysées.",
        desc: "The Grand Paris Hotel is a five-star property in the heart of Paris, offering elegantly appointed rooms, a rooftop restaurant with Eiffel Tower views and impeccable service. Perfect for romantic getaways and luxury city breaks.",
        images: ["hotel-grand-paris.png", "grand-paris-bathroom.png", "grand-paris-dining.png", "grand-paris-walking.png"],
        rooms: [
            { name: "Deluxe King Room", price: "₹12,500", capacity: "2 Guests", desc: "King bed, city views, marble bathroom with rain shower." },
            { name: "Executive Suite", price: "₹18,000", capacity: "2-3 Guests", desc: "Separate living area, Eiffel Tower views, lounge access." },
            { name: "Presidential Suite", price: "₹32,000", capacity: "4 Guests", desc: "Two bedrooms, private terrace, butler service." }
        ],
        facilities: [
            { icon: "bi bi-wifi", label: "Free WiFi" }, { icon: "bi bi-airplane", label: "Airport Shuttle" },
            { icon: "bi bi-cup-hot", label: "Restaurant" }, { icon: "bi bi-flower1", label: "Spa & Wellness" },
            { icon: "bi bi-car-front", label: "Valet Parking" }, { icon: "bi bi-activity", label: "Gym" },
            { icon: "bi bi-cone-striped", label: "Concierge" }, { icon: "bi bi-tv", label: "Smart TV" }
        ],
        checkin: "2:00 PM", checkout: "11:00 AM",
        reviewsList: [
            { name: "Sarah M.", rating: 5, text: "Absolutely stunning hotel. The staff went above and beyond to make our anniversary special." },
            { name: "James T.", rating: 5, text: "Perfect location, beautiful rooms, and the rooftop views are unforgettable." },
            { name: "Priya K.", rating: 4, text: "Great experience overall. Rooms are spacious and the location can't be beat." }
        ]
    },
    {
        id: "royal-palm",
        name: "Royal Palm Resort",
        location: "Dubai, UAE",
        types: ["luxury", "beach-resort", "spa-wellness"],
        rating: 4.9,
        reviews: 980,
        price: "₹15,000",
        badge: "Popular",
        tagline: "Beachfront luxury on the iconic Palm Jumeirah.",
        desc: "Royal Palm Resort is a five-star beachfront property offering private beach access, overwater villas, multiple restaurants and a world-class spa. Experience Dubai's finest luxury.",
        images: ["royal-palm-hotel.png", "royal-palm-dining.png", "royal-palm-bathroom.png", "royal-palm-interior.png"],
        rooms: [
            { name: "Deluxe Garden Room", price: "₹15,000", capacity: "2 Guests", desc: "Garden views, king bed, private balcony." },
            { name: "Ocean View Suite", price: "₹22,000", capacity: "2-3 Guests", desc: "Panoramic sea views, separate lounge, bathtub." },
            { name: "Overwater Villa", price: "₹45,000", capacity: "4 Guests", desc: "Private pool, glass floor, direct sea access." }
        ],
        facilities: [
            { icon: "bi bi-water", label: "Private Beach" }, { icon: "bi bi-flower1", label: "Luxury Spa" },
            { icon: "bi bi-egg-fried", label: "Multiple Restaurants" }, { icon: "bi bi-water", label: "Infinity Pool" },
            { icon: "bi bi-wifi", label: "Free WiFi" }, { icon: "bi bi-umbrella", label: "Beach Service" },
            { icon: "bi bi-car-front", label: "Valet Parking" }, { icon: "bi bi-activity", label: "Gym" }
        ],
        checkin: "3:00 PM", checkout: "12:00 PM",
        reviewsList: [
            { name: "Ahmed R.", rating: 5, text: "The overwater villa was a dream. Service was impeccable and the beach is pristine." },
            { name: "Lisa W.", rating: 5, text: "Best resort I've ever stayed at. The spa treatments were world-class." },
            { name: "Rahul S.", rating: 4, text: "Beautiful property and amazing staff. A bit pricey but worth it." }
        ]
    },
    {
        id: "tropical-paradise",
        name: "Tropical Paradise Villa",
        location: "Bali, Indonesia",
        types: ["beach-resort", "boutique", "spa-wellness"],
        rating: 4.7,
        reviews: 856,
        price: "₹8,500",
        badge: "Villa",
        tagline: "Private pool villas surrounded by tropical gardens.",
        desc: "Tropical Paradise Villa offers luxurious private villas with plunge pools, surrounded by lush gardens in the heart of Bali. Experience authentic Balinese hospitality with modern comfort.",
        images: ["tropical-bed.png", "tropical-garden.png", "tropical-dining.png", "tropical-pool.png"],
        rooms: [
            { name: "Garden Villa", price: "₹8,500", capacity: "2 Guests", desc: "Private pool, open-air bathroom, garden views." },
            { name: "Pool Villa", price: "₹12,000", capacity: "2-4 Guests", desc: "Larger pool, living area, outdoor shower." },
            { name: "Family Suite", price: "₹15,000", capacity: "5 Guests", desc: "Two bedrooms, private pool, butler service." }
        ],
        facilities: [
            { icon: "bi bi-water", label: "Private Pool" }, { icon: "bi bi-flower1", label: "Spa Services" },
            { icon: "bi bi-egg-fried", label: "Restaurant" }, { icon: "bi bi-wifi", label: "Free WiFi" },
            { icon: "bi bi-car-front", label: "Airport Transfer" }, { icon: "bi bi-flower1", label: "Garden" },
            { icon: "bi bi-cone-striped", label: "Concierge" }, { icon: "bi bi-tv", label: "Smart TV" }
        ],
        checkin: "2:00 PM", checkout: "11:00 AM",
        reviewsList: [
            { name: "Emma L.", rating: 5, text: "The villa was absolutely beautiful. Private pool, amazing staff, perfect location." },
            { name: "David C.", rating: 5, text: "Best accommodation in Bali. The staff made us feel like family." },
            { name: "Anita P.", rating: 4, text: "Lovely villa and great location. Would definitely return." }
        ]
    },
    {
        id: "ocean-pearl",
        name: "Ocean Pearl Resort",
        location: "Maldives",
        types: ["luxury", "beach-resort", "spa-wellness"],
        rating: 5.0,
        reviews: 720,
        price: "₹22,000",
        badge: "Beach Resort",
        tagline: "Ultra-luxury overwater villas in paradise.",
        desc: "Ocean Pearl Resort is the Maldives' most exclusive destination, offering overwater villas with private pools, world-class diving and unparalleled luxury. Experience true barefoot elegance.",
        images: ["ocean-pearl-resort.png", "ocean-pearl-bed.png", "hotel-banner.png", "ocean-dining.png"],
        rooms: [
            { name: "Beach Villa", price: "₹22,000", capacity: "2 Guests", desc: "Direct beach access, outdoor shower, sea views." },
            { name: "Overwater Villa", price: "₹35,000", capacity: "2 Guests", desc: "Glass floor, private deck, ladder into lagoon." },
            { name: "Presidential Overwater", price: "₹65,000", capacity: "4 Guests", desc: "Two bedrooms, private pool, butler service." }
        ],
        facilities: [
            { icon: "bi bi-water", label: "Private Beach" }, { icon: "bi bi-water", label: "Diving Center" },
            { icon: "bi bi-flower1", label: "Spa" }, { icon: "bi bi-egg-fried", label: "Fine Dining" },
            { icon: "bi bi-wifi", label: "Free WiFi" }, { icon: "bi bi-umbrella", label: "Beach Service" },
            { icon: "bi bi-compass", label: "Boat Tours" }, { icon: "bi bi-activity", label: "Gym" }
        ],
        checkin: "2:00 PM", checkout: "12:00 PM",
        reviewsList: [
            { name: "Michael B.", rating: 5, text: "The most beautiful place on Earth. The overwater villa was pure luxury." },
            { name: "Sophie D.", rating: 5, text: "Perfect honeymoon destination. Staff anticipated every need." },
            { name: "Rajesh V.", rating: 5, text: "Unforgettable experience. The diving was incredible." }
        ]
    },
    {
        id: "alpine-view",
        name: "Alpine View Hotel",
        location: "Switzerland",
        types: ["luxury", "mountain-hotel"],
        rating: 4.8,
        reviews: 690,
        price: "₹18,000",
        badge: "Mountain View",
        tagline: "Panoramic Alpine views with world-class amenities.",
        desc: "Alpine View Hotel offers stunning mountain vistas, a world-class spa, fine dining and easy access to skiing and hiking. Experience Swiss luxury in the heart of the Alps.",
        images: ["alpine.png", "alpine-playing.png", "alpine-exterior.png", "alpine-dining.png"],
        rooms: [
            { name: "Standard Mountain Room", price: "₹18,000", capacity: "2 Guests", desc: "Mountain views, queen bed, balcony." },
            { name: "Deluxe Suite", price: "₹25,000", capacity: "2-3 Guests", desc: "Separate living area, fireplace, panoramic views." },
            { name: "Alpine Chalet", price: "₹40,000", capacity: "6 Guests", desc: "Private chalet, hot tub, butler service." }
        ],
        facilities: [
            { icon: "bi bi-snow", label: "Ski Access" }, { icon: "bi bi-flower1", label: "Spa" },
            { icon: "bi bi-egg-fried", label: "Restaurant" }, { icon: "bi bi-water", label: "Indoor Pool" },
            { icon: "bi bi-wifi", label: "Free WiFi" }, { icon: "bi bi-car-front", label: "Parking" },
            { icon: "bi bi-pin-map", label: "Hiking Trails" }, { icon: "bi bi-activity", label: "Gym" }
        ],
        checkin: "3:00 PM", checkout: "11:00 AM",
        reviewsList: [
            { name: "Hans M.", rating: 5, text: "The views are absolutely breathtaking. Perfect base for skiing." },
            { name: "Claire B.", rating: 5, text: "World-class service and amenities. The spa is incredible." },
            { name: "Tom H.", rating: 4, text: "Beautiful hotel in a stunning location. Highly recommended." }
        ]
    },
    {
        id: "city-lights",
        name: "City Lights Hotel",
        location: "Bangkok, Thailand",
        types: ["boutique", "budget"],
        rating: 4.6,
        reviews: 1100,
        price: "₹6,500",
        badge: "City Stay",
        tagline: "Modern comfort in the heart of Bangkok.",
        desc: "City Lights Hotel is a stylish boutique property in Bangkok's vibrant shopping district, offering modern rooms, rooftop pool and easy access to temples, markets and nightlife.",
        images: ["city-light.png", "light-room.png", "light-bathroom.png", "light-dining.png"],
        rooms: [
            { name: "Standard Room", price: "₹6,500", capacity: "2 Guests", desc: "City views, queen bed, work desk." },
            { name: "Deluxe Room", price: "₹9,000", capacity: "2 Guests", desc: "Larger room, bathtub, lounge access." },
            { name: "Family Suite", price: "₹12,000", capacity: "4 Guests", desc: "Two bedrooms, living area, city views." }
        ],
        facilities: [
            { icon: "bi bi-wifi", label: "Free WiFi" }, { icon: "bi bi-water", label: "Rooftop Pool" },
            { icon: "bi bi-egg-fried", label: "Restaurant" }, { icon: "bi bi-activity", label: "Gym" },
            { icon: "bi bi-car-front", label: "Parking" }, { icon: "bi bi-cone-striped", label: "Concierge" },
            { icon: "bi bi-tv", label: "Smart TV" }, { icon: "bi bi-airplane", label: "Airport Shuttle" }
        ],
        checkin: "2:00 PM", checkout: "12:00 PM",
        reviewsList: [
            { name: "Nattaya S.", rating: 5, text: "Perfect location for exploring Bangkok. Modern rooms and great staff." },
            { name: "Chris D.", rating: 4, text: "Great value for money. The rooftop pool is a nice bonus." },
            { name: "Mei L.", rating: 4, text: "Clean, comfortable and well-located. Would stay again." }
        ]
    },
    {
        id: "royal-london",
        name: "Royal London Suites",
        location: "London, UK",
        types: ["luxury", "boutique"],
        rating: 4.9,
        reviews: 890,
        price: "₹16,500",
        badge: "Premium",
        tagline: "Five-star luxury in the heart of Mayfair.",
        desc: "Royal London Suites offers unparalleled luxury in Mayfair, with butler service, world-class dining and proximity to London's finest shopping and theatre.",
        images: ["royal-london-room.png", "royal-london-garden.png", "royal-london-dining.png", "royal-london-bathroom.png"],
        rooms: [
            { name: "Deluxe Suite", price: "₹16,500", capacity: "2 Guests", desc: "King bed, sitting area, marble bathroom." },
            { name: "Executive Suite", price: "₹24,000", capacity: "2-3 Guests", desc: "Separate lounge, butler service, views." },
            { name: "Royal Suite", price: "₹45,000", capacity: "4 Guests", desc: "Two bedrooms, private terrace, chauffeur." }
        ],
        facilities: [
            { icon: "bi bi-wifi", label: "Free WiFi" }, { icon: "bi bi-egg-fried", label: "Fine Dining" },
            { icon: "bi bi-flower1", label: "Spa" }, { icon: "bi bi-car-front", label: "Valet Parking" },
            { icon: "bi bi-activity", label: "Gym" }, { icon: "bi bi-cone-striped", label: "Concierge" },
            { icon: "bi bi-tv", label: "Smart TV" }, { icon: "bi bi-airplane", label: "Airport Transfer" }
        ],
        checkin: "3:00 PM", checkout: "12:00 PM",
        reviewsList: [
            { name: "Oliver H.", rating: 5, text: "The epitome of luxury. Butler service was exceptional." },
            { name: "Emma W.", rating: 5, text: "Perfect Mayfair location. The suites are beautifully appointed." },
            { name: "George P.", rating: 5, text: "Worth every penny. Will definitely return." }
        ]
    },
    {
        id: "tokyo-grand",
        name: "Tokyo Grand Stay",
        location: "Tokyo, Japan",
        types: ["luxury", "boutique"],
        rating: 4.7,
        reviews: 1050,
        price: "₹10,000",
        badge: "Modern",
        tagline: "Modern luxury in the heart of Shinjuku.",
        desc: "Tokyo Grand Stay offers sleek modern rooms, skyline views and exceptional service in Tokyo's most vibrant district. Perfect for both business and leisure travelers.",
        images: ["tokyo-grand-stay.png", "tokyo-grand-parking.png", "tokyo-grand-dining.png", "tokyo-grand-view.png"],
        rooms: [
            { name: "Standard Room", price: "₹10,000", capacity: "2 Guests", desc: "City views, queen bed, work desk." },
            { name: "Deluxe Room", price: "₹14,000", capacity: "2 Guests", desc: "Larger room, bathtub, lounge access." },
            { name: "Skyline Suite", price: "₹22,000", capacity: "3 Guests", desc: "Panoramic views, separate living area." }
        ],
        facilities: [
            { icon: "bi bi-wifi", label: "Free WiFi" }, { icon: "bi bi-egg-fried", label: "Restaurant" },
            { icon: "bi bi-water", label: "Rooftop Pool" }, { icon: "bi bi-activity", label: "Gym" },
            { icon: "bi bi-car-front", label: "Parking" }, { icon: "bi bi-cone-striped", label: "Concierge" },
            { icon: "bi bi-tv", label: "Smart TV" }, { icon: "bi bi-airplane", label: "Airport Shuttle" }
        ],
        checkin: "2:00 PM", checkout: "11:00 AM",
        reviewsList: [
            { name: "Yuki T.", rating: 5, text: "Perfect location in Shinjuku. Modern rooms and great service." },
            { name: "Kenji S.", rating: 4, text: "Excellent hotel with stunning city views. Highly recommended." },
            { name: "Maria G.", rating: 5, text: "The rooftop pool is amazing. Staff were very helpful." }
        ]
    },
    {
        id: "beach-comfort",
        name: "Beach Comfort Resort",
        location: "Goa, India",
        types: ["beach-resort", "budget"],
        rating: 4.3,
        reviews: 780,
        price: "₹4,500",
        badge: "Beach",
        tagline: "Affordable beachfront relaxation in Goa.",
        desc: "Beach Comfort Resort offers direct beach access, comfortable rooms and a laid-back atmosphere at budget-friendly prices. Perfect for beach lovers on a budget.",
        images: ["beach-comfort-resort.png", "beach-comfort-dining.png", "beach-comfort-bed.png", "beach-comfort-dance.png"],
        rooms: [
            { name: "Standard Room", price: "₹4,500", capacity: "2 Guests", desc: "Beach views, queen bed, balcony." },
            { name: "Deluxe Room", price: "₹6,000", capacity: "2 Guests", desc: "Larger room, sea views, bathtub." },
            { name: "Family Room", price: "₹8,000", capacity: "4 Guests", desc: "Two beds, living area, beach access." }
        ],
        facilities: [
            { icon: "bi bi-water", label: "Beach Access" }, { icon: "bi bi-egg-fried", label: "Restaurant" },
            { icon: "bi bi-wifi", label: "Free WiFi" }, { icon: "bi bi-car-front", label: "Parking" },
            { icon: "bi bi-umbrella", label: "Beach Service" }, { icon: "bi bi-cone-striped", label: "Concierge" },
            { icon: "bi bi-tv", label: "Smart TV" }, { icon: "bi bi-airplane", label: "Airport Transfer" }
        ],
        checkin: "2:00 PM", checkout: "11:00 AM",
        reviewsList: [
            { name: "Rahul M.", rating: 4, text: "Great beach location and friendly staff. Good value for money." },
            { name: "Priya S.", rating: 4, text: "Clean rooms and beautiful beach. Would recommend." },
            { name: "Amit K.", rating: 3, text: "Decent hotel for the price. Beach is beautiful." }
        ]
    },
    {
        id: "jaipur-haveli",
        name: "Haveli Heritage Hotel",
        location: "Jaipur, India",
        types: ["boutique"],
        rating: 4.6,
        reviews: 640,
        price: "₹7,000",
        badge: "Heritage",
        tagline: "A converted haveli with royal Rajasthani charm.",
        desc: "Haveli Heritage Hotel is a beautifully restored 200-year-old haveli in Jaipur's old city, offering authentic Rajasthani decor, courtyard dining and personalized service.",
        images: ["haveli-heritage.png", "haveli-heritage-inside.png", "haveli-heritage-dining.png", "haveli-heritage-bed.png"],
        rooms: [
            { name: "Heritage Room", price: "₹7,000", capacity: "2 Guests", desc: "Traditional decor, courtyard views." },
            { name: "Deluxe Haveli Room", price: "₹9,500", capacity: "2 Guests", desc: "Larger room, antique furniture, balcony." },
            { name: "Royal Suite", price: "₹14,000", capacity: "3 Guests", desc: "Separate lounge, heritage artifacts." }
        ],
        facilities: [
            { icon: "bi bi-wifi", label: "Free WiFi" }, { icon: "bi bi-egg-fried", label: "Rajasthani Restaurant" },
            { icon: "bi bi-cone-striped", label: "Concierge" }, { icon: "bi bi-car-front", label: "Parking" },
            { icon: "bi bi-tv", label: "Smart TV" }, { icon: "bi bi-airplane", label: "Airport Transfer" },
            { icon: "bi bi-cup-hot", label: "Tea Service" }, { icon: "bi bi-bank", label: "Heritage Tours" }
        ],
        checkin: "2:00 PM", checkout: "11:00 AM",
        reviewsList: [
            { name: "Neha R.", rating: 5, text: "The haveli experience was magical. Beautiful decor and amazing food." },
            { name: "Vikram S.", rating: 5, text: "Perfect location in the old city. Staff were incredibly helpful." },
            { name: "Anjali M.", rating: 4, text: "Charming hotel with authentic Rajasthani feel. Highly recommend." }
        ]
    },
    {
        id: "ooty-retreat",
        name: "Ooty Wellness Retreat",
        location: "Ooty, India",
        types: ["spa-wellness", "mountain-hotel"],
        rating: 4.7,
        reviews: 520,
        price: "₹9,000",
        badge: "Wellness",
        tagline: "Rejuvenate amidst tea gardens and mountain air.",
        desc: "Ooty Wellness Retreat offers holistic wellness programs, yoga sessions, spa treatments and peaceful accommodations surrounded by tea gardens and misty mountains.",
        images: ["ooty-welness.png", "spa-welness-ooty.png", "ooty-welness-bed.png", "ooty-welness-dining.png"],
        rooms: [
            { name: "Deluxe Room", price: "₹9,000", capacity: "2 Guests", desc: "Garden views, king bed, tea plantation views." },
            { name: "Wellness Suite", price: "₹13,000", capacity: "2 Guests", desc: "Private balcony, yoga mat, meditation area." },
            { name: "Family Cottage", price: "₹16,000", capacity: "4 Guests", desc: "Two bedrooms, private garden, fireplace." }
        ],
        facilities: [
            { icon: "bi bi-flower1", label: "Luxury Spa" }, { icon: "bi bi-flower1", label: "Yoga Classes" },
            { icon: "bi bi-egg-fried", label: "Healthy Restaurant" }, { icon: "bi bi-wifi", label: "Free WiFi" },
            { icon: "bi bi-car-front", label: "Parking" }, { icon: "bi bi-tree", label: "Tea Garden Views" },
            { icon: "bi bi-cone-striped", label: "Concierge" }, { icon: "bi bi-moon-stars", label: "Meditation" }
        ],
        checkin: "2:00 PM", checkout: "11:00 AM",
        reviewsList: [
            { name: "Kavitha N.", rating: 5, text: "The wellness programs were incredible. I left feeling completely rejuvenated." },
            { name: "Arun P.", rating: 5, text: "Peaceful location and amazing staff. The yoga sessions were wonderful." },
            { name: "Meera J.", rating: 4, text: "Beautiful retreat in the hills. Highly recommend for relaxation." }
        ]
    },
    {
        id: "manali-lodge",
        name: "Manali Mountain Lodge",
        location: "Manali, India",
        types: ["mountain-hotel", "budget"],
        rating: 4.5,
        reviews: 890,
        price: "₹5,500",
        badge: "Mountain",
        tagline: "Cozy mountain lodge with adventure access.",
        desc: "Manali Mountain Lodge offers cozy accommodations, mountain views and easy access to adventure activities like paragliding, trekking and skiing. Perfect for adventure seekers.",
        images: ["manali-mountain-lodge.png", "manali-mountain-room.png", "manali-mountain-dining.png", "manali-mountain-view.png"],
        rooms: [
            { name: "Standard Room", price: "₹5,500", capacity: "2 Guests", desc: "Mountain views, queen bed, heating." },
            { name: "Deluxe Room", price: "₹7,500", capacity: "2 Guests", desc: "Larger room, balcony, mountain views." },
            { name: "Family Cottage", price: "₹10,000", capacity: "4 Guests", desc: "Two bedrooms, fireplace, private garden." }
        ],
        facilities: [
            { icon: "bi bi-snow", label: "Ski Access" }, { icon: "bi bi-pin-map", label: "Hiking Trails" },
            { icon: "bi bi-egg-fried", label: "Restaurant" }, { icon: "bi bi-wifi", label: "Free WiFi" },
            { icon: "bi bi-car-front", label: "Parking" }, { icon: "bi bi-airplane", label: "Airport Transfer" },
            { icon: "bi bi-cone-striped", label: "Adventure Desk" }, { icon: "bi bi-tv", label: "Smart TV" }
        ],
        checkin: "2:00 PM", checkout: "11:00 AM",
        reviewsList: [
            { name: "Vikram K.", rating: 5, text: "Perfect base for adventure activities. Beautiful mountain views." },
            { name: "Sneha P.", rating: 4, text: "Cozy lodge with friendly staff. Great location." },
            { name: "Rohit S.", rating: 4, text: "Good value for money. The staff helped us with all activities." }
        ]
    },
    {
        id: "udaipur-palace",
        name: "Udaipur Palace Resort",
        location: "Udaipur, India",
        types: ["luxury", "boutique"],
        rating: 4.9,
        reviews: 450,
        price: "₹16,000",
        badge: "Luxury",
        tagline: "Royal luxury on the shores of Lake Pichola.",
        desc: "Udaipur Palace Resort is a five-star palace hotel offering stunning lake views, royal Rajasthani architecture, private boat rides and world-class service.",
        images: ["udaipursuggest.png", "udaipur-palace-entry.png", "udaipur-palace-dining.png", "udaipur-palace-garden.png"],
        rooms: [
            { name: "Deluxe Lake View", price: "₹16,000", capacity: "2 Guests", desc: "Lake views, king bed, marble bathroom." },
            { name: "Royal Suite", price: "₹24,000", capacity: "2-3 Guests", desc: "Separate living area, private balcony, butler." },
            { name: "Presidential Villa", price: "₹45,000", capacity: "4 Guests", desc: "Private pool, two bedrooms, boat access." }
        ],
        facilities: [
            { icon: "bi bi-water", label: "Lake Views" }, { icon: "bi bi-water", label: "Private Boats" },
            { icon: "bi bi-egg-fried", label: "Fine Dining" }, { icon: "bi bi-flower1", label: "Spa" },
            { icon: "bi bi-wifi", label: "Free WiFi" }, { icon: "bi bi-car-front", label: "Valet Parking" },
            { icon: "bi bi-cone-striped", label: "Concierge" }, { icon: "bi bi-activity", label: "Gym" }
        ],
        checkin: "3:00 PM", checkout: "12:00 PM",
        reviewsList: [
            { name: "Aishwarya T.", rating: 5, text: "The palace experience was magical. Lake views are stunning." },
            { name: "Rajesh B.", rating: 5, text: "Royal treatment from start to finish. Highly recommend." },
            { name: "Priya G.", rating: 5, text: "Absolutely beautiful hotel. The staff were exceptional." }
        ]
    },
    {
        id: "delhi-innerstay",
        name: "Delhi InnerStay",
        location: "Delhi, India",
        types: ["budget"],
        rating: 4.2,
        reviews: 950,
        price: "₹2,800",
        badge: "Budget",
        tagline: "Clean, comfortable and centrally located.",
        desc: "Delhi InnerStay offers clean, comfortable rooms in a prime location near Connaught Place. Perfect for budget travelers who want easy access to Delhi's attractions.",
        images: ["delhi-inner-stay.png", "delhi-inner-dining.png", "delhi-inner-pool.png", "delhi-inner-garden.png"],
        rooms: [
            { name: "Standard Room", price: "₹2,800", capacity: "2 Guests", desc: "Queen bed, attached bathroom, work desk." },
            { name: "Deluxe Room", price: "₹4,000", capacity: "2 Guests", desc: "Larger room, city views, minibar." },
            { name: "Family Room", price: "₹5,500", capacity: "4 Guests", desc: "Two beds, living area, kitchenette." }
        ],
        facilities: [
            { icon: "bi bi-wifi", label: "Free WiFi" }, { icon: "bi bi-car-front", label: "Parking" },
            { icon: "bi bi-egg-fried", label: "Restaurant" }, { icon: "bi bi-cone-striped", label: "24/7 Front Desk" },
            { icon: "bi bi-tv", label: "Smart TV" }, { icon: "bi bi-airplane", label: "Airport Transfer" },
            { icon: "bi bi-bag", label: "Luggage Storage" }, { icon: "bi bi-person", label: "Tour Desk" }
        ],
        checkin: "12:00 PM", checkout: "10:00 AM",
        reviewsList: [
            { name: "Rohit T.", rating: 4, text: "Great location and clean rooms. Perfect for budget travelers." },
            { name: "Meera S.", rating: 4, text: "Staff were very helpful. Good value for money." },
            { name: "Amit K.", rating: 3, text: "Decent hotel for the price. Convenient location." }
        ]
    }
];
