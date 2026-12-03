from plantilla import actividad, lista, nota, p, seccion, tabla

TITULO = "Guía para docentes"
BAJADA = "Planificación sugerida, preguntas para hacer en clase, errores frecuentes de los estudiantes y cómo evaluar. Pensada para 8 clases de unos 80 minutos."

INTRO = p("Esta guía es una propuesta: ajustala a tu grupo, a tus tiempos y a la cantidad de computadoras disponibles. "
          "Todo el material funciona en el navegador (sin instalar nada) y se puede proyectar con el <strong>Modo clase</strong> (botón arriba a la derecha, o tecla <kbd>C</kbd>).")

S = []

S.append(seccion(
    "recorrido", "Cómo está pensado el recorrido",
    p("Cada tema sigue la misma secuencia, para que los estudiantes sepan qué esperar:"),
    lista("<strong>Analogía</strong> de la vida cotidiana → idea en palabras.",
          "<strong>Ejemplo ejecutable</strong>: predecir, ejecutar, comparar (<em>predecí · ejecutá · investigá · modificá · creá · pensá</em>).",
          "<strong>Errores comunes</strong> y <strong>chequeo</strong> con respuestas ocultas.",
          "<strong>Práctica estática</strong> (ejercicios con pruebas automáticas y cazaerrores) y <strong>práctica dinámica</strong> (preguntas que cambian en cada intento).",
          ordenada=True),
    nota("El hilo conductor es un videojuego (personajes, vida, ataque). Termina en el <a href=\"proyecto.html\">proyecto integrador</a>, donde se juntan todos los conceptos.", "Hilo conductor")))

S.append(seccion(
    "planificacion", "Planificación sugerida (8 clases)",
    tabla(["Clase", "Objetivo", "Material del sitio", "Cierre / evidencia"], [
        ["1", "Distinguir clase y objeto; reconocer objetos en la vida cotidiana", "<a href=\"index.html\">Inicio</a> completo", "Cada estudiante modela en papel una «clase» (por ejemplo Celular) con atributos y métodos"],
        ["2", "Escribir clases con <code>__init__</code>, atributos y métodos", "<a href=\"clases.html\">Clases</a> (hasta «self»)", "Ejercicios de nivel 1 del tema 1"],
        ["3", "Trabajar con varios objetos: listas, alias, atributos de clase, <code>__str__</code>", "<a href=\"clases.html\">Clases</a> (resto)", "Ejercicios de nivel 2 del tema 1 y 1 cazaerrores"],
        ["4", "Proteger los datos: guion bajo, propiedades, setters", "<a href=\"encapsulamiento.html\">Encapsulamiento</a>", "Ejercicios del tema 2 (niveles 1 y 2)"],
        ["5", "Reutilizar con herencia; polimorfismo", "<a href=\"herencia.html\">Herencia</a>", "Ejercicios del tema 3 y cazaerrores de herencia"],
        ["6", "Clases abstractas, composición y métodos especiales", "<a href=\"abstraccion.html\">Abstracción</a>", "Ejercicios de los temas 4 y 5; tabla de los 4 pilares"],
        ["7", "Proyecto: diseñar y programar los pasos 0 a 3", "<a href=\"proyecto.html\">Proyecto</a>", "Diagrama de clases del grupo + código funcionando"],
        ["8", "Proyecto: Arena, desafíos, presentación y evaluación", "<a href=\"proyecto.html\">Proyecto</a> + rúbrica", "Presentación oral y práctica dinámica como cierre individual"],
    ]),
    nota("Si tenés menos clases, hacé las clases 2 y 3 en una sola y reducí el proyecto a los pasos 1 a 3 sin la Arena.", "Con poco tiempo")))

S.append(seccion(
    "preguntas", "Preguntas para hacer en clase",
    p("Sirven para verificar comprensión <em>antes</em> de que ejecuten el código. Pedí que respondan en voz alta o en un papel, y recién después ejecuten."),
    tabla(["Tema", "Preguntas"], [
        ["Clases y objetos", "¿Qué diferencia hay entre la clase y el objeto? · Si creo dos objetos de la misma clase, ¿comparten sus atributos? · ¿Qué es <code>self</code>?"],
        ["Encapsulamiento", "¿Qué pasaría si cualquiera pudiera poner vida = −500? · ¿Por qué el guion bajo no impide realmente el acceso?"],
        ["Herencia", "¿Qué relación hay entre Guerrero y Personaje: «es un» o «tiene un»? · ¿Qué pasa si la subclase no llama a <code>super().__init__</code>?"],
        ["Polimorfismo", "Si la lista tiene un Perro y un Gato, ¿qué hace <code>for a in lista: a.hablar()</code>? ¿Por qué no hace falta un <code>if</code>?"],
        ["Abstracción y composición", "¿Por qué no podemos crear un objeto de una clase abstracta? · ¿Un Auto <em>es un</em> Motor o <em>tiene un</em> Motor?"],
        ["Métodos especiales", "¿Qué muestra <code>print(objeto)</code> si no hay <code>__str__</code>? · ¿Qué diferencia hay entre un atributo de clase y uno de instancia?"],
    ])))

