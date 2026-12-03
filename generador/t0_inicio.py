from plantilla import (actividad, analogia, autoevaluacion, c, codigo, definicion, errores, figura, hilo, lista, nota, p,
                       resumen, seccion, tabla)
import dibujos as D

TITULO = "Programación Orientada a Objetos en Python"
BAJADA = "Aprendé a pensar los programas como un mundo de objetos que tienen datos y hacen cosas. Todo con ejemplos que podés ejecutar y cambiar desde la página."

INTRO = (
    p("Este curso te lleva paso a paso desde la idea de <strong>objeto</strong> hasta construir un <strong>videojuego por turnos</strong> con clases, herencia y mucho más. "
      "No necesitás instalar nada: los ejemplos de cada página <strong>se ejecutan en el navegador</strong>.")
    + p("<strong>Antes de empezar</strong> tenés que saber lo básico de Python: variables, <code>if</code>, <code>for</code>/<code>while</code>, listas, diccionarios y funciones.")
)

S = []

# --------------------------------------------------------------------------------------------
S.append(seccion(
    "como-usar", "Cómo usar este sitio",
    p("Cada página tiene la misma estructura para que sepas qué esperar:"),
    lista("<strong>Idea clave</strong> con una analogía de la vida real.",
          "<strong>Ejemplos de código</strong> que podés ejecutar con <em>▶ Ejecutar</em> y cambiar con <em>✎ Editar y probar</em>.",
          "<strong>Actividades</strong> (🔮 Predecí, ▶ Ejecutá, 🔍 Investigá, ✏️ Modificá, 🛠 Creá) para aprender haciendo.",
          "<strong>Errores comunes</strong>, <strong>Chequeá lo que entendiste</strong> y <strong>En resumen</strong> al final de cada tema."),
    codigo("hola", '''
        # Probá este ejemplo: apretá ▶ Ejecutar.
        # Después apretá ✎ Editar y probar, cambiá el texto y ejecutá de nuevo.
        print("¡Hola, POO!")
        print("Estoy aprendiendo a programar con objetos")
    ''', titulo="Tu primer ejemplo ejecutable"),
    nota("La primera vez que ejecutás algo, la página carga Python (unos segundos). Después es inmediato. "
         "Si tu programa se queda en un bucle infinito, la página lo detiene sola a los 8 segundos.", "Tené en cuenta"),
    p("<strong>La ruta de aprendizaje</strong> (seguila en orden, cada tema usa lo anterior):"),
    '<div class="ruta">'
    '<a href="index.html"><strong>Inicio · Pensar en objetos</strong><span>Qué es un objeto y por qué lo usamos (esta página)</span></a>'
    '<a href="clases.html"><strong>1 · Clases</strong><span>Crear clases, atributos, métodos, <code>__init__</code> y <code>self</code></span></a>'
    '<a href="encapsulamiento.html"><strong>2 · Encapsulamiento</strong><span>Proteger los datos y validar</span></a>'
    '<a href="herencia.html"><strong>3 · Herencia</strong><span>Reutilizar clases y polimorfismo</span></a>'
    '<a href="abstraccion.html"><strong>4 · Abstracción</strong><span>Clases abstractas, composición y métodos especiales</span></a>'
    '<a href="proyecto.html"><strong>5 · Proyecto</strong><span>Armá tu propio juego por turnos</span></a>'
    '<a href="practica-dinamica.html"><strong>Práctica dinámica</strong><span>Preguntas que cambian cada vez</span></a>'
    '<a href="practica-estatica.html"><strong>Práctica estática</strong><span>Ejercicios con pistas y comprobación automática</span></a>'
    '</div>',
    analogia("Aprender a programar se parece a aprender a andar en bici o a tocar la guitarra: <strong>leer no alcanza</strong>. "
             "Por eso cada tema te pide que <em>predigas</em> qué va a pasar, <em>ejecutes</em>, <em>investigues</em>, <em>modifiques</em> y por último <em>crees</em> algo propio. "
             "Equivocarte es parte del proceso: los mensajes de error te van a ayudar."),
))

