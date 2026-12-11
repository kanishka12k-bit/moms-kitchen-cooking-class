/* ==========================================================================
   gallery.js  -  Gallery page (gallery.html) විතරට
   --------------------------------------------------------------------------
   LIGHTBOX - photo එක ක්ලික් කළාම ලොකුවට (← → keys වලිනුත් මාරු කරන්න පුලුවන්)
   ========================================================================== */

const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCaption = document.getElementById("lbCaption");
let currentIndex = 0;

function showPhoto(index) {
  currentIndex = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[currentIndex];
  lbImg.style.backgroundImage = "url('" + item.dataset.full + "')";
  lbCaption.textContent = item.dataset.caption || "";
}

function openLightbox(item) {
  showPhoto(galleryItems.indexOf(item));
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

galleryItems.forEach(function (item) {
  item.addEventListener("click", function () { openLightbox(item); });
});
document.getElementById("lbClose").addEventListener("click", closeLightbox);
document.getElementById("lbPrev").addEventListener("click", function () { showPhoto(currentIndex - 1); });
document.getElementById("lbNext").addEventListener("click", function () { showPhoto(currentIndex + 1); });
lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });

document.addEventListener("keydown", function (e) {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showPhoto(currentIndex - 1);
  if (e.key === "ArrowRight") showPhoto(currentIndex + 1);
});
