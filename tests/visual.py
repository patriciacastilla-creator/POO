import os, threading, http.server, socketserver, functools, json
from playwright.sync_api import sync_playwright
RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=socketserver.ThreadingTCPServer(("127.0.0.1",0),functools.partial(Q,directory=os.path.join(RAIZ,"docs"))); srv.daemon_threads=True
threading.Thread(target=srv.serve_forever,daemon=True).start()
URL=f"http://127.0.0.1:{srv.server_address[1]}/"
OUT="/tmp/claude-0/shots"; os.makedirs(OUT,exist_ok=True)
paginas=["docente","index","clases","encapsulamiento","herencia","abstraccion","proyecto","practica-dinamica","practica-estatica"]
fallos=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for nombre,vp in [("movil",{"width":375,"height":800}),("escritorio",{"width":1280,"height":900})]:
        for esquema in ["light","dark"]:
            ctx=b.new_context(viewport=vp,color_scheme=esquema); pg=ctx.new_page()
            for pag in paginas:
                pg.goto(URL+pag+".html")
                ov=pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
                if ov>0: fallos.append(f"{nombre}/{esquema}/{pag}: desborde horizontal {ov}px")
                # texto SVG que se sale
                bad=pg.evaluate("""()=>{const out=[];document.querySelectorAll('svg').forEach((s,i)=>{const vb=s.viewBox.baseVal;s.querySelectorAll('text').forEach(t=>{const bb=t.getBBox();if(bb.x<-1||bb.x+bb.width>vb.width+1)out.push(t.textContent)})});return out}""")
                if bad: fallos.append(f"{nombre}/{esquema}/{pag}: texto SVG fuera: {bad[:3]}")
                if esquema=="light" or pag in("index",):
                    pg.screenshot(path=f"{OUT}/{nombre}-{esquema}-{pag}.png",full_page=(pag in("proyecto","index") and nombre=="movil" and esquema=="light"))
            ctx.close()
    # quiz: responder con las respuestas correctas
    pg=b.new_page(); pg.goto(URL+"practica-dinamica.html")
    pg.select_option("#sel-cant","20"); pg.click("#btn-empezar")
    banco={q["id"]:q for q in json.load(open("/dev/stdin")) } if False else None
    data=pg.evaluate("window.QUIZ.BANCO")
    por_texto={q["texto"]:q for q in data}
    n=pg.evaluate("document.querySelectorAll('#lista-preguntas .pregunta').length")
    for i in range(n):
        html=pg.evaluate(f"document.querySelector('#enun{i}').innerHTML")
        q=por_texto[html] if html in por_texto else None
        if q is None:
            # el navegador normaliza el HTML; comparar por el texto plano
            txt=pg.evaluate(f"document.querySelector('#enun{i}').innerText")
            q=[x for x in data if x["texto"] and pg.evaluate("(h)=>{const d=document.createElement('div');d.innerHTML=h;return d.innerText}",x["texto"])==txt][0] if False else None
        if q is None:
            fallos.append(f"no se identificó la pregunta {i}"); continue
        if q["formato"]=="opcion":
            opts=pg.evaluate(f"[...document.querySelectorAll('#q{i} label')].map(l=>l.innerHTML)")
            k=[j for j,o in enumerate(opts) if o.split('> ',1)[1].strip()==q["respuesta"] or q["respuesta"] in o][0]
            pg.click(f"#q{i} input[value='{k}']")
        elif q["formato"]=="salida":
            pg.fill(f"#q{i} textarea",q["respuesta"])
        else:
            pg.fill(f"#q{i} input[type=text]",q["respuesta"])
    pg.click("#btn-corregir"); pg.wait_for_selector("#zona-resultados:not([hidden])")
    puntaje=pg.inner_text("#puntaje"); print("puntaje con respuestas correctas:",puntaje)
    if not puntaje.startswith("20 / 20"): fallos.append("el quiz no dio 20/20: "+puntaje)
    pg.screenshot(path=f"{OUT}/quiz-resultados.png")
    b.close()
print("\n".join(fallos) or "SIN FALLOS VISUALES"); print(len(fallos))
