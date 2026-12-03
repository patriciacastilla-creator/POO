# Programación Orientada a Objetos en Python

Sitio web para estudiantes teoría con ejemplos que se ejecutan en la página, práctica dinámica (preguntas distintas en cada intento) y práctica estática (ejercicios con editor, pruebas automáticas, pistas y solución).

## Publicar en GitHub Pages
1. En el repositorio: **Settings → Pages**.
2. *Source*: **Deploy from a branch** · Branch: **main** · Folder: **/docs** → Save.
3. Esperá 1–2 minutos y abrí la dirección que muestra GitHub.

> Python corre en el navegador con Pyodide (incluido en `docs/pyodide`). Hay que abrir el sitio por `http(s)`; con doble clic al archivo (`file://`) el editor no funciona.

## Contenido
Inicio · 1 Clases · 2 Encapsulamiento · 3 Herencia · 4 Abstracción · 5 Proyecto integrador · Práctica dinámica · Práctica estática (con ejercicios cazaerrores) · Guía docente. Incluye Modo clase (tecla C) para proyectar.

## Regenerar el sitio
```
pip install pygments
python3 generador/build.py
```
Cada ejemplo de la teoría se ejecuta al construir; las soluciones de los ejercicios se verifican con sus pruebas; las respuestas de la práctica dinámica se calculan ejecutando Python. Pruebas en navegador: `tests/navegador.py` y `tests/visual.py` (requieren Playwright).
