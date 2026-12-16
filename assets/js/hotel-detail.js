/* Renders hotel.html?id=<slug> using HOTELS data */

const params = new URLSearchParams(window.location.search);
const hotelId = params.get("id");
const hotel = findHotelAnywhere(hotelId);

const img = (file) => `assets/images/${file}`;

if (!hotel) {
    document.body.innerHTML = `
        <div class="container hotel-not-found">
            <h2>Hotel Not Found</h2>
            <p>The hotel you're looking for doesn't exist.</p>
            <a href="hotels.html" class="cta-btn">Browse All Hotels</a>
        </div>`;
} else {
    renderHotel(hotel);
}

function stars(rating) {
    const full = Math.round(rating);
    return "★".repeat(full) + "☆".repeat(5 - full);
}

function renderHotel(h) {
    document.title = `${h.name} | StayEasy`;

    // Header
    document.getElementById("hotelBadge").textContent = h.badge;
    document.getElementById("hotelName").textContent = h.name;
    document.getElementById("hotelLocation").innerHTML = `<i class="bi bi-geo-alt"></i> ${h.location}`;
    document.getElementById("hotelRating").textContent = `★ ${h.rating}`;
    document.getElementById("hotelReviews").textContent = `${h.reviews.toLocaleString()} reviews`;
    document.getElementById("hotelPrice").textContent = h.price;

    // Category links
    document.getElementById("typeLinks").innerHTML = h.types.map(t => {
        const type = HOTEL_TYPES[t];
        return type ? `<a href="hotel-type.html?type=${t}">${type.name}</a>` : "";
    }).join("");

    // Book Now links -> booking page
    const bookUrl = `booking.html?hotel=${h.id}`;
    document.getElementById("bookNowBtn").href = bookUrl;
    document.getElementById("ctaBookBtn").href = bookUrl;
    document.getElementById("ctaHotelName").textContent = h.name;

    // Gallery
    const mainImage = document.getElementById("mainImage");
    mainImage.src = img(h.images[0]);
    mainImage.alt = h.name;

    document.getElementById("thumbnailRow").innerHTML = h.images.map((im, i) => `
        <img src="${img(im)}" alt="${h.name} ${i + 1}" class="${i === 0 ? "active" : ""}" data-index="${i}">`).join("");

    document.querySelectorAll("#thumbnailRow img").forEach(thumb => {
        thumb.addEventListener("click", function () {
            document.querySelectorAll("#thumbnailRow img").forEach(t => t.classList.remove("active"));
            this.classList.add("active");
            mainImage.src = img(h.images[parseInt(this.dataset.index)]);
        });
    });

    // Overview
    document.getElementById("hotelDesc").textContent = h.desc;
    document.getElementById("checkinTime").textContent = h.checkin;
    document.getElementById("checkoutTime").textContent = h.checkout;

    // Rooms
    document.getElementById("roomsTable").innerHTML = h.rooms.map(r => `
        <tr>
            <td><strong>${r.name}</strong></td>
            <td>${r.capacity}</td>
            <td>${r.desc}</td>
            <td class="room-price">${r.price}</td>
        </tr>`).join("");

    // Facilities
    document.getElementById("facilitiesGrid").innerHTML = h.facilities.map(f => `
        <div class="facility-item"><i class="${f.icon}"></i> ${f.label}</div>`).join("");

    // Reviews
    document.getElementById("overallRating").textContent = h.rating.toFixed(1);
    document.getElementById("overallStars").textContent = stars(h.rating);
    document.getElementById("overallReviews").textContent = h.reviews > 0
        ? `Based on ${h.reviews.toLocaleString()} verified guest reviews`
        : "New listing — reviews coming soon";

    document.getElementById("reviewsGrid").innerHTML = h.reviewsList.length
        ? h.reviewsList.map(r => `
        <div class="col-md-4">
            <div class="review-card">
                <div class="stars">${stars(r.rating)}</div>
                <p>"${r.text}"</p>
                <div class="review-author">
                    <div class="review-avatar">${r.name.charAt(0)}</div>
                    <div>
                        <strong>${r.name}</strong>
                        <span>Verified Guest</span>
                    </div>
                </div>
            </div>
        </div>`).join("")
        : `<div class="col-12"><p class="text-muted">No guest reviews yet for this hotel.</p></div>`;

    // Quick booking form -> booking page with dates
    document.getElementById("quickBookForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const ci = document.getElementById("qbCheckin").value;
        const co = document.getElementById("qbCheckout").value;
        const g = document.getElementById("qbGuests").value;
        window.location.href = `booking.html?hotel=${h.id}&checkin=${ci}&checkout=${co}&guests=${encodeURIComponent(g)}`;
    });
}
