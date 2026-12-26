
// Get HTML elements
const password = document.getElementById("password");
const length = document.getElementById("length");

const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

const generateBtn = document.getElementById("generate-btn");
const clearBtn = document.getElementById("clear-btn");
const copyBtn = document.getElementById("copy-btn");
const toggleBtn = document.getElementById("toggle-btn");
const strength = document.getElementById("strength");

// Generate a random number securely
function randomIndex(max) {
    const randomValues = new Uint32Array(1);
    const limit = Math.floor(4294967296 / max) * max;

    let value;

    do {
        crypto.getRandomValues(randomValues);
        value = randomValues[0];
    } while (value >= limit);

    return value % max;
}

// Generate password
function generatePassword() {

    let characters = "";
    let passwordChars = "";

    if (uppercase.checked) {
        characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        passwordChars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[randomIndex(26)];
    }

    if (lowercase.checked) {
        characters += "abcdefghijklmnopqrstuvwxyz";
        passwordChars += "abcdefghijklmnopqrstuvwxyz"[randomIndex(26)];
    }

    if (numbers.checked) {
        characters += "0123456789";
        passwordChars += "0123456789"[randomIndex(10)];
    }

    if (symbols.checked) {
        characters += "!@#$%^&*()_+-=";
        passwordChars += "!@#$%^&*()_+-="[randomIndex(14)];
    }

    if (characters === "") {
        alert("Please select at least one character type!");
        return;
    }

    let passwordLength = Number(length.value);

    if (!Number.isInteger(passwordLength) ||
        passwordLength < 8 || passwordLength > 32) {
        alert("Password length must be between 8 and 32!");
        return;
    }

    // Fill the remaining password length
    while (passwordChars.length < passwordLength) {
        passwordChars += characters[randomIndex(characters.length)];
    }

    // Shuffle password characters
    let shuffled = passwordChars.split("");

    for (let i = shuffled.length - 1; i > 0; i--) {
        let j = randomIndex(i + 1);

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    password.value = shuffled.join("");

    // Check password strength
    checkStrength(password.value);
}

// Check password strength
function checkStrength(pass) {

    let score = 0;

    if (pass.length >= 8) score++;
    if (pass.length >= 12) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[a-z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    if (score <= 2) {
        strength.textContent = "Password Strength: Weak";
    } else if (score <= 4) {
        strength.textContent = "Password Strength: Medium";
    } else {
        strength.textContent = "Password Strength: Strong";
    }
}

// Copy password
copyBtn.addEventListener("click", async function() {
    const toggleBtn = document.getElementById("toggle-btn");

    if (password.value === "") {
        alert("Generate a password first!");
        return;
    }

    try {
        await navigator.clipboard.writeText(password.value);
        alert("Password copied successfully!");
    } catch (error) {
        alert("Could not copy. Please copy the password manually.");
    }
});

// Button click event
generateBtn.addEventListener("click", generatePassword);
// Clear password
clearBtn.addEventListener("click", function() {
    password.value = "";
    strength.textContent = "Password Strength: Not generated";
});
// Show or hide password
toggleBtn.addEventListener("click", function() {

    if (password.type === "password") {
        password.type = "text";
        toggleBtn.textContent = "Hide";
    } else {
        password.type = "password";
        toggleBtn.textContent = "Show";
    }

});