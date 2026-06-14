

import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "interviewq-70bbc.firebaseapp.com",
  projectId: "interviewq-70bbc",
  storageBucket: "interviewq-70bbc.firebasestorage.app",
  messagingSenderId: "294480836404",
  appId: "1:294480836404:web:fc212d9c46497cb0145761",
  measurementId: "G-SB97TCD9YM"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();