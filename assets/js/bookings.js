/* My Bookings page — reads bookings saved by booking.js (localStorage demo) */

const STORAGE_KEY = "stayeasyBookings";
const bookingsList = document.getElementById("bookingsList");
const emptyState = document.getElementById("emptyState");
const bookingsToolbar = document.getElementById("bookingsToolbar");
const bookingCount = document.getElementById("bookingCount");
const clearAllBtn = document.getElementById("clearAllBtn");

const fmtDate = (iso) =>
    new Date(iso + "T00:00:00").toLocaleDateString("en-IN", {
        day: "numeric", month: "short", year: "numeric"
    });

function getBookings() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
        return [];
    }
}

function saveBookings(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function render() {
    const bookings = getBookings();

    if (!bookings.length) {
        bookingsList.innerHTML = "";
        emptyState.style.display = "block";
        bookingsToolbar.style.display = "none";
        return;
    }

    emptyState.style.display = "none";
    bookingsToolbar.style.display = "flex";
    bookingCount.textContent = `${bookings.length} booking${bookings.length > 1 ? "s" : ""}`;

    // Older saved bookings may store a bare filename — normalize to full path
    const imgSrc = (b) =>
        b.hotelImage && b.hotelImage.includes("/")
            ? b.hotelImage
            : `assets/images/${b.hotelImage || "hotel-banner.png"}`;

    bookingsList.innerHTML = bookings.map(b => `
        <div class="booking-card" data-ref="${b.ref}">
            <img src="${imgSrc(b)}" alt="${b.hotelName}" class="hotel-thumb">
            <div class="booking-info">
                <h4>${b.hotelName}</h4>
                <div class="location"><i class="bi bi-geo-alt"></i> ${b.location} · ★ ${b.rating}</div>
                <div class="booking-meta">
                    <span><i class="bi bi-calendar-check"></i> ${fmtDate(b.checkin)} → ${fmtDate(b.checkout)} (${b.nights} night${b.nights > 1 ? "s" : ""})</span>
                    <span><i class="bi bi-people"></i> ${b.guests} guest${b.guests > 1 ? "s" : ""}</span>
                    <span><i class="bi bi-door-open"></i> ${b.room}</span>
                </div>
                <div class="booking-foot">
                    <div>
                        <span class="status-badge ${b.status === "Cancelled" ? "cancelled" : ""}">${b.status}</span>
                        <span class="ref-code">Ref: ${b.ref} · Guest: ${b.guestName}</span>
                    </div>
                    <div class="booking-actions">
                        <a href="hotel.html?id=${b.hotelId}" class="view-btn">View Hotel</a>
                        ${b.status !== "Cancelled" ? `<button class="cancel-btn" data-ref="${b.ref}">Cancel</button>` : ""}
                        <button class="delete-btn" data-ref="${b.ref}" title="Delete booking"><i class="bi bi-trash3"></i></button>
                    </div>
                </div>
            </div>
            <div class="total-price">₹${b.total.toLocaleString("en-IN")}</div>
        </div>
    `).join("");
}

// Cancel booking (demo)
bookingsList.addEventListener("click", function (e) {
    const btn = e.target.closest(".cancel-btn");
    if (!btn) return;

    if (!confirm("Cancel this booking? This is a demo action.")) return;

    const ref = btn.dataset.ref;
    const bookings = getBookings().map(b =>
        b.ref === ref ? { ...b, status: "Cancelled" } : b
    );
    saveBookings(bookings);
    render();
});

// Delete a single booking (removes it permanently from localStorage)
bookingsList.addEventListener("click", function (e) {
    const btn = e.target.closest(".delete-btn");
    if (!btn) return;

    if (!confirm("Delete this booking permanently? This cannot be undone.")) return;

    const ref = btn.dataset.ref;
    saveBookings(getBookings().filter(b => b.ref !== ref));
    render();
});

// Delete all bookings
clearAllBtn.addEventListener("click", function () {
    if (!confirm("Delete ALL bookings? This cannot be undone.")) return;

    saveBookings([]);
    render();
});

render();
