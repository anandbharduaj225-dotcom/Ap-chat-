// AP Chat starter. Add your Firebase web-app config in firebaseConfig below.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { getFirestore, collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA25iw2_b3DWXx5R9ZUGYeAdjW2XWbwvME",
  authDomain: "ap--chat-room.firebaseapp.com",
  projectId: "ap--chat-room",
  storageBucket: "ap--chat-room.firebasestorage.app",
  messagingSenderId: "424982456530",
  appId: "1:424982456530:web:b1b52ee79b2248edcd250b",
  measurementId: "G-D3G7WRDB95"
};

// Usernames are converted to Firebase Auth email aliases.
// These two accounts should exist in Firebase Authentication:
// anand@apchat.local and bibiji@apchat.local
const allowedUsers = new Set(["anand", "bibiji"]);
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const loginScreen = document.querySelector("#login-screen");
const chatScreen = document.querySelector("#chat-screen");
const loginForm = document.querySelector("#login-form");
const loginError = document.querySelector("#login-error");
const messagesEl = document.querySelector("#messages");
const messageForm = document.querySelector("#message-form");
const messageInput = document.querySelector("#message-input");
const statusEl = document.querySelector("#connection-status");
let stopMessages = null;

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  loginError.textContent = "";
  const username = document.querySelector("#username").value.trim().toLowerCase();
  const password = document.querySelector("#password").value;
  if (!allowedUsers.has(username)) {
    loginError.textContent = "This app is limited to the two approved accounts.";
    return;
  }
  try {
    await signInWithEmailAndPassword(auth, `${username}@apchat.local`, password);
  } catch (error) {
    loginError.textContent = friendlyError(error.code);
  }
});

document.querySelector("#logout").addEventListener("click", async () => {
  if (stopMessages) stopMessages();
  await signOut(auth);
});

messageForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const text = messageInput.value.trim();
  if (!text || !auth.currentUser) return;
  messageInput.value = "";
  try {
    await addDoc(collection(db, "privateChat", "ap", "messages"), {
      text,
      uid: auth.currentUser.uid,
      sender: auth.currentUser.email.startsWith("anand@") ? "Anand" : "Bibi Ji",
      createdAt: serverTimestamp()
    });
  } catch (error) {
    alert("Message send nahi hua. Firebase setup aur Firestore rules check karein.");
    messageInput.value = text;
  }
});

auth.onAuthStateChanged((user) => {
  if (!user) {
    loginScreen.classList.remove("hidden");
    chatScreen.classList.add("hidden");
    statusEl.textContent = "Not connected";
    if (stopMessages) stopMessages();
    return;
  }
  loginScreen.classList.add("hidden");
  chatScreen.classList.remove("hidden");
  document.querySelector("#partner-name").textContent =
    user.email.startsWith("anand@") ? "Bibi Ji" : "Anand";
  statusEl.textContent = "Private chat connected";
  const q = query(collection(db, "privateChat", "ap", "messages"), orderBy("createdAt", "asc"));
  stopMessages = onSnapshot(q, (snapshot) => {
    messagesEl.innerHTML = "";
    if (snapshot.empty) {
      messagesEl.innerHTML = '<div class="empty-state">Your little world starts here. Send a message 💌</div>';
      return;
    }
    snapshot.forEach((doc) => {
      const data = doc.data();
      const bubble = document.createElement("div");
      bubble.className = `bubble ${data.uid === user.uid ? "mine" : "theirs"}`;
      const body = document.createElement("div");
      body.textContent = data.text || "";
      const time = document.createElement("small");
      time.className = "time";
      time.textContent = data.createdAt?.toDate ? data.createdAt.toDate().toLocaleString() : "sending…";
      bubble.append(body, time);
      messagesEl.appendChild(bubble);
    });
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }, (error) => {
    statusEl.textContent = "Chat setup incomplete";
    console.error(error);
  });
});

function friendlyError(code) {
  if (code === "auth/invalid-credential" || code === "auth/wrong-password") return "Username ya password galat hai.";
  if (code === "auth/user-not-found") return "Account abhi Firebase mein create nahi hua hai.";
  if (code === "auth/too-many-requests") return "Bahut attempts hue. Thodi der baad try karein.";
  return "Login nahi hua. Firebase config aur account setup check karein.";
}

if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(console.error);