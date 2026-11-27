/* ===== BUSINESS SETTINGS: edit here for a new client ===== */
const CONFIG = {
  whatsapp: "9613865618", // international format, no + or spaces
  defaultMessage: "Hello, I am interested in your automotive detailing services and would like to request a quotation.",
  serviceMessage: (s) => `Hello, I am interested in your ${s} service and would like to request a quotation.`
};
/* ========================================================= */

(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // WhatsApp links: data-wa (generic) or data-wa="Service name"
  $$("[data-wa]").forEach((a) => {
    const svc = a.dataset.wa;
    const msg = svc ? CONFIG.serviceMessage(svc) : CONFIG.defaultMessage;
    a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  });

  $("#yr").textContent = new Date().getFullYear();

  // Mobile menu
  const burger = $(".burger"), menu = $("#menu");
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Before/after slider
  const ba = $(".ba"), range = $("input", ba);
  range.addEventListener("input", () => ba.style.setProperty("--p", range.value + "%"));

  // Lightbox
  const lb = $("#lb"), lbImg = $("img", lb);
  $$(".gal button").forEach((b) => b.addEventListener("click", () => {
    lbImg.src = b.dataset.full; lbImg.alt = $("img", b).alt; lb.showModal();
  }));
  lb.addEventListener("click", (e) => { if (e.target !== lbImg) lb.close(); });

  // Back to top
  const top = $(".totop");
  addEventListener("scroll", () => top.classList.toggle("on", scrollY > 800), { passive: true });

  // Scroll reveal
  const items = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else items.forEach((el) => el.classList.add("in"));
})();
