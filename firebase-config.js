import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";


 const firebaseConfig = {
    apiKey: "AIzaSyBCV5i4OHM7wQZTR4XQm7JH9Weax4xXhbs",
    authDomain: "learning-1-c0e67.firebaseapp.com",
    projectId: "learning-1-c0e67",
    storageBucket: "learning-1-c0e67.firebasestorage.app",
    messagingSenderId: "933270061051",
    appId: "1:933270061051:web:439d6e8973a04d1b0d155e"
  };
  
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);
  
  export { app, auth, db };