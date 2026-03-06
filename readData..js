import { db } from "./firebase-config.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

document.addEventListener("DOMContentLoaded", async () => {
    const ordersCollection = collection(db, "orders");

    try {
        const querySnapshot = await getDocs(ordersCollection);
        const orders = [];

        // Loop through each document in the query snapshot and add it to the orders array
        querySnapshot.forEach((doc) => {
            orders.push({
            id: doc.id,
            ...doc.data(),
            });
        }); // MS

        const list = document.getElementById("orderList");
        orders.forEach((order) => {
            const li = document.createElement("li");
            li.textContent = `${order.name} ordered ${order.item} (Quantity: ${order.quantity})`;
            list.appendChild(li);
        });
    } catch (error) {
        console.error("Error reading data from Firestore:", error);
        alert("Failed to load orders. Please try again later.");
    }
});