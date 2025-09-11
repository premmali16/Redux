// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBl1NRNNQxaOmDLHIIOFONA-7dYJIgJIoI",
  authDomain: "react-projects-52278.firebaseapp.com",
  projectId: "react-projects-52278",
  storageBucket: "react-projects-52278.firebasestorage.app",
  messagingSenderId: "540633223296",
  appId: "1:540633223296:web:061765bc6b3ebc84ef5665",
  measurementId: "G-XB4MG852TR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
const db = getDatabase(app);

export default db;