/* Shared helpers: gives every destination hotel (destinations.js) a unique
   bookable ID and normalizes it into the same shape as HOTELS entries.
   Requires hotels-data.js + destinations.js to be loaded first. */

function destHotelId(citySlug, index) {
    return `${citySlug}-${index}`;
}

function inr(n) {
    return "₹" + n.toLocaleString("en-IN");
}

function normalizeDestHotel(citySlug, d, h, index) {
    const priceNum = parseInt((h.price || "0").replace(/[^\d]/g, "")) || 0;
    const deluxePrice = inr(Math.max(1000, Math.round((priceNum * 1.4) / 100) * 100));
    const suitePrice = inr(Math.max(1500, Math.round((priceNum * 1.9) / 100) * 100));

    return {
        id: destHotelId(citySlug, index),
        name: h.name,
        location: `${d.name}, ${d.country}`,
        types: [],
        rating: parseFloat(h.rating) || 4.5,
        reviews: 0,
        price: h.price,
        badge: h.badge || "Hotel",
        tagline: h.desc,
        desc: `${h.desc} Located in ${d.name}, ${d.country} — reserve your stay with StayEasy.`,
        images: [h.img],
        rooms: [
            { name: "Standard Room", price: h.price, capacity: "2 Guests", desc: h.desc },
            { name: "Deluxe Room", price: deluxePrice, capacity: "2-3 Guests", desc: "Upgraded room with extra space and premium amenities." },
            { name: "Family Suite", price: suitePrice, capacity: "4 Guests", desc: "Spacious suite ideal for families and groups." }
        ],
        facilities: [
            { icon: "bi bi-wifi", label: "Free WiFi" }, { icon: "bi bi-cup-hot", label: "Restaurant" },
            { icon: "bi bi-car-front", label: "Parking" }, { icon: "bi bi-headset", label: "24/7 Support" },
            { icon: "bi bi-shield-check", label: "Safe & Secure" }, { icon: "bi bi-calendar-check", label: "Easy Booking" },
            { icon: "bi bi-geo-alt", label: "Prime Location" }, { icon: "bi bi-stars", label: "Curated Stays" }
        ],
        checkin: "2:00 PM",
        checkout: "11:00 AM",
        reviewsList: []
    };
}

/* Find a hotel by id across both HOTELS and destination hotels */
function findHotelAnywhere(id) {
    const hotel = HOTELS.find(h => h.id === id);
    if (hotel) return hotel;

    for (const [slug, d] of Object.entries(DESTINATIONS)) {
        const idx = (d.hotels || []).findIndex((_, i) => destHotelId(slug, i) === id);
        if (idx > -1) return normalizeDestHotel(slug, d, d.hotels[idx], idx);
    }
    return null;
}

/* All bookable hotels: catalog hotels + every destination hotel */
function allBookableHotels() {
    const list = HOTELS.map(h => ({ ...h }));
    for (const [slug, d] of Object.entries(DESTINATIONS)) {
        (d.hotels || []).forEach((h, i) => list.push(normalizeDestHotel(slug, d, h, i)));
    }
    return list;
}
