// Firebase v10 setup
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDa3FMXjHEWJX2NRwPw0PwKMPqfONJDdbg",
  authDomain: "healthcare-booking-project.firebaseapp.com",
  projectId: "healthcare-booking-project",
  storageBucket: "healthcare-booking-project.appspot.com",
  messagingSenderId: "372044936329",
  appId: "1:372044936329:web:829bb629bf94aa61034258",
  measurementId: "G-JY0VY204HZ"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
