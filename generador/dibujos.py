"""Diagramas de clases (estilo UML simplificado) en HTML/SVG, con ancho ajustado al texto."""
from html import escape

CW = 8.2      # ancho aproximado de un carácter (px) en la fuente monoespaciada del diagrama
LH = 20


def _w(lineas, minimo=120):
    return max(minimo, int(max(len(l) for l in lineas) * CW) + 24)


def caja_clase(nombre, atributos=(), metodos=(), resaltar=False):
    """Caja de clase en HTML (se adapta al ancho disponible)."""
    a = "".join(f"<li>{escape(x)}</li>" for x in atributos) or '<li class="vacio">&nbsp;</li>'
    m = "".join(f"<li>{escape(x)}</li>" for x in metodos) or '<li class="vacio">&nbsp;</li>'
    cl = "uml-clase" + (" resaltada" if resaltar else "")
    return (f'<div class="{cl}"><div class="uml-nombre">{escape(nombre)}</div>'
            f'<ul class="uml-attr">{a}</ul><ul class="uml-met">{m}</ul></div>')


def fila_cajas(cajas):
    return '<div class="uml-fila">' + "".join(cajas) + "</div>"


def molde_objetos(clase, atributos, objetos):
    """Una clase (molde) y varios objetos creados a partir de ella: objetos = [(nombre, [valores])]."""
    cab = caja_clase(clase, atributos, [])
    objs = "".join(
        '<div class="uml-objeto"><div class="uml-nombre">' + escape(n) + " : " + escape(clase) + "</div><ul class=\"uml-attr\">"
        + "".join(f"<li>{escape(a.split(':')[0].strip())} = {escape(str(v))}</li>" for a, v in zip(atributos, vals)) + "</ul></div>"
        for n, vals in objetos)
    return f'<div class="molde"><div class="molde-clase">{cab}<div class="molde-flecha">crea ➜</div></div><div class="molde-objetos">{objs}</div></div>'


def svg_herencia(padre, hijos, titulo="Herencia"):
    """padre/hijos: (nombre, [lineas]) -> diagrama con flechas vacías de hijo a padre."""
    def caja(nombre, lineas):
        txt = [nombre] + list(lineas)
        return _w(txt), LH * (len(txt)) + 14, txt
    wp, hp, tp = caja(*padre)
    cajas = [caja(*h) for h in hijos]
    sep = 24
    total = sum(w for w, _, _ in cajas) + sep * (len(cajas) - 1)
    ancho = max(total, wp) + 20
    ypadre, yhijo = 10, 10 + hp + 70
    alto = yhijo + max(h for _, h, _ in cajas) + 12
    cx = ancho / 2
    partes = []

    def dibujar(x, y, w, h, txt):
        partes.append(f'<rect class="uml-r" x="{x:.0f}" y="{y}" width="{w}" height="{h}" rx="6"/>')
        partes.append(f'<line class="uml-l" x1="{x:.0f}" y1="{y + LH + 6}" x2="{x + w:.0f}" y2="{y + LH + 6}"/>')
        for i, t in enumerate(txt):
            cls = "uml-t uml-tn" if i == 0 else "uml-t"
            ty = y + 18 + (LH * i if i == 0 else LH * i + 6)
            partes.append(f'<text class="{cls}" x="{x + w / 2:.0f}" y="{ty}" text-anchor="middle">{escape(t)}</text>')
    dibujar(cx - wp / 2, ypadre, wp, hp, tp)
    x = (ancho - total) / 2
    for w, h, t in cajas:
        hx = x + w / 2
        partes.append(f'<path class="uml-flecha" d="M{hx:.0f} {yhijo} L{hx:.0f} {yhijo - 28} L{cx:.0f} {ypadre + hp + 14} M{cx - 8:.0f} {ypadre + hp + 24} L{cx:.0f} {ypadre + hp + 8} L{cx + 8:.0f} {ypadre + hp + 24}" fill="none"/>')
        dibujar(x, yhijo, w, h, t)
        x += w + sep
    return (f'<svg class="dibujo" viewBox="0 0 {int(ancho)} {alto}" role="img" aria-label="{escape(titulo)}" '
            f'xmlns="http://www.w3.org/2000/svg"><title>{escape(titulo)}</title>{"".join(partes)}</svg>')
