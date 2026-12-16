/* Maps destination card image filenames to destination slugs */
const FILE_TO_CITY = {
    "paris.png": "paris",
    "dubai.png": "dubai",
    "bali.png": "bali",
    "maldives.png": "maldives",
    "amasterdam.png": "amsterdam",
    "bangkoksuggest.png": "bangkok",
    "ho-chi-minhh.png": "ho-chi-minh",
    "kashmir.png": "kashmir",
    "langkawi.png": "langkawi",
    "shimla.png": "shimla",
    "hydrabad.png": "hyderabad",
    "phuket.png": "phuket",
    "mumabi-night.png": "mumbai",
    "manali.png": "manali",
    "ooty.png": "ooty",
    "krabi.png": "krabi",
    "goasuggest.png": "goa",
    "ibizasuggest.png": "ibiza",
    "jodhpursuggest.png": "jodhpur",
    "udaipursuggest.png": "udaipur",
    "abudhabisuggest.png": "abu-dhabi",
    "mysooresuggest.png": "mysore",
    "ootysuggest.png": "ooty",
    "chandigarhsuggest.png": "chandigarh",
    "maldivesandlakshdeep.png": "maldives",
    "seycehellssuggest.png": "seychelles",
    "phuketsuggest.png": "phuket"
};

function goToDestination(city) {
    window.location.href = `destination.html?city=${city}`;
}

/* Make destination cards clickable (index + hotels pages) */
document.querySelectorAll(".package-card, .hotel-card, .destination-card").forEach(card => {
    const img = card.querySelector("img");
    if (!img) return;

    const file = img.getAttribute("src").split("/").pop();
    const city = card.dataset.city || FILE_TO_CITY[file];

    if (city) {
        card.style.cursor = "pointer";
        card.title = "View destination";
        card.addEventListener("click", () => goToDestination(city));
    }
});

/* Index page: destination dropdown + search form */
const dropdownButton = document.getElementById("destinationDropdown");

if (dropdownButton) {
    let selectedCity = null;

    document.querySelectorAll(".destination-menu .dropdown-item").forEach(item => {
        item.addEventListener("click", function (e) {
            e.preventDefault();
            dropdownButton.textContent = this.textContent;
            selectedCity = this.dataset.city || null;
        });
    });

    const searchForm = document.querySelector(".search-box form");
    if (searchForm) {
        searchForm.addEventListener("submit", function (e) {
            e.preventDefault();
            if (selectedCity) {
                goToDestination(selectedCity);
            } else {
                window.location.href = "hotels.html";
            }
        });
    }
}

/* Hotel type cards -> category pages */
document.querySelectorAll("[data-type]").forEach(card => {
    card.style.cursor = "pointer";
    card.title = "View category";
    card.addEventListener("click", () => {
        window.location.href = `hotel-type.html?type=${card.dataset.type}`;
    });
});

/* Featured hotel cards -> hotel detail pages */
document.querySelectorAll("[data-hotel]").forEach(card => {
    card.style.cursor = "pointer";
    card.title = "View hotel details";
    card.addEventListener("click", () => {
        window.location.href = `hotel.html?id=${card.dataset.hotel}`;
    });
});

/* Hotels page: destination select + search button */
const destinationSelect = document.getElementById("destinationSelect");
const hotelSearchBtn = document.getElementById("hotelSearchBtn");

if (destinationSelect && hotelSearchBtn) {
    hotelSearchBtn.addEventListener("click", function () {
        const city = destinationSelect.value;
        if (city) {
            goToDestination(city);
        } else {
            document.getElementById("featured-hotels")?.scrollIntoView({ behavior: "smooth" });
        }
    });
}
