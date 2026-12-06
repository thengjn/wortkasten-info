// Tema seçimi sayfa çizilmeden önce uygulanır (yanıp sönmeyi önler)
(function(){
  var t = null;
  try { t = localStorage.getItem("wk-theme"); } catch (e) {}
  if (t === "light" || t === "dark") document.documentElement.setAttribute("data-theme", t);
})();
