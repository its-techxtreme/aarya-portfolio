'use strict';



/**
 * add event listener on multiple elements
 */

const addEventOnElements = function (elements, eventType, callback) {
  for (let i = 0, len = elements.length; i < len; i++) {
    elements[i].addEventListener(eventType, callback);
  }
}



/**
 * NAVBAR TOGGLE FOR MOBILE
 */

const navbar = document.querySelector("[data-navbar]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const overlay = document.querySelector("[data-overlay]");

const toggleNavbar = function () {
  navbar.classList.toggle("active");
  overlay.classList.toggle("active");
  document.body.classList.toggle("nav-active");
}

addEventOnElements(navTogglers, "click", toggleNavbar);



/**
 * HEADER
 * active header when window scroll down to 100px
 */

const header = document.querySelector("[data-header]");

window.addEventListener("scroll", function () {
  if (window.scrollY > 100) {
    header.classList.add("active");
  } else {
    header.classList.remove("active");
  }
});



/**
 * SCROLL REVEAL
 */

const revealElements = document.querySelectorAll("[data-reveal]");
const revealDelayElements = document.querySelectorAll("[data-reveal-delay]");

const reveal = function () {
  for (let i = 0, len = revealElements.length; i < len; i++) {
    if (revealElements[i].getBoundingClientRect().top < window.innerHeight / 1.2) {
      revealElements[i].classList.add("revealed");
    }
  }
}

for (let i = 0, len = revealDelayElements.length; i < len; i++) {
  revealDelayElements[i].style.transitionDelay = revealDelayElements[i].dataset.revealDelay;
}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);



/**
 * SOCIAL ICONS NOT AVAILABLE YET
 * unlinked socials show a little popup instead of opening a broken link
 */

const toast = document.getElementById("toast");
let toastTimer = null;

const showToast = function () {
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 3000);
}

const unavailableLinks = document.querySelectorAll("[data-unavailable]");

for (let i = 0, len = unavailableLinks.length; i < len; i++) {
  unavailableLinks[i].addEventListener("click", function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast();
  });
}

/* theme switcher flip with logo toggle */
(function () {
  var btn = document.querySelector("[data-theme-toggle]");
  if (!btn) return;
  var root = document.documentElement;
  var logoDark = document.querySelector(".logo-dark");
  var logoLight = document.querySelector(".logo-light");
  var logoDrawerDark = document.querySelector(".logo-drawer-dark");
  var logoDrawerLight = document.querySelector(".logo-drawer-light");

  function applyTheme(isLight) {
    if (isLight) {
      root.setAttribute("data-theme", "light");
      localStorage.setItem("theme", "light");
      if (logoDark) logoDark.style.display = "none";
      if (logoLight) logoLight.style.display = "block";
      if (logoDrawerDark) logoDrawerDark.style.display = "none";
      if (logoDrawerLight) logoDrawerLight.style.display = "block";
    } else {
      root.removeAttribute("data-theme");
      localStorage.setItem("theme", "dark");
      if (logoDark) logoDark.style.display = "block";
      if (logoLight) logoLight.style.display = "none";
      if (logoDrawerDark) logoDrawerDark.style.display = "block";
      if (logoDrawerLight) logoDrawerLight.style.display = "none";
    }
  }

  btn.addEventListener("click", function () {
    var isCurrentlyLight = root.hasAttribute("data-theme");
    applyTheme(!isCurrentlyLight);
  });

  // Set initial display based on localStorage
  var savedTheme = localStorage.getItem("theme");
  applyTheme(savedTheme === "light");
})();
