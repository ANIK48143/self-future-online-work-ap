"use strict";

function showAuth(type) {
  const auth = document.getElementById("auth");
  const title = document.getElementById("authTitle");
  const name = document.getElementById("name");
  const message = document.getElementById("message");

  auth.classList.remove("hidden");
  message.textContent = "";

  if (type === "register") {
    title.textContent = "নতুন অ্যাকাউন্ট তৈরি";
    name.style.display = "block";
    name.required = true;
  } else {
    title.textContent = "লগইন";
    name.style.display = "none";
    name.required = false;
  }

  auth.scrollIntoView({ behavior: "smooth" });
}

document.getElementById("authForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  if (!email || !password) {
    message.textContent = "ইমেইল ও পাসওয়ার্ড দিন।";
    return;
  }

  message.textContent =
    "ফর্ম প্রস্তুত হয়েছে। আসল অ্যাকাউন্ট তৈরি করতে সার্ভার সংযোগ প্রয়োজন।";
});

document.getElementById("menuBtn").addEventListener("click", function () {
  document.querySelector(".features").scrollIntoView({
    behavior: "smooth"
  });
});

window.addEventListener("online", function () {
  console.log("Internet connected");
});

window.addEventListener("offline", function () {
  console.log("Offline mode");
});
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("./service-worker.js")
      .then(function () {
        console.log("Offline support activated");
      })
      .catch(function (error) {
        console.error("Service Worker error:", error);
      });
  });
}
