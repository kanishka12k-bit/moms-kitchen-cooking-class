/* loading.js */

(function () {
  var html = document.documentElement;
  html.classList.add("js", "is-loading");

  var MIN_TIME = 900;
  var MAX_TIME = 7000;
  var started = Date.now();

  var pageLoaded = false, fontsLoaded = false;


  function waitFonts() {
    if (!document.fonts || !document.fonts.load) { fontsLoaded = true; return; }
    Promise.all([
      document.fonts.load('600 24px "Cormorant Garamond"'),
      document.fonts.load('italic 600 24px "Cormorant Garamond"'),
      document.fonts.load('400 16px "Raleway"'),
      document.fonts.load('700 16px "Raleway"')
    ]).then(function () { return document.fonts.ready; })
      .then(function () { fontsLoaded = true; })
      .catch(function () { fontsLoaded = true; });
  }
  waitFonts();

  window.addEventListener("load", function () { pageLoaded = true; });


  var pct = 0, barEl, pctEl, wordEl, finished = false;

  function wordFor(p) {
    if (p < 25) return "Washing rice";
    if (p < 55) return "Cooking";
    if (p < 90) return "Steaming";
    return "Ready";
  }

  function render() {
    if (!barEl) return;
    var shown = Math.floor(pct);
    barEl.style.width = shown + "%";
    pctEl.textContent = shown;
    var ld = document.getElementById("mk-loader"); if (ld) ld.style.setProperty("--p", (shown / 100).toFixed(2));
    wordEl.textContent = wordFor(shown);
  }

  function finish() {
    if (finished) return;
    finished = true;
    pct = 100; render();
    var loader = document.getElementById("mk-loader");
    if (loader) loader.classList.add("mk-done");
    setTimeout(function () {
      if (loader) loader.classList.add("mk-hide");
      document.body.classList.add("page-ready");
      setTimeout(function () {
        html.classList.remove("is-loading");
        if (loader) loader.parentNode && loader.parentNode.removeChild(loader);
      }, 850);
    }, 350);
  }

  function tick() {
    var elapsed = Date.now() - started;
    var ready = pageLoaded && fontsLoaded && elapsed >= MIN_TIME;

    if (ready || elapsed >= MAX_TIME) {
      pct += (100 - pct) * 0.25 + 0.6;
      if (pct >= 99.5) { render(); finish(); return; }
    } else {
      pct += (90 - pct) * 0.025;
    }
    render();
    requestAnimationFrame(tick);
  }

  document.addEventListener("DOMContentLoaded", function () {
    barEl = document.getElementById("mkBar");
    pctEl = document.getElementById("mkPct");
    wordEl = document.getElementById("mkWord");
    if (!barEl) { html.classList.remove("is-loading"); document.body.classList.add("page-ready"); return; }
    requestAnimationFrame(tick);
  });
})();
