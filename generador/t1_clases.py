from plantilla import (actividad, analogia, autoevaluacion, c, codigo, definicion, errores, figura, hilo, lista, nota, p,
                       resumen, seccion, tabla, codigo_estatico)
import dibujos as D

TITULO = "1 · Clases y objetos en Python"
BAJADA = "Escribí tu primera clase, entendé qué hacen <code>__init__</code> y <code>self</code> y creá objetos independientes con sus atributos y métodos."

INTRO = (
    p("En el tema anterior viste <em>qué</em> es una clase. Ahora vas a ver <em>cómo se escribe</em>. Vamos de a poco: primero una clase vacía, "
      "después le damos datos, y por último le enseñamos a hacer cosas.")
)

S = []

# ------------------------------------------------------------------------------------------ 1
S.append(seccion(
    "primera-clase", "Tu primera clase",
    p("Una clase se declara con la palabra <code>class</code>, el nombre con mayúscula inicial, dos puntos y el cuerpo con sangría (4 espacios). "
      "Para crear un objeto, <strong>llamás a la clase como si fuera una función</strong>:"),
    codigo("clase_vacia", '''
        class Personaje:
            pass            # "pass" significa: todavía no hay nada acá

        luna = Personaje()      # creamos un objeto (instanciamos la clase)
        orco = Personaje()      # otro objeto, independiente del primero

        luna.nombre = "Luna"    # le agregamos atributos con el punto
        luna.vida = 100
        orco.nombre = "Orco"

        print(luna.nombre, luna.vida)
        print(orco.nombre)
        print(type(luna))
    ''', titulo="Una clase vacía y dos objetos"),
    p("Funciona, pero tiene un problema: nada nos obliga a darle atributos a cada objeto. Mirá qué pasa si nos olvidamos de la vida del orco:"),
    codigo("atributo_faltante", '''
        class Personaje:
            pass

        orco = Personaje()
        orco.nombre = "Orco"
        print(orco.nombre)
        print(orco.vida)      # ¡nunca le dimos vida!
    ''', falla=True, titulo="Un error muy común"),
    actividad("ejecuta", "Ejecutá el ejemplo anterior y leé el mensaje de error. ¿Qué tipo de error es (<code>AttributeError</code>, <code>NameError</code>…)? ¿En qué línea ocurre? "
                         "Arreglalo agregando la línea que falta.",
              "<p>Es un <code>AttributeError</code>: el objeto no tiene el atributo <code>vida</code>. Ocurre en la última línea. Se arregla agregando <code>orco.vida = 80</code> antes del <code>print</code>.</p>"
              "<p>La solución más prolija es que <strong>la clase se asegure de que todos los objetos nazcan con sus atributos</strong>. Eso lo hace <code>__init__</code>.</p>"),
))