# --------------------------------------------------------------------------------------------
S.append(seccion(
    "objetos-cotidianos", "¿Qué es un objeto?",
    p("Mirá a tu alrededor. Casi todo lo que ves es un <strong>objeto</strong>: tu celular, una mochila, tu mascota, un compañero. "
      "Todos tienen dos cosas en común:"),
    definicion("Objeto", "Algo que tiene <strong>características</strong> (datos que lo describen) y <strong>comportamientos</strong> (cosas que sabe hacer)."),
    tabla(["Objeto", "Características (atributos)", "Comportamientos (métodos)"], [
        ["Celular", "marca, color, % de batería, contactos", "llamar, mandar mensaje, cargarse"],
        ["Mascota", "nombre, especie, edad, energía", "comer, dormir, jugar, hacer ruido"],
        ["Personaje de videojuego", "nombre, vida, ataque, nivel", "atacar, curarse, subir de nivel"],
    ]),
    p("En programación, un <strong>objeto</strong> junta en un mismo lugar los <strong>datos</strong> (a los que llamamos <strong>atributos</strong>) "
      "y las <strong>acciones</strong> (a las que llamamos <strong>métodos</strong>, que son funciones que pertenecen al objeto)."),
    hilo("A lo largo del curso vamos a construir <strong>La Arena de los Bytes</strong>, un juego de combate por turnos con guerreros, magos, enemigos y pociones. "
         "Cada personaje será un objeto con su <strong>nombre</strong>, su <strong>vida</strong> y su <strong>ataque</strong>, y con acciones como <strong>atacar</strong> o <strong>curarse</strong>."),
    actividad("pensa", "Pensá en una <strong>mascota virtual</strong> (como un tamagotchi). ¿Qué <strong>atributos</strong> y qué <strong>métodos</strong> le pondrías? Escribí al menos 3 de cada uno antes de ver la respuesta.",
              "<p>Una posible respuesta:</p><ul><li><strong>Atributos:</strong> nombre, especie, edad, hambre (0 a 10), energía, estado de ánimo.</li>"
              "<li><strong>Métodos:</strong> alimentar(), jugar(), dormir(), mostrar_estado().</li></ul>"
              "<p>No hay una única respuesta correcta: modelar es decidir qué es <em>importante</em> para tu programa.</p>"),
))

# --------------------------------------------------------------------------------------------
S.append(seccion(
    "sin-poo", "El problema: ¿cómo lo hacíamos hasta ahora?",
    p("Imaginá que querés guardar dos personajes de videojuego. Con lo que sabés de Python, podrías usar <strong>variables sueltas</strong> y una <strong>función</strong>:"),
    codigo("sin_poo", '''
        # Sin POO: cada dato es una variable suelta
        nombre1 = "Luna"
        vida1 = 100
        ataque1 = 12

        nombre2 = "Orco"
        vida2 = 80
        ataque2 = 15

        def atacar(nombre_atacante, ataque, nombre_victima, vida_victima):
            vida_victima = vida_victima - ataque
            print(nombre_atacante, "ataca a", nombre_victima, "y le deja", vida_victima, "de vida")
            return vida_victima

        vida2 = atacar(nombre1, ataque1, nombre2, vida2)
        vida1 = atacar(nombre2, ataque2, nombre1, vida1)
    ''', titulo="Dos personajes con variables sueltas"),
    actividad("pensa", "Ahora imaginá un juego con <strong>10 personajes</strong>. ¿Cuántas variables necesitarías? ¿Qué pasa si querés agregar un dato nuevo (por ejemplo, <em>defensa</em>)? ¿Y si te equivocás y le pasás a <code>atacar</code> la vida de otro personaje?",
              "<ul><li>Con 3 datos por personaje, serían <strong>30 variables</strong> con nombres casi iguales (nombre1, nombre2, … nombre10).</li>"
              "<li>Agregar <em>defensa</em> obliga a crear 10 variables más y a cambiar <strong>todas</strong> las llamadas a la función.</li>"
              "<li>Es muy fácil mezclar los datos de un personaje con los de otro: nada garantiza que <code>vida2</code> pertenezca a <code>nombre2</code>.</li></ul>"
              "<p>El problema es que los <strong>datos</strong> y las <strong>acciones</strong> que trabajan con ellos están <em>separados</em> y sin ninguna organización.</p>"),
    p("La <strong>programación orientada a objetos</strong> (POO) resuelve esto agrupando <em>datos + acciones</em> en una sola unidad: el objeto. "
      "Así, cada personaje lleva consigo su nombre, su vida, su ataque y sabe atacar. Más adelante vas a ver cómo se escribe; por ahora fijate cómo se vería el mismo programa:"),
    codigo("con_poo_adelanto", '''
        # ¡Adelanto! Todavía no hace falta que entiendas cómo se escribe la clase
        class Personaje:
            def __init__(self, nombre, vida, ataque):
                self.nombre = nombre
                self.vida = vida
                self.ataque = ataque

            def atacar(self, otro):
                otro.vida = otro.vida - self.ataque
                print(self.nombre, "ataca a", otro.nombre, "y le deja", otro.vida, "de vida")

        luna = Personaje("Luna", 100, 12)
        orco = Personaje("Orco", 80, 15)

        luna.atacar(orco)
        orco.atacar(luna)
    ''', titulo="El mismo programa, con objetos"),
    p("Fijate que el resultado es idéntico, pero ahora <code>luna</code> y <code>orco</code> son <em>objetos completos</em>: cada uno <strong>sabe</strong> cuánta vida tiene y <strong>sabe</strong> atacar. "
      "Para agregar un personaje nuevo alcanza con una línea."),
    actividad("modifica", "Usá <em>✎ Editar y probar</em> en el ejemplo anterior y <strong>creá un tercer personaje</strong> llamado <code>\"Hada\"</code> con 60 de vida y 20 de ataque. Hacé que ataque al orco. "
                         "¿Tuviste que tocar la clase?", "<p>Agregás dos líneas al final: <code>hada = Personaje(\"Hada\", 60, 20)</code> y <code>hada.atacar(orco)</code>. "
                         "No tocás la clase: <strong>una sola clase sirve para crear todos los personajes que quieras</strong>.</p>"),
))