S.append(seccion(
    "errores", "Errores frecuentes y cómo reconocerlos",
    p("Los mensajes de Python están en inglés; el editor del sitio agrega una <strong>pista en español</strong>. Estos son los tropiezos más comunes y qué conviene preguntar al estudiante:"),
    tabla(["Lo que se ve", "Causa más probable", "Qué preguntarle"], [
        ["<code>TypeError: ... takes 1 positional argument but 2 were given</code>", "Método definido sin <code>self</code>", "¿Cuántos parámetros recibe el método y cuántos le pasás vos?"],
        ["<code>AttributeError: ... has no attribute 'nombre'</code>", "Falta <code>self.</code> en <code>__init__</code>, o <code>__init__</code> de la clase base no se llamó", "¿Dónde se crea ese atributo? ¿Se ejecutó esa línea?"],
        ["<code>NameError: name 'x' is not defined</code>", "Usar un atributo sin <code>self.</code> dentro de un método", "¿Esa variable existe solo dentro del método o es del objeto?"],
        ["Dos objetos «comparten» una lista", "La lista está en la clase, no en <code>__init__</code>", "¿Dónde se escribió la lista: dentro o fuera de <code>__init__</code>?"],
        ["Cambiar «una copia» cambia el original", "<code>b = a</code> no copia el objeto", "¿Cuántos objetos se crearon en este programa?"],
        ["<code>RecursionError</code> en un setter o método", "El setter se asigna a sí mismo, o el método se llama a sí mismo", "¿En qué atributo se guarda de verdad el valor?"],
        ["<code>TypeError: Can't instantiate abstract class</code>", "Falta implementar un método abstracto (o tiene otro nombre)", "¿Qué métodos exige la clase base?"],
        ["La subclase no usa su método nuevo", "Error de tipeo en el nombre (no sobrescribe)", "¿El nombre es exactamente igual al de la clase base?"],
    ]),
    nota("Los ejercicios 🐞 <strong>Cazaerrores</strong> de la <a href=\"practica-estatica.html\">práctica estática</a> reproducen justamente estos errores. Son muy buenos para trabajar en parejas.", "Material de apoyo")))

S.append(seccion(
    "practica", "Cómo usar las prácticas",
    lista("<strong>Práctica estática:</strong> cada ejercicio tiene editor, botón «Comprobar» (pruebas automáticas), pistas escalonadas y solución con explicación. Los filtros permiten elegir tema, nivel o solo cazaerrores. Lo que escribe cada estudiante se guarda en su navegador.",
          "<strong>Práctica dinámica:</strong> las preguntas cambian en cada intento; sirve como evaluación formativa, tarea o repaso. Al corregir muestra la respuesta del estudiante, la correcta y una explicación. Si una respuesta equivalente se marca como incorrecta, el estudiante puede marcarla como equivalente.",
          "<strong>Sugerencia de uso:</strong> primero nivel 1 en clase con pistas; nivel 2 en parejas; nivel 3 y cazaerrores como desafío o tarea.",
          "<strong>Respuestas:</strong> están en cada ejercicio, dentro de «Mostrar solución». Podés proyectarlas con el Modo clase para corregir en el pizarrón."),
    actividad("pensa", "<strong>Tip de aula:</strong> pedí a los estudiantes que, antes de pulsar «Comprobar», escriban en un papel qué esperan que pase. Esa predicción es la parte del aprendizaje que más rinde.")))

S.append(seccion(
    "evaluacion", "Evaluación",
    p("Proponemos combinar tres evidencias:"),
    tabla(["Instrumento", "Qué mide", "Cómo"], [
        ["Práctica dinámica (15–20 preguntas)", "Comprensión conceptual y lectura de código", "Individual, sin ayuda; el estudiante te muestra el puntaje o la pantalla de resultados"],
        ["Ejercicios de la práctica estática", "Escribir y corregir código", "Elegí 3 o 4 (uno por nivel) y revisá el código; las pruebas automáticas orientan pero no reemplazan tu mirada"],
        ["Proyecto integrador", "Diseño y uso conjunto de los 4 pilares", "Rúbrica al final de la página del <a href=\"proyecto.html\">proyecto</a> (en desarrollo / logrado / destacado) + presentación oral"],
    ]),
    nota("Las pruebas automáticas verifican <em>resultados</em>, no el estilo ni el diseño. Complementalas con preguntas orales del tipo «¿por qué elegiste herencia y no composición?».", "Ojo")))

S.append(seccion(
    "adaptaciones", "Adaptaciones",
    tabla(["Si el grupo…", "Podés…"], [
        ["Necesita más apoyo", "Quedarte en los niveles 1 y 2, usar las pistas completas, trabajar en parejas (uno escribe, otro dicta), y hacer el proyecto solo hasta el paso 2."],
        ["Avanza rápido", "Pasar a los niveles 3 y a los cazaerrores; proponer los desafíos ⭐⭐⭐ del proyecto (clase abstracta de habilidades, <code>__lt__</code> y ranking)."],
        ["Tiene pocas computadoras", "Proyectar con el Modo clase, resolver colectivamente y que cada pareja rote por la computadora."],
        ["No tiene internet estable", "Una vez abierto, el sitio funciona sin conexión mientras se mantenga la pestaña; también se puede servir desde la carpeta <code>docs</code> con <code>python -m http.server</code>."],
    ])))

SECCIONES = S
