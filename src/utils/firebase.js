import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyBdLdh3RVTRwT_nQtlhSm8Yi_CzXbBOh1E",
  authDomain: "gamesource-4158c.firebaseapp.com",
  projectId: "gamesource-4158c",
  storageBucket: "gamesource-4158c.firebasestorage.app",
  messagingSenderId: "848313433290",
  appId: "1:848313433290:web:3584c6337e4d4688c00833",
  measurementId: "G-THZVMBPFY7"
};

initializeApp(firebaseConfig);

const DB = getFirestore();
const AUTH = getAuth();

export { DB, AUTH }