# ------------------------------------------------------------------------------------------ 2
S.append(seccion(
    "init-self", "El constructor __init__ y la palabra self",
    p("El método especial <code>__init__</code> (dos guiones bajos, <em>init</em>, dos guiones bajos) se ejecuta <strong>automáticamente cada vez que se crea un objeto</strong>. "
      "Se lo llama <strong>constructor</strong> y sirve para darle a cada objeto sus atributos iniciales."),
    codigo("init_basico", '''
        class Personaje:
            def __init__(self, nombre, vida, ataque):
                self.nombre = nombre      # guardamos el dato en el objeto
                self.vida = vida
                self.ataque = ataque

        luna = Personaje("Luna", 100, 12)
        orco = Personaje("Orco", 80, 15)

        print(luna.nombre, luna.vida, luna.ataque)
        print(orco.nombre, orco.vida, orco.ataque)
    ''', titulo="Personaje con constructor"),
    p("Cuando escribís <code>Personaje(\"Luna\", 100, 12)</code> pasan tres cosas:"),
    lista("Python <strong>crea un objeto vacío</strong>.",
          "Llama a <code>__init__</code> pasándole ese objeto como primer parámetro (<code>self</code>) y después tus tres datos.",
          "Dentro de <code>__init__</code>, <code>self.nombre = nombre</code> <strong>guarda</strong> el dato dentro del objeto. Al final Python te devuelve el objeto ya armado.", ordenada=True),
    analogia("<code>self</code> significa <strong>«yo»</strong>, el objeto que está ejecutando el método. Cuando Luna dice «mi vida es 100», dice <code>self.vida</code>; "
             "cuando el Orco dice «mi vida es 80», también dice <code>self.vida</code>, pero se refiere a <em>su</em> vida. Es la misma frase, y cada uno la lee como propia."),
    codigo("self_es_el_objeto", '''
        class Demo:
            def presentarse(self):
                print("Yo soy", self.nombre)

        a = Demo()
        a.nombre = "A"
        b = Demo()
        b.nombre = "B"

        a.presentarse()         # self es a
        b.presentarse()         # self es b
        Demo.presentarse(a)     # es lo mismo que a.presentarse()
    ''', titulo="self es el objeto que llama al método"),
    nota("Al <strong>definir</strong> un método escribís <code>self</code> como primer parámetro, pero al <strong>llamarlo</strong> no lo escribís: Python lo pasa solo. "
         "Por eso <code>def atacar(self, otro)</code> se usa como <code>luna.atacar(orco)</code> (un solo argumento).", "Muy importante"),
    p("Los parámetros del constructor pueden tener <strong>valores por defecto</strong>, igual que cualquier función:"),
    codigo("init_defecto", '''
        class Personaje:
            def __init__(self, nombre, vida=100, ataque=10):
                self.nombre = nombre
                self.vida = vida
                self.ataque = ataque

        a = Personaje("Luna")                  # usa vida=100 y ataque=10
        b = Personaje("Orco", 80, 15)          # todos los datos
        c = Personaje("Hada", ataque=20)       # solo cambia el ataque

        print(a.nombre, a.vida, a.ataque)
        print(b.nombre, b.vida, b.ataque)
        print(c.nombre, c.vida, c.ataque)
    ''', titulo="Valores por defecto"),
    actividad("predeci", "Antes de ejecutar el ejemplo anterior, escribí en tu cuaderno qué tres líneas va a imprimir. Después ejecutalo y comprobá.",
              "<p>Debería imprimir: <code>Luna 100 10</code>, <code>Orco 80 15</code> y <code>Hada 100 20</code>. "
              "Si te equivocaste, fijate en cómo se usan los argumentos con nombre (<code>ataque=20</code>) para saltear la vida.</p>"),
    errores("Olvidarte de <code>self</code> como primer parámetro: <code>def atacar(otro)</code> da <code>TypeError</code>.",
            "Escribir <code>nombre = nombre</code> en lugar de <code>self.nombre = nombre</code>: el dato se guarda en una variable local que desaparece al terminar el constructor.",
            "Escribir mal el constructor (<code>__innit__</code>, <code>_init_</code>): Python no se queja, pero nunca lo ejecuta. Son <strong>dos</strong> guiones bajos de cada lado.",
            "Llamar a la clase sin los argumentos que pide el constructor: <code>Personaje()</code> da <code>TypeError</code>."),
))

