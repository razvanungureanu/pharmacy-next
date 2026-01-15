import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDL4TQjNOBHxMp2E0Vh8hExtuch1e__K_E",
  authDomain: "pharmacyapp-6e421.firebaseapp.com",
  projectId: "pharmacyapp-6e421",
  storageBucket: "pharmacyapp-6e421.firebasestorage.app",
  messagingSenderId: "310709131698",
  appId: "1:310709131698:web:331825e64a471264f82cab",
  measurementId: "G-WLTB1FHSJT"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
