import { auth, db } from '/firebase-config.js';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// Add an event listener to ensure the DOM is fully loaded before executing the script
document.addEventListener("DOMContentLoaded", () => {
    // Get the signup form element by its ID
    const signupForm = document.getElementById("signupForm");

    // Add an event listener to the form for the "submit" event
    signupForm.addEventListener("submit", async (event) => {
        // Prevent the default form submission behavior
        event.preventDefault();

        // Get the values of the username, email, and password fields
        const username = document.getElementById("username").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {
            // Create a new user with the provided email and password
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Save the user's data in the Firestore database
            await setDoc(doc(db, "users", user.uid), {
                username: username,
                email: email,
                createdAt: serverTimestamp()
            });

            // Notify the user of successful signup
            alert("User signed up successfully!");
            // Redirect the user to the login page
            window.location.href = "login.html";
        } catch (error) {
            // Handle errors during the signup process
            alert("Error signing up: " + error.message);
            console.error("Signup error:", error);
        }
    });
});