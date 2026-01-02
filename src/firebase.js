// src/config/firebase.js (CORRECTED)

// 💡 1. Import initializeApp and getAnalytics
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// 💡 2. IMPORT getFirestore from the firestore SDK
import { getFirestore } from "firebase/firestore"; // <-- ADD THIS LINE

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCMMwXomXQkIA4BPzjpaShqfuffklxpqjk",
  authDomain: "reactjs-fcba5.firebaseapp.com",
  projectId: "reactjs-fcba5",
  storageBucket: "reactjs-fcba5.firebasestorage.app",
  messagingSenderId: "258318178234",
  appId: "1:258318178234:web:1bafdba8c345690bf7af83",
  measurementId: "G-BCTT078ZW2"
};

// Initialize Firebase App
export const app = initializeApp(firebaseConfig); // 💡 Export 'app' too (good practice)

// Initialize Firestore (Database)
export const db = getFirestore(app); // ✅ Now getFirestore is defined

// Initialize Analytics
const analytics = getAnalytics(app);