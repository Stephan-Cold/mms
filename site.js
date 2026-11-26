/* Moment Maker Studios — site.js
   Shared behaviour for the blog pages:
   missing-image placeholders, mobile nav, booking + social links, toast. */
(function () {
  "use strict";

  const CONFIG = window.MMS_CONFIG || { bookingUrl: "", social: {} };
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ===== Toast ===== */
  const toast = $(".toast");
  let toastTimer;
  window.mmsNotify = function (msg) {
    if (!toast) return;
    toast.textContent = msg; toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toast.hidden = true), 3200);
  };

  /* ===== Missing-image placeholders ===== */
  $$(".media > img").forEach((img) => {
    const mark = () => img.parentElement.classList.add("is-missing");
    if (img.complete && img.naturalWidth === 0) mark();
    img.addEventListener("error", mark);
  });

  /* ===== Mobile nav ===== */
  const toggle = $(".nav-toggle"), nav = $("#primary-nav");
  function setNav(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  }
  toggle.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setNav(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setNav(false); });
  window.matchMedia("(min-width: 768px)").addEventListener("change", () => setNav(false));

  /* ===== Social links not yet configured ===== */
  $$("[data-placeholder]").forEach((a) => {
    const name = a.dataset.placeholder;
    const url = (CONFIG.social || {})[name];
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; return; }
    a.addEventListener("click", (e) => { e.preventDefault(); window.mmsNotify(name + " link coming soon."); });
  });
})();
