// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  "projectId": "studio-8672378927-dc3cd",
  "appId": "1:808680577361:web:bce53ec965f91253369b70",
  "apiKey": "AIzaSyCM_YqaKJYAnTfgSusA2YyAyi5oumoMyaQ",
  "authDomain": "studio-8672378927-dc3cd.firebaseapp.com",
  "messagingSenderId": "808680577361"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
