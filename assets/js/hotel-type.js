/* Renders hotel-type.html?type=<slug> using HOTEL_TYPES + HOTELS */

const params = new URLSearchParams(window.location.search);
const typeSlug = params.get("type");
const type = HOTEL_TYPES[typeSlug];

const img = (file) => `assets/images/${file}`;

if (!type) {
    document.body.innerHTML = `
        <div class="container type-not-found">
            <h2>Category Not Found</h2>
            <p>The hotel category you're looking for doesn't exist.</p>
            <a href="hotels.html" class="cta-btn">Browse All Hotels</a>
        </div>`;
} else {
    renderTypePage(typeSlug, type);
}

function renderTypePage(slug, t) {
    document.title = `${t.name} | StayEasy`;

    // Hero
    document.getElementById("typeHero").style.setProperty("--type-hero-image", `url("${img(t.image)}")`);
    document.getElementById("typeName").textContent = t.name;
    document.getElementById("typeTagline").textContent = t.tagline;

    // Info
    document.getElementById("typeTitle").textContent = `About ${t.name}`;
    document.getElementById("typeDesc").textContent = t.description;
    document.getElementById("typeImage").src = img(t.image);
    document.getElementById("typeImage").alt = t.name;

    document.getElementById("featuresGrid").innerHTML = t.features.map(f => `
        <span class="feature-chip"><i class="bi bi-check-circle-fill"></i> ${f}</span>`).join("");

    // Hotels in this category
    const hotels = HOTELS.filter(h => h.types.includes(slug));
    document.getElementById("hotelsHeading").textContent = `${t.name} — ${hotels.length} Stays`;
    document.getElementById("typeNameShort").textContent = t.name.toLowerCase();

    document.getElementById("hotelsGrid").innerHTML = hotels.map(h => `
        <div class="col-lg-4 col-md-6">
            <div class="hotel-list-card">
                <div class="hotel-image">
                    <img src="${img(h.images[0])}" alt="${h.name}">
                    <span class="hotel-badge">${h.badge}</span>
                </div>
                <div class="hotel-info">
                    <div class="hotel-rating">★ ${h.rating} <small>(${h.reviews} reviews)</small></div>
                    <h3>${h.name}</h3>
                    <p><i class="bi bi-geo-alt"></i> ${h.location}</p>
                    <div class="hotel-price">
                        <strong>${h.price}</strong> / night
                    </div>
                    <div class="card-actions">
                        <a href="hotel.html?id=${h.id}" class="view-btn">View Details</a>
                        <a href="booking.html?hotel=${h.id}" class="book-btn-small">Book Hotel</a>
                    </div>
                </div>
            </div>
        </div>`).join("");

    // Other categories
    document.getElementById("otherTypesGrid").innerHTML = Object.entries(HOTEL_TYPES)
        .filter(([key]) => key !== slug)
        .map(([key, ot]) => `
            <div class="col-lg-4 col-md-6">
                <a href="hotel-type.html?type=${key}" class="other-type-card">
                    <img src="${img(ot.image)}" alt="${ot.name}">
                    <div class="type-label">
                        <h5>${ot.name}</h5>
                        <span>${ot.tagline}</span>
                    </div>
                </a>
            </div>`).join("");
}
