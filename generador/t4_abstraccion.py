from plantilla import (actividad, analogia, autoevaluacion, c, codigo, definicion, errores, figura, hilo, lista, nota, p,
                       resumen, seccion, tabla)
import dibujos as D

TITULO = "4 · Abstracción, composición y métodos especiales"
BAJADA = "Completá tu caja de herramientas: clases que son solo un «contrato», objetos formados por otros objetos, y métodos especiales que hacen que tus clases se usen como las de Python."

INTRO = (
    p("Ya conocés dos pilares (encapsulamiento y herencia) y medio (polimorfismo). Acá cerramos el cuarto pilar, la <strong>abstracción</strong>, "
      "y sumamos dos herramientas muy usadas: la <strong>composición</strong> y los <strong>métodos especiales</strong>.")
)

S = []

# ------------------------------------------------------------------------------------------ 1
S.append(seccion(
    "abstraccion", "Abstracción: mostrar lo esencial",
    analogia("Para manejar un auto usás el volante, los pedales y la palanca. No necesitás saber cómo funciona el motor por dentro. "
             "El auto <strong>abstrae</strong> la complejidad: te muestra solo lo esencial para usarlo. Una buena clase hace lo mismo: ofrece <em>qué</em> se puede hacer y esconde <em>cómo</em> se hace."),
    definicion("Abstracción", "Quedarse con las características <strong>esenciales</strong> de algo para el problema que estás resolviendo e ignorar el resto. "
               "Por ejemplo, para el juego un <code>Personaje</code> necesita vida y ataque, pero no su color de pelo ni su fecha de cumpleaños."),
    p("A veces queremos una clase que sea solo un <strong>contrato</strong>: que diga «toda habilidad tiene que poder <em>usarse</em>» sin decir cómo. Esas son las <strong>clases abstractas</strong>. "
      "En Python se crean con el módulo <code>abc</code> y el decorador <code>@abstractmethod</code>:"),
    codigo("abc_habilidad", '''
        from abc import ABC, abstractmethod

        class Habilidad(ABC):                      # clase abstracta: un contrato
            def __init__(self, nombre, costo):
                self.nombre = nombre
                self.costo = costo

            @abstractmethod
            def usar(self, objetivo):              # método abstracto: sin código, obliga a las hijas
                """Cada habilidad define qué hace."""

        class BolaDeFuego(Habilidad):
            def __init__(self):
                super().__init__("Bola de fuego", 10)

            def usar(self, objetivo):
                objetivo.vida = max(0, objetivo.vida - 30)
                print(f"{self.nombre}: -30 de vida a {objetivo.nombre}")

        class Curacion(Habilidad):
            def __init__(self):
                super().__init__("Curación", 5)

            def usar(self, objetivo):
                objetivo.vida += 20
                print(f"{self.nombre}: +20 de vida a {objetivo.nombre}")

        class Blanco:                              # un objetivo simple para probar
            def __init__(self, nombre, vida):
                self.nombre = nombre
                self.vida = vida

        try:
            h = Habilidad("genérica", 1)           # ¿se puede crear un objeto de la clase abstracta?
        except TypeError:
            print("No se pueden crear objetos de una clase abstracta")

        muneco = Blanco("Muñeco", 100)
        for habilidad in [BolaDeFuego(), Curacion()]:
            habilidad.usar(muneco)                 # polimorfismo otra vez
        print("Vida final:", muneco.vida)
    ''', titulo="Una clase abstracta Habilidad"),
    p("La clase abstracta <strong>obliga</strong> a que todas sus hijas implementen <code>usar</code>. Si una se olvida, Python lo detecta apenas intentás crear el objeto:"),
    codigo("abstracta_incompleta", '''
        class Hechizo(Habilidad):
            pass                                   # ¡se olvidó de escribir usar()!

        h = Hechizo("Rayo", 8)
    ''', usa=("abc_habilidad",), falla=True, titulo="Una hija que no cumple el contrato"),
    actividad("ejecuta", "Ejecutá el ejemplo anterior y leé el error. Después agregale a <code>Hechizo</code> un método <code>usar</code> que imprima un mensaje y comprobá que ya se puede crear el objeto.",
              "<p>El error es un <code>TypeError</code>: no se puede crear un objeto de la clase porque quedó un método abstracto sin implementar. "
              "Con <code>def usar(self, objetivo): print(\"¡Rayo!\")</code> el error desaparece.</p>"),
    nota("Las clases abstractas sirven para <strong>diseñar</strong>: definen el «idioma común» que tienen que hablar todas las clases de una familia. "
         "Por eso aparecen siempre junto con la herencia y el polimorfismo.", "¿Para qué sirven?"),
))

