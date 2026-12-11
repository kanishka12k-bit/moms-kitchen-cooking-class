/* ==========================================================================
   home.js  -  Home page (index.html) විතරට
   --------------------------------------------------------------------------
   1. HERO SLIDER     - photos + text එකට මාරු වෙනවා (loading screen එක ගියාම පටන් ගන්නවා)
   2. PARTICLES       - hero එකේ පාවෙන රන්වන් පුළිඟු
   3. TICKER          - දුවන පටිය (items දෙගුණ කරනවා)
   ========================================================================== */


/* ---------- 1. HERO SLIDER ----------
   අලුත් photo එකක් දාන්න: index.html එකේ <img class="slide"> එකක් සහ
   <div class="hero-copy-slide"> එකක් එකතු කරන්න (photos ගණනට text ගණන සමාන වෙන්න ඕන). */
(function () {
  const slides = document.querySelectorAll(".hero-bg .slide");
  const texts = document.querySelectorAll(".hero-copy-slide");
  const SLIDE_TIME = 5500;       // milliseconds
  let current = 0;

  function nextSlide() {
    slides.forEach(function (s) { s.classList.remove("last-active"); });
    slides[current].classList.remove("active");
    slides[current].classList.add("last-active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
    texts.forEach(function (t, i) { t.classList.toggle("active", i === current % texts.length); });
  }

  // loading screen එක අවසන් වෙනකම් බලා ඉන්නවා
  const waitReady = setInterval(function () {
    if (document.body.classList.contains("page-ready")) {
      clearInterval(waitReady);
      if (slides.length > 1) setInterval(nextSlide, SLIDE_TIME);
    }
  }, 100);
})();


/* ---------- 2. PARTICLES (රන්වන් පුළිඟු) ---------- */
(function () {
  const canvas = document.getElementById("particles");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  let w, h, dots = [];

  function resize() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
    const count = w < 768 ? 22 : 45;
    dots = [];
    for (let i = 0; i < count; i++) {
      dots.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2 + 0.6, v: Math.random() * 0.5 + 0.15, a: Math.random() * 0.6 + 0.2 });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    dots.forEach(function (d) {
      d.y -= d.v;
      d.x += Math.sin(d.y / 40) * 0.25;
      if (d.y < -10) { d.y = h + 10; d.x = Math.random() * w; }
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(232, 201, 122, " + d.a + ")";
      ctx.shadowColor = "rgba(232, 201, 122, .9)";
      ctx.shadowBlur = 8;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  draw();
})();


/* ---------- 3. TICKER (දුවන පටිය) ---------- */
(function () {
  const track = document.querySelector(".ticker-track");
  if (track) track.innerHTML += track.innerHTML;   // අඛණ්ඩව දුවන්න items දෙගුණයක් කරනවා
})();
