// Firebase config (replace with your own)
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getFirestore, doc, getDoc, updateDoc, increment } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Function to track page views
async function trackPageView() {
    const docRef = doc(db, "stats", "pageViews");
    try {
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            await updateDoc(docRef, { count: increment(1) });
        } else {
            await setDoc(docRef, { count: 1 });
        }
        // Update display
        const updatedDoc = await getDoc(docRef);
        document.getElementById('viewCount').textContent = updatedDoc.data().count;
    } catch (error) {
        console.error("Error tracking view:", error);
    }
}

// Track on page load
window.addEventListener('load', trackPageView);

// Track custom event (e.g., button click)
document.getElementById('trackButton').addEventListener('click', async () => {
    const docRef = doc(db, "stats", "customEvents");
    try {
        await updateDoc(docRef, { count: increment(1) });
        alert("Custom event tracked!");
    } catch (error) {
        console.error("Error tracking event:", error);
    }
});
