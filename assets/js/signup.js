const form = document.getElementById("signupForm");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirmPassword");
const toggleBtn = document.getElementById("togglePassword");
const signupBtn = document.getElementById("signupBtn");
const demoToast = document.getElementById("demoToast");
const demoToastBody = document.getElementById("demoToastBody");
const toast = new bootstrap.Toast(demoToast, { delay: 3000 });

function showDemoToast(message) {
    demoToastBody.textContent = message;
    toast.show();
}

// Toggle password visibility
toggleBtn.addEventListener("click", function () {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    this.innerHTML = isPassword
        ? '<i class="bi bi-eye-slash"></i>'
        : '<i class="bi bi-eye"></i>';
});

// Live password-match feedback
confirmInput.addEventListener("input", function () {
    const match = this.value === passwordInput.value;
    this.setCustomValidity(match ? "" : "Passwords do not match");
});

// Form validation + demo signup
form.addEventListener("submit", function (e) {
    e.preventDefault();

    confirmInput.setCustomValidity(
        confirmInput.value === passwordInput.value ? "" : "Passwords do not match"
    );

    if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
    }

    signupBtn.disabled = true;
    signupBtn.innerHTML = '<i class="bi bi-hourglass-split"></i> Creating account...';

    // Demo: simulate account creation then redirect
    setTimeout(() => {
        showDemoToast("Account created! Welcome to StayEasy.");
        setTimeout(() => {
            window.location.href = "index.html";
        }, 1200);
    }, 1200);
});

// Social signup buttons (demo)
document.querySelectorAll(".social-btn").forEach(btn => {
    btn.addEventListener("click", function () {
        const provider = this.classList.contains("google") ? "Google" : "Facebook";
        showDemoToast(`${provider} sign-up is a demo in this frontend-only site.`);
    });
});
