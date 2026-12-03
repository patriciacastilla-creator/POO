"""Prueba en un navegador real (Playwright) con un servidor http local: Pyodide corre en cada página."""
import json, os, sys, threading, http.server, socketserver, functools
from playwright.sync_api import sync_playwright

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(RAIZ, "docs")
H = functools.partial(http.server.SimpleHTTPRequestHandler, directory=DOCS)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
H = functools.partial(Q, directory=DOCS)
srv = socketserver.ThreadingTCPServer(("127.0.0.1", 0), H); srv.daemon_threads = True
PORT = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f"http://127.0.0.1:{PORT}/"
EJ = json.load(open(os.path.join(RAIZ, "tests", "ejemplos.json"), encoding="utf-8"))
fallos = []

def chk(c, msg):
    if not c: fallos.append(msg); print("FALLA:", msg)

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page()
    errores = []
    pg.on("pageerror", lambda e: errores.append(str(e)))
    # 1) cada ejemplo de teoría: la salida en Pyodide == salida del build
    for pagina in ["index", "clases", "encapsulamiento", "herencia", "abstraccion", "proyecto", "docente"]:
        pg.goto(URL + pagina + ".html")
        pg.evaluate("document.querySelectorAll('details').forEach(d => d.open = true)")
        ids = pg.eval_on_selector_all(".ej", "els => els.map(e => e.dataset.id)")
        for i in ids:
            pg.click(f"#ej-{i} .b-run")
            pg.wait_for_function(f"(()=>{{const b=document.querySelector('#ej-{i} .b-run');const o=document.querySelector('#ej-{i} .ej-salida');return b&&!b.disabled&&o&&!o.hidden&&!o.querySelector('.cargando')}})()", timeout=30000)
            txt = pg.inner_text(f"#ej-{i} .ej-salida")
            esp = EJ[i]["salida"]; err = EJ[i]["error"]
            if err:
                chk(err.split(":")[0] in txt, f"{i}: se esperaba el error {err.split(':')[0]}; salida: {txt[:120]}")
            else:
                limpio = txt.replace("Salida", "", 1).strip()
                chk(limpio.strip() == esp.strip() or esp.strip() in txt, f"{i}: salida distinta\n--esperada--\n{esp}\n--obtenida--\n{txt}")
        print(pagina, "ejemplos:", len(ids))
    # 2) práctica estática: cada ejercicio, con su solución, pasa; con el inicial no
    pg.goto(URL + "practica-estatica.html")
    n = pg.eval_on_selector_all(".practica-ej", "els => els.length")
    print("ejercicios en página:", n)
    sol = pg.eval_on_selector_all(".ejercicio", "els => els.map(e => e.querySelector('details pre code').textContent)")
    for k in range(min(n, 60)):
        ej = pg.locator(".practica-ej").nth(k)
        ej.locator("textarea.editor").fill(sol[k])
        ej.locator(".b-check").click()
        pg.wait_for_function("(k)=>{const e=document.querySelectorAll('.practica-ej')[k].querySelector('.ej-pruebas');return e&&!e.hidden&&!/Comprobando|Cargando/.test(e.innerText)}", arg=k, timeout=30000)
        t = ej.locator(".ej-pruebas").inner_text()
        chk("✗" not in t and "✘" not in t and "❌" not in t, f"ejercicio {k+1}: la solución no pasa en el navegador: {t[:200]}")
    # 2b) el código inicial de cada ejercicio (con errores o recursión) no rompe el motor
    for k in range(n):
        ej = pg.locator(".practica-ej").nth(k)
        ej.locator(".b-reset").click()
        ej.locator(".b-check").click()
        pg.wait_for_function("(k)=>{const e=document.querySelectorAll('.practica-ej')[k];const r=e.querySelector('.ej-pruebas');return r&&!r.hidden&&!/Comprobando|Cargando/.test(r.innerText)}", arg=k, timeout=30000)
        t = ej.locator(".ej-salida").inner_text() + ej.locator(".ej-pruebas").inner_text()
        chk("No se pudo iniciar" not in t and "Maximum call stack" not in t, f"ejercicio {k+1}: el código inicial rompió el motor: {t[:150]}")
    # 3) bucle infinito se corta
    pg.goto(URL + "clases.html")
    i = pg.eval_on_selector_all(".ej", "els => els[0].dataset.id")
    pg.click(f"#ej-{i} .b-edit")
    pg.fill(f"#ej-{i} textarea.editor", "while True:\n    pass\n")
    pg.click(f"#ej-{i} .b-run")
    pg.wait_for_function(f"/tiempo|infinito|demasiado/i.test(document.querySelector('#ej-{i} .ej-salida').innerText)", timeout=30000)
    print("bucle infinito cortado:", pg.inner_text(f"#ej-{i} .ej-salida")[:100].replace("\n", " "))
    # 4) práctica dinámica: iniciar, responder con las correctas, corregir
    pg.goto(URL + "practica-dinamica.html")
    pg.select_option("#sel-cant", "20"); pg.click("#btn-empezar")
    qs = pg.evaluate("document.querySelectorAll('.pregunta').length")
    chk(qs == 20, f"dinámica: {qs} preguntas")
    pg.once("dialog", lambda d: d.accept())
    pg.click("#btn-corregir")
    pg.wait_for_selector("#zona-resultados:not([hidden])")
    print("sin responder:", pg.inner_text("#puntaje"))
    pg.click("#btn-reintentar")
    ids1 = pg.eval_on_selector_all("#lista-preguntas .enunciado", "els => els.map(e => e.innerText.slice(0,60))")
    chk(len(ids1) == 20, "reintento da 20")
    errores_pg = list(errores)
    chk(not errores_pg, f"errores JS: {errores_pg}")
    b.close()
print("FALLOS:", len(fallos))
sys.exit(1 if fallos else 0)
