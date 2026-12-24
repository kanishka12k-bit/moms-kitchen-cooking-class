/* home.js */


/* 1. HERO SLIDER */
(function () {
  const slides = document.querySelectorAll(".hero-bg .slide");
  const texts = document.querySelectorAll(".hero-copy-slide");
  const SLIDE_TIME = 5500;
  let current = 0;

  function nextSlide() {
    slides.forEach(function (s) { s.classList.remove("last-active"); });
    slides[current].classList.remove("active");
    slides[current].classList.add("last-active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
    texts.forEach(function (t, i) { t.classList.toggle("active", i === current % texts.length); });
  }


  const waitReady = setInterval(function () {
    if (document.body.classList.contains("page-ready")) {
      clearInterval(waitReady);
      if (slides.length > 1) setInterval(nextSlide, SLIDE_TIME);
    }
  }, 100);
})();


/* 2. PARTICLES */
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


/* 3. TICKER */
(function () {
  const track = document.querySelector(".ticker-track");
  if (track) track.innerHTML += track.innerHTML;
})();


/* 4. EXPERIENCE SLIDER */
(function () {
  const items = document.querySelectorAll("#expSlider .slider-item");
  const dotsBox = document.getElementById("expDots");
  if (!items.length || !dotsBox) return;
  const tag = document.getElementById("expTag");
  const title = document.getElementById("expTitle");
  let current = 0, timer;

  items.forEach(function (_, i) {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", "Photo " + (i + 1));
    b.addEventListener("click", function () { show(i); restart(); });
    dotsBox.appendChild(b);
  });
  const dots = dotsBox.querySelectorAll("button");

  function show(i) {
    items[current].classList.remove("active");
    dots[current].classList.remove("active");
    current = i;
    items[i].classList.add("active");
    dots[i].classList.add("active");
    tag.textContent = items[i].dataset.tag;
    title.textContent = items[i].dataset.title;
  }
  function restart() { clearInterval(timer); timer = setInterval(function () { show((current + 1) % items.length); }, 4500); }

  show(0);
  restart();
})();
