"""
Genera el sitio estático en ../docs (GitHub Pages: Deploy from a branch -> /docs).

Uso:  python3 generador/build.py
 * Todo ejemplo de código de la teoría se EJECUTA al construir (y debe funcionar o fallar como se espera).
 * Las soluciones de los ejercicios se verifican contra sus pruebas automáticas.
 * Las preguntas con datos al azar de la práctica dinámica se generan ejecutando Python de verdad.
"""
import json
import os
import shutil
import sys
from html import escape

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQUI)
DOCS = os.path.join(RAIZ, "docs")
sys.path.insert(0, AQUI)

import plantilla  # noqa: E402
import runner  # noqa: E402
import t0_inicio, t1_clases, t2_encapsulamiento, t3_herencia, t4_abstraccion, t5_proyecto, t6_docente  # noqa: E402
import banco  # noqa: E402
import ejercicios  # noqa: E402

TITULO_SITIO = "Programación Orientada a Objetos en Python"
MARCA = "POO en Python"

TEORIA = [
    ("index.html", "Inicio", t0_inicio),
    ("clases.html", "1 · Clases", t1_clases),
    ("encapsulamiento.html", "2 · Encapsulamiento", t2_encapsulamiento),
    ("herencia.html", "3 · Herencia", t3_herencia),
    ("abstraccion.html", "4 · Abstracción", t4_abstraccion),
    ("proyecto.html", "5 · Proyecto", t5_proyecto),
]
PRACTICA = [
    ("practica-dinamica.html", "Práctica dinámica"),
    ("practica-estatica.html", "Práctica estática"),
]
DOCENTE = ("docente.html", "Guía docente", t6_docente)
ORDEN = [(a, n) for a, n, _ in TEORIA] + PRACTICA + [(DOCENTE[0], DOCENTE[1])]


def nav(actual):
    return "".join(f'<a href="{a}"{" aria-current=\"page\"" if a == actual else ""}>{n}</a>' for a, n in ORDEN)


def anterior_siguiente(actual):
    i = [a for a, _ in ORDEN].index(actual)
    partes = []
    if i > 0:
        partes.append(f'<a href="{ORDEN[i - 1][0]}">← {ORDEN[i - 1][1]}</a>')
    if i < len(ORDEN) - 1:
        partes.append(f'<a href="{ORDEN[i + 1][0]}">{ORDEN[i + 1][1]} →</a>')
    return '<p class="anterior-siguiente" style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;margin-top:3rem">' + " ".join(partes) + "</p>"


def pagina(archivo, titulo, cuerpo, indice_html="", scripts=""):
    aside = f'<aside class="indice" aria-label="Índice de la página">{indice_html}</aside>' if indice_html else ""
    clase = "contenedor" + ("" if indice_html else " una-columna")
    html = f"""<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{escape(titulo)} · {MARCA}</title>
<meta name="description" content="Curso de Programación Orientada a Objetos en Python para secundaria: teoría con ejemplos que se ejecutan en la página, actividades y prácticas.">
<link rel="stylesheet" href="assets/style.css">
</head>
<body>
<a class="saltar" href="#contenido">Saltar al contenido</a>
<header class="cabecera"><div class="cabecera-interior">
<a class="marca" href="index.html">{MARCA}</a>
<nav class="principal" aria-label="Principal">{nav(archivo)}</nav>
<button type="button" id="btn-clase" class="btn-clase" aria-pressed="false" title="Letra grande para proyectar (tecla C)">🖥 Modo clase</button>
</div></header>
<div class="{clase}">
{aside}
<main id="contenido">
{cuerpo}
{anterior_siguiente(archivo)}
</main>
</div>
<footer class="pie">Material de estudio · los ejemplos de la teoría se ejecutan de verdad al generar el sitio y también podés correrlos y modificarlos en cada página.</footer>
{scripts}
<script src="assets/clase.js"></script>
</body>
</html>
"""
    with open(os.path.join(DOCS, archivo), "w", encoding="utf-8") as f:
        f.write(html)


def construir_teoria(archivo, titulo_nav, mod):
    indice = ['<h2>En esta página</h2><ol>']
    cuerpo = [f'<h1>{mod.TITULO}</h1><p class="bajada">{mod.BAJADA}</p>', mod.INTRO]
    for id_, titulo, html in mod.SECCIONES:
        indice.append(f'<li><a href="#{id_}">{escape(titulo)}</a></li>')
        cuerpo.append(f'<section aria-labelledby="h-{id_}"><h2 id="{id_}"><span id="h-{id_}">{escape(titulo)}</span></h2>{html}</section>')
    indice.append("</ol>")
    pagina(archivo, mod.TITULO, "\n".join(cuerpo), "".join(indice),
           scripts='<script src="assets/editor.js"></script>')


