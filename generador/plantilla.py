"""Bloques HTML para escribir el contenido y ejemplos de código EJECUTADOS al construir el sitio."""
import json
import textwrap
from html import escape

from pygments import highlight
from pygments.formatters import HtmlFormatter
from pygments.lexers import PythonLexer

import runner

EJEMPLOS = {}          # id -> dict(codigo, salida, previos[codigo...], error)
_FORM = HtmlFormatter(nowrap=True, classprefix="t-")


def resaltar(py):
    return highlight(py, PythonLexer(), _FORM).rstrip("\n")


def _attr(s):
    return escape(s, quote=True)


def codigo(id_, py, usa=(), titulo=None, falla=False, mostrar_salida_estatica=False):
    """Ejemplo ejecutable. `usa` = ids de ejemplos que se ejecutan antes, en silencio y en ese orden.
    falla=True: se espera que termine con un error (se verifica que realmente lo dé)."""
    assert id_ not in EJEMPLOS, f"id de ejemplo repetido: {id_}"
    py = textwrap.dedent(py).strip("\n")
    previos = [EJEMPLOS[u]["codigo"] for u in usa]
    r = runner.correr(py, previos)
    if falla:
        assert r["error"], f"el ejemplo {id_} debía fallar y no falló"
    else:
        assert not r["error"], f"el ejemplo {id_} falló: {r['error']['texto']}"
    EJEMPLOS[id_] = dict(codigo=py, salida=r["salida"].rstrip("\n"), previos=previos,
                         error=r["error"]["texto"] if r["error"] else None)
    cab = f'<span class="ej-titulo">{titulo}</span>' if titulo else '<span class="ej-titulo">Ejemplo</span>'
    html = (
        f'<div class="ej" id="ej-{id_}" data-id="{id_}" data-codigo="{_attr(py)}" data-previos="{_attr(json.dumps(previos, ensure_ascii=False))}">'
        f'<div class="ej-barra">{cab}<span class="ej-botones">'
        f'<button type="button" class="b-run">▶ Ejecutar</button>'
        f'<button type="button" class="b-edit secundario">✎ Editar y probar</button>'
        f'<button type="button" class="b-reset secundario" hidden>↺ Volver al original</button></span></div>'
        f'<pre class="codigo"><code>{resaltar(py)}</code></pre>'
        f'<textarea class="editor" hidden spellcheck="false" aria-label="Editor de código" autocapitalize="off" autocomplete="off"></textarea>'
        f'<div class="ej-salida" hidden aria-live="polite"></div></div>'
    )
    return html


def codigo_estatico(py, titulo=None):
    """Código para leer (no se ejecuta)."""
    py = textwrap.dedent(py).strip("\n")
    cab = f'<div class="etq">{titulo}</div>' if titulo else ""
    return f'<div class="solo-lectura">{cab}<pre class="codigo"><code>{resaltar(py)}</code></pre></div>'


def salida_esperada(id_, titulo="Salida"):
    """Muestra la salida real (calculada al construir) de un ejemplo ya definido."""
    s = EJEMPLOS[id_]["salida"]
    return f'<div class="salida-fija"><div class="etq">{titulo}</div><pre class="out">{escape(s)}</pre></div>'


def p(texto):
    return f"<p>{texto}</p>"


def lista(*items, ordenada=False):
    tag = "ol" if ordenada else "ul"
    return f"<{tag}>" + "".join(f"<li>{i}</li>" for i in items) + f"</{tag}>"


def definicion(termino, texto):
    return f'<div class="definicion"><strong>{termino}.</strong> {texto}</div>'


def nota(texto, titulo="Ojo"):
    return f'<div class="nota"><strong>{titulo}.</strong> {texto}</div>'


def analogia(texto):
    return f'<div class="analogia"><span class="etq-analogia">Una analogía</span>{texto}</div>'


def hilo(texto):
    return f'<div class="hilo"><span class="etq-hilo">En nuestro videojuego</span>{texto}</div>'


def errores(*items):
    li = "".join(f"<li>{i}</li>" for i in items)
    return f'<div class="errores"><strong>Errores comunes</strong><ul>{li}</ul></div>'


def resumen(*items):
    li = "".join(f"<li>{i}</li>" for i in items)
    return f'<div class="resumen-tema"><strong>En resumen</strong><ul>{li}</ul></div>'


TIPOS_ACT = {
    "predeci": ("🔮", "Predecí"),
    "ejecuta": ("▶", "Ejecutá"),
    "investiga": ("🔍", "Investigá"),
    "modifica": ("✏️", "Modificá"),
    "crea": ("🛠", "Creá"),
    "pensa": ("💭", "Pensá"),
}


def actividad(tipo, texto, respuesta=None):
    """Actividad guiada (PRIMM: Predecir, Ejecutar, Investigar, Modificar, Crear). La respuesta queda oculta."""
    ic, nombre = TIPOS_ACT[tipo]
    resp = f'<details class="resp"><summary>Ver respuesta</summary><div>{respuesta}</div></details>' if respuesta else ""
    return f'<div class="actividad act-{tipo}"><span class="etq-act">{ic} {nombre}</span>{texto}{resp}</div>'


def autoevaluacion(*preguntas):
    """Preguntas rápidas de comprensión: lista de (pregunta, respuesta) con respuesta oculta."""
    items = "".join(f'<li>{q}<details class="resp"><summary>Ver respuesta</summary><div>{a}</div></details></li>' for q, a in preguntas)
    return f'<div class="chequeo"><strong>Chequeá lo que entendiste</strong><ol>{items}</ol></div>'


def tabla(encabezados, filas):
    h = "".join(f"<th>{c}</th>" for c in encabezados)
    cuerpo = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in fila) + "</tr>" for fila in filas)
    return f'<div class="tabla-wrap"><table><thead><tr>{h}</tr></thead><tbody>{cuerpo}</tbody></table></div>'


def figura(contenido, leyenda):
    return f"<figure>{contenido}<figcaption>{leyenda}</figcaption></figure>"


def seccion(id_, titulo, *partes):
    return (id_, titulo, "".join(partes))


def codigo_inline(txt):
    return f"<code>{escape(txt)}</code>"


c = codigo_inline
