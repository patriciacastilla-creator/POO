/* Práctica dinámica de POO. Las preguntas (fijas y variantes con datos al azar) están en banco.js,
   generado al construir el sitio; las respuestas de las variantes se calcularon ejecutando Python de verdad. */
(function () {
  "use strict";
  var BANCO = window.BANCO || [];
  var TEMAS = { 1: "Clases, objetos y __init__", 2: "Encapsulamiento", 3: "Herencia y polimorfismo", 4: "Abstracción y composición", 5: "Métodos especiales y atributos de clase" };

  /* ------------------------------------------------ azar con semilla */
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function Azar(semilla) {
    var r = mulberry32(semilla);
    this.f = r;
    this.pick = function (arr) { return arr[Math.floor(r() * arr.length)]; };
    this.shuffle = function (arr) {
      var b = arr.slice();
      for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = b[i]; b[i] = b[j]; b[j] = t; }
      return b;
    };
  }

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function normTexto(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[\s`'".]/g, "");
  }
  function lineas(s) {
    return String(s).replace(/\r/g, "").split("\n").map(function (l) { return l.replace(/\s+$/g, "").replace(/^\s+/g, ""); })
      .filter(function (l, i, a) { return l !== "" || (i > 0 && i < a.length - 1 && a.slice(i).some(function (x) { return x !== ""; })); });
  }

  /* ------------------------------------------------ selección */
  var KEY = "poo_usadas_v1";
  function leerUsadas() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } }
  function guardarUsadas(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) { /* sin almacenamiento */ } }

  function nivelesDe(nivelCfg, cant) {
    if (nivelCfg !== 0) return Array.apply(null, Array(cant)).map(function () { return nivelCfg; });
    var a = Math.round(cant / 3), b = Math.round(cant / 3), c = cant - a - b, out = [], i;
    for (i = 0; i < a; i++) out.push(1);
    for (i = 0; i < b; i++) out.push(2);
    for (i = 0; i < c; i++) out.push(3);
    return out;
  }

  function armarPreguntas(cfg, R) {
    var usadas = leerUsadas(), elegidas = [], idsEsta = {}, gruposEsta = {};
    var temas = cfg.tema ? [cfg.tema] : [1, 2, 3, 4, 5];
    var rot = R.shuffle(temas), it = 0;
    var niveles = nivelesDe(cfg.nivel, cfg.cantidad);

    function candidatas(nv, tm, soloNuevas, permitirGrupo) {
      return BANCO.filter(function (q) {
        return (nv === null || q.nivel === nv) && (tm === null || q.tema === tm) && !idsEsta[q.id] &&
          (permitirGrupo || !gruposEsta[q.grupo]) && (!soloNuevas || usadas.indexOf(q.id) < 0);
      });
    }
    niveles.forEach(function (nv) {
      var q = null, tm = rot[it % rot.length]; it++;
      var intentos = [
        [nv, tm, true, false], [nv, cfg.tema || null, true, false],
        [nv, tm, false, false], [nv, cfg.tema || null, false, false], [null, cfg.tema || null, false, false], [null, cfg.tema || null, false, true]
      ];
      for (var k = 0; k < intentos.length && !q; k++) {
        var a = intentos[k], pool = candidatas(a[0], a[1], a[2], a[3]);
        if (pool.length) q = R.pick(pool);
      }
      if (!q) return;
      idsEsta[q.id] = true; gruposEsta[q.grupo] = true;
      elegidas.push(prepararPregunta(q, R));
    });
    if (cfg.nivel === 0) elegidas.sort(function (a, b) { return a.nivel - b.nivel; });
    var recordar = usadas.concat(elegidas.map(function (x) { return x.id; }));
    if (recordar.length > BANCO.length * 0.7) recordar = elegidas.map(function (x) { return x.id; });
    guardarUsadas(recordar);
    return elegidas;
  }

  function prepararPregunta(q, R) {
    var p = { id: q.id, tema: q.tema, nivel: q.nivel, formato: q.formato, texto: q.texto, expl: q.expl, resp: q.respuesta, acepta: q.acepta, ayuda: q.ayuda };
    if (q.formato === "opcion") {
      var correcta = q.respuesta;
      p.opciones = R.shuffle(q.opciones);
      p.correcta = p.opciones.indexOf(correcta);
    }
    return p;
  }

  /* ------------------------------------------------ corrección */
  function corregir(q, entrada) {
    if (entrada === null || entrada === undefined || String(entrada).trim() === "") return false;
    if (q.formato === "opcion") return Number(entrada) === q.correcta;
    if (q.formato === "salida") {
      var a = lineas(entrada), b = lineas(q.resp);
      return a.length === b.length && a.every(function (x, i) { return x.replace(/\s+/g, " ") === b[i].replace(/\s+/g, " "); });
    }
    var n = normTexto(entrada);
    return (q.acepta || [q.resp]).some(function (x) { return normTexto(x) === n; });
  }
  function respuestaCorrectaTxt(q) { return q.resp; }

  /* ------------------------------------------------ interfaz */
  var $ = function (id) { return document.getElementById(id); };
  var estado = { cfg: null, preguntas: [] };

  function mostrar(zona) {
    ["config", "zona-preguntas", "zona-resultados"].forEach(function (z) { $(z).hidden = z !== zona; });
  }
  function nuevaSemilla() { return (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0; }

  function iniciar() {
    var cfg = { tema: +$("sel-tema").value, nivel: +$("sel-nivel").value, cantidad: +$("sel-cant").value };
    estado.cfg = cfg;
    estado.preguntas = armarPreguntas(cfg, new Azar(nuevaSemilla()));
    if (!estado.preguntas.length) { $("msg-config").textContent = "No hay preguntas para esa combinación."; return; }
    dibujarPreguntas(); mostrar("zona-preguntas"); window.scrollTo(0, 0);
  }

  function dibujarPreguntas() {
    var cont = $("lista-preguntas"); cont.innerHTML = "";
    estado.preguntas.forEach(function (q, i) {
      var d = document.createElement("div"); d.className = "pregunta"; d.id = "q" + i;
      var h = '<div class="cab"><strong>Pregunta ' + (i + 1) + '</strong><span class="etiqueta nivel' + q.nivel + '">Nivel ' + q.nivel + '</span><span class="etiqueta">Tema ' + q.tema + ' · ' + esc(TEMAS[q.tema]) + '</span></div>';
      h += '<div class="enunciado" id="enun' + i + '">' + q.texto + '</div>';
      if (q.formato === "opcion") {
        h += '<fieldset style="border:0;padding:0;margin:0" aria-labelledby="enun' + i + '">';
        q.opciones.forEach(function (o, k) {
          h += '<label style="display:block;margin:.25rem 0"><input type="radio" name="r' + i + '" value="' + k + '"> ' + o + '</label>';
        });
        h += "</fieldset>";
      } else if (q.formato === "salida") {
        var n = Math.max(2, lineas(q.resp).length + 1);
        h += '<textarea name="r' + i + '" rows="' + n + '" aria-labelledby="enun' + i + '" placeholder="Escribí cada línea de la salida en una línea distinta" spellcheck="false" autocapitalize="off" class="editor" style="min-height:0"></textarea>';
      } else {
        h += '<input type="text" name="r' + i + '" aria-labelledby="enun' + i + '" placeholder="' + esc(q.ayuda || "") + '" autocomplete="off" spellcheck="false" style="width:100%;max-width:30rem">';
      }
      d.innerHTML = h; cont.appendChild(d);
    });
    actualizarProgreso();
  }
  function leerEntrada(i) {
    var q = estado.preguntas[i], f = $("form-quiz");
    if (q.formato === "opcion") { var el = f.querySelector('input[name="r' + i + '"]:checked'); return el ? el.value : null; }
    return f.querySelector('[name="r' + i + '"]').value;
  }
  function actualizarProgreso() {
    var c = 0;
    estado.preguntas.forEach(function (q, i) { var e = leerEntrada(i); if (e !== null && String(e).trim() !== "") c++; });
    $("progreso").textContent = "Respondidas: " + c + " de " + estado.preguntas.length;
    return c;
  }
  function enviar(ev) {
    ev.preventDefault();
    var c = actualizarProgreso(), total = estado.preguntas.length;
    if (c < total && !window.confirm("Te faltan " + (total - c) + " pregunta(s) sin responder. Las vacías cuentan como incorrectas. ¿Corregir igual?")) return;
    estado.preguntas.forEach(function (q, i) { q.entrada = leerEntrada(i); q.ok = corregir(q, q.entrada); });
    dibujarResultados(); mostrar("zona-resultados");
    var z = $("zona-resultados"); z.focus(); window.scrollTo(0, 0);
  }
  function textoAlumno(q) {
    if (q.entrada === null || String(q.entrada).trim() === "") return "(sin responder)";
    if (q.formato === "opcion") return q.opciones[+q.entrada];
    return String(q.entrada);
  }
  function cajaTexto(q, txt) {
    if (q.formato === "opcion") return '<span class="resp-txt">' + txt + "</span>";
    if (q.formato === "salida") return '<pre class="out" style="margin:.2rem 0 0">' + esc(txt) + "</pre>";
    return "<code>" + esc(txt) + "</code>";
  }
  function dibujarResultados() {
    var Q = estado.preguntas, ok = Q.filter(function (q) { return q.ok; }).length, tot = Q.length, pct = Math.round(100 * ok / tot);
    $("puntaje").textContent = ok + " / " + tot + "  (" + pct + " %)";
    $("barra-ok").style.width = pct + "%";
    $("texto-nota").textContent = pct >= 90 ? "¡Excelente! Dominás muy bien estos temas." : pct >= 70 ? "Muy bien. Revisá las preguntas incorrectas para afianzar." : pct >= 50 ? "Vas por buen camino. Repasá la teoría de los temas marcados abajo y probá de nuevo." : "Conviene repasar la teoría de los temas marcados abajo antes de reintentar.";
    var fallos = {};
    Q.forEach(function (q) { if (!q.ok) fallos["Tema " + q.tema + " · " + TEMAS[q.tema]] = 1; });
    var claves = Object.keys(fallos);
    $("temas-fallo").innerHTML = claves.length ? '<strong>Temas para repasar:</strong><div class="temas-fallo">' + claves.map(function (k) { return '<span class="etiqueta nivel3">' + esc(k) + "</span>"; }).join("") + "</div>" : "";
    var cont = $("lista-resultados"); cont.innerHTML = "";
    Q.forEach(function (q, i) {
      var d = document.createElement("div"); d.className = "pregunta resultado-item " + (q.ok ? "ok" : "mal"); d.id = "res" + i;
      var h = '<div class="cab"><strong>Pregunta ' + (i + 1) + " · " + (q.ok ? "Correcta ✓" : "Incorrecta ✗") + '</strong><span class="etiqueta nivel' + q.nivel + '">Nivel ' + q.nivel + '</span><span class="etiqueta">Tema ' + q.tema + " · " + esc(TEMAS[q.tema]) + "</span></div>";
      h += '<div class="enunciado">' + q.texto + "</div>";
      h += '<div class="respuestas" style="display:grid;gap:.5rem;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">';
      h += '<div class="resp-caja resp-alumno ' + (q.ok ? "ok" : "mal") + '"><span class="t">Tu respuesta</span>' + cajaTexto(q, textoAlumno(q)) + "</div>";
      h += '<div class="resp-caja resp-correcta"><span class="t">Respuesta correcta</span>' + cajaTexto(q, respuestaCorrectaTxt(q)) + "</div></div>";
      h += '<div class="explicacion"><strong>Explicación:</strong> ' + q.expl + "</div>";
      if (!q.ok && q.formato !== "opcion" && q.entrada && String(q.entrada).trim()) {
        h += '<div class="acciones"><button type="button" class="secundario" data-autoeval="' + i + '">Mi respuesta es equivalente (marcar como correcta)</button></div>';
      }
      d.innerHTML = h; cont.appendChild(d);
    });
  }
  function reintentar() {
    estado.preguntas = armarPreguntas(estado.cfg, new Azar(nuevaSemilla()));
    dibujarPreguntas(); mostrar("zona-preguntas"); window.scrollTo(0, 0);
  }
  function init() {
    if (!$("btn-empezar")) return;
    $("btn-empezar").addEventListener("click", iniciar);
    $("form-quiz").addEventListener("submit", enviar);
    $("form-quiz").addEventListener("input", actualizarProgreso);
    $("form-quiz").addEventListener("change", actualizarProgreso);
    $("btn-cancelar").addEventListener("click", function () { mostrar("config"); });
    $("btn-config2").addEventListener("click", function () { mostrar("config"); window.scrollTo(0, 0); });
    $("btn-reintentar").addEventListener("click", reintentar);
    $("lista-resultados").addEventListener("click", function (ev) {
      var b = ev.target.closest("button[data-autoeval]"); if (!b) return;
      var i = +b.getAttribute("data-autoeval"); estado.preguntas[i].ok = true;
      dibujarResultados(); var el = $("res" + i); if (el) el.scrollIntoView({ block: "center" });
    });
    $("msg-config").textContent = "Banco: " + BANCO.length + " preguntas (conceptuales y de «¿qué imprime?» con datos distintos en cada intento).";
  }
  var API = { BANCO: BANCO, Azar: Azar, corregir: corregir, armarPreguntas: armarPreguntas, lineas: lineas };
  window.QUIZ = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
