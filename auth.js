
import {
    auth,
    registerUser,
    loginUser
} from "./firebase.js";

import { onAuthStateChanged } from
    "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

// Get form elements
const loginForm = document.querySelector("#login-form");
const registerForm = document.querySelector("#register-form");
const message = document.querySelector("#auth-message");

// Show messages
function showMessage(text, isError = true) {
    message.textContent = text;
    message.className = isError
        ? "auth-message error-message"
        : "auth-message success-message";
}

// If already logged in, go to the main page
onAuthStateChanged(auth, (user) => {
    if (user) {
        window.location.replace("index.html");
    }
});

// LOGIN
if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.querySelector("#login-email").value.trim();
        const password = document.querySelector("#login-password").value;

        const button = loginForm.querySelector("button");
        button.disabled = true;
        button.textContent = "Logging in...";

        try {
            await loginUser(email, password);

            showMessage("Login successful!", false);

            window.location.replace("index.html");

        } catch (error) {
            showMessage(error.message);
        } finally {
            button.disabled = false;
            button.textContent = "Login";
        }
    });
}

// REGISTRATION
if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.querySelector("#register-email").value.trim();
        const password = document.querySelector("#register-password").value;
        const confirmPassword =
            document.querySelector("#confirm-password").value;

        if (password !== confirmPassword) {
            showMessage("Passwords do not match!");
            return;
        }

        const button = registerForm.querySelector("button");
        button.disabled = true;
        button.textContent = "Creating account...";

        try {
            await registerUser(email, password);

            showMessage("Registration successful!", false);

            window.location.replace("index.html");

        } catch (error) {
            showMessage(error.message);
        } finally {
            button.disabled = false;
            button.textContent = "Create Account";
        }
    });
}
