/* Modo clase: letra grande y sin barra lateral, para proyectar. Botón del encabezado o tecla C. */
(function () {
  "use strict";
  var KEY = "poo_modo_clase", raiz = document.documentElement, btn = document.getElementById("btn-clase");
  function leer() { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
  function guardar(v) { try { localStorage.setItem(KEY, v ? "1" : "0"); } catch (e) { /* sin almacenamiento */ } }
  function aplicar(v) {
    raiz.classList.toggle("modo-clase", v);
    if (btn) { btn.setAttribute("aria-pressed", v ? "true" : "false"); btn.textContent = v ? "🖥 Salir del modo clase" : "🖥 Modo clase"; }
  }
  function alternar() { var v = !raiz.classList.contains("modo-clase"); aplicar(v); guardar(v); }
  aplicar(leer());
  if (btn) btn.addEventListener("click", alternar);
  document.addEventListener("keydown", function (ev) {
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    var t = ev.target, tag = t && t.tagName;
    if (tag === "TEXTAREA" || tag === "INPUT" || tag === "SELECT" || (t && t.isContentEditable)) return;
    if (ev.key === "c" || ev.key === "C") alternar();
  });
})();
