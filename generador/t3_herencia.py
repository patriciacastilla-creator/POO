from plantilla import (actividad, analogia, autoevaluacion, c, codigo, definicion, errores, figura, hilo, lista, nota, p,
                       resumen, seccion, tabla)
import dibujos as D

TITULO = "3 · Herencia y polimorfismo"
BAJADA = "Creá clases nuevas a partir de otras sin repetir código, y lograr que objetos distintos respondan a la misma orden cada uno a su manera."

INTRO = (
    p("Nuestro juego necesita <strong>guerreros</strong> y <strong>magos</strong>. Los dos tienen nombre, vida y ataque, y los dos pueden atacar y recibir daño, "
      "pero cada uno tiene también cosas propias. ¿Vamos a copiar y pegar la clase <code>Personaje</code> dos veces? No: para eso existe la <strong>herencia</strong>.")
)

S = []

# ------------------------------------------------------------------------------------------ 1
S.append(seccion(
    "idea", "La idea: «es un»",
    analogia("En una familia, un hijo <strong>hereda</strong> rasgos de sus padres (el color de ojos, la altura) y además tiene los suyos propios. "
             "En programación, una clase <strong>hija</strong> (subclase) hereda los atributos y métodos de una clase <strong>padre</strong> (superclase) y puede agregar o cambiar los que necesite."),
    definicion("Herencia", "Mecanismo para crear una clase nueva a partir de otra, <strong>reutilizando</strong> su código. Se usa cuando entre ambas existe una relación <strong>«es un»</strong>: "
               "un Guerrero <em>es un</em> Personaje; un Mago <em>es un</em> Personaje."),
    figura(D.svg_herencia(("Personaje", ["nombre", "vida", "ataque", "atacar()", "recibir_dano()"]),
                          [("Guerrero", ["armadura", "recibir_dano()"]), ("Mago", ["mana", "atacar()"])],
                          titulo="Guerrero y Mago heredan de Personaje"),
           "La flecha va de la clase hija hacia la clase padre. Lo que está en Personaje lo tienen también Guerrero y Mago."),
    tabla(["Término", "Significa", "Ejemplo"], [
        ["Superclase / clase padre / clase base", "La clase de la que se hereda", "<code>Personaje</code>"],
        ["Subclase / clase hija / clase derivada", "La clase que hereda", "<code>Guerrero</code>, <code>Mago</code>"],
    ]),
))

# ------------------------------------------------------------------------------------------ 2
S.append(seccion(
    "sintaxis", "Cómo se escribe una subclase",
    p("Se escribe la clase padre entre paréntesis después del nombre de la nueva clase. Partimos de una clase <code>Personaje</code> que ya conocés:"),
    codigo("personaje_base", '''
        class Personaje:
            def __init__(self, nombre, vida, ataque):
                self.nombre = nombre
                self.vida = vida
                self.ataque = ataque

            def esta_vivo(self):
                return self.vida > 0

            def recibir_dano(self, cantidad):
                self.vida = max(0, self.vida - cantidad)

            def atacar(self, otro):
                print(f"{self.nombre} ataca a {otro.nombre} y le saca {self.ataque}")
                otro.recibir_dano(self.ataque)

            def mostrar_estado(self):
                print(f"{self.nombre}: vida {self.vida}, ataque {self.ataque}")

        luna = Personaje("Luna", 100, 12)
        luna.mostrar_estado()
    ''', titulo="La clase padre"),
    codigo("herencia_basica", '''
        class Guerrero(Personaje):     # Guerrero hereda de Personaje
            pass                       # y por ahora no agrega nada

        thor = Guerrero("Thor", 150, 20)
        thor.mostrar_estado()          # método heredado: lo escribimos una sola vez en Personaje
        orco = Personaje("Orco", 80, 15)
        thor.atacar(orco)
        print("Vida del orco:", orco.vida)
    ''', usa=("personaje_base",), titulo="Una subclase que no agrega nada"),
    p("Con una sola línea, <code>Guerrero</code> ya sabe todo lo que sabe un <code>Personaje</code>. Ahora hagamos que tenga algo propio."),
))

