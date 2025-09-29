// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "firebase/app-check";

const firebaseConfig = {
  "projectId": "studio-8672378927-dc3cd",
  "appId": "1:808680577361:web:bce53ec965f91253369b70",
  "apiKey": "AIzaSyCM_YqaKJYAnTfgSusA2YyAyi5oumoMyaQ",
  "authDomain": "studio-8672378927-dc3cd.firebaseapp.com",
  "messagingSenderId": "808680577361"
};

// Initialize Firebase for SSR
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const db = getFirestore(app);
const auth = getAuth(app);

// Initialize Firebase App Check on the client
const initializeAppCheckOnClient = (app: FirebaseApp) => {
  if (typeof window !== 'undefined') {
    // Create a ReCaptchaEnterpriseProvider instance.
    const provider = new ReCaptchaEnterpriseProvider('6Lfa1NcrAAAAAI284-7yFNzClM3EobRN4WM9J093');

    // Pass the provider to initializeAppCheck.
    initializeAppCheck(app, {
      provider: provider,
      isTokenAutoRefreshEnabled: true
    });
  }
};

initializeAppCheckOnClient(app);


export { app, auth, db };
