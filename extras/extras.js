/* Adds two sections to the compiled site after React hydration:
   - "Why Creators Trust Me" (typical designers vs. working with me, after #about)
   - "Before / After" comparison sliders (right before #testimonials)
   Texts follow the site's EN/PT toggle (html[lang]).

   To use a real "before" image for a pair, put its path in `before`.
   While `before` is empty, the final thumbnail is shown with a "raw" filter
   as a visual placeholder. */
(function () {
  "use strict";

  var PAIRS = [
    { before: "/work/ba/gta-before.webp", after: "/work/ba/gta-after.webp" },
    { before: "/work/ba/auto-before.webp", after: "/work/ba/auto-after.webp" }
  ];

  var T = {
    en: {
      trustChip: "Why Creators Trust Me",
      trustT1: "Why creators", trustT2: "trust me",
      trustLede: "You create the content, I make sure people click on it, with thumbnails designed to raise your CTR.",
      colA: "Typical designers", colB: "Working with me",
      a1: "Generic, template-looking designs", a2: "No strategy behind the concept", a3: "Slow or unpredictable deliveries",
      a4: "A different style on every video", a5: "Thumbnails that get lost in the feed",
      b1: "Concepts built on your audience and title", b2: "Composition and contrast that grab attention", b3: "Above-average delivery times",
      b4: "A visual identity that stays consistent", b5: "Thumbnails made to stand out in any niche",
      baChip: "Before & After",
      baT1: "Before &", baT2: "after",
      baLede: "Drag the slider to compare. Same video, a thumbnail that earns the click.",
      before: "Before", after: "After",
      sliderLabel: "Before and after comparison"
    },
    pt: {
      trustChip: "Por que criadores confiam em mim",
      trustT1: "Por que criadores", trustT2: "confiam em mim",
      trustLede: "Você cria o conteúdo, eu garanto que as pessoas cliquem nele, com thumbnails pensadas para aumentar seu CTR.",
      colA: "Designers comuns", colB: "Trabalhando comigo",
      a1: "Designs genéricos, com cara de template", a2: "Nenhuma estratégia por trás do conceito", a3: "Entregas lentas ou imprevisíveis",
      a4: "Um estilo diferente em cada vídeo", a5: "Thumbnails que se perdem no feed",
      b1: "Conceitos baseados no seu público e no título", b2: "Composição e contraste que prendem o olhar", b3: "Prazos de entrega acima da média",
      b4: "Uma identidade visual sempre consistente", b5: "Thumbnails feitas para se destacar em qualquer nicho",
      baChip: "Antes & Depois",
      baT1: "Antes &", baT2: "depois",
      baLede: "Arraste o controle para comparar. Mesmo vídeo, uma thumbnail que conquista o clique.",
      before: "Antes", after: "Depois",
      sliderLabel: "Comparação antes e depois"
    }
  };

  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 12.5 4 4 8-9"/></svg>';
  var CROSS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>';

  function lang() {
    return (document.documentElement.lang || "en").toLowerCase().indexOf("pt") === 0 ? "pt" : "en";
  }
  function t(k) { return '<span data-i18n="' + k + '">' + T[lang()][k] + "</span>"; }

  function meta(label) {
    return '<div class="section-meta" aria-hidden="true"><span><b>(✦)</b></span><span>[' + label + ']</span><span>© 2026</span></div>';
  }

  function list(prefix, icon) {
    var h = "";
    for (var i = 1; i <= 5; i++) h += '<li><span class="x-ic">' + icon + "</span>" + t(prefix + i) + "</li>";
    return h;
  }

  function trustHTML() {
    return '' +
      '<div class="fx-glow" aria-hidden="true" style="--x:85%;--y:30%;--s:820px;--c:rgba(61, 123, 255, 0.12)"></div>' +
      '<div class="wrap">' + meta("Trust") +
      '<header class="x-head">' +
        '<span class="chip" data-x><span class="chip-dot"></span>' + t("trustChip") + '</span>' +
        '<h2 class="display h2" data-x style="--d:1"><span class="chrome">' + t("trustT1") + '</span> <span class="accent">' + t("trustT2") + '</span></h2>' +
        '<p class="lede" data-x style="--d:2">' + t("trustLede") + '</p>' +
      '</header>' +
      '<div class="x-vs">' +
        '<article class="card x-col x-col-a" data-x><h3>' + t("colA") + '</h3><ul>' + list("a", CROSS) + '</ul></article>' +
        '<article class="card x-col x-col-b" data-x style="--d:1"><h3><img src="/about/avatar.webp" width="28" height="28" alt="">' + t("colB") + '</h3><ul>' + list("b", CHECK) + '</ul></article>' +
      '</div></div>';
  }

  function beforeSrc(p) { return p.before || p.after; }

  function compareHTML(p) {
    return '<div class="x-compare" data-x style="--d:2">' +
        '<img class="x-after" src="' + p.after + '" alt="" loading="lazy" decoding="async">' +
        '<img class="x-before' + (p.before ? "" : " x-raw") + '" src="' + beforeSrc(p) + '" alt="" loading="lazy" decoding="async">' +
        '<span class="x-label l">' + t("before") + '</span><span class="x-label r">' + t("after") + '</span>' +
        '<div class="x-handle" aria-hidden="true"><span class="x-knob"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6-6 6 6 6M15 6l6 6-6 6"/></svg></span></div>' +
        '<input class="x-range" type="range" min="0" max="100" value="50" aria-label="' + T[lang()].sliderLabel + '">' +
      '</div>';
  }

  function baHTML() {
    return '' +
      '<div class="fx-glow" aria-hidden="true" style="--x:50%;--y:60%;--s:900px;--c:rgba(61, 123, 255, 0.14)"></div>' +
      '<div class="wrap">' + meta("Before / After") +
      '<header class="x-head">' +
        '<span class="chip" data-x><span class="chip-dot"></span>' + t("baChip") + '</span>' +
        '<h2 class="display h2" data-x style="--d:1"><span class="chrome">' + t("baT1") + '</span> <span class="accent">' + t("baT2") + '</span></h2>' +
        '<p class="lede" data-x style="--d:2">' + t("baLede") + '</p>' +
      '</header>' +
      '<div class="x-pairs">' + PAIRS.map(compareHTML).join("") + '</div>' +
      '</div>';
  }

  function setupCompare(box) {
    var range = box.querySelector(".x-range");
    function set(v) { v = Math.max(0, Math.min(100, v)); box.style.setProperty("--pos", v + "%"); range.value = v; }
    range.addEventListener("input", function () { set(+range.value); });
    var dragging = false;
    function fromEvent(e) { var r = box.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100); }
    box.addEventListener("pointerdown", function (e) { dragging = true; box.setPointerCapture && box.setPointerCapture(e.pointerId); fromEvent(e); });
    box.addEventListener("pointermove", function (e) { if (dragging) fromEvent(e); });
    ["pointerup", "pointercancel"].forEach(function (n) { box.addEventListener(n, function () { dragging = false; }); });

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        io.disconnect();
        var start = null;
        function step(ts) {
          if (dragging) return;
          if (!start) start = ts;
          var k = Math.min(1, (ts - start) / 650);
          set(50 + Math.sin(k * Math.PI) * 10 * (1 - k));
          if (k < 1) requestAnimationFrame(step);
        }
        setTimeout(function () { requestAnimationFrame(step); }, 200);
      }, { threshold: 0.5 });
      io.observe(box);
    }
  }
  function reveal(scope) {
    var els = scope.querySelectorAll("[data-x]");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("x-in"); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("x-in"); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  function translate() {
    var d = T[lang()];
    document.querySelectorAll(".x-section [data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (d[k] && el.textContent !== d[k]) el.textContent = d[k];
    });
    document.querySelectorAll(".x-range").forEach(function (r) { r.setAttribute("aria-label", d.sliderLabel); });
  }

  function mount() {
    if (document.getElementById("trust")) return;
    var work = document.getElementById("work");
    var about = document.getElementById("about");
    if (!work || !about) return;

    var ba = document.createElement("section");
    ba.id = "before-after"; ba.className = "section x-section";
    ba.innerHTML = baHTML();

    var trust = document.createElement("section");
    trust.id = "trust"; trust.className = "section x-section";
    trust.innerHTML = trustHTML();
    about.parentNode.insertBefore(trust, about.nextSibling);
    var testimonials = document.getElementById("testimonials");
    if (testimonials) testimonials.parentNode.insertBefore(ba, testimonials);
    else trust.parentNode.insertBefore(ba, trust.nextSibling);

    ba.querySelectorAll(".x-compare").forEach(setupCompare);
    reveal(ba); reveal(trust);
    new MutationObserver(translate).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }

  // Blue buttons: the label is split into characters that roll up one after another on
  // hover. The original text node stays in the button (React keeps updating it) but is
  // visually hidden; the characters are rebuilt whenever its text changes.
  function buildChars(wrap, text) {
    var html = "";
    for (var i = 0; i < text.length; i++) {
      var c = text[i].replace(/&/g, "&amp;").replace(/</g, "&lt;");
      html += '<span class="x-ch" aria-hidden="true" style="--i:' + i + '"><span>' + c + "</span><span>" + c + "</span></span>";
    }
    wrap.querySelectorAll(".x-ch").forEach(function (n) { n.remove(); });
    wrap.insertAdjacentHTML("beforeend", html);
    wrap.setAttribute("data-text", text);
  }
  function rollButtons() {
    document.querySelectorAll(".btn-primary").forEach(function (btn) {
      btn.childNodes.forEach(function (n) {
        if (n.nodeType !== 3 || !n.nodeValue.trim()) return;
        var wrap = document.createElement("span"); wrap.className = "x-roll";
        var orig = document.createElement("span"); orig.className = "x-orig";
        btn.insertBefore(wrap, n); orig.appendChild(n); wrap.appendChild(orig);
      });
    });
    document.querySelectorAll(".x-roll").forEach(function (w) {
      var o = w.querySelector(".x-orig"); if (!o) return;
      var text = o.textContent.trim();
      if (w.getAttribute("data-text") !== text) buildChars(w, text);
    });
  }

  // EN only: "Contract Now" -> "Book a Call" (PT text stays as it is)
  function relabel() {
    if (lang() === "en") document.querySelectorAll("a.btn, button.btn, .btn .x-orig").forEach(function (el) {
      el.childNodes.forEach(function (n) {
        if (n.nodeType === 3 && n.nodeValue.trim() === "Contract Now") n.nodeValue = n.nodeValue.replace("Contract Now", "Book a Call");
      });
    });
    rollButtons();
  }
  var relabelQueued = false;
  function queueRelabel() {
    if (relabelQueued) return; relabelQueued = true;
    requestAnimationFrame(function () { relabelQueued = false; relabel(); });
  }

  // Mount after hydration so React never sees these nodes during hydrate.
  function later() {
    var go = function () {
      setTimeout(function () {
        mount(); relabel();
        new MutationObserver(queueRelabel).observe(document.body, { subtree: true, childList: true, characterData: true });
        new MutationObserver(queueRelabel).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
      }, 400);
    };
    if ("requestIdleCallback" in window) requestIdleCallback(go, { timeout: 2000 }); else go();
  }
  if (document.readyState === "complete") later(); else window.addEventListener("load", later);
})();
