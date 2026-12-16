const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");
const sendBtn = document.getElementById("sendBtn");
const sendAnotherBtn = document.getElementById("sendAnotherBtn");

const messageField = document.getElementById("message");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Custom check: message must be at least 10 characters
    if (messageField.value.trim().length < 10) {
        messageField.classList.add("is-invalid");
        return;
    }
    messageField.classList.remove("is-invalid");

    if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
    }

    // Simulate sending
    sendBtn.disabled = true;
    sendBtn.innerHTML = '<i class="bi bi-hourglass-split"></i> Sending...';

    setTimeout(() => {
        form.style.display = "none";
        successMessage.classList.add("show");
        form.reset();
        form.classList.remove("was-validated");
    }, 1200);
});

sendAnotherBtn.addEventListener("click", function () {
    successMessage.classList.remove("show");
    form.style.display = "block";
    sendBtn.disabled = false;
    sendBtn.innerHTML = '<i class="bi bi-send"></i> Send Message';
});