# --------------------------------------------------------------------------------------------
S.append(seccion(
    "clase-y-objeto", "Clase y objeto: el molde y las galletitas",
    analogia("Una <strong>clase</strong> es como un <strong>molde de galletitas</strong>: define la forma. Los <strong>objetos</strong> son las galletitas que salen de ese molde. "
             "Con un molde hacés todas las galletitas que quieras; cada una es independiente (podés decorar una con chispas y otra no) pero todas tienen la misma forma."),
    definicion("Clase", "El <strong>plano o molde</strong> que describe qué atributos y qué métodos van a tener los objetos de un tipo."),
    definicion("Objeto (o instancia)", "Un <strong>ejemplar concreto</strong> creado a partir de una clase, con sus propios valores."),
    figura(D.molde_objetos("Personaje", ["nombre: str", "vida: int", "ataque: int"],
                           [("luna", ["Luna", 100, 12]), ("orco", ["Orco", 80, 15])]),
           "La clase Personaje es el molde; luna y orco son dos objetos independientes creados con ese molde."),
    p("Vocabulario que vas a usar todo el curso:"),
    tabla(["Palabra", "Qué significa", "Ejemplo"], [
        ["Clase", "El molde", "<code>Personaje</code>"],
        ["Objeto / instancia", "Un ejemplar creado con el molde", "<code>luna</code>, <code>orco</code>"],
        ["Atributo", "Un dato que guarda el objeto", "<code>luna.vida</code>"],
        ["Método", "Una acción que sabe hacer el objeto", "<code>luna.atacar(orco)</code>"],
        ["Instanciar", "Crear un objeto a partir de una clase", "<code>Personaje(\"Luna\", 100, 12)</code>"],
    ]),
    nota("Convención de Python: los nombres de las <strong>clases</strong> se escriben con la primera letra de cada palabra en mayúscula (<code>Personaje</code>, <code>MascotaVirtual</code>). "
         "Los objetos, atributos y métodos van en minúscula (<code>luna</code>, <code>vida</code>, <code>atacar</code>).", "Convención"),
    autoevaluacion(
        ("En la frase «el perro de mi vecino se llama Toby», ¿cuál es la clase y cuál es el objeto?",
         "La <strong>clase</strong> es <em>Perro</em> (la idea general) y el <strong>objeto</strong> es <em>Toby</em> (un perro concreto)."),
        ("¿Cuántos objetos podés crear con una misma clase?", "Todos los que quieras. Cada uno guarda sus propios valores."),
    ),
))