# ------------------------------------------------------------------------------------------ 3
S.append(seccion(
    "metodos", "Métodos: lo que sabe hacer un objeto",
    p("Un <strong>método</strong> es una función escrita <em>dentro</em> de la clase, con <code>self</code> como primer parámetro. "
      "Dentro del método, <code>self</code> te da acceso a los atributos del objeto. Armemos el Personaje completo de nuestro juego:"),
    codigo("personaje_completo", '''
        class Personaje:
            def __init__(self, nombre, vida=100, ataque=10):
                self.nombre = nombre
                self.vida = vida
                self.ataque = ataque

            def esta_vivo(self):
                return self.vida > 0

            def recibir_dano(self, cantidad):
                self.vida = self.vida - cantidad
                if self.vida < 0:
                    self.vida = 0          # la vida nunca baja de cero

            def atacar(self, otro):
                print(self.nombre, "ataca a", otro.nombre, "y le saca", self.ataque)
                otro.recibir_dano(self.ataque)

            def curarse(self, cantidad):
                self.vida = self.vida + cantidad
                print(self.nombre, "se cura y ahora tiene", self.vida, "de vida")

            def mostrar_estado(self):
                print(self.nombre, "- vida:", self.vida, "- ataque:", self.ataque)

        luna = Personaje("Luna", 100, 12)
        orco = Personaje("Orco", 30, 15)

        luna.mostrar_estado()
        orco.mostrar_estado()
        luna.atacar(orco)
        luna.atacar(orco)
        luna.atacar(orco)
        orco.mostrar_estado()
        print("¿El orco sigue vivo?", orco.esta_vivo())
    ''', titulo="La clase Personaje con sus métodos"),
    hilo("Fijate que <code>atacar</code> usa a otro método (<code>recibir_dano</code>) del otro personaje. Los objetos <strong>colaboran</strong> entre sí pidiéndose cosas mediante sus métodos."),
    p("Dos tipos de métodos que conviene distinguir:"),
    tabla(["Tipo", "Qué hace", "Ejemplo"], [
        ["Los que <strong>hacen algo</strong> (cambian el estado o muestran)", "Modifican atributos o imprimen. Suelen no devolver nada.", "<code>recibir_dano(10)</code>, <code>mostrar_estado()</code>"],
        ["Los que <strong>responden una pregunta</strong>", "Devuelven un valor con <code>return</code>.", "<code>esta_vivo()</code> → <code>True</code> / <code>False</code>"],
    ]),
    actividad("modifica", "En el editor del ejemplo, agregá a la clase un método <code>subir_nivel(self)</code> que le sume 5 al ataque y 20 a la vida, e imprima un mensaje. "
                          "Luego hacé que <code>luna</code> suba de nivel y mostrá su estado.",
              codigo("sol_subir_nivel", '''
                  class Personaje:
                      def __init__(self, nombre, vida=100, ataque=10):
                          self.nombre = nombre
                          self.vida = vida
                          self.ataque = ataque

                      def subir_nivel(self):
                          self.ataque += 5
                          self.vida += 20
                          print(self.nombre, "subió de nivel")

                      def mostrar_estado(self):
                          print(self.nombre, "- vida:", self.vida, "- ataque:", self.ataque)

                      def atacar(self, otro):
                          print(self.nombre, "ataca")

                  luna = Personaje("Luna", 100, 12)
                  luna.subir_nivel()
                  luna.mostrar_estado()
              ''', titulo="Una solución posible")),
    errores("Escribir <code>vida</code> en lugar de <code>self.vida</code> dentro de un método: Python busca una variable local y da <code>NameError</code>.",
            "Llamar a un método sin paréntesis: <code>orco.esta_vivo</code> no ejecuta nada (devuelve el método). Tiene que ser <code>orco.esta_vivo()</code>.",
            "Imprimir con <code>print</code> dentro de un método que debería <em>devolver</em> un valor: así no podés usar el resultado después (por ejemplo, en un <code>if</code>)."),
))

# ------------------------------------------------------------------------------------------ 4
S.append(seccion(
    "varios-objetos", "Muchos objetos, cada uno con lo suyo",
    p("Cada objeto tiene <strong>sus propios</strong> atributos: cambiar la vida de uno no afecta a los demás. "
      "Además, como son objetos como cualquier otro, los podés guardar en listas, pasar a funciones y recorrer con <code>for</code>."),
    codigo("lista_objetos", '''
        luna = Personaje("Luna", 100, 12)
        orco = Personaje("Orco", 80, 15)
        hada = Personaje("Hada", 60, 20)

        equipo = [luna, orco, hada]          # una lista de objetos

        orco.recibir_dano(50)                # solo cambia la vida del orco

        for personaje in equipo:
            personaje.mostrar_estado()

        mas_fuerte = max(equipo, key=lambda x: x.ataque)
        print("El más fuerte es", mas_fuerte.nombre)
    ''', usa=("personaje_completo",), titulo="Una lista de personajes"),
    p("Un detalle muy importante: <strong>asignar un objeto no lo copia</strong>. Las variables guardan una <em>referencia</em> (como un control remoto) al mismo objeto:"),
    codigo("alias", '''
        a = Personaje("Luna", 100, 12)
        b = a                       # b apunta AL MISMO objeto, no hace una copia
        b.vida = 50
        print("vida de a:", a.vida)

        c = Personaje("Luna", 100, 12)   # un objeto nuevo, con los mismos datos
        print("¿a y b son el mismo objeto?", a is b)
        print("¿a y c son el mismo objeto?", a is c)
    ''', usa=("personaje_completo",), titulo="Dos variables, un solo objeto"),
    analogia("Pensá en un control remoto: si dos personas tienen control remoto de <em>la misma tele</em>, lo que hace una lo ve la otra. "
             "<code>b = a</code> le da a <code>b</code> otro control remoto <em>del mismo objeto</em>. Para tener un objeto distinto hay que <strong>crearlo</strong> de nuevo (<code>Personaje(...)</code>)."),
    actividad("predeci", "En el ejemplo de la lista, <code>orco.recibir_dano(50)</code> se ejecuta antes del <code>for</code>. ¿Qué vida va a mostrar el orco? ¿Y las demás? Predecilo y ejecutá para comprobarlo.",
              "<p>El orco muestra <strong>30</strong> (80 − 50) y los otros dos no cambian (100 y 60). Cada objeto tiene su propia <code>vida</code>.</p>"),
))

