
// Get HTML Elements
const password = document.getElementById("password");
const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");
const feedback = document.getElementById("feedback");

const togglePassword = document.getElementById("togglePassword");
const resetButton = document.getElementById("resetButton");
const crackTime = document.getElementById("crackTime");

// Update Security Criteria
function updateCriteria(id, condition, text) {
    const element = document.getElementById(id);

    element.textContent =
        (condition ? "✅ " : "❌ ") + text;
}

// Estimate Password Crack Time
function estimateCrackTime(value) {

    if (!value) {
        crackTime.textContent =
            "Enter a password to see the estimate";
        return;
    }

    let pool = 0;

    if (/[a-z]/.test(value)) pool += 26;
    if (/[A-Z]/.test(value)) pool += 26;
    if (/[0-9]/.test(value)) pool += 10;
    if (/[^A-Za-z0-9]/.test(value)) pool += 32;

    const combinations = Math.pow(pool, value.length);
    const seconds = combinations / (2 * 1e9);
    const years = seconds / 31536000;

    let result;

    if (seconds < 60) {
        result = Math.ceil(seconds) + " seconds";
    } else if (seconds < 3600) {
        result = Math.ceil(seconds / 60) + " minutes";
    } else if (seconds < 86400) {
        result = Math.ceil(seconds / 3600) + " hours";
    } else if (seconds < 31536000) {
        result = Math.ceil(seconds / 86400) + " days";
    } else if (Number.isFinite(years)) {
        result = years.toExponential(2) + " years";
    } else {
        result = "An extremely long time";
    }

    crackTime.textContent =
        result + " (rough estimate only)";
}

// Password Checking Function
function checkPassword() {

    const value = password.value;

    // Update Crack Time
    estimateCrackTime(value);

    // Password Security Conditions
    const hasLength = value.length >= 8;
    const hasUppercase = /[A-Z]/.test(value);
    const hasLowercase = /[a-z]/.test(value);
    const hasNumber = /[0-9]/.test(value);
    const hasSpecial = /[^A-Za-z0-9]/.test(value);

    // Display Security Requirements
    updateCriteria("length", hasLength, "At least 8 characters");
    updateCriteria("uppercase", hasUppercase, "Uppercase letter (A-Z)");
    updateCriteria("lowercase", hasLowercase, "Lowercase letter (a-z)");
    updateCriteria("number", hasNumber, "Number (0-9)");
    updateCriteria("special", hasSpecial, "Special character (!@#$%)");

    // Calculate Password Score
    const score = [
        hasLength,
        hasUppercase,
        hasLowercase,
        hasNumber,
        hasSpecial
    ].filter(Boolean).length;

    const percentage = score * 20;

    strengthFill.style.width = percentage + "%";

    // Display Password Strength
    if (value.length === 0) {

        strengthText.textContent =
            "Password Strength: Not Checked";

        feedback.textContent =
            "Enter a password to check its strength.";

        strengthFill.style.width = "0%";
        strengthFill.style.background = "#ff4d4d";

    } else if (score <= 2) {

        strengthText.textContent =
            "Password Strength: Weak";

        feedback.textContent =
            "Your password needs improvement.";

        strengthFill.style.background = "#ff4d4d";

    } else if (score <= 4) {

        strengthText.textContent =
            "Password Strength: Medium";

        feedback.textContent =
            "Good! Add missing criteria to improve security.";

        strengthFill.style.background = "#ffb020";

    } else {

        strengthText.textContent =
            "Password Strength: Strong";

        feedback.textContent =
            "Excellent! All security criteria are satisfied.";

        strengthFill.style.background = "#20d68b";

    }
}

// Check Password While Typing
password.addEventListener("input", checkPassword);

// Show and Hide Password
togglePassword.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        password.type = "password";
        togglePassword.textContent = "Show";
    }

});

// Reset Password
resetButton.addEventListener("click", function () {

    password.value = "";
    password.type = "password";
    togglePassword.textContent = "Show";

    checkPassword();

});

// Initial Check
checkPassword();

