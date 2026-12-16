/* Renders destination.html?city=<slug> using DESTINATIONS data */

const params = new URLSearchParams(window.location.search);
const citySlug = params.get("city");
const dest = DESTINATIONS[citySlug];

const img = (file) => `assets/images/${file}`;

if (!dest) {
    document.body.innerHTML = `
        <div class="container dest-not-found">
            <h2>Destination Not Found</h2>
            <p>The destination you're looking for doesn't exist.</p>
            <a href="index.html" class="cta-btn">Back to Home</a>
        </div>`;
} else {
    renderDestination(citySlug, dest);
}

function renderDestination(citySlug, d) {
    // Hero
    document.title = `${d.name} | StayEasy`;
    document.getElementById("destHero").style.setProperty("--dest-hero-image", `url("${img(d.image)}")`);
    document.getElementById("destCountry").textContent = d.country;
    document.getElementById("destName").textContent = d.name;
    document.getElementById("destTagline").textContent = d.tagline;

    // Quick info
    document.getElementById("bestTime").textContent = d.bestTime;
    document.getElementById("topRated").textContent = d.topRated;
    document.getElementById("avgPrice").textContent = `from ${d.hotels[d.hotels.length - 1].price}`;

    // About
    document.getElementById("aboutTitle").textContent = `Discover ${d.name}`;
    document.getElementById("aboutText").textContent = d.about;
    document.getElementById("whyText").textContent = d.why;
    const aboutImg = document.getElementById("aboutImage");
    aboutImg.src = img(d.image);
    aboutImg.alt = d.name;

    // City names in headings
    document.getElementById("attrCityName").textContent = d.name;
    document.getElementById("hotelsCityName").textContent = d.name;
    document.getElementById("ctaCityName").textContent = d.name;

    // Attractions
    document.getElementById("attractionsGrid").innerHTML = d.attractions.map(a => `
        <div class="col-lg-3 col-md-6">
            <div class="attraction-card">
                <div class="attraction-icon"><i class="${a.icon}"></i></div>
                <div class="card-body">
                    <h5>${a.name}</h5>
                    <p>${a.desc}</p>
                </div>
            </div>
        </div>`).join("");

    // Activities
    document.getElementById("activitiesGrid").innerHTML = d.activities.map(a => `
        <div class="col-lg-3 col-md-6">
            <div class="activity-card">
                <i class="${a.icon}"></i>
                <h5>${a.title}</h5>
                <p>${a.desc}</p>
            </div>
        </div>`).join("");

    // Hotels — each gets a unique id (citySlug-index) so its detail/booking pages are distinct
    document.getElementById("hotelsGrid").innerHTML = d.hotels.map((h, i) => {
        const hid = `${citySlug}-${i}`;
        return `
        <div class="col-lg-4 col-md-6">
            <div class="hotel-list-card" data-dhotel="${hid}">
                <div class="hotel-image">
                    <img src="${img(h.img)}" alt="${h.name}">
                    <span class="hotel-badge">${h.badge}</span>
                </div>
                <div class="hotel-info">
                    <div class="hotel-rating">★ ${h.rating}</div>
                    <h3>${h.name}</h3>
                    <p><i class="bi bi-geo-alt"></i> ${d.name}, ${d.country}</p>
                    <p>${h.desc}</p>
                    <div class="hotel-price">
                        <strong>${h.price}</strong> / night
                    </div>
                    <a href="booking.html?hotel=${hid}" class="book-btn">Book Hotel</a>
                </div>
            </div>
        </div>`;
    }).join("");

    // Card click -> that hotel's detail page (Book Hotel link takes precedence)
    document.querySelectorAll("#hotelsGrid .hotel-list-card").forEach(card => {
        card.style.cursor = "pointer";
        card.title = "View hotel details";
        card.addEventListener("click", function (e) {
            if (e.target.closest("a")) return;
            window.location.href = `hotel.html?id=${this.dataset.dhotel}`;
        });
    });
}
