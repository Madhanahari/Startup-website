function toggleMenu() {
    document.getElementById("navMenu").classList.toggle("show");
}

function toggleDark() {
    document.body.classList.toggle("dark-mode");
}

function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    if (!name || !email || !phone || !message) {
        document.getElementById("formStatus").innerHTML = "❌ All fields are required!";
        return false;
    }

    if (!email.includes("@")) {
        document.getElementById("formStatus").innerHTML = "❌ Invalid email format!";
        return false;
    }

    document.getElementById("formStatus").innerHTML = "✅ Message Sent!";
    return false; // Prevent page reload
}