# ------------------------------------------------------------------------------------------ 2
S.append(seccion(
    "composicion", "Composición: objetos que tienen objetos",
    p("En el tema anterior vimos que la herencia expresa «<strong>es un</strong>». La <strong>composición</strong> expresa «<strong>tiene un</strong>»: "
      "un objeto se arma <em>usando otros objetos</em> como atributos."),
    figura('<div class="uml-fila">' + D.caja_clase("Personaje", ["nombre", "inventario"], []) + '<div class="molde-flecha">tiene un ➜</div>'
           + D.caja_clase("Inventario", ["capacidad", "items"], ["agregar(item)", "peso_total()"]) + '<div class="molde-flecha">tiene muchos ➜</div>'
           + D.caja_clase("Item", ["nombre", "peso", "valor"], []) + "</div>",
           "Un Personaje tiene un Inventario y el Inventario tiene Items. Ninguna de estas clases hereda de otra."),
    codigo("composicion", '''
        class Item:
            def __init__(self, nombre, peso, valor):
                self.nombre = nombre
                self.peso = peso
                self.valor = valor

        class Inventario:
            def __init__(self, capacidad):
                self.capacidad = capacidad
                self.items = []                      # una lista de objetos Item

            def peso_total(self):
                return sum(item.peso for item in self.items)

            def agregar(self, item):
                if self.peso_total() + item.peso > self.capacidad:
                    print(f"No entra {item.nombre}: la mochila está llena")
                    return False
                self.items.append(item)
                print(f"Guardaste {item.nombre}")
                return True

        class Personaje:
            def __init__(self, nombre):
                self.nombre = nombre
                self.inventario = Inventario(10)     # composición: el personaje TIENE un inventario

        luna = Personaje("Luna")
        luna.inventario.agregar(Item("Espada", 6, 50))
        luna.inventario.agregar(Item("Escudo", 5, 40))      # 6 + 5 supera el límite de 10
        luna.inventario.agregar(Item("Poción", 1, 10))
        print("Peso total:", luna.inventario.peso_total())
    ''', titulo="Un personaje con inventario"),
    p("Cada clase se ocupa de <strong>una sola cosa</strong>: el <code>Inventario</code> sabe si algo entra o no; el <code>Personaje</code> solo lo usa. "
      "Esto hace el código más ordenado y fácil de cambiar."),
    tabla(["", "Herencia", "Composición"], [
        ["Relación", "«<strong>es un</strong>»", "«<strong>tiene un</strong>»"],
        ["Ejemplo", "Un Guerrero <em>es un</em> Personaje", "Un Personaje <em>tiene un</em> Inventario"],
        ["Cómo se escribe", "<code>class Guerrero(Personaje)</code>", "<code>self.inventario = Inventario(10)</code>"],
        ["Cuándo conviene", "Cuando la hija es una versión especial de la clase padre", "Cuando un objeto está formado por partes, o para reutilizar comportamiento sin una relación de familia"],
    ]),
    actividad("pensa", "Para cada par, decidí si conviene <strong>herencia</strong> o <strong>composición</strong>: <br>(a) <code>Mago</code> y <code>Personaje</code>; (b) <code>Auto</code> y <code>Motor</code>; (c) <code>Curso</code> y <code>Alumno</code>; (d) <code>Perro</code> y <code>Animal</code>.",
              "<ul><li>(a) <strong>Herencia</strong>: un mago <em>es un</em> personaje.</li><li>(b) <strong>Composición</strong>: un auto <em>tiene un</em> motor.</li>"
              "<li>(c) <strong>Composición</strong>: un curso <em>tiene</em> alumnos (una lista de objetos Alumno).</li><li>(d) <strong>Herencia</strong>: un perro <em>es un</em> animal.</li></ul>"),
    errores("Usar herencia solo para «reutilizar código» aunque no se cumpla el «es un» (por ejemplo, <code>class Personaje(Inventario)</code>).",
            "Crear el inventario como atributo de clase (se comparte entre todos los personajes): tiene que crearse en <code>__init__</code>."),
))