# --------------------------------------------------------------------------------------------
S.append(seccion(
    "todo-es-objeto", "Sorpresa: en Python ya usabas objetos",
    p("Aunque nunca escribiste una clase, ya venías usando objetos. En Python <strong>todo es un objeto</strong>: los números, los textos, las listas. "
      "Por eso podés escribir <code>texto.upper()</code> o <code>lista.sort()</code>: el punto <code>.</code> significa «al objeto de la izquierda pedile que ejecute este método»."),
    codigo("todo_objeto", '''
        numero = 7
        texto = "hola"
        lista = [3, 1, 2]

        print(type(numero))     # ¿de qué clase es cada objeto?
        print(type(texto))
        print(type(lista))

        print(texto.upper())    # método del objeto str
        lista.sort()            # método del objeto list
        print(lista)
    ''', titulo="Objetos que ya conocías"),
    actividad("investiga", "Ejecutá el ejemplo anterior. Después probá en el editor: <code>print(len(texto))</code>, <code>lista.append(10)</code> y <code>print(lista)</code>. "
                           "¿Cuáles son <em>métodos</em> (llevan punto) y cuáles son <em>funciones sueltas</em>?",
              "<p><code>upper()</code>, <code>sort()</code> y <code>append()</code> son <strong>métodos</strong>: se llaman con un punto después del objeto. "
              "<code>len()</code> y <code>print()</code> son <strong>funciones</strong>.</p>"),
    p("Lo nuevo de este curso es que ahora vas a <strong>crear tus propias clases</strong>, con los atributos y métodos que vos decidas."),
))

# --------------------------------------------------------------------------------------------
S.append(seccion(
    "modelar", "Actividad: modelar sin código",
    p("Antes de programar, los programadores <strong>dibujan</strong> las clases. En estos diagramas la caja de arriba es el nombre de la clase, "
      "la del medio los <strong>atributos</strong> y la de abajo los <strong>métodos</strong>."),
    figura('<div class="uml-fila">' + D.caja_clase("Personaje", ["nombre", "vida", "ataque"], ["atacar(otro)", "curarse(cantidad)", "esta_vivo()"]) + "</div>",
           "Diagrama de la clase Personaje."),
    actividad("crea", "En papel o en un cuaderno, dibujá el diagrama de estas tres clases (nombre, 3 atributos y 2 métodos cada una): "
                      "<strong>1)</strong> <code>Alumno</code>, <strong>2)</strong> <code>Cancion</code> (de una app de música), <strong>3)</strong> <code>Pelicula</code>.",
              '<p>Una posible solución (la tuya puede ser distinta y igualmente válida):</p>'
              + '<div class="uml-fila">'
              + D.caja_clase("Alumno", ["nombre", "curso", "notas"], ["promedio()", "agregar_nota(n)"])
              + D.caja_clase("Cancion", ["titulo", "artista", "duracion"], ["reproducir()", "mostrar_ficha()"])
              + D.caja_clase("Pelicula", ["titulo", "año", "calificacion"], ["calificar(n)", "es_para_todo_publico()"])
              + "</div>"),
    errores("Poner como atributo algo que se puede <em>calcular</em>. Por ejemplo, el <em>promedio</em> de un alumno no se guarda: se calcula con un método a partir de las notas.",
            "Confundir <strong>clase</strong> con <strong>objeto</strong>: «Luna» no es una clase, es un objeto de la clase <code>Personaje</code>.",
            "Poner en una clase cosas que no tienen que ver entre sí. Cada clase debería representar <em>una</em> idea clara."),
))

S.append(seccion(
    "resumen-inicio", "Para cerrar el tema",
    resumen("Un <strong>objeto</strong> agrupa <strong>datos</strong> (atributos) y <strong>acciones</strong> (métodos).",
            "Una <strong>clase</strong> es el molde; con ella se crean muchos <strong>objetos</strong> (instancias) independientes.",
            "La POO ordena los programas: cada objeto sabe lo suyo y no hace falta tener variables sueltas por todos lados.",
            "En Python todo es un objeto, y el punto <code>.</code> sirve para usar sus atributos y métodos."),
    p("<strong>Siguiente paso:</strong> en <a href=\"clases.html\">1 · Clases</a> vas a escribir tu primera clase paso a paso."),
))

SECCIONES = S
