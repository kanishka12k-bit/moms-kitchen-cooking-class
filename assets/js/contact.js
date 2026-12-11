/* ==========================================================================
   contact.js  -  Contact page (contact.html) විතරට
   --------------------------------------------------------------------------
   1. TABS        - "Booking Form" ↔ "Location" (form එක වමට ගිහින් map එක එනවා)
   2. DATE        - අද ඉස්සර දින තෝරන්න බැරි වෙන්න
   3. FORM → WHATSAPP - form එක පුරවලා button එක එබුවම WhatsApp message එකක් විදිහට යනවා
   ========================================================================== */


/* ---------- 1. TABS (form ↔ map slide) ---------- */
const tabWrap = document.getElementById("contactTabs");
const tabButtons = document.querySelectorAll(".contact-tab");
const panelForm = document.getElementById("panelForm");
const panelMap = document.getElementById("panelMap");

function showContactTab(name) {
  tabWrap.dataset.active = name;                       // රන්වන් slider එක ලිස්සනවා (CSS)
  tabButtons.forEach(function (btn) {
    const isActive = btn.dataset.tab === name;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", isActive);
  });

  if (name === "map") {
    panelForm.classList.remove("is-active");
    panelForm.classList.add("is-left");                // form එක වමට යනවා
    panelMap.classList.add("is-active");               // map එක දකුණෙන් එනවා
  } else {
    panelForm.classList.remove("is-left");
    panelForm.classList.add("is-active");
    panelMap.classList.remove("is-active");
  }
}

tabButtons.forEach(function (btn) {
  btn.addEventListener("click", function () { showContactTab(btn.dataset.tab); });
});

// contact.html#location කියලා link එකක් ආවොත් කෙලින්ම map එක පෙන්නනවා
if (location.hash === "#location") showContactTab("map");


/* ---------- 2. DATE (අද දවසට කලින් නැහැ) ---------- */
const dateInput = document.getElementById("visitDate");
const today = new Date();
const pad = function (n) { return String(n).padStart(2, "0"); };
dateInput.min = today.getFullYear() + "-" + pad(today.getMonth() + 1) + "-" + pad(today.getDate());


/* ---------- 3. FORM → WHATSAPP ---------- */
const bookingForm = document.getElementById("bookingForm");

// "2026-12-12" → "12 December 2026"
function formatDate(value) {
  const parts = value.split("-");
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

// අවශ්‍ය (required) fields හිස්ද බලනවා
function validateForm() {
  let valid = true;
  bookingForm.querySelectorAll("[required]").forEach(function (field) {
    const empty = !field.value.trim();
    field.closest(".form-field").classList.toggle("has-error", empty);
    if (empty) valid = false;
  });
  return valid;
}

bookingForm.addEventListener("submit", function (e) {
  e.preventDefault();
  if (!validateForm()) return;

  const data = new FormData(bookingForm);
  const lines = [
    SITE.whatsappGreeting,
    "",
    "Name: " + data.get("name").trim(),
    "Country: " + (data.get("country").trim() || "-"),
    "Guests: " + data.get("guests"),
    "Date: " + formatDate(data.get("date")),
    "Preferred time: " + data.get("time"),
    "Dietary requirements: " + data.get("diet"),
    "Message: " + (data.get("message").trim() || "-")
  ];

  window.open(buildWhatsAppLink(lines.join("\n")), "_blank", "noopener");
});

// type කරද්දි error එක අයින් වෙනවා
bookingForm.querySelectorAll("input, select, textarea").forEach(function (field) {
  field.addEventListener("input", function () { field.closest(".form-field").classList.remove("has-error"); });
});
