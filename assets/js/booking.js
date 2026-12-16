/* Booking page logic — frontend demo only */

const params = new URLSearchParams(window.location.search);
const preselectHotel = params.get("hotel");

const img = (file) => `assets/images/${file}`;

// Catalog hotels + every destination hotel (normalized via dest-hotels.js)
const ALL_HOTELS = allBookableHotels();

const hotelSelect = document.getElementById("hotelSelect");
const roomSelect = document.getElementById("roomSelect");
const checkinInput = document.getElementById("checkin");
const checkoutInput = document.getElementById("checkout");
const guestsSelect = document.getElementById("guests");

// Populate hotel dropdown
hotelSelect.innerHTML = ALL_HOTELS.map(h =>
    `<option value="${h.id}" ${h.id === preselectHotel ? "selected" : ""}>${h.name} — ${h.location}</option>`
).join("");

// Prefill from query params
if (params.get("checkin")) checkinInput.value = params.get("checkin");
if (params.get("checkout")) checkoutInput.value = params.get("checkout");
if (params.get("guests")) {
    const g = parseInt(params.get("guests"));
    if (g >= 1 && g <= 6) guestsSelect.value = String(g);
}
// Default dates if empty: today + 7 days
if (!checkinInput.value) {
    const d = new Date();
    checkinInput.value = d.toISOString().split("T")[0];
}
if (!checkoutInput.value) {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    checkoutInput.value = d.toISOString().split("T")[0];
}
// Ensure checkout > checkin
checkoutInput.min = checkinInput.value;
checkinInput.addEventListener("change", () => {
    checkoutInput.min = checkinInput.value;
    updateSummary();
});

// Room options depend on selected hotel
function populateRooms() {
    const hotel = ALL_HOTELS.find(h => h.id === hotelSelect.value);
    roomSelect.innerHTML = hotel.rooms.map(r =>
        `<option value="${r.price}">${r.name} — ${r.price}/night (${r.capacity})</option>`).join("");
    updateSummary();
}
hotelSelect.addEventListener("change", populateRooms);
populateRooms();

// Price parsing: "₹12,500" -> 12500
function parsePrice(str) {
    return parseInt(str.replace(/[^\d]/g, ""));
}

function nights() {
    const ci = new Date(checkinInput.value);
    const co = new Date(checkoutInput.value);
    const diff = Math.round((co - ci) / 86400000);
    return diff > 0 ? diff : 1;
}

// Live summary
function updateSummary() {
    const hotel = ALL_HOTELS.find(h => h.id === hotelSelect.value);
    if (!hotel) return;

    document.getElementById("summaryImage").src = img(hotel.images[0]);
    document.getElementById("summaryName").textContent = hotel.name;
    document.getElementById("summaryLocation").textContent = hotel.location;
    document.getElementById("summaryRating").textContent = `★ ${hotel.rating} (${hotel.reviews.toLocaleString()} reviews)`;

    const n = nights();
    const roomPrice = parsePrice(roomSelect.value);
    const taxes = Math.round(roomPrice * n * 0.12);
    const total = roomPrice * n + taxes;

    document.getElementById("summaryLines").innerHTML = `
        <div class="summary-line"><span>${n} night${n > 1 ? "s" : ""} × ${roomSelect.options[roomSelect.selectedIndex].text.split("—")[0].trim()}</span><span>₹${(roomPrice * n).toLocaleString("en-IN")}</span></div>
        <div class="summary-line"><span>Taxes & fees (12%)</span><span>₹${taxes.toLocaleString("en-IN")}</span></div>
        <div class="summary-line"><span>Guests</span><span>${guestsSelect.value}</span></div>`;
    document.getElementById("summaryTotal").textContent = `₹${total.toLocaleString("en-IN")}`;
}

["change", "input"].forEach(evt => {
    checkinInput.addEventListener(evt, updateSummary);
    checkoutInput.addEventListener(evt, updateSummary);
    guestsSelect.addEventListener(evt, updateSummary);
});
roomSelect.addEventListener("change", updateSummary);
updateSummary();

// Submit -> demo confirmation
document.getElementById("bookingForm").addEventListener("submit", function (e) {
    e.preventDefault();

    if (!this.checkValidity()) {
        this.classList.add("was-validated");
        return;
    }

    const btn = document.getElementById("bookBtn");
    btn.disabled = true;
    btn.innerHTML = '<i class="bi bi-hourglass-split"></i> Processing...';

    setTimeout(() => {
        const hotel = ALL_HOTELS.find(h => h.id === hotelSelect.value);
        const ref = "SE" + Math.random().toString(36).substring(2, 8).toUpperCase();
        const n = nights();
        const roomPrice = parsePrice(roomSelect.value);
        const taxes = Math.round(roomPrice * n * 0.12);

        // Save to localStorage so "My Bookings" page can list it (frontend demo)
        const booking = {
            ref,
            hotelId: hotel.id,
            hotelName: hotel.name,
            hotelImage: img(hotel.images[0]),
            location: hotel.location,
            rating: hotel.rating,
            room: roomSelect.options[roomSelect.selectedIndex].text.split("—")[0].trim(),
            checkin: checkinInput.value,
            checkout: checkoutInput.value,
            nights: n,
            guests: parseInt(guestsSelect.value),
            total: roomPrice * n + taxes,
            guestName: document.getElementById("fullName").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value,
            status: "Confirmed",
            createdAt: new Date().toISOString()
        };
        const saved = JSON.parse(localStorage.getItem("stayeasyBookings") || "[]");
        saved.unshift(booking);
        localStorage.setItem("stayeasyBookings", JSON.stringify(saved));

        document.getElementById("bookingRef").textContent = ref;
        document.getElementById("bookingSummary").textContent =
            `${hotel.name} · ${checkinInput.value} → ${checkoutInput.value} · ${guestsSelect.value} guest(s)`;

        document.getElementById("bookingForm").style.display = "none";
        document.getElementById("summaryCard").style.display = "none";
        document.getElementById("bookingSuccess").classList.add("show");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1500);
});
