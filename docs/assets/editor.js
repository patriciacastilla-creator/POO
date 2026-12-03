/* Editores de Python en la página: ejemplos de teoría (.ej) y ejercicios con pruebas (.practica-ej). */
(function () {
  "use strict";
  var BASE = (function () {
    var s = document.currentScript; if (s && s.src) return s.src.replace(/[^\/]*$/, "");
    return new URL("assets/", location.href).href;
  })();
  var TIEMPO_MAX = 8000;

  /* ------------------------------------------------------------------ motor */
  var Motor = {
    worker: null, listo: false, pendientes: {}, n: 0, cola: Promise.resolve(), esperando: [],
    iniciar: function () {
      var self = this;
      if (this.worker) return;
      this.listo = false;
      this.worker = new Worker(BASE + "pyodide-worker.js");
      this.worker.onmessage = function (e) {
        var d = e.data;
        if (d.id === "listo") { self.listo = true; self.esperando.splice(0).forEach(function (f) { f(); }); return; }
        if (d.id === "falla") { self.fallo = d.error; self.esperando.splice(0).forEach(function (f) { f(); }); return; }
        var p = self.pendientes[d.id]; if (!p) return; delete self.pendientes[d.id];
        clearTimeout(p.timer);
        d.ok ? p.resolve(d.resultado) : p.reject(new Error(d.error));
      };
      this.worker.onerror = function (e) { self.fallo = e.message || "no se pudo iniciar el motor de Python"; };
    },
    esperarListo: function () {
      var self = this;
      return new Promise(function (res, rej) {
        if (self.listo) return res();
        if (self.fallo) return rej(new Error(self.fallo));
        self.esperando.push(function () { self.fallo ? rej(new Error(self.fallo)) : res(); });
      });
    },
    ejecutar: function (payload) {
      var self = this;
      var trabajo = function () {
        self.iniciar();
        return self.esperarListo().then(function () {
          return new Promise(function (resolve, reject) {
            var id = ++self.n;
            var timer = setTimeout(function () {
              delete self.pendientes[id];
              self.worker.terminate(); self.worker = null; self.listo = false;
              resolve({ salida: "", error: { texto: "Tu programa tardó más de " + TIEMPO_MAX / 1000 + " segundos y se detuvo.", pista: "Es probable que tenga un bucle infinito (un while que nunca termina). Revisá la condición de corte." }, pruebas: [], cortado: true });
            }, TIEMPO_MAX);
            self.pendientes[id] = { resolve: resolve, reject: reject, timer: timer };
            self.worker.postMessage({ id: id, payload: payload });
          });
        });
      };
      var r = this.cola.then(trabajo, trabajo);
      this.cola = r.catch(function () {});
      return r;
    }
  };

  function aviso(msg) { var d = document.createElement("div"); d.className = "nota"; d.innerHTML = msg; return d; }

  /* ------------------------------------------------------------ utilidades */
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function guardar(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } }
  function leer(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function ajustarAlto(ta) { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight + 4, 640) + "px"; }
  function prepararEditor(ta, alEjecutar) {
    ta.addEventListener("keydown", function (ev) {
      if (ev.key === "Tab" && !ev.shiftKey) {
        ev.preventDefault();
        var s = ta.selectionStart, e = ta.selectionEnd;
        ta.value = ta.value.slice(0, s) + "    " + ta.value.slice(e);
        ta.selectionStart = ta.selectionEnd = s + 4;
      }
      if (ev.key === "Enter" && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); alEjecutar(); }
    });
    ta.addEventListener("input", function () { ajustarAlto(ta); });
  }
  function mostrarResultado(panel, r) {
    var h = "";
    if (r.salida) h += '<pre class="out">' + esc(r.salida.replace(/\n$/, "")) + "</pre>";
    else if (!r.error) h += '<pre class="out vacio">(el programa no imprimió nada)</pre>';
    if (r.error) {
      h += '<div class="error-py"><strong>⚠ ' + esc(r.error.texto) + "</strong>" + (r.error.pista ? "<p>" + esc(r.error.pista) + "</p>" : "") + "</div>";
    }
    panel.innerHTML = '<div class="etq">Salida</div>' + h;
    panel.hidden = false;
  }
  function fallaMotor(panel, err) {
    var extra = location.protocol === "file:" ? " Abrí el sitio desde su dirección en internet (GitHub Pages) o con un servidor local: los navegadores no permiten ejecutar Python al abrir el archivo directamente." : "";
    panel.innerHTML = '<div class="error-py"><strong>No se pudo iniciar el motor de Python.</strong><p>' + esc(err.message || err) + extra + "</p></div>";
    panel.hidden = false;
  }

  /* ----------------------------------------------------------- ejemplos .ej */
  function iniciarEjemplo(box) {
    var original = box.getAttribute("data-codigo"), previos = JSON.parse(box.getAttribute("data-previos") || "[]");
    var pre = box.querySelector("pre.codigo"), ta = box.querySelector("textarea.editor"), panel = box.querySelector(".ej-salida");
    var bRun = box.querySelector(".b-run"), bEdit = box.querySelector(".b-edit"), bReset = box.querySelector(".b-reset");
    var editando = false;
    function codigoActual() { return editando ? ta.value : original; }
    function ejecutar() {
      bRun.disabled = true; var txt = bRun.textContent; bRun.textContent = "Ejecutando…";
      panel.hidden = false; if (!Motor.listo) panel.innerHTML = '<div class="etq">Salida</div><p class="cargando">Cargando Python (solo la primera vez, unos segundos)…</p>';
      Motor.ejecutar({ codigo: codigoActual(), previos: previos }).then(function (r) { mostrarResultado(panel, r); })
        .catch(function (e) { fallaMotor(panel, e); })
        .then(function () { bRun.disabled = false; bRun.textContent = txt; });
    }
    function editar() {
      if (editando) return; editando = true;
      ta.value = original; ta.hidden = false; pre.hidden = true; bReset.hidden = false; bEdit.hidden = true; ajustarAlto(ta); ta.focus();
    }
    function restablecer() { editando = false; ta.hidden = true; pre.hidden = false; bReset.hidden = true; bEdit.hidden = false; panel.hidden = true; }
    prepararEditor(ta, ejecutar);
    bRun.addEventListener("click", ejecutar);
    bEdit.addEventListener("click", editar);
    bReset.addEventListener("click", restablecer);
  }

  /* --------------------------------------------------- ejercicios con pruebas */
  function iniciarEjercicio(box) {
    var id = box.getAttribute("data-id"), inicial = box.getAttribute("data-inicial"), pruebas = box.getAttribute("data-pruebas") || "";
    var pistas = JSON.parse(box.getAttribute("data-pistas") || "[]");
    var ta = box.querySelector("textarea.editor"), panel = box.querySelector(".ej-salida"), res = box.querySelector(".ej-pruebas");
    var bRun = box.querySelector(".b-run"), bCheck = box.querySelector(".b-check"), bHint = box.querySelector(".b-hint"), bReset = box.querySelector(".b-reset");
    var zonaPistas = box.querySelector(".ej-pistas"), nPista = 0, clave = "poo_ej_" + id;
    var guardado = leer(clave); ta.value = guardado !== null ? guardado : inicial; ajustarAlto(ta);
    function ocupado(b, t) { b.disabled = true; b.dataset.t = b.textContent; b.textContent = t; }
    function libre(b) { b.disabled = false; b.textContent = b.dataset.t; }
    function ejecutar(conPruebas) {
      var b = conPruebas ? bCheck : bRun; ocupado(b, conPruebas ? "Comprobando…" : "Ejecutando…");
      panel.hidden = false; if (!Motor.listo) panel.innerHTML = '<div class="etq">Salida</div><p class="cargando">Cargando Python (solo la primera vez, unos segundos)…</p>';
      Motor.ejecutar({ codigo: ta.value, pruebas: conPruebas ? pruebas : null }).then(function (r) {
        mostrarResultado(panel, r);
        if (conPruebas) mostrarPruebas(r);
        else res.hidden = true;
      }).catch(function (e) { fallaMotor(panel, e); }).then(function () { libre(b); });
    }
    function mostrarPruebas(r) {
      var tot = r.pruebas.length, ok = r.pruebas.filter(function (p) { return p.ok; }).length;
      var h = "";
      if (r.error) {
        h = '<p class="resumen mal">Tu código tiene un error y no se pudieron correr todas las pruebas. Corregilo y volvé a comprobar.</p>';
      } else {
        h = '<p class="resumen ' + (ok === tot ? "ok" : "mal") + '">' + (ok === tot ? "¡Muy bien! Pasaron todas las pruebas (" + ok + " de " + tot + ")." : "Pasaron " + ok + " de " + tot + " pruebas. Mirá cuáles faltan:") + "</p>";
      }
      h += "<ul>" + r.pruebas.map(function (p) {
        return '<li class="' + (p.ok ? "ok" : "mal") + '">' + (p.ok ? "✔ " : "✘ ") + esc(p.descripcion) + (p.detalle ? " <em>(" + esc(p.detalle) + ")</em>" : "") + "</li>";
      }).join("") + "</ul>";
      res.innerHTML = h; res.hidden = false;
    }
    prepararEditor(ta, function () { ejecutar(false); });
    ta.addEventListener("input", function () { guardar(clave, ta.value === inicial ? null : ta.value); });
    bRun.addEventListener("click", function () { ejecutar(false); });
    bCheck.addEventListener("click", function () { ejecutar(true); });
    bReset.addEventListener("click", function () {
      if (ta.value !== inicial && !window.confirm("Se va a borrar lo que escribiste y volver al código inicial. ¿Seguro?")) return;
      ta.value = inicial; ajustarAlto(ta); guardar(clave, null); panel.hidden = true; res.hidden = true;
    });
    if (bHint) bHint.addEventListener("click", function () {
      if (nPista < pistas.length) {
        var p = document.createElement("p"); p.innerHTML = "<strong>Pista " + (nPista + 1) + " de " + pistas.length + ":</strong> " + pistas[nPista];
        zonaPistas.appendChild(p); zonaPistas.hidden = false; nPista++;
      }
      if (nPista >= pistas.length) bHint.disabled = true; else bHint.textContent = "💡 Otra pista (" + nPista + "/" + pistas.length + ")";
    });
  }

  function iniciar() {
    document.querySelectorAll(".ej").forEach(iniciarEjemplo);
    document.querySelectorAll(".practica-ej").forEach(iniciarEjercicio);
    /* precarga del motor cuando el alumno muestra interés (primer foco o clic en un editor) */
    document.addEventListener("pointerdown", function once(ev) {
      if (ev.target.closest && ev.target.closest(".ej, .practica-ej")) { Motor.iniciar(); document.removeEventListener("pointerdown", once); }
    });
  }
  window.MotorPython = Motor;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
