import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDtpqkwCwx7xz0xqHbH-eHHgRXTDX7AAUk",
  authDomain: "webapp-feaad.firebaseapp.com",
  projectId: "webapp-feaad",
  storageBucket: "webapp-feaad.firebasestorage.app",
  messagingSenderId: "492957088673",
  appId: "1:492957088673:web:a8be4d23f6fdc0f543a9e0"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);