# ------------------------------------------------------------------------------------------ 5
S.append(seccion(
    "atributos-clase", "Atributos de instancia y atributos de clase",
    p("Hasta ahora, cada atributo (<code>self.vida</code>) pertenece a <strong>un objeto</strong>. También existen atributos que pertenecen a <strong>la clase entera</strong> y que "
      "comparten todos los objetos: se escriben dentro de la clase, <em>fuera</em> de los métodos."),
    codigo("atributo_clase", '''
        class Personaje:
            total = 0                     # atributo de CLASE: uno solo para todos
            VIDA_MAXIMA = 100             # una constante (se escribe en mayúsculas por convención)

            def __init__(self, nombre):
                self.nombre = nombre      # atributo de INSTANCIA: uno por objeto
                self.vida = Personaje.VIDA_MAXIMA
                Personaje.total += 1      # cada objeto nuevo suma 1 al contador de la clase

        a = Personaje("Luna")
        b = Personaje("Orco")
        c = Personaje("Hada")
        print("Personajes creados:", Personaje.total)
        print("También se puede leer desde un objeto:", a.total)
        print("Vida máxima:", Personaje.VIDA_MAXIMA)
    ''', titulo="Contar cuántos personajes se crearon"),
    tabla(["", "Atributo de instancia", "Atributo de clase"], [
        ["¿Dónde se declara?", "Dentro de <code>__init__</code>, con <code>self.</code>", "En el cuerpo de la clase, fuera de los métodos"],
        ["¿Cuántas copias hay?", "Una por cada objeto", "Una sola, compartida"],
        ["¿Cómo se accede?", "<code>objeto.atributo</code>", "<code>Clase.atributo</code> (o desde un objeto)"],
        ["Sirve para", "Datos propios (nombre, vida)", "Constantes y contadores generales"],
    ]),
    nota("<strong>Cuidado con las listas en atributos de clase.</strong> Si el atributo de clase es una lista (mutable), <em>todos</em> los objetos comparten la misma lista. Probalo:", "Trampa clásica"),
    codigo("lista_compartida", '''
        class MochilaMala:
            items = []                    # ¡una sola lista para todas las mochilas!

            def guardar(self, cosa):
                self.items.append(cosa)

        class MochilaBuena:
            def __init__(self):
                self.items = []           # una lista propia para cada mochila

            def guardar(self, cosa):
                self.items.append(cosa)

        m1 = MochilaMala()
        m2 = MochilaMala()
        m1.guardar("espada")
        print("Mochila mala 2:", m2.items)      # ¡apareció la espada en la otra mochila!

        b1 = MochilaBuena()
        b2 = MochilaBuena()
        b1.guardar("espada")
        print("Mochila buena 2:", b2.items)
    ''', titulo="El error de la lista compartida"),
    p("<strong>Regla práctica:</strong> los datos que son <em>propios de cada objeto</em> (sobre todo listas y diccionarios) se crean dentro de <code>__init__</code> con <code>self.</code>"),
))