# ------------------------------------------------------------------------------------------ 3
S.append(seccion(
    "super", "Agregar atributos nuevos con super()",
    p("Si la subclase necesita datos propios (la armadura del guerrero, el maná del mago), define su propio <code>__init__</code>. "
      "Pero hay que acordarse de que <strong>el constructor del padre también tiene que ejecutarse</strong> para guardar nombre, vida y ataque. "
      "Eso se hace con <code>super().__init__(...)</code>:"),
    codigo("super_init", '''
        class Guerrero(Personaje):
            def __init__(self, nombre, vida, ataque, armadura):
                super().__init__(nombre, vida, ataque)   # que el padre guarde lo común
                self.armadura = armadura                  # y acá lo propio del guerrero

        class Mago(Personaje):
            def __init__(self, nombre, vida, ataque, mana):
                super().__init__(nombre, vida, ataque)
                self.mana = mana

        thor = Guerrero("Thor", 150, 20, 5)
        merlina = Mago("Merlina", 90, 18, 30)
        thor.mostrar_estado()
        merlina.mostrar_estado()
        print("Armadura:", thor.armadura, "- Maná:", merlina.mana)
    ''', usa=("personaje_base",), titulo="Constructores de las subclases"),
    analogia("<code>super()</code> es como decirle a tu abuelo: «ocupate vos de lo que ya sabés hacer, que yo después agrego lo mío». Es una forma de <strong>llamar al código del padre</strong> sin copiarlo."),
    actividad("investiga", "En el ejemplo, borrá la línea <code>super().__init__(nombre, vida, ataque)</code> del <code>Guerrero</code> (en <em>✎ Editar y probar</em>) y ejecutá. "
                           "¿Qué error aparece y por qué?",
              "<p>Aparece un <code>AttributeError</code> al hacer <code>mostrar_estado()</code>: el guerrero no tiene <code>nombre</code>, porque <code>__init__</code> del hijo <em>reemplazó</em> al del padre y nadie guardó esos datos. "
              "Por eso hay que llamar a <code>super().__init__</code>.</p>"),
))

# ------------------------------------------------------------------------------------------ 4
S.append(seccion(
    "sobrescribir", "Sobrescribir métodos (override)",
    p("Una subclase puede <strong>redefinir</strong> un método que heredó para que se comporte distinto. Si tiene el mismo nombre, <em>gana el de la subclase</em>. "
      "Dentro, con <code>super().metodo()</code> todavía podés usar la versión del padre."),
    codigo("subclases", '''
        class Guerrero(Personaje):
            def __init__(self, nombre, vida, ataque, armadura):
                super().__init__(nombre, vida, ataque)
                self.armadura = armadura

            def recibir_dano(self, cantidad):          # sobrescribe: la armadura reduce el daño
                reducido = max(1, cantidad - self.armadura)
                super().recibir_dano(reducido)         # reutiliza lo que hace el padre

        class Mago(Personaje):
            def __init__(self, nombre, vida, ataque, mana):
                super().__init__(nombre, vida, ataque)
                self.mana = mana

            def atacar(self, otro):                    # sobrescribe: usa hechizos
                if self.mana >= 10:
                    self.mana -= 10
                    dano = self.ataque * 2
                    print(f"{self.nombre} lanza una bola de fuego a {otro.nombre} ({dano} de daño)")
                    otro.recibir_dano(dano)
                else:
                    print(f"{self.nombre} no tiene maná y ataca con el bastón")
                    super().atacar(otro)               # vuelve al ataque común

        thor = Guerrero("Thor", 150, 20, 5)
        merlina = Mago("Merlina", 90, 18, 10)
        orco = Personaje("Orco", 100, 15)

        merlina.atacar(orco)       # primera vez: usa hechizo
        merlina.atacar(orco)       # sin maná: ataque común
        orco.atacar(thor)          # el daño de 15 se reduce por la armadura
        print("Vida de Thor:", thor.vida, "- Vida del orco:", orco.vida)
    ''', usa=("personaje_base",), titulo="Guerrero y Mago con comportamientos propios"),
    actividad("predeci", "Antes de ejecutar: ¿cuánta vida le queda a Thor después de que el orco lo ataca con 15 de ataque? (Thor tiene 150 de vida y 5 de armadura). ¿Y al orco después de los dos ataques de Merlina?",
              "<p>Thor recibe <code>15 − 5 = 10</code> de daño → le quedan <strong>140</strong>. "
              "Al orco: primer ataque (hechizo) <code>18 × 2 = 36</code> → 64; segundo ataque (sin maná) <code>18</code> → <strong>46</strong>.</p>"),
    nota("Si querés <strong>reemplazar por completo</strong> el método del padre, no uses <code>super()</code>. Si querés <strong>ampliarlo</strong> (hacer lo del padre y algo más), llamalo con <code>super().metodo()</code>.", "Dos formas de sobrescribir"),
    errores("Olvidarte del <code>super().__init__(...)</code> en el constructor de la subclase (los atributos del padre no se crean).",
            "Escribir mal el nombre del método al sobrescribir (<code>atacr</code>): Python crea un método nuevo y el heredado sigue ganando.",
            "Cambiar la cantidad de parámetros al sobrescribir (<code>atacar(self)</code> en lugar de <code>atacar(self, otro)</code>): el resto del programa deja de funcionar con esa clase."),
))

