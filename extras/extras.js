/* Adds two sections to the compiled site after React hydration:
   - "Why Creators Trust Me" (bento grid, after #about)
   - "Before / After" comparison slider (after #work)
   Texts follow the site's EN/PT toggle (html[lang]).

   To use a real "before" image for a pair, put its path in `before`.
   While `before` is empty, the final thumbnail is shown with a "raw" filter
   as a visual placeholder. */
(function () {
  "use strict";

  var PAIRS = [
    { before: "", after: "/work/25-1280.webp" },
    { before: "", after: "/work/11-1280.webp" },
    { before: "", after: "/work/22-1280.webp" }
  ];

  var T = {
    en: {
      trustChip: "Why Creators Trust Me",
      trustT1: "Why creators", trustT2: "trust me",
      trustLede: "Clear communication, a proven process and thumbnails built to earn the click.",
      t1h: "Years designing for YouTube", t1p: "Thumbnails for business, entertainment, gaming and tech channels.",
      t2h: "Views across client projects", t2p: "Designs made to stand out in a crowded feed.",
      t3h: "Rated 5/5 by creators", t3p: "“Versatility and above-average delivery times.”",
      t4h: "Strategy before pixels",
      t4p: "Every thumbnail starts from your audience, your title and the story of the video.",
      c1: "Composition and hierarchy that guide the eye",
      c2: "Audience psychology and curiosity gaps",
      c3: "A visual identity that stays consistent",
      t5h: "Clear and organized", t5p: "Briefing, digital contract and deadlines defined from day one.",
      t6h: "Global clients", t6p: "Working with creators in the USA, UK and Brazil.",
      baChip: "Before & After",
      baT1: "See the", baT2: "difference",
      baLede: "Drag the slider to compare the starting point with the final thumbnail.",
      before: "Before", after: "After", project: "Project",
      sliderLabel: "Before and after comparison"
    },
    pt: {
      trustChip: "Por que criadores confiam em mim",
      trustT1: "Por que criadores", trustT2: "confiam em mim",
      trustLede: "Comunicação clara, um processo comprovado e thumbnails feitas para conquistar o clique.",
      t1h: "Anos criando para o YouTube", t1p: "Thumbnails para canais de negócios, entretenimento, games e tecnologia.",
      t2h: "Views em projetos de clientes", t2p: "Designs feitos para se destacar em um feed lotado.",
      t3h: "Avaliado 5/5 por criadores", t3p: "“Versatilidade e prazos de entrega acima da média.”",
      t4h: "Estratégia antes dos pixels",
      t4p: "Cada thumbnail começa pelo seu público, pelo seu título e pela história do vídeo.",
      c1: "Composição e hierarquia que guiam o olhar",
      c2: "Psicologia do público e curiosidade",
      c3: "Uma identidade visual sempre consistente",
      t5h: "Claro e organizado", t5p: "Briefing, contrato digital e prazos definidos desde o primeiro dia.",
      t6h: "Clientes globais", t6p: "Trabalhando com criadores nos EUA, Reino Unido e Brasil.",
      baChip: "Antes & Depois",
      baT1: "Veja a", baT2: "diferença",
      baLede: "Arraste o controle para comparar o ponto de partida com a thumbnail final.",
      before: "Antes", after: "Depois", project: "Projeto",
      sliderLabel: "Comparação antes e depois"
    }
  };

  var STAR = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.5 2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>';
  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.6 2.5L16 9.5"/></svg>';

  function lang() {
    return (document.documentElement.lang || "en").toLowerCase().indexOf("pt") === 0 ? "pt" : "en";
  }
  function t(k) { return '<span data-i18n="' + k + '">' + T[lang()][k] + "</span>"; }

  function meta(label) {
    return '<div class="section-meta" aria-hidden="true"><span><b>(✦)</b></span><span>[' + label + ']</span><span>© 2026</span></div>';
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
      '<div class="x-bento">' +
        '<article class="x-tile x-span-2" data-x><span class="x-big">3+</span><h3>' + t("t1h") + '</h3><p>' + t("t1p") + '</p></article>' +
        '<article class="x-tile x-span-2" data-x style="--d:1"><span class="x-big x-blue">5M+</span><h3>' + t("t2h") + '</h3><p>' + t("t2p") + '</p></article>' +
        '<article class="x-tile x-span-2" data-x style="--d:2"><span class="x-stars" aria-label="5/5">' + STAR + STAR + STAR + STAR + STAR + '</span><h3>' + t("t3h") + '</h3><p>' + t("t3p") + '</p></article>' +
        '<article class="x-tile x-span-4 x-feature" data-x style="--d:1"><span class="icon-tile">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/></svg></span>' +
          '<div><h3>' + t("t4h") + '</h3><p style="margin-top:10px">' + t("t4p") + '</p>' +
          '<ul class="x-checks"><li>' + CHECK + t("c1") + '</li><li>' + CHECK + t("c2") + '</li><li>' + CHECK + t("c3") + '</li></ul></div></article>' +
        '<article class="x-tile x-span-2" data-x style="--d:2"><span class="icon-tile">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="m9 13 2 2 4-4"/></svg></span>' +
          '<h3>' + t("t5h") + '</h3><p>' + t("t5p") + '</p></article>' +
        '<article class="x-tile x-span-6" data-x style="--d:1;grid-column:1/-1;min-height:0;flex-direction:row;align-items:center;gap:20px">' +
          '<span class="icon-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg></span>' +
          '<div><h3 style="margin:0">' + t("t6h") + '</h3><p>' + t("t6p") + '</p></div></article>' +
      '</div></div>';
  }

  function beforeSrc(p) { return p.before || p.after; }

  function baHTML() {
    var p = PAIRS[0], tabs = "";
    for (var i = 0; i < PAIRS.length; i++) {
      tabs += '<button type="button" data-pair="' + i + '" aria-pressed="' + (i === 0) + '">' + t("project") + " " + (i + 1) + "</button>";
    }
    return '' +
      '<div class="fx-glow" aria-hidden="true" style="--x:50%;--y:60%;--s:900px;--c:rgba(61, 123, 255, 0.14)"></div>' +
      '<div class="wrap">' + meta("Before / After") +
      '<header class="x-head">' +
        '<span class="chip" data-x><span class="chip-dot"></span>' + t("baChip") + '</span>' +
        '<h2 class="display h2" data-x style="--d:1"><span class="chrome">' + t("baT1") + '</span> <span class="accent">' + t("baT2") + '</span></h2>' +
        '<p class="lede" data-x style="--d:2">' + t("baLede") + '</p>' +
      '</header>' +
      '<div class="x-compare" data-x style="--d:2">' +
        '<img class="x-after" src="' + p.after + '" alt="" loading="lazy" decoding="async">' +
        '<img class="x-before' + (p.before ? "" : " x-raw") + '" src="' + beforeSrc(p) + '" alt="" loading="lazy" decoding="async">' +
        '<span class="x-label l">' + t("before") + '</span><span class="x-label r">' + t("after") + '</span>' +
        '<div class="x-handle" aria-hidden="true"><span class="x-knob"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6-6 6 6 6M15 6l6 6-6 6"/></svg></span></div>' +
        '<input class="x-range" type="range" min="0" max="100" value="50" aria-label="' + T[lang()].sliderLabel + '">' +
      '</div>' +
      '<div class="x-tabs"><div class="x-seg" role="group">' + tabs + '</div></div>' +
      '</div>';
  }

  function setupCompare(root) {
    var box = root.querySelector(".x-compare");
    var range = root.querySelector(".x-range");
    var bImg = root.querySelector(".x-before");
    var aImg = root.querySelector(".x-after");
    function set(v) { v = Math.max(0, Math.min(100, v)); box.style.setProperty("--pos", v + "%"); range.value = v; }
    range.addEventListener("input", function () { set(+range.value); });
    var dragging = false;
    function fromEvent(e) { var r = box.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100); }
    box.addEventListener("pointerdown", function (e) { dragging = true; box.setPointerCapture && box.setPointerCapture(e.pointerId); fromEvent(e); });
    box.addEventListener("pointermove", function (e) { if (dragging) fromEvent(e); });
    ["pointerup", "pointercancel"].forEach(function (n) { box.addEventListener(n, function () { dragging = false; }); });

    root.querySelectorAll("[data-pair]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var p = PAIRS[+btn.getAttribute("data-pair")];
        aImg.src = p.after; bImg.src = beforeSrc(p);
        bImg.classList.toggle("x-raw", !p.before);
        root.querySelectorAll("[data-pair]").forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        set(50);
      });
    });

    // Gentle intro sweep when first visible
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        io.disconnect();
        var start = null;
        function step(ts) {
          if (dragging) return;
          if (!start) start = ts;
          var k = Math.min(1, (ts - start) / 1600);
          set(50 + Math.sin(k * Math.PI * 2) * 18 * (1 - k));
          if (k < 1) requestAnimationFrame(step);
        }
        setTimeout(function () { requestAnimationFrame(step); }, 600);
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
    var r = document.querySelector(".x-range");
    if (r) r.setAttribute("aria-label", d.sliderLabel);
  }

  function mount() {
    if (document.getElementById("trust")) return;
    var work = document.getElementById("work");
    var about = document.getElementById("about");
    if (!work || !about) return;

    var ba = document.createElement("section");
    ba.id = "before-after"; ba.className = "section x-section";
    ba.innerHTML = baHTML();
    work.parentNode.insertBefore(ba, work.nextSibling);

    var trust = document.createElement("section");
    trust.id = "trust"; trust.className = "section x-section";
    trust.innerHTML = trustHTML();
    about.parentNode.insertBefore(trust, about.nextSibling);

    setupCompare(ba);
    reveal(ba); reveal(trust);
    new MutationObserver(translate).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }

  // Mount after hydration so React never sees these nodes during hydrate.
  function later() {
    var go = function () { setTimeout(mount, 400); };
    if ("requestIdleCallback" in window) requestIdleCallback(go, { timeout: 2000 }); else go();
  }
  if (document.readyState === "complete") later(); else window.addEventListener("load", later);
})();
