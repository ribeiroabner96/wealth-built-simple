/* Wealth Built Simple v2 — small helpers, no tracking, no external calls. */
(function () {
  "use strict";

  /* Mobile nav */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* Email capture.
     IMPORTANT: no email provider is connected yet. Set EMAIL_FORM_ENDPOINT
     to the real form endpoint (e.g. Buttondown / ConvertKit / MailerLite)
     once the account exists, and update the Privacy Policy in the same change.
     Until then the form must NOT pretend a signup happened. */
  var EMAIL_FORM_ENDPOINT = "";

  document.querySelectorAll("form.email-form").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var msg = form.parentElement.querySelector(".email-msg");
      var email = (input.value || "").trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (msg) msg.textContent = "Please enter a valid email address.";
        input.focus();
        return;
      }
      if (!EMAIL_FORM_ENDPOINT) {
        if (msg) {
          msg.textContent =
            "Email signup opens soon — follow us on Pinterest meanwhile so you don't miss the first finds.";
        }
        return;
      }
      var data = new FormData();
      data.append("email", email);
      fetch(EMAIL_FORM_ENDPOINT, { method: "POST", body: data, mode: "no-cors" })
        .then(function () {
          if (msg) msg.textContent = "You're in. Watch your inbox for the next simple find.";
          form.reset();
        })
        .catch(function () {
          if (msg) msg.textContent = "Something went wrong. Please try again in a minute.";
        });
    });
  });

  /* Sticky buy button on product pages (mobile): appears after the main
     buy box scrolls out of view, so the Amazon button is always one tap away. */
  var sticky = document.querySelector(".sticky-cta");
  var buyBox = document.querySelector(".buy-box");
  if (sticky && buyBox && "IntersectionObserver" in window) {
    new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          sticky.classList.toggle("show", !entry.isIntersecting && entry.boundingClientRect.top < 0);
        });
      },
      { threshold: 0 }
    ).observe(buyBox);
  }

  /* Current year in footer */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();

/* v2.1 — eye-catching layer: before/after slider + reveal on scroll.
   Everything degrades gracefully: without JS the page is fully readable,
   the slider rests at its default position, and no content stays hidden. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* Before/after comparison (home hero) */
  var ba = document.getElementById("ba");
  var range = document.getElementById("ba-range");
  if (ba && range) {
    var setPos = function () { ba.style.setProperty("--pos", range.value + "%"); };
    range.addEventListener("input", setPos);
    setPos();
  }

  /* Reveal cards/sections as they enter the viewport */
  var targets = document.querySelectorAll(
    ".section-head, .focus-grid li, .step, .test, .cat-grid li, .guide-card, " +
    ".email-band, .benefit, .buy-box, .versus .v-card, .final-cta, .checklist li, .side-card, .empty-state"
  );
  if ("IntersectionObserver" in window && targets.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry, i) {
          if (entry.isIntersecting) {
            entry.target.style.transitionDelay = Math.min(i * 60, 240) + "ms";
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    targets.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }
})();
