"use strict";
// ---------- Tema düğmesi ----------
(function(){
  var root = document.documentElement, btn = document.getElementById("themeBtn");
  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  function current(){ return root.getAttribute("data-theme") || (mq.matches ? "dark" : "light"); }
  function label(){
    var dark = current() === "dark";
    btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    btn.setAttribute("aria-pressed", String(dark));
    var m = document.querySelector('meta[name="theme-color"]:not([media])');
    if (!m) { m = document.createElement("meta"); m.name = "theme-color"; document.head.appendChild(m); }
    m.content = dark ? "#12151C" : "#FFFFFF";
  }
  btn.addEventListener("click", function(){
    var next = current() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("wk-theme", next); } catch (e) {}
    label();
  });
  mq.addEventListener && mq.addEventListener("change", label);
  label();
})();

// ---------- Kartei kutusu (Leitner) demosu ----------
(function(){
  var WORDS = [
    { a: "die", w: "Wohnung", tr: "daire", en: "flat, apartment", ex: "Seit wann haben Sie diese Wohnung?", ext: "Bu daire ne zamandan beri sizde?" },
    { a: "der", w: "Zug", tr: "tren", en: "train", ex: "Ich fahre gern mit dem Zug.", ext: "Trenle gitmeyi severim." },
    { a: "das", w: "Brötchen", tr: "küçük ekmek", en: "bread roll", ex: "Möchtest du Brötchen zum Frühstück?", ext: "Kahvaltıda küçük ekmek ister misin?" },
    { a: "der", w: "Schlüssel", tr: "anahtar", en: "key", ex: "Ich gebe Ihnen noch den Zimmerschlüssel.", ext: "Size bir de oda anahtarını veriyorum." },
    { a: "die", w: "Antwort", tr: "cevap", en: "answer", ex: "Er gibt leider keine Antwort.", ext: "Maalesef cevap vermiyor." },
    { a: "", w: "pünktlich", tr: "dakik", en: "on time, punctual", ex: "Der Bus fährt pünktlich um acht Uhr.", ext: "Otobüs tam saat sekizde kalkıyor." },
    { a: "das", w: "Frühstück", tr: "kahvaltı", en: "breakfast", ex: "Möchtest du ein Ei zum Frühstück?", ext: "Kahvaltıda yumurta ister misin?" },
    { a: "der", w: "Kühlschrank", tr: "buzdolabı", en: "fridge", ex: "Haben wir noch Milch? – Ja, im Kühlschrank.", ext: "Sütümüz kaldı mı? – Evet, buzdolabında." },
    { a: "", w: "sprechen", tr: "konuşmak", en: "to speak", ex: "Kann ich mit Herrn Klein sprechen?", ext: "Bay Klein ile görüşebilir miyim?" },
    { a: "die", w: "Straße", tr: "cadde, sokak", en: "street", ex: "In welcher Straße wohnen Sie?", ext: "Hangi sokakta oturuyorsunuz?" }
  ];
  var GAP = ["today", "in 1 day", "in 2 days", "in 4 days", "in 8 days", "in 16 days"];
  var boxes = WORDS.map(function(_, i){ return i < 6 ? 0 : [1, 2, 1, 3][i - 6]; });
  var queue = [0, 1, 2, 3, 4, 5], qi = 0, cur = 0;
  var $ = function(id){ return document.getElementById(id); };
  var card = $("kcard"), slots = document.querySelectorAll("#slots li"), note = $("boxNote");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function paintSlots(hi){
    var counts = [0,0,0,0,0,0];
    boxes.forEach(function(b){ counts[b]++; });
    slots.forEach(function(li, i){
      li.querySelector(".cnt").textContent = counts[i] + (counts[i] === 1 ? " card" : " cards");
      li.querySelector(".slot-cards").style.setProperty("--n", Math.min(counts[i], 5));
      li.classList.toggle("is-hit", i === hi);
    });
  }
  function show(i){
    cur = i; var w = WORDS[i];
    card.classList.remove("is-flipped");
    $("cArt").textContent = w.a; $("cArt").className = "art" + (w.a ? " art-" + w.a : "");
    $("cArt").hidden = !w.a;
    $("cWord").textContent = w.w; $("cTr").textContent = w.tr; $("cEn").textContent = w.en;
    $("cEx").textContent = w.ex; $("cExt").textContent = w.ext;
    card.setAttribute("aria-label", (w.a ? w.a + " " : "") + w.w + ". Tap to see the answer.");
  }
  function next(){ qi = (qi + 1) % queue.length; show(queue[qi]); }
  function move(knew){
    var from = boxes[cur], to = knew ? Math.min(from + 1, 5) : 0;
    boxes[cur] = to;
    var w = WORDS[cur], name = (w.a ? w.a + " " : "") + w.w;
    note.textContent = knew
      ? name + " moves to the " + (to === 5 ? "last compartment" : "next compartment") + " and comes back " + GAP[to] + "."
      : name + " goes back to the start and comes back today, in a few minutes.";
    paintSlots(to);
    if (!reduce) {
      card.classList.add(knew ? "go-right" : "go-left");
      setTimeout(function(){ card.classList.remove("go-right", "go-left"); next(); }, 380);
    } else next();
  }
  card.addEventListener("click", function(){
    card.classList.toggle("is-flipped");
    var w = WORDS[cur];
    card.setAttribute("aria-label", card.classList.contains("is-flipped")
      ? w.tr + ", " + w.en + ". " + w.ex + " " + w.ext
      : (w.a ? w.a + " " : "") + w.w + ". Tap to see the answer.");
  });
  $("bKnew").addEventListener("click", function(){ move(true); });
  $("bForgot").addEventListener("click", function(){ move(false); });
  paintSlots(-1); show(0);
})();
