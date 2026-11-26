/* Moment Maker Studios — script.js */
(function () {
  "use strict";

  /* ===== CONFIG: fill these in when you have the real values ===== */
  const CONFIG = window.MMS_CONFIG || { bookingUrl: "", blogUrl: "", social: {} };

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const toast = $(".toast");
  let toastTimer;
  function notify(msg) {
    toast.textContent = msg; toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toast.hidden = true), 3200);
  }

  /* ===== Missing-image placeholders ===== */
  $$(".media > img").forEach((img) => {
    const mark = () => img.parentElement.classList.add("is-missing");
    if (img.complete && img.naturalWidth === 0) mark();
    img.addEventListener("error", mark);
  });

  /* ===== Mobile nav ===== */
  const toggle = $(".nav-toggle");
  const nav = $("#primary-nav");
  function setNav(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  }
  toggle.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setNav(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { setNav(false); closeLightbox(); } });
  window.matchMedia("(min-width: 768px)").addEventListener("change", () => setNav(false));

  /* ===== Active nav link on scroll ===== */
  const navLinks = $$(".primary-nav a");
  const targets = { "#top": $("#top"), "#gallery": $("#gallery"), "#contact": $("#contact") };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const id = "#" + (en.target.id || "top");
        navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
      });
    }, { rootMargin: "-40% 0px -50% 0px" });
    Object.values(targets).forEach((t) => t && io.observe(t));
    const hero = $(".hero");
    // hero maps to Home
    const homeLink = navLinks.find((a) => a.getAttribute("href") === "#top");
    new IntersectionObserver((e) => { if (e[0].isIntersecting) { navLinks.forEach((a) => a.classList.toggle("is-active", a === homeLink)); } }, { threshold: .4 }).observe(hero);
  }

  /* ===== Placeholder links (blog, socials) ===== */
  $$("[data-placeholder]").forEach((a) => {
    const name = a.dataset.placeholder;
    const url = name === "blog" ? CONFIG.blogUrl : CONFIG.social[name];
    if (url) { a.href = url; if (name !== "blog") { a.target = "_blank"; a.rel = "noopener"; } return; }
    a.addEventListener("click", (e) => {
      e.preventDefault();
      notify(name === "blog" ? "The blog isn't live yet." : name + " link coming soon.");
    });
  });

  /* ===== Testimonial carousel ===== */
  const viewport = $(".testi-viewport");
  const prev = $(".arrow--prev"), next = $(".arrow--next");
  function step() {
    const card = $(".testi-card", viewport);
    return card ? card.getBoundingClientRect().width + 8 : viewport.clientWidth;
  }
  function updateArrows() {
    prev.disabled = viewport.scrollLeft <= 2;
    next.disabled = viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 2;
  }
  [prev, next].forEach((b) => b.addEventListener("click", () => {
    viewport.scrollBy({ left: step() * Number(b.dataset.dir), behavior: "smooth" });
  }));
  viewport.addEventListener("scroll", () => requestAnimationFrame(updateArrows), { passive: true });
  viewport.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); next.click(); }
    if (e.key === "ArrowLeft") { e.preventDefault(); prev.click(); }
  });
  window.addEventListener("resize", updateArrows);
  updateArrows();

  /* ===== Gallery lightbox ===== */
  const lb = $(".lightbox"), lbImg = $("img", lb), lbCap = $("figcaption", lb);
  let lastFocus = null;
  function openLightbox(btn) {
    const img = $("img", btn);
    if (btn.classList.contains("is-missing")) { notify("Add the photo to assets/images/ to enable the viewer."); return; }
    lastFocus = btn;
    lbImg.src = img.currentSrc || img.src; lbImg.alt = img.alt; lbCap.textContent = img.alt;
    lb.hidden = false; document.body.style.overflow = "hidden";
    $(".lb-close", lb).focus();
  }
  function closeLightbox() {
    if (lb.hidden) return;
    lb.hidden = true; document.body.style.overflow = ""; lbImg.src = "";
    if (lastFocus) lastFocus.focus();
  }
  $$("[data-lightbox]").forEach((b) => b.addEventListener("click", () => openLightbox(b)));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.closest(".lb-close")) closeLightbox(); });
})();
