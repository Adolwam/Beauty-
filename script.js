// script.js
// Sends the booking form to your Make/Zapier webhook without leaving the page.

const WEBHOOK_URL = "PASTE_YOUR_WEBHOOK_URL_HERE";

const form = document.querySelector("#booking-form");
const status = document.querySelector("#form-status");
const button = form.querySelector("button[type='submit']");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  // Spam trap: bots fill the hidden field, real people never see it.
  if (form.website.value) return;

  button.disabled = true;
  button.textContent = "Sending...";
  status.textContent = "";

  const data = new URLSearchParams(new FormData(form));
  data.delete("website");

  try {
    // no-cors lets the request reach the webhook from any domain.
    // The response can't be read, so any completed request counts as sent.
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

