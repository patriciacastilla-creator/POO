/* Web Worker: ejecuta el Python de los alumnos con Pyodide, sin bloquear la página.
   La página puede terminar este worker si el programa no termina (bucle infinito). */
importScripts("../pyodide/pyodide.js");
let listo = (async () => {
  const py = await loadPyodide({ indexURL: "../pyodide/" });
  const src = await (await fetch("runner.py")).text();
  py.runPython(src);
  return py.globals.get("correr_json");
})();
onmessage = async (e) => {
  const { id, payload } = e.data;
  try {
    const correr = await listo;
    postMessage({ id, ok: true, resultado: JSON.parse(correr(JSON.stringify(payload))) });
  } catch (err) {
    postMessage({ id, ok: false, error: String(err) });
  }
};
listo.then(() => postMessage({ id: "listo" })).catch((err) => postMessage({ id: "falla", error: String(err) }));
