"use strict";

let authMode = "login";

function showAuth(type) {
  const auth = document.getElementById("auth");
  const title = document.getElementById("authTitle");
  const name = document.getElementById("name");
  const message = document.getElementById("message");

  authMode = type;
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

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  message.textContent = "";

  if (!email || !password) {
    message.textContent = "ইমেইল ও পাসওয়ার্ড লিখুন।";
    return;
  }

  if (authMode === "register") {
    if (!name) {
      message.textContent = "আপনার নাম লিখুন।";
      return;
    }

    if (password.length < 8) {
      message.textContent = "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।";
      return;
    }

    message.textContent =
      "আপনার তথ্য যাচাই করা হয়েছে। অ্যাকাউন্ট চালু করতে নিরাপদ সার্ভার সংযোগ প্রয়োজন।";
  } else {
    message.textContent =
      "লগইন করার জন্য অ্যাকাউন্ট সার্ভার সংযোগ প্রয়োজন।";
  }
});

document.getElementById("menuBtn").addEventListener("click", function () {
  document.querySelector(".features").scrollIntoView({
    behavior: "smooth"
  });
});

window.addEventListener("online", function () {
  console.log("Internet connection restored.");
});

window.addEventListener("offline", function () {
  console.log("Offline mode enabled.");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("./service-worker.js")
      .then(function () {
        console.log("Offline support activated.");
      })
      .catch(function (error) {
        console.error("Service Worker error:", error);
      });
  });
}