def construir_dinamica():
    with open(os.path.join(AQUI, "plantilla_dinamica.html"), encoding="utf-8") as f:
        cuerpo = f.read()
    cuerpo = cuerpo.replace("{{TEMAS}}", "".join(f'<option value="{n}">{escape(t)}</option>' for n, t in banco.TEMAS))
    pagina("practica-dinamica.html", "Práctica dinámica", cuerpo,
           scripts='<script src="assets/banco.js"></script><script src="assets/quiz.js"></script>')


def construir_estatica():
    lista = ejercicios.construir()
    # verificación: la solución pasa TODAS las pruebas; el código inicial no debe pasarlas todas
    for e in lista:
        r = runner.correr(e["solucion"], pruebas=e["pruebas"])
        assert not r["error"], f"ejercicio {e['id']}: la solución da error: {r['error']['texto']}"
        assert r["pruebas"] and all(p["ok"] for p in r["pruebas"]), f"ejercicio {e['id']}: la solución no pasa las pruebas: {[p for p in r['pruebas'] if not p['ok']]}"
        r0 = runner.correr(e["inicial"], pruebas=e["pruebas"])
        pasa_todo = (not r0["error"]) and r0["pruebas"] and all(p["ok"] for p in r0["pruebas"])
        assert not pasa_todo, f"ejercicio {e['id']}: el código inicial ya pasa todas las pruebas"
        e["salida_solucion"] = r["salida"].rstrip("\n")
    filtros_nivel = "".join(f'<button type="button" data-filtro-nivel="{n}" aria-pressed="false">Nivel {n}</button>' for n in (1, 2, 3))
    filtros_tema = "".join(f'<button type="button" data-filtro-tema="{n}" aria-pressed="false">Tema {n}</button>' for n, _ in banco.TEMAS)
    items = []
    for e in lista:
        pistas = json.dumps(e["pistas"], ensure_ascii=False)
        sol = plantilla.resaltar(e["solucion"])
        salida = f'<div class="salida-fija"><div class="etq">Lo que imprime la solución</div><pre class="out">{escape(e["salida_solucion"])}</pre></div>' if e["salida_solucion"] else ""
        hint = f'<button type="button" class="b-hint secundario">💡 Pista (1/{len(e["pistas"])})</button>' if e["pistas"] else ""
        items.append(
            f'<article class="ejercicio" data-nivel="{e["nivel"]}" data-tema="{e["tema"]}" data-tipo="{e.get("tipo") or ""}">'
            f'<h3>Ejercicio {e["num"]} · {escape(e["titulo"])} <span class="etiqueta nivel{e["nivel"]}">Nivel {e["nivel"]}</span> '
            f'<span class="etiqueta">Tema {e["tema"]}</span></h3>'
            f'<div class="consigna">{e["consigna"]}</div>'
            f'<div class="practica-ej" data-id="{e["id"]}" data-inicial="{escape(e["inicial"], quote=True)}" '
            f'data-pruebas="{escape(e["pruebas"], quote=True)}" data-pistas="{escape(pistas, quote=True)}">'
            f'<div class="ej-barra"><span class="ej-titulo">Tu código</span><span class="ej-botones">'
            f'<button type="button" class="b-run">▶ Ejecutar</button>'
            f'<button type="button" class="b-check">✔ Comprobar</button>{hint}'
            f'<button type="button" class="b-reset secundario">↺ Empezar de nuevo</button></span></div>'
            f'<textarea class="editor" spellcheck="false" aria-label="Escribí tu código acá" autocapitalize="off"></textarea>'
            f'<div class="ej-pistas" hidden></div><div class="ej-salida" hidden aria-live="polite"></div>'
            f'<div class="ej-pruebas" hidden aria-live="polite"></div></div>'
            f'<details class="solucion-det"><summary>Mostrar solución</summary><div class="solucion">'
            f'<pre class="codigo"><code>{sol}</code></pre>{salida}<div class="explica">{e["explicacion"]}</div></div></details></article>'
        )
    cuerpo = f"""
<h1>Práctica estática</h1>
<p class="bajada">Ejercicios con consigna, editor de código, pistas y solución. Escribí tu código, ejecutalo y usá <strong>Comprobar</strong> para que la página lo pruebe por vos.</p>
<div class="bloque-intro">
<p><strong>Cómo está organizada.</strong> {len(lista)} ejercicios en tres niveles que <em>repiten los mismos temas</em> con dificultad creciente:
<strong>nivel 1</strong> (completar y leer código), <strong>nivel 2</strong> (escribir clases y métodos) y
<strong>nivel 3</strong> (diseñar y combinar conceptos). Los ejercicios 🐞 <strong>cazaerrores</strong> traen código con un error para encontrar y corregir. Primero intentalo vos; si te trabás, pedí una pista. La solución queda oculta hasta que la abras.</p>
<p>Tu código se guarda en este navegador mientras estudiás.</p>
</div>
<div class="panel"><div class="filtros" role="group" aria-label="Filtrar por nivel">
<button type="button" data-filtro-nivel="0" aria-pressed="true">Todos los niveles</button>{filtros_nivel}
</div><div class="filtros" style="margin-top:.6rem" role="group" aria-label="Filtrar por tema">
<button type="button" data-filtro-tema="0" aria-pressed="true">Todos los temas</button>{filtros_tema}</div>
<div class="filtros" style="margin-top:.6rem" role="group" aria-label="Filtrar por tipo">
<button type="button" data-filtro-tipo="" aria-pressed="true">Todos los tipos</button>
<button type="button" data-filtro-tipo="error" aria-pressed="false">🐞 Solo cazaerrores</button></div>
<p class="progreso" id="contador" aria-live="polite"></p></div>
{"".join(items)}
"""
    script = """<script src="assets/editor.js"></script><script>
(function(){
  var nivel=0, tema=0, tipo='';
  function aplicar(){
    var n=0;
    document.querySelectorAll('.ejercicio').forEach(function(e){
      var ok=(!nivel||e.dataset.nivel==nivel)&&(!tema||e.dataset.tema==tema)&&(!tipo||e.dataset.tipo==tipo);
      e.hidden=!ok; if(ok)n++;
    });
    document.getElementById('contador').textContent=n+' ejercicio'+(n===1?'':'s')+' visible'+(n===1?'':'s');
  }
  function marcar(attr,valor){
    document.querySelectorAll('['+attr+']').forEach(function(b){ b.setAttribute('aria-pressed', b.getAttribute(attr)==valor?'true':'false'); });
  }
  document.addEventListener('click',function(ev){
    var b=ev.target.closest('button'); if(!b)return;
    if(b.hasAttribute('data-filtro-nivel')){nivel=+b.getAttribute('data-filtro-nivel');marcar('data-filtro-nivel',nivel);aplicar();}
    if(b.hasAttribute('data-filtro-tipo')){tipo=b.getAttribute('data-filtro-tipo');marcar('data-filtro-tipo',tipo);aplicar();}
    if(b.hasAttribute('data-filtro-tema')){tema=+b.getAttribute('data-filtro-tema');marcar('data-filtro-tema',tema);aplicar();}
  });
  aplicar();
})();
</script>"""
    pagina("practica-estatica.html", "Práctica estática", cuerpo, scripts=script)
    return len(lista)