# ------------------------------------------------------------------------------------------ 6
S.append(seccion(
    "str-repr", "Que los objetos se presenten solos: __str__ y __repr__",
    p("Si hacés <code>print(luna)</code> con una clase nueva, Python muestra algo poco amigable como <code>&lt;__main__.Personaje object at 0x7f...&gt;</code>. "
      "Podés decidir cómo se muestra un objeto definiendo el método especial <code>__str__</code> (para <em>personas</em>), que tiene que <strong>devolver un texto</strong>."),
    codigo("str_repr", '''
        class Personaje:
            def __init__(self, nombre, vida=100, ataque=10):
                self.nombre = nombre
                self.vida = vida
                self.ataque = ataque

            def __str__(self):                       # lo usa print() y str()
                return f"{self.nombre} (vida: {self.vida}, ataque: {self.ataque})"

            def __repr__(self):                      # lo usa Python al mostrar listas y en la consola
                return f"Personaje({self.nombre!r}, {self.vida}, {self.ataque})"

        luna = Personaje("Luna", 100, 12)
        orco = Personaje("Orco", 80, 15)

        print(luna)                 # usa __str__
        print([luna, orco])         # una lista muestra cada elemento con __repr__
        mensaje = "Jugador: " + str(luna)
        print(mensaje)
    ''', titulo="Objetos que se muestran bien"),
    tabla(["Método", "Para quién", "Se usa en"], [
        ["<code>__str__</code>", "El usuario (texto lindo y legible)", "<code>print(obj)</code>, <code>str(obj)</code>, f-strings"],
        ["<code>__repr__</code>", "El programador (texto preciso, para depurar)", "Mostrar listas de objetos, la consola, <code>repr(obj)</code>"],
    ]),
    actividad("modifica", "Cambiá el <code>__str__</code> para que muestre el nombre en mayúsculas y la vida con el texto «HP». Por ejemplo: <code>LUNA - 100 HP</code>. "
                          "Ejecutá y comprobá que cambió el resultado de <code>print(luna)</code> pero no el de la lista.",
              "<p>Se escribe <code>return f\"{self.nombre.upper()} - {self.vida} HP\"</code>. La lista no cambia porque usa <code>__repr__</code>, que no tocaste.</p>"),
    errores("Hacer <code>print</code> dentro de <code>__str__</code> en lugar de <code>return</code>: el método tiene que <em>devolver</em> el texto.",
            "Intentar unir un número al texto sin convertir: <code>\"vida: \" + self.vida</code> da <code>TypeError</code>. Usá f-strings o <code>str(self.vida)</code>."),
))

S.append(seccion(
    "cierre-clases", "Para cerrar el tema",
    autoevaluacion(
        ("¿Qué diferencia hay entre <code>nombre</code> y <code>self.nombre</code> dentro de <code>__init__</code>?",
         "<code>nombre</code> es el parámetro (una variable local que desaparece al terminar). <code>self.nombre</code> es el atributo guardado <em>en el objeto</em>, que sigue existiendo."),
        ("Si defino <code>def saludar(self, otro)</code>, ¿cuántos argumentos paso al llamarlo con <code>luna.saludar(orco)</code>?",
         "Uno solo (<code>orco</code>). El <code>self</code> lo pasa Python automáticamente: es <code>luna</code>."),
        ("¿Para qué sirve <code>__init__</code> y cuándo se ejecuta?",
         "Para dar los valores iniciales a los atributos. Se ejecuta automáticamente cada vez que se crea un objeto."),
        ("<code>b = a</code> donde <code>a</code> es un objeto: ¿se crea una copia?",
         "No. <code>a</code> y <code>b</code> apuntan al <strong>mismo</strong> objeto."),
    ),
    resumen("Se declara con <code>class Nombre:</code> y se crean objetos con <code>Nombre(...)</code>.",
            "<code>__init__(self, ...)</code> es el constructor: guarda los datos con <code>self.atributo = valor</code>.",
            "Los métodos son funciones dentro de la clase y siempre reciben <code>self</code> como primer parámetro.",
            "Cada objeto tiene sus propios atributos; los atributos de clase se comparten.",
            "<code>__str__</code> y <code>__repr__</code> definen cómo se muestra un objeto."),
    p("<strong>Siguiente paso:</strong> en <a href=\"encapsulamiento.html\">2 · Encapsulamiento</a> vas a evitar que alguien le ponga a un personaje <em>-500 de vida</em>."),
))

SECCIONES = S
