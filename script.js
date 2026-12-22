
const WEBHOOK_URL = "PASTE_YOUR_WEBHOOK_URL_HERE";

const form = document.querySelector("#booking-form");
const status = document.querySelector("#form-status");
const button = form.querySelector("button[type='submit']");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  
  if (form.website.value) return;

  button.disabled = true;
  button.textContent = "Sending...";
  status.textContent = "";

  const data = new URLSearchParams(new FormData(form));
  data.delete("website");

  try {

    
    await fetch(WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      body: data,
    });

    form.reset();
    status.textContent = "Thanks! Your booking was received. We'll confirm shortly.";
    status.className = "success";
  } catch (error) {
    status.textContent = "Something went wrong. Please try again or message us on WhatsApp.";
    status.className = "error";
  } finally {
    button.disabled = false;
    button.textContent = "Book now";
  }
});

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics"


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

