// Include on your public page with: <script type="module" src="prices.js"></script>
// Needs an empty <ul id="price-list"></ul> (or any element) where prices should appear.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, getDocs, orderBy, query, doc, updateDoc, increment }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const db = getFirestore(initializeApp(firebaseConfig));

// 1) Show prices
async function loadPrices() {
  const list = document.getElementById("price-list");
  if (!list) return;
  const snap = await getDocs(query(collection(db, "services"), orderBy("order")));
  list.innerHTML = "";
  snap.forEach(d => {
    const s = d.data();
    const li = document.createElement("li");
    const name = document.createElement("span");
    name.className = "service-name";
    name.textContent = s.name;
    const price = document.createElement("span");
    price.className = "service-price";
    price.textContent = "KES " + Number(s.price).toLocaleString();
    li.append(name, price);
    list.appendChild(li);
  });
}

// 2) Count visit (total on every page load, unique once per browser)
async function countVisit() {
  const ref = doc(db, "stats", "visits");
  const update = { total: increment(1) };
  let isNew = false;
  try { isNew = !localStorage.getItem("visited"); localStorage.setItem("visited", "1"); } catch (e) {}
  if (isNew) update.unique = increment(1);
  try { await updateDoc(ref, update); } catch (e) { console.warn("visit not counted", e); }
}

loadPrices();
countVisit();
