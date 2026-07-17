import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB_nlLq1IjMiQd29DbWzdg9hDp6Wgwy6fQ",
  authDomain: "fitlife-4351b.firebaseapp.com",
  projectId: "fitlife-4351b",
  storageBucket: "fitlife-4351b.firebasestorage.app",
  messagingSenderId: "764393035110",
  appId: "1:764393035110:web:100d279aef5d8b536324a7",
  measurementId: "G-4F1K499CG6"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
