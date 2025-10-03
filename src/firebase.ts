// src/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCtRklKjxTopnSzDQr9l1HpyVmb-51zTU8",
  authDomain: "riofish-app.firebaseapp.com",
  projectId: "riofish-app",
  storageBucket: "riofish-app.firebasestorage.app",
  messagingSenderId: "803972224599",
  appId: "1:803972224599:web:fe793dcac0190d9fe7f512",
  measurementId: "G-G5F7JBBSCM"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
