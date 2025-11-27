// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";
import { getFunctions } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-functions.js";

// ✅ Your Firebase configuration (keep this exactly as it is)
const firebaseConfig = {
  apiKey: "AIzaSyActPmpsnj7hLpHimdBzUquMD4ekG-kNTA",
  authDomain: "moodmate-cf450.firebaseapp.com",
  projectId: "moodmate-cf450",
  storageBucket: "moodmate-cf450.appspot.com",
  messagingSenderId: "850404269806",
  appId: "1:850404269806:web:11ab4d09c58ad7cf4b9dff"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Firebase services
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const functions = getFunctions(app); // <-- Added this for Cloud Functions support

// ✅ Export all for use across pages
export { auth, db, storage, functions };