# ------------------------------------------------------------------------------------------ 5
S.append(seccion(
    "polimorfismo", "Polimorfismo: la misma orden, muchas respuestas",
    p("<strong>Polimorfismo</strong> significa «muchas formas». Es la capacidad de enviarle <strong>el mismo mensaje</strong> (<code>atacar</code>) a objetos de <strong>distintas clases</strong> y que cada uno responda a su manera."),
    codigo("polimorfismo", '''
        heroes = [
            Guerrero("Thor", 150, 20, 5),
            Mago("Merlina", 90, 18, 30),
            Personaje("Aldeano", 40, 5),
        ]
        dragon = Personaje("Dragón", 300, 25)

        for heroe in heroes:
            heroe.atacar(dragon)        # la misma orden para todos: cada uno ataca a su manera

        print("Vida del dragón:", dragon.vida)
    ''', usa=("personaje_base", "subclases"), titulo="Un equipo, una orden"),
    analogia("En una orquesta el director levanta la batuta y dice «¡tocar!». Todos tocan a la vez, pero cada uno con su instrumento: el violín suena distinto del tambor. "
             "El director no necesita saber <em>cómo</em> toca cada uno: solo da la misma orden. Eso es polimorfismo."),
    p("La gran ventaja: podés escribir código que funcione con <strong>cualquier</strong> personaje sin preguntar de qué clase es. Si mañana agregás un <code>Arquero</code>, "
      "el bucle <code>for</code> de arriba <strong>no se modifica</strong>."),
    actividad("crea", "Creá una clase <code>Arquero</code> que herede de <code>Personaje</code>, tenga un atributo <code>flechas</code> y sobrescriba <code>atacar</code>: "
                      "gasta una flecha y hace <code>ataque + 5</code> de daño; si no le quedan flechas, ataca como un personaje común. Agregalo a la lista <code>heroes</code> y comprobá que el bucle sigue funcionando.",
              codigo("sol_arquero", '''
                  class Arquero(Personaje):
                      def __init__(self, nombre, vida, ataque, flechas):
                          super().__init__(nombre, vida, ataque)
                          self.flechas = flechas

                      def atacar(self, otro):
                          if self.flechas > 0:
                              self.flechas -= 1
                              dano = self.ataque + 5
                              print(f"{self.nombre} dispara una flecha a {otro.nombre} ({dano} de daño)")
                              otro.recibir_dano(dano)
                          else:
                              super().atacar(otro)

                  heroes = [Arquero("Robin", 80, 14, 1)]
                  dragon = Personaje("Dragón", 300, 25)
                  for heroe in heroes:
                      heroe.atacar(dragon)
                      heroe.atacar(dragon)
                  print("Vida del dragón:", dragon.vida)
              ''', usa=("personaje_base",), titulo="Una solución posible")),
))