# ------------------------------------------------------------------------------------------ 3
S.append(seccion(
    "especiales", "Métodos especiales: que tus clases se usen como las de Python",
    p("Ya viste <code>__init__</code>, <code>__str__</code> y <code>__repr__</code>. Los nombres con doble guion bajo se llaman <strong>métodos especiales</strong> (o «mágicos»): "
      "Python los llama <em>solo</em> cuando usás ciertos operadores o funciones sobre tus objetos."),
    tabla(["Escribís…", "Python ejecuta…", "Para qué sirve"], [
        ["<code>a + b</code>", "<code>a.__add__(b)</code>", "Sumar objetos"],
        ["<code>a == b</code>", "<code>a.__eq__(b)</code>", "Decidir cuándo dos objetos son «iguales»"],
        ["<code>a &lt; b</code>, <code>sorted(lista)</code>", "<code>a.__lt__(b)</code>", "Ordenar objetos"],
        ["<code>len(a)</code>", "<code>a.__len__()</code>", "Saber el «tamaño»"],
        ["<code>x in a</code>", "<code>a.__contains__(x)</code>", "Preguntar si contiene algo"],
        ["<code>for x in a</code>", "<code>a.__iter__()</code>", "Recorrer el objeto"],
    ]),
    codigo("especiales_posicion", '''
        class Posicion:
            def __init__(self, x, y):
                self.x = x
                self.y = y

            def __add__(self, otra):                 # permite usar +
                return Posicion(self.x + otra.x, self.y + otra.y)

            def __eq__(self, otra):                  # permite usar ==
                return self.x == otra.x and self.y == otra.y

            def __repr__(self):
                return f"Posicion({self.x}, {self.y})"

        casa = Posicion(2, 3)
        paso = Posicion(1, -1)

        print(casa + paso)                           # Posicion(3, 2)
        print(casa == Posicion(2, 3))                # True: tienen las mismas coordenadas
        print(casa is Posicion(2, 3))                # False: son objetos distintos
    ''', titulo="Sumar y comparar posiciones del mapa"),
    codigo("especiales_orden", '''
        class Item:
            def __init__(self, nombre, valor):
                self.nombre = nombre
                self.valor = valor

            def __lt__(self, otro):                  # "menor que": compara por valor
                return self.valor < otro.valor

            def __repr__(self):
                return f"{self.nombre}({self.valor})"

        items = [Item("Espada", 50), Item("Poción", 10), Item("Escudo", 40)]
        print(sorted(items))                         # ¡Python sabe ordenarlos!
        print(max(items))                            # y también calcular el máximo
    ''', titulo="Ordenar objetos con __lt__"),
    codigo("especiales_mochila", '''
        class Mochila:
            def __init__(self):
                self._items = []

            def agregar(self, cosa):
                self._items.append(cosa)

            def __len__(self):                       # len(mochila)
                return len(self._items)

            def __contains__(self, cosa):            # "espada" in mochila
                return cosa in self._items

            def __iter__(self):                      # for cosa in mochila
                return iter(self._items)

        m = Mochila()
        m.agregar("espada")
        m.agregar("poción")

        print(len(m))
        print("espada" in m, "arco" in m)
        for cosa in m:
            print("-", cosa)
    ''', titulo="Una mochila que se comporta como una lista"),
    nota("Si definís <code>__eq__</code> sin tener cuidado, Python deja de saber poner tus objetos en un <code>set</code> o usarlos como clave de diccionario (los vuelve «no hasheables»). "
         "Es un tema de nivel más avanzado, por ahora alcanza con saberlo.", "Para tener en cuenta"),
    actividad("modifica", "En la clase <code>Posicion</code>, agregá un método <code>__sub__</code> que reste coordenadas y probalo con <code>casa - paso</code>. "
                          "¿Qué <em>distancia</em> te quedaría si agregás un método <code>distancia_al_origen()</code> con <code>(x**2 + y**2) ** 0.5</code>?",
              "<p><code>def __sub__(self, otra): return Posicion(self.x - otra.x, self.y - otra.y)</code> da <code>Posicion(1, 4)</code> para <code>casa - paso</code>. "
              "La distancia al origen de <code>Posicion(3, 4)</code> es <code>5.0</code>.</p>"),
))

