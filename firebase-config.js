
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC6tGPSfLC11gfb3etNJwWjCcHoedP7vYM",
  authDomain: "blissfull-salon.firebaseapp.com",
  projectId: "blissfull-salon",
  storageBucket: "blissfull-salon.firebasestorage.app",
  messagingSenderId: "237961568480",
  appId: "1:237961568480:web:a55fe3db86b554386eb085",
  measurementId: "G-J4Y6JJ3457"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
