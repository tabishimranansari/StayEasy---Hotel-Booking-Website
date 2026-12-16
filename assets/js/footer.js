/* Footer + navbar enhancements (all pages) */

// Navbar: add shadow when scrolled
document.addEventListener("scroll", function () {
    document.querySelectorAll(".navbar").forEach(nav => {
        nav.classList.toggle("scrolled", window.scrollY > 40);
    });
    backToTop.classList.toggle("show", window.scrollY > 500);
});

// Back to top button
const backToTop = document.createElement("a");
backToTop.href = "#";
backToTop.className = "back-to-top";
backToTop.setAttribute("aria-label", "Back to top");
backToTop.innerHTML = '<i class="bi bi-arrow-up"></i>';
document.body.appendChild(backToTop);

backToTop.addEventListener("click", function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Scroll-reveal animation for cards
const revealEls = document.querySelectorAll(
    ".hotel-list-card, .type-card, .why-card, .testimonial-card, .how-card, " +
    ".activity-card, .booking-card, .policy-block, .package-card, .destination-card, " +
    ".info-card, .method-card, .stat-card"
);

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                el.classList.add("in-view");
                setTimeout(() => el.classList.remove("reveal", "in-view"), 700);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.12 });

    revealEls.forEach(el => {
        el.classList.add("reveal");
        observer.observe(el);
    });
}

// Newsletter signup (demo — frontend only)
document.querySelectorAll(".newsletter-form").forEach(form => {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const input = this.querySelector('input[type="email"]');
        const msg = this.querySelector(".newsletter-msg");
        const btn = this.querySelector("button[type='submit']");

        if (!input.checkValidity()) {
            input.classList.add("is-invalid");
            return;
        }
        input.classList.remove("is-invalid");

        btn.disabled = true;
        btn.textContent = "Subscribing...";

        setTimeout(() => {
            msg.textContent = "Thanks for subscribing! (Demo — no emails are sent.)";
            msg.classList.add("show");
            form.reset();
            btn.disabled = false;
            btn.textContent = "Subscribe";
        }, 1000);
    });
});
