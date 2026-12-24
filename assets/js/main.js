/* main.js */


/* 1. SITE SETTINGS */
const SITE = {
  whatsappNumber: "94768214363",
  whatsappDisplay: "+94 76 821 4363",
  whatsappGreeting: "Hello Mom's Kitchen Ella! I would like to enquire about a home-cooking experience.",
  instagram: "https://www.instagram.com/ella_sri_lanka_cooking_class/",
  instagramHandle: "@ella_sri_lanka_cooking_class",
  tripadvisor: "https://www.tripadvisor.com/Attraction_Review-g616035-d28986813-Reviews-Ella_Sri_Lanka_Mom_s_kitchen_cooking_class-Ella_Uva_Province.html",
  googleMaps: "https://maps.app.goo.gl/gb6fKRK9XeCBJUU97",
  googleReviews: "https://share.google/6mS0p8p1UmTeInCpi",
  developer: "https://kanishkawebstudio.pages.dev"
};
window.SITE = SITE;


/* 2. LINKS & TEXT */
function buildWhatsAppLink(message) {
  return "https://wa.me/" + SITE.whatsappNumber + "?text=" + encodeURIComponent(message || SITE.whatsappGreeting);
}
window.buildWhatsAppLink = buildWhatsAppLink;

const linkMap = {
  whatsapp: buildWhatsAppLink(),
  instagram: SITE.instagram,
  tripadvisor: SITE.tripadvisor,
  maps: SITE.googleMaps,
  googlereviews: SITE.googleReviews,
  developer: SITE.developer
};
document.querySelectorAll("[data-link]").forEach(function (el) {
  const url = linkMap[el.dataset.link];
  if (!url) return;
  el.setAttribute("href", url);

  el.setAttribute("target", "_blank");
  el.setAttribute("rel", "noopener");
});
document.querySelectorAll("[data-text]").forEach(function (el) {
  if (SITE[el.dataset.text]) el.textContent = SITE[el.dataset.text];
});


/* 3. MOBILE MENU */
const navToggle = document.getElementById("navToggle");
const navClose = document.getElementById("navClose");
const navOverlay = document.getElementById("navOverlay");
const mainNav = document.getElementById("mainNav");

function openMenu()  { document.body.classList.add("nav-open");    navToggle.setAttribute("aria-expanded", "true"); }
function closeMenu() { document.body.classList.remove("nav-open"); navToggle.setAttribute("aria-expanded", "false"); }

if (navToggle) {
  navToggle.addEventListener("click", openMenu);
  navClose.addEventListener("click", closeMenu);
  navOverlay.addEventListener("click", closeMenu);
  mainNav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  window.addEventListener("resize", function () { if (window.innerWidth > 991) closeMenu(); });
}


/* 4. HEADER SCROLL EFFECT */
const siteHeader = document.getElementById("siteHeader");
function onScroll() { siteHeader.classList.toggle("scrolled", window.scrollY > 40); }
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();


/* 5. FADE-UP ANIMATION */
const fadeItems = document.querySelectorAll(".fade-up");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  fadeItems.forEach(function (el) { observer.observe(el); });
} else {
  fadeItems.forEach(function (el) { el.classList.add("visible"); });
}


/* 6. FOOTER YEAR */
document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
