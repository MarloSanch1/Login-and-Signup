import { auth } from "./firebase-config.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

document.addEventListener("DOMContentLoaded", () => {
    // Get the login form element by its ID (M.S)
    const loginForm = document.getElementById("loginForm");

    // Add an event listener to the form for the "submit" event (M.S)
    loginForm.addEventListener("submit", async (event) => { 
        // Prevent the default form submission behavior (M.S)
        event.preventDefault();

        // Get the email value entered by the user (M.S)
        const email = document.getElementById("email").value;
        // Get the password value entered by the user (M.S)
        const password = document.getElementById("password").value;

        try {
            // Attempt to sign in the user with the provided email and password (M.S)
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            // Notify the user of successful login (M.S)
            alert("Logged in successfully!");
            // Redirect the user to the order page (M.S)
            window.location.href = "order.html";
        } catch (error) {
            // Notify the user of an error during login (M.S)
            alert("Error logging in: " + error.message); 
            // Log the error details to the console for debugging (M.S)
            console.error("Login error:", error);
        }
    });
});