"""
Ejecutor de código de los alumnos. UN SOLO archivo para dos usos:
  * al construir el sitio (CPython) se ejecutan con él todos los ejemplos y se verifican las soluciones;
  * en el navegador (Pyodide, dentro de un Web Worker) se ejecuta este MISMO archivo (se copia a docs/assets/runner.py).
Así lo que se ve en la página y lo que corre el alumno usan exactamente la misma lógica.
"""
import builtins
import contextlib
import io
import sys
import json
import traceback

NOMBRE_ALUMNO = "<tu código>"

PISTAS = {
    "NameError": "Usaste un nombre que Python no conoce. Revisá que esté bien escrito (mayúsculas y minúsculas importan) y que lo hayas definido antes de usarlo.",
    "AttributeError": "Le pediste al objeto un atributo o método que no tiene. Revisá el nombre y si lo creaste en __init__ (con self.).",
    "TypeError": "Algo se usó con un tipo o una cantidad de argumentos incorrectos. Mirá cuántos parámetros espera el método (self no se cuenta al llamarlo).",
    "IndentationError": "Falta o sobra sangría (espacios al inicio). Todo lo que está dentro de una clase o método va con 4 espacios más.",
    "SyntaxError": "Hay un error de escritura: revisá los dos puntos (:), los paréntesis y las comillas de esa línea (y de la anterior).",
    "ZeroDivisionError": "Se dividió por cero.",
    "ValueError": "El valor tiene el tipo correcto pero no es válido para esa operación.",
    "KeyError": "Se pidió una clave que no existe en el diccionario.",
    "IndexError": "Se pidió una posición que no existe en la lista.",
    "RecursionError": "Una función se llamó a sí misma sin parar. Revisá que no te llames a vos mismo (por ejemplo, un método con el mismo nombre que el atributo).",
    "EOFError": "Este editor no puede pedir datos con input(). Escribí los valores directamente en el código.",
}


def _input_no_disponible(prompt=""):
    raise EOFError("input() no está disponible en este editor")


def _linea_del_alumno(exc):
    n = None
    for fr in traceback.extract_tb(exc.__traceback__):
        if fr.filename == NOMBRE_ALUMNO:
            n = fr.lineno
    return n


def formatear_error(exc):
    tipo = type(exc).__name__
    if isinstance(exc, SyntaxError) and exc.filename == NOMBRE_ALUMNO:
        linea = exc.lineno
        msg = exc.msg
    else:
        linea = _linea_del_alumno(exc)
        msg = str(exc)
    donde = f" (línea {linea})" if linea else ""
    pista = PISTAS.get(tipo)
    if pista is None:
        for base in type(exc).__mro__:
            if base.__name__ in PISTAS:
                pista = PISTAS[base.__name__]
                break
    return {"tipo": tipo, "mensaje": msg, "linea": linea, "texto": f"{tipo}: {msg}{donde}", "pista": pista or ""}


def correr(codigo, previos=(), pruebas=None):
    """Ejecuta `previos` en silencio, luego `codigo` capturando la salida y, si hay, las `pruebas`."""
    ns = {"__name__": "__main__", "input": _input_no_disponible}
    resultados = []

    def verificar(descripcion, condicion):
        try:
            ok = bool(condicion()) if callable(condicion) else bool(condicion)
            detalle = ""
        except Exception as e:  # una prueba que falla por una excepción también cuenta como no superada
            ok, detalle = False, f"{type(e).__name__}: {e}"
        resultados.append({"descripcion": descripcion, "ok": ok, "detalle": detalle})

    ns["verificar"] = verificar
    salida, error = io.StringIO(), None
    limite_anterior = sys.getrecursionlimit()
    sys.setrecursionlimit(min(limite_anterior, 200))   # una recursión infinita da RecursionError sin agotar la pila del navegador
    try:
        with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
            for p in previos:
                exec(compile(p, "<ejemplo previo>", "exec"), ns)
    except BaseException as e:
        return {"salida": "", "error": {"tipo": type(e).__name__, "mensaje": str(e), "linea": None,
                                        "texto": f"Error en el código de un ejemplo anterior: {type(e).__name__}: {e}", "pista": ""},
                "pruebas": []}
    with contextlib.redirect_stdout(salida), contextlib.redirect_stderr(salida):
        try:
            exec(compile(codigo, NOMBRE_ALUMNO, "exec"), ns)
            if pruebas:
                exec(compile(pruebas, "<pruebas>", "exec"), ns)
        except BaseException as e:
            error = formatear_error(e)
        finally:
            sys.setrecursionlimit(limite_anterior)
    return {"salida": salida.getvalue(), "error": error, "pruebas": resultados}


def correr_json(entrada_json):
    """Interfaz para el navegador: entra y sale texto JSON."""
    d = json.loads(entrada_json)
    return json.dumps(correr(d["codigo"], d.get("previos", ()), d.get("pruebas")), ensure_ascii=False)
