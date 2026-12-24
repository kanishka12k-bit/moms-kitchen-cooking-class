/* contact.js */


/* 1. TABS */
const tabWrap = document.getElementById("contactTabs");
const tabButtons = document.querySelectorAll(".contact-tab");
const panelForm = document.getElementById("panelForm");
const panelMap = document.getElementById("panelMap");

function showContactTab(name) {
  tabWrap.dataset.active = name;
  tabButtons.forEach(function (btn) {
    const isActive = btn.dataset.tab === name;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", isActive);
  });

  if (name === "map") {
    panelForm.classList.remove("is-active");
    panelForm.classList.add("is-left");
    panelMap.classList.add("is-active");
  } else {
    panelForm.classList.remove("is-left");
    panelForm.classList.add("is-active");
    panelMap.classList.remove("is-active");
  }
}

tabButtons.forEach(function (btn) {
  btn.addEventListener("click", function () { showContactTab(btn.dataset.tab); });
});


if (location.hash === "#location") showContactTab("map");


/* 2. DATE */
const dateInput = document.getElementById("visitDate");
const today = new Date();
const pad = function (n) { return String(n).padStart(2, "0"); };
dateInput.min = today.getFullYear() + "-" + pad(today.getMonth() + 1) + "-" + pad(today.getDate());


/* 3. FORM → WHATSAPP */
const bookingForm = document.getElementById("bookingForm");


function formatDate(value) {
  const parts = value.split("-");
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}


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


bookingForm.querySelectorAll("input, select, textarea").forEach(function (field) {
  field.addEventListener("input", function () { field.closest(".form-field").classList.remove("has-error"); });
});
