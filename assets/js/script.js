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

const showToast = function (message) {
  if (message) { toast.textContent = message; }
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 4500);
}

const unavailableLinks = document.querySelectorAll("[data-unavailable]");

for (let i = 0, len = unavailableLinks.length; i < len; i++) {
  unavailableLinks[i].addEventListener("click", function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast("Hey, sorry btw we are not available on that platform yet!");
  });
}



/**
 * CONTACT FORM
 * Sends the message to aaryatech11@gmail.com via Web3Forms (AJAX),
 * then confirms with a toast. On failure the error is written inline and
 * the toast asks the visitor to email directly.
 */

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  const formStatus = contactForm.querySelector(".form-status");
  const formBtn = contactForm.querySelector("button[type='submit']");
  const defaultBtnText = formBtn.textContent;
  const FORM_ENDPOINT = "https://api.web3forms.com/submit";
  const DIRECT_EMAIL = "aaryatech11@gmail.com";

  const setStatus = function (type, text) {
    formStatus.className = "form-status" + (type ? " " + type : "");
    formStatus.innerHTML = text;
    formStatus.style.display = text ? "block" : "none";
  };

  // escape untrusted text before inserting it as HTML
  const escapeHtml = function (str) {
    const div = document.createElement("div");
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  };

  contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    // honeypot: silently drop bot submissions
    const honey = contactForm.querySelector("[name='botcheck']");
    if (honey && honey.checked) {
      setStatus("success", "Your Response has been Submitted, We will contact you shortly.");
      showToast("Your Response has been Submitted, We will contact you shortly");
      contactForm.reset();
      return;
    }

    const data = Object.fromEntries(new FormData(contactForm).entries());
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);

    formBtn.disabled = true;
    formBtn.textContent = "Sending...";
    setStatus("", "");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(data),
        signal: controller.signal
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || result.success !== true) {
        throw new Error(result.message || "Request failed (" + response.status + ")");
      }

      contactForm.reset();
      setStatus("success", "Your Response has been Submitted, We will contact you shortly.");
      showToast("Your Response has been Submitted, We will contact you shortly");

    } catch (error) {
      const reason = (error.name === "AbortError"
        ? "The request timed out"
        : (error.message || "Unknown error")).replace(/[.]+$/, "");

      setStatus(
        "error",
        "Error: " + escapeHtml(reason) +
        ". Please try directly emailing <a href=\"mailto:" + DIRECT_EMAIL + "\">" + DIRECT_EMAIL + "</a>."
      );
      showToast("Something went wrong. Please try directly emailing " + DIRECT_EMAIL);

    } finally {
      clearTimeout(timeout);
      formBtn.disabled = false;
      formBtn.textContent = defaultBtnText;
    }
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