# ------------------------------------------------------------------------------------------ 6
S.append(seccion(
    "isinstance", "Preguntarle a Python por las clases",
    codigo("isinstance_mro", '''
        thor = Guerrero("Thor", 150, 20, 5)

        print(isinstance(thor, Guerrero))      # ¿thor es un Guerrero?
        print(isinstance(thor, Personaje))     # ¿es también un Personaje?
        print(isinstance(thor, Mago))          # ¿es un Mago?
        print(issubclass(Guerrero, Personaje)) # ¿Guerrero hereda de Personaje?
        print(type(thor).__name__)             # el nombre de su clase

        # el orden en que Python busca los métodos
        print([k.__name__ for k in Guerrero.__mro__])
    ''', usa=("personaje_base", "subclases"), titulo="isinstance, issubclass y el orden de búsqueda"),
    p("Cuando llamás a <code>thor.atacar(...)</code>, Python busca el método primero en <code>Guerrero</code>, después en <code>Personaje</code> y por último en <code>object</code> "
      "(la clase de la que heredan <em>todas</em> las clases en Python). Ese orden se llama <strong>MRO</strong>."),
))

# ------------------------------------------------------------------------------------------ 7
S.append(seccion(
    "cuando-herencia", "¿Cuándo usar (y cuándo no) herencia?",
    p("Antes de hacer que una clase herede de otra, hacete esta pregunta: <strong>¿«A es un B»?</strong> Si la respuesta tiene sentido, es herencia. Si en cambio «A <em>tiene un</em> B», no es herencia."),
    tabla(["Relación", "¿Es herencia?", "Por qué"], [
        ["Guerrero <strong>es un</strong> Personaje", "Sí ✔", "Un guerrero es una clase especial de personaje."],
        ["Mago <strong>es un</strong> Personaje", "Sí ✔", "Ídem."],
        ["Personaje <strong>tiene una</strong> Espada", "No ✘", "Una espada no es un personaje: es algo que el personaje <em>posee</em>. Se resuelve con <strong>composición</strong> (próximo tema)."],
        ["Pila <strong>es una</strong> Lista", "Cuidado ⚠", "Una pila no debería permitir todo lo que permite una lista; mejor que <em>use</em> una lista adentro."],
    ]),
    autoevaluacion(
        ("¿Qué hace <code>super().__init__(nombre, vida)</code>?",
         "Ejecuta el constructor de la clase padre para que se creen los atributos heredados."),
        ("Si <code>Mago</code> y <code>Personaje</code> definen <code>atacar</code>, ¿cuál se ejecuta en <code>merlina.atacar(x)</code>?",
         "La de <code>Mago</code> (la de la subclase tiene prioridad)."),
        ("¿Qué es el polimorfismo?",
         "Poder enviar el mismo mensaje (llamar al mismo método) a objetos de distintas clases y que cada uno responda a su manera."),
        ("¿Una <code>Mochila</code> debería heredar de <code>Objeto</code>? ¿Y un <code>Casco</code>?",
         "Una <code>Mochila</code> «es un» objeto del juego (herencia razonable); un <code>Casco</code> <em>no</em> es un personaje, pero un personaje puede <em>tener</em> un casco."),
    ),
    resumen("<code>class Hija(Padre):</code> hereda atributos y métodos.",
            "<code>super().__init__(...)</code> inicializa lo del padre; <code>super().metodo()</code> reutiliza un método del padre.",
            "Sobrescribir = redefinir un método en la subclase.",
            "<strong>Polimorfismo</strong>: mismo método, distinto comportamiento según la clase del objeto.",
            "Usá herencia solo cuando se cumpla la relación «<strong>es un</strong>»."),
    p("<strong>Siguiente paso:</strong> en <a href=\"abstraccion.html\">4 · Abstracción</a> vas a ver las clases abstractas, la composición («tiene un») y los métodos especiales."),
))

SECCIONES = S
