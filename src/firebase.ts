// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBmE1p_qhMVGGr_NDmOVvFY7ipyeNQVOC4",
  authDomain: "management-project-bf767.firebaseapp.com",
  projectId: "management-project-bf767",
  storageBucket: "management-project-bf767.firebasestorage.app",
  messagingSenderId: "200210418664",
  appId: "1:200210418664:web:bb744d15f07f7ddffe725d",
};

// Check if the Firebase configuration is valid
if (firebaseConfig.apiKey === "YOUR_API_KEY") {
  console.error("Firebase configuration is not valid. Please replace the placeholder values in src/firebase.ts with your actual Firebase project configuration.");
}


// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
