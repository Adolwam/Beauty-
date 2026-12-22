

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyC6tGPSfLC11gfb3etNJwWjCcHoedP7vYM",
  authDomain: "blissfull-salon.firebaseapp.com",
  projectId: "blissfull-salon",
  storageBucket: "blissfull-salon.firebasestorage.app",
  messagingSenderId: "237961568480",
  appId: "1:237961568480:web:a55fe3db86b554386eb085",
  measurementId: "G-J4Y6JJ3457"
};


const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
