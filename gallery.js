/* Moment Maker Studios — gallery.js (gallery.html only) */
(function () {
  "use strict";

  const CONFIG = window.MMS_CONFIG || { bookingUrl: "", blogUrl: "", social: {} };
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ===== Toast ===== */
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
  const toggle = $(".nav-toggle"), nav = $("#primary-nav");
  function setNav(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  }
  toggle.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setNav(false); });
  window.matchMedia("(min-width: 768px)").addEventListener("change", () => setNav(false));

  /* ===== Placeholder links (blog, socials) ===== */
  $$("[data-placeholder]").forEach((a) => {
    const name = a.dataset.placeholder;
    const url = name === "blog" ? CONFIG.blogUrl : (CONFIG.social || {})[name];
    if (url) { a.href = url; if (name !== "blog") { a.target = "_blank"; a.rel = "noopener"; } return; }
    a.addEventListener("click", (e) => {
      e.preventDefault();
      notify(name === "blog" ? "The blog isn't live yet." : name + " link coming soon.");
    });
  });

  /* ===== Filters (supports gallery.html#weddings deep links) ===== */
  const chips = $$(".chip");
  const items = $$(".g-item");
  const emptyEl = $("#g-empty");
  const valid = new Set(chips.map((c) => c.dataset.filter));

  function applyFilter(cat, updateUrl) {
    if (!valid.has(cat)) cat = "all";
    let n = 0;
    items.forEach((it) => {
      const show = cat === "all" || it.dataset.cat === cat;
      it.hidden = !show;
      if (show) n++;
    });
    chips.forEach((c) => {
      const on = c.dataset.filter === cat;
      c.classList.toggle("is-active", on);
      c.setAttribute("aria-pressed", String(on));
    });
    emptyEl.hidden = n !== 0;
    if (updateUrl && history.replaceState) {
      history.replaceState(null, "", cat === "all" ? location.pathname : "#" + cat);
    }
  }
  chips.forEach((c) => c.addEventListener("click", () => applyFilter(c.dataset.filter, true)));
  window.addEventListener("hashchange", () => applyFilter(location.hash.slice(1), false));
  applyFilter(location.hash.slice(1), false);

  /* ===== Lightbox with prev / next ===== */
  const lb = $(".lightbox");
  const lbImg = $("img", lb), lbMissing = $(".lb-missing", lb), lbCap = $("figcaption", lb), lbCount = $(".lb-counter", lb);
  let visible = [], index = 0, lastFocus = null, touchX = null;

  function show(i) {
    index = (i + visible.length) % visible.length;
    const item = visible[index];
    const img = $("img", item);
    const missing = item.classList.contains("is-missing");
    lbImg.hidden = missing; lbMissing.hidden = !missing;
    if (missing) {
      lbImg.removeAttribute("src");
      lbMissing.textContent = "PLACEHOLDER\n" + item.dataset.asset;
    } else {
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
    }
    lbImg.style.filter = item.classList.contains("bw") ? "grayscale(1)" : "";
    lbCap.textContent = img.alt;
    lbCount.textContent = (index + 1) + " / " + visible.length;
  }
  function openLightbox(item) {
    visible = items.filter((it) => !it.hidden);
    lastFocus = item;
    lb.hidden = false; document.body.style.overflow = "hidden";
    show(visible.indexOf(item));
    $(".lb-close", lb).focus();
  }
  function closeLightbox() {
    if (lb.hidden) return;
    lb.hidden = true; document.body.style.overflow = ""; lbImg.removeAttribute("src");
    if (lastFocus) lastFocus.focus();
  }
  items.forEach((it) => it.addEventListener("click", () => openLightbox(it)));
  $(".lb-prev", lb).addEventListener("click", () => show(index - 1));
  $(".lb-next", lb).addEventListener("click", () => show(index + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.closest(".lb-close")) closeLightbox(); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { setNav(false); closeLightbox(); return; }
    if (lb.hidden) return;
    if (e.key === "ArrowRight") show(index + 1);
    else if (e.key === "ArrowLeft") show(index - 1);
    else if (e.key === "Tab") {                       // keep focus inside the dialog
      const f = $$("button", lb);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // swipe on touch screens
  lb.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });
})();