def exportar_banco():
    datos = banco.exportar()
    with open(os.path.join(DOCS, "assets", "banco.js"), "w", encoding="utf-8") as f:
        f.write("window.BANCO = " + json.dumps(datos, ensure_ascii=False, indent=1) + ";\n")
    return datos


def main():
    os.makedirs(os.path.join(DOCS, "assets"), exist_ok=True)
    shutil.copyfile(os.path.join(AQUI, "runner.py"), os.path.join(DOCS, "assets", "runner.py"))
    for archivo, nombre, mod in TEORIA:
        construir_teoria(archivo, nombre, mod)
    datos = exportar_banco()
    construir_dinamica()
    construir_teoria(DOCENTE[0], DOCENTE[1], DOCENTE[2])
    n_ej = construir_estatica()
    open(os.path.join(DOCS, ".nojekyll"), "w").close()
    # los ejemplos de la teoría se guardan también como datos para las pruebas en navegador
    with open(os.path.join(RAIZ, "tests", "ejemplos.json"), "w", encoding="utf-8") as f:
        json.dump(plantilla.EJEMPLOS, f, ensure_ascii=False, indent=1)
    tipos = {}
    for q in datos:
        tipos[q["origen"]] = tipos.get(q["origen"], 0) + 1
    print(f"Sitio generado en {DOCS}")
    print(f"  ejemplos ejecutados: {len(plantilla.EJEMPLOS)}")
    print(f"  banco dinámico: {len(datos)} preguntas {tipos}")
    print(f"  ejercicios con pruebas verificadas: {n_ej}")


if __name__ == "__main__":
    main()
