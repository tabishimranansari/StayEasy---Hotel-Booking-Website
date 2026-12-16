const form = document.getElementById("signinForm");
const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("togglePassword");
const signinBtn = document.getElementById("signinBtn");
const forgotForm = document.getElementById("forgotForm");
const forgotBtn = document.getElementById("forgotBtn");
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

// Form validation + demo sign in
form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
    }

    signinBtn.disabled = true;
    signinBtn.innerHTML = '<i class="bi bi-hourglass-split"></i> Signing in...';

    // Demo: simulate auth then redirect
    setTimeout(() => {
        window.location.href = "index.html";
    }, 1200);
});

// Forgot password (demo)
forgotForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!forgotForm.checkValidity()) {
        forgotForm.classList.add("was-validated");
        return;
    }

    forgotBtn.disabled = true;
    forgotBtn.innerHTML = '<i class="bi bi-hourglass-split"></i> Sending...';

    setTimeout(() => {
        bootstrap.Modal.getInstance(document.getElementById("forgotModal")).hide();
        showDemoToast("Password reset link sent (demo) — check your inbox.");
        forgotForm.reset();
        forgotForm.classList.remove("was-validated");
        forgotBtn.disabled = false;
        forgotBtn.innerHTML = '<i class="bi bi-send"></i> Send Reset Link';
    }, 1200);
});

// Social sign-in buttons (demo)
document.querySelectorAll(".social-btn").forEach(btn => {
    btn.addEventListener("click", function () {
        const provider = this.classList.contains("google") ? "Google" : "Facebook";
        showDemoToast(`${provider} sign-in is a demo in this frontend-only site.`);
    });
});