# ------------------------------------------------------------------------------------------ 4
S.append(seccion(
    "metodos-clase", "Métodos de clase y estáticos",
    p("Hasta ahora todos los métodos reciben <code>self</code> (el objeto). Existen otros dos tipos:"),
    lista("<code>@classmethod</code>: recibe <code>cls</code> (la <em>clase</em>) en lugar de <code>self</code>. Se usa mucho para crear objetos de formas alternativas.",
          "<code>@staticmethod</code>: no recibe ni <code>self</code> ni <code>cls</code>. Es una función común que vive dentro de la clase porque tiene que ver con ella."),
    codigo("metodos_clase", '''
        class Personaje:
            def __init__(self, nombre, vida, ataque):
                self.nombre = nombre
                self.vida = vida
                self.ataque = ataque

            @classmethod
            def desde_texto(cls, texto):                 # un constructor alternativo
                nombre, vida, ataque = texto.split(",")
                return cls(nombre.strip(), int(vida), int(ataque))

            @staticmethod
            def nombre_valido(nombre):                   # no necesita ningún objeto
                return len(nombre) >= 3 and nombre.isalpha()

            def __repr__(self):
                return f"{type(self).__name__}({self.nombre!r}, {self.vida}, {self.ataque})"

        class Mago(Personaje):
            pass

        luna = Personaje.desde_texto("Luna, 100, 12")    # crea un Personaje desde un texto
        merlina = Mago.desde_texto("Merlina, 90, 18")    # cls es Mago: crea un Mago
        print(luna)
        print(merlina)
        print(Personaje.nombre_valido("Lu"), Personaje.nombre_valido("Luna"))
    ''', titulo="Crear personajes desde un texto"),
    tabla(["Decorador", "Primer parámetro", "Puede usar…", "Típico uso"], [
        ["(ninguno)", "<code>self</code>", "los datos del objeto", "La mayoría de los métodos"],
        ["<code>@classmethod</code>", "<code>cls</code>", "la clase y sus atributos de clase", "Constructores alternativos, contadores"],
        ["<code>@staticmethod</code>", "(ninguno)", "solo sus parámetros", "Funciones auxiliares relacionadas con la clase"],
    ]),
))

# ------------------------------------------------------------------------------------------ 5
S.append(seccion(
    "pilares", "Los cuatro pilares de la POO",
    p("Ahora que conocés las herramientas, podés ver el panorama completo:"),
    tabla(["Pilar", "Idea en una línea", "En nuestro juego", "Herramienta de Python"], [
        ["<strong>Abstracción</strong>", "Mostrar lo esencial, ocultar lo demás", "<code>Habilidad</code> solo dice que se puede <em>usar</em>", "Clases, <code>ABC</code> y <code>@abstractmethod</code>"],
        ["<strong>Encapsulamiento</strong>", "Proteger los datos y controlar cómo se cambian", "La vida siempre entre 0 y 100", "<code>_atributo</code>, <code>@property</code>"],
        ["<strong>Herencia</strong>", "Crear clases a partir de otras («es un»)", "Guerrero y Mago heredan de Personaje", "<code>class Hija(Padre)</code>, <code>super()</code>"],
        ["<strong>Polimorfismo</strong>", "Misma orden, distinto resultado", "Todos <code>atacar()</code>, cada uno a su manera", "Sobrescribir métodos"],
    ]),
    autoevaluacion(
        ("¿Qué diferencia hay entre herencia y composición?",
         "La herencia expresa «es un» (el Guerrero es un Personaje). La composición expresa «tiene un» (el Personaje tiene un Inventario)."),
        ("¿Se puede crear un objeto de una clase abstracta?", "No. Solo de sus subclases que implementen todos los métodos abstractos."),
        ("¿Qué método especial hace que <code>sorted(lista_de_objetos)</code> funcione?", "<code>__lt__</code> (menor que)."),
        ("¿Cuándo usarías <code>@classmethod</code> en lugar de un método normal?",
         "Cuando el método trabaja con la clase y no con un objeto concreto; por ejemplo, para crear objetos de una manera alternativa."),
    ),
    resumen("<strong>Abstracción</strong>: quedarse con lo esencial. Las clases abstractas (<code>ABC</code>) definen contratos.",
            "<strong>Composición</strong>: «tiene un». Un objeto contiene a otros como atributos.",
            "<strong>Métodos especiales</strong> (<code>__add__</code>, <code>__eq__</code>, <code>__lt__</code>, <code>__len__</code>…) hacen que tus objetos funcionen con operadores y funciones de Python.",
            "<code>@classmethod</code> y <code>@staticmethod</code> son métodos que no trabajan con un objeto concreto."),
    p("<strong>Siguiente paso:</strong> en <a href=\"proyecto.html\">5 · Proyecto</a> vas a usar <em>todo</em> para armar un juego de combate por turnos."),
))

SECCIONES = S
