import textwrap

from plantilla import (actividad, analogia, autoevaluacion, c, codigo, definicion, errores, figura, hilo, lista, nota, p,
                       resumen, seccion, tabla)
import dibujos as D

TITULO = "5 · Proyecto integrador: La Arena de los Bytes"
BAJADA = "Un juego de combate por turnos donde héroes y enemigos pelean hasta que un bando cae. Lo armamos paso a paso usando todo lo que aprendiste."

INTRO = (
    p("Llegó el momento de juntar todo. Vas a construir <strong>La Arena de los Bytes</strong>, un juego de consola donde un equipo de héroes se enfrenta a un grupo de enemigos. "
      "Cada paso agrega una pieza y termina con un programa que <strong>funciona</strong>, así que siempre podés ejecutar lo que llevás hecho.")
)

PIEZAS = textwrap.dedent('''
    class Pocion:
        def __init__(self, nombre, curacion):
            self.nombre = nombre
            self.curacion = curacion

        def __str__(self):
            return f"{self.nombre} (+{self.curacion})"


    class Inventario:
        def __init__(self, capacidad=3):
            self.capacidad = capacidad
            self._pociones = []

        def guardar(self, pocion):
            if len(self._pociones) >= self.capacidad:
                return False                 # no hay lugar
            self._pociones.append(pocion)
            return True

        def sacar(self):
            """Devuelve la primera poción guardada, o None si no hay ninguna."""
            if self._pociones:
                return self._pociones.pop(0)
            return None

        def __len__(self):
            return len(self._pociones)
''').strip("\n")

PRUEBA_PIEZAS = textwrap.dedent('''

    # Prueba de las piezas
    mochila = Inventario(2)
    print(mochila.guardar(Pocion("Poción chica", 30)))
    print(mochila.guardar(Pocion("Poción grande", 50)))
    print(mochila.guardar(Pocion("Poción extra", 80)))     # no entra: la capacidad es 2
    print("Pociones guardadas:", len(mochila))
    print("Sale primero:", mochila.sacar())
''')

PERSONAJE = textwrap.dedent('''
    class Personaje:
        """Cualquier combatiente del juego."""
        VIDA_MAXIMA = 100

        def __init__(self, nombre, vida, ataque):
            self._nombre = nombre
            self._vida = 0
            self.vida = vida                    # pasa por el setter: queda entre 0 y el máximo
            self.ataque = ataque
            self.inventario = Inventario()      # composición: todo personaje TIENE un inventario

        @property
        def nombre(self):
            return self._nombre

        @property
        def vida(self):
            return self._vida

        @vida.setter
        def vida(self, valor):
            self._vida = max(0, min(valor, self.VIDA_MAXIMA))

        @property
        def esta_vivo(self):
            return self._vida > 0

        def recibir_dano(self, cantidad):
            self.vida = self.vida - cantidad

        def atacar(self, otro):
            print(f"{self.nombre} ataca a {otro.nombre} (-{self.ataque})")
            otro.recibir_dano(self.ataque)

        def usar_pocion(self):
            pocion = self.inventario.sacar()
            if pocion is None:
                print(f"{self.nombre} no tiene pociones")
                return False
            self.vida = self.vida + pocion.curacion
            print(f"{self.nombre} usa {pocion.nombre} y recupera {pocion.curacion} de vida")
            return True

        def __str__(self):
            return f"{self.nombre} [vida {self.vida}/{self.VIDA_MAXIMA}]"
''').strip("\n")

PRUEBA_PERSONAJE = textwrap.dedent('''

    # Prueba de Personaje
    luna = Personaje("Luna", 100, 12)
    orco = Personaje("Orco", 60, 15)
    luna.inventario.guardar(Pocion("Poción chica", 30))

    orco.atacar(luna)
    orco.atacar(luna)
    print(luna)
    luna.usar_pocion()
    print(luna)
    luna.usar_pocion()             # ya no quedan
''')

SUBCLASES = textwrap.dedent('''
    class Guerrero(Personaje):
        def __init__(self, nombre):
            super().__init__(nombre, vida=100, ataque=14)
            self.armadura = 4

        def recibir_dano(self, cantidad):           # la armadura reduce el daño
            super().recibir_dano(max(1, cantidad - self.armadura))


    class Mago(Personaje):
        def __init__(self, nombre):
            super().__init__(nombre, vida=70, ataque=8)
            self.mana = 20

        def atacar(self, otro):                     # hechizo si tiene maná; si no, ataque común
            if self.mana >= 10:
                self.mana -= 10
                dano = self.ataque * 3
                print(f"{self.nombre} lanza una bola de fuego a {otro.nombre} (-{dano})")
                otro.recibir_dano(dano)
            else:
                super().atacar(otro)


    class Orco(Personaje):
        def __init__(self):
            super().__init__("Orco", vida=60, ataque=12)


    class Dragon(Personaje):
        def __init__(self):
            super().__init__("Dragón", vida=100, ataque=18)
''').strip("\n")

PRUEBA_SUBCLASES = textwrap.dedent('''

    # Prueba de las subclases: la misma orden, distintos resultados
    thor = Guerrero("Thor")
    merlina = Mago("Merlina")
    dragon = Dragon()
    for heroe in [thor, merlina]:
        heroe.atacar(dragon)
    dragon.atacar(thor)
    print(thor)
    print(dragon)
''')

ARENA = textwrap.dedent('''
    class Arena:
        def __init__(self, heroes, enemigos):
            self.heroes = heroes
            self.enemigos = enemigos
            self.turno = 0

        @staticmethod
        def primero_vivo(grupo):
            for personaje in grupo:
                if personaje.esta_vivo:
                    return personaje
            return None

        def terminado(self):
            return self.primero_vivo(self.heroes) is None or self.primero_vivo(self.enemigos) is None

        def jugar_turno(self, atacantes, defensores):
            for atacante in atacantes:
                if not atacante.esta_vivo:
                    continue
                objetivo = self.primero_vivo(defensores)
                if objetivo is None:
                    return
                if atacante.vida < 30 and len(atacante.inventario) > 0:
                    atacante.usar_pocion()
                else:
                    atacante.atacar(objetivo)
                    if not objetivo.esta_vivo:
                        print(f"  {objetivo.nombre} quedó fuera de combate")

        def pelear(self, max_turnos=20):
            print("=== ¡Comienza la Arena de los Bytes! ===")
            while not self.terminado() and self.turno < max_turnos:
                self.turno += 1
                print(f"--- Turno {self.turno} ---")
                self.jugar_turno(self.heroes, self.enemigos)
                self.jugar_turno(self.enemigos, self.heroes)
            if self.primero_vivo(self.enemigos) is None:
                print("=== Ganan los héroes ===")
            elif self.primero_vivo(self.heroes) is None:
                print("=== Ganan los enemigos ===")
            else:
                print("=== Se acabó el tiempo: empate ===")
''').strip("\n")

MAIN = textwrap.dedent('''

    # --- Programa principal ---
    thor = Guerrero("Thor")
    merlina = Mago("Merlina")
    thor.inventario.guardar(Pocion("Poción grande", 50))
    merlina.inventario.guardar(Pocion("Poción chica", 30))

    arena = Arena([thor, merlina], [Orco(), Dragon()])
    arena.pelear()

    print()
    for personaje in arena.heroes + arena.enemigos:
        print(personaje)
''')

PASOS = {
    "piezas": PIEZAS + PRUEBA_PIEZAS,
    "personaje": PERSONAJE + PRUEBA_PERSONAJE,
    "subclases": SUBCLASES + PRUEBA_SUBCLASES,
    "arena": ARENA + MAIN,
}
COMPLETO = "\n\n\n".join([PIEZAS, PERSONAJE, SUBCLASES, ARENA]) + "\n" + MAIN

S = []

S.append(seccion(
    "plan", "Paso 0: el plan (antes de escribir código)",
    p("Los programadores profesionales <strong>diseñan antes de programar</strong>. Vamos a necesitar estas clases:"),
    figura(D.svg_herencia(("Personaje", ["nombre, vida (propiedades)", "ataque, inventario", "atacar(otro)", "usar_pocion()"]),
                          [("Guerrero", ["armadura", "recibir_dano()"]), ("Mago", ["mana", "atacar()"]), ("Orco", []), ("Dragon", [])],
                          titulo="Jerarquía de personajes"),
           "Herencia: todos son personajes. Guerrero y Mago cambian su comportamiento; Orco y Dragón solo fijan sus valores."),
    figura('<div class="uml-fila">' + D.caja_clase("Arena", ["heroes", "enemigos", "turno"], ["pelear()", "jugar_turno()"]) + '<div class="molde-flecha">tiene muchos ➜</div>'
           + D.caja_clase("Personaje", ["inventario"], ["atacar()"]) + '<div class="molde-flecha">tiene un ➜</div>'
           + D.caja_clase("Inventario", ["capacidad"], ["guardar()", "sacar()"]) + '<div class="molde-flecha">guarda ➜</div>'
           + D.caja_clase("Pocion", ["nombre", "curacion"], []) + "</div>",
           "Composición: la Arena tiene personajes, cada personaje tiene un Inventario y el Inventario guarda Pociones."),
    tabla(["Concepto", "Dónde aparece en el proyecto"], [
        ["Clases y objetos", "Pocion, Inventario, Personaje, Arena…"],
        ["Encapsulamiento", "La vida de un personaje es una propiedad (siempre entre 0 y 100); el inventario esconde su lista"],
        ["Herencia", "Guerrero, Mago, Orco y Dragón heredan de Personaje"],
        ["Polimorfismo", "La Arena ordena <code>atacar()</code> a todos sin saber de qué clase son"],
        ["Composición", "Personaje tiene un Inventario; Inventario guarda Pociones"],
        ["Métodos especiales", "<code>__str__</code>, <code>__len__</code>"],
        ["Propiedades y métodos estáticos", "<code>@property</code> en vida, <code>@staticmethod</code> en Arena.primero_vivo"],
    ]),
    nota("Cada paso se apoya en el anterior. Si ejecutás un paso, la página corre también el código de los pasos previos, así que no hace falta copiar nada.", "Cómo seguir"),
))

S.append(seccion(
    "paso-1", "Paso 1: las piezas pequeñas (Pocion e Inventario)",
    p("Empezamos por lo más simple: una <code>Pocion</code> y un <code>Inventario</code> que la guarda. El inventario <strong>encapsula</strong> su lista y avisa cuando no hay lugar."),
    codigo("proy_piezas", PASOS["piezas"], titulo="Paso 1 · Pocion e Inventario"),
    actividad("predeci", "Mirá la prueba del final: ¿qué imprimen las cinco líneas? Prestá atención a la tercera poción.",
              "<p><code>True</code>, <code>True</code>, <code>False</code> (la capacidad es 2, no entra), <code>Pociones guardadas: 2</code> y <code>Sale primero: Poción chica (+30)</code> (el método <code>__str__</code> de la poción).</p>"),
))

S.append(seccion(
    "paso-2", "Paso 2: el Personaje",
    p("Ahora la clase base. Usamos <strong>encapsulamiento</strong> (la vida se controla con un setter) y <strong>composición</strong> (cada personaje tiene su Inventario)."),
    codigo("proy_personaje", PASOS["personaje"], usa=("proy_piezas",), titulo="Paso 2 · La clase Personaje"),
    actividad("investiga", "Ejecutá el paso 2. ¿Por qué después de usar la poción la vida de Luna es 100 y no 130? ¿Qué parte del código lo asegura?",
              "<p>Luna tenía 70 y la poción cura 30: 70 + 30 = 100. Y aunque la poción curara más, el <strong>setter</strong> de <code>vida</code> usa <code>min(valor, self.VIDA_MAXIMA)</code> y nunca deja pasar de 100. "
              "Probalo: guardá una <code>Pocion(\"Gigante\", 500)</code>.</p>"),
))

S.append(seccion(
    "paso-3", "Paso 3: héroes y enemigos con herencia",
    p("Con <strong>herencia</strong> creamos los distintos tipos de combatientes. Cada uno <strong>sobrescribe</strong> solo lo que lo hace especial."),
    codigo("proy_subclases", PASOS["subclases"], usa=("proy_piezas", "proy_personaje"), titulo="Paso 3 · Guerrero, Mago, Orco y Dragón"),
    actividad("modifica", "Agregá una clase <code>Arquero</code> que herede de <code>Personaje</code> (vida 80, ataque 11) con un atributo <code>flechas = 3</code>. "
                          "Cuando ataca con flechas debe hacer el doble de daño y gastar una; sin flechas, ataca normal. Probala en la prueba del paso 3.",
              "<p>Es casi idéntica a <code>Mago</code>: <code>super().__init__(nombre, vida=80, ataque=11)</code>, <code>self.flechas = 3</code>, y en <code>atacar</code> si <code>self.flechas &gt; 0</code> restás una flecha y llamás a "
              "<code>otro.recibir_dano(self.ataque * 2)</code>; si no, <code>super().atacar(otro)</code>.</p>"),
))

S.append(seccion(
    "paso-4", "Paso 4: la Arena y el combate",
    p("La clase <code>Arena</code> organiza los turnos. Fijate que <strong>no le importa de qué clase es cada combatiente</strong>: solo le dice <code>atacar()</code> y cada uno responde a su manera (<strong>polimorfismo</strong>)."),
    codigo("proy_arena", PASOS["arena"], usa=("proy_piezas", "proy_personaje", "proy_subclases"), titulo="Paso 4 · ¡A pelear!"),
    actividad("predeci", "Antes de ejecutar: ¿quién creés que va a ganar, los héroes o los enemigos? Ejecutá y comprobá. Después cambiá la vida inicial de Thor o la cantidad de pociones y fijate si cambia el resultado.",
              "<p>No hay una respuesta única: depende de los números que elijas. Es justamente lo que hacen los diseñadores de juegos: <strong>ajustar el equilibrio</strong>. "
              "Todo el combate lo decide el código que escribiste, no la suerte.</p>"),
    errores("Olvidarse de que <code>esta_vivo</code> es una <strong>propiedad</strong> (sin paréntesis): <code>personaje.esta_vivo()</code> da <code>TypeError</code>.",
            "Que la lista de pociones o de héroes sea un atributo de clase y se comparta entre todos.",
            "Modificar la vida directamente con un número fuera de rango: usá <code>recibir_dano</code> o el setter para que se aplique la validación."),
))

S.append(seccion(
    "completo", "El programa completo",
    p("Este es el proyecto entero en un solo bloque. Ejecutalo, leelo de arriba abajo e identificá en el código <strong>cada concepto</strong> de la tabla del Paso 0."),
    codigo("proy_completo", COMPLETO, titulo="La Arena de los Bytes (programa completo)"),
))

S.append(seccion(
    "desafios", "Desafíos para ampliar tu juego",
    p("Elegí al menos uno según tu nivel. Siempre trabajá sobre una copia del código completo."),
    tabla(["Nivel", "Desafío", "Conceptos que practicás"], [
        ["⭐", "Agregá la clase <code>Arquero</code> (ver Paso 3) y sumala al equipo de héroes.", "Herencia, <code>super()</code>, sobrescribir"],
        ["⭐", "Hacé que <code>Personaje</code> tenga un método <code>mostrar_estado()</code> y que la Arena lo llame al final de cada turno.", "Métodos, polimorfismo"],
        ["⭐⭐", "Agregá <strong>golpes críticos</strong>: con el módulo <code>random</code>, un 20 % de las veces el ataque hace el doble de daño.", "Atributos, métodos, <code>import</code>"],
        ["⭐⭐", "Que cada héroe pueda llevar un <code>Arma</code> (objeto con nombre y bonus de ataque) y que el daño la tenga en cuenta.", "Composición"],
        ["⭐⭐⭐", "Creá una clase abstracta <code>Habilidad</code> con <code>usar(objetivo)</code> y dos habilidades concretas. Los magos tienen una lista de habilidades.", "Abstracción, <code>ABC</code>, composición"],
        ["⭐⭐⭐", "Implementá <code>__lt__</code> en Personaje para ordenar a los combatientes por vida y mostrar un ranking final con <code>sorted()</code>.", "Métodos especiales"],
    ]),
    actividad("crea", "<strong>Entrega final.</strong> Presentá (1) el diagrama de clases de tu versión, (2) el código funcionando y (3) una explicación oral de dónde usaste cada pilar de la POO."),
))

S.append(seccion(
    "rubrica", "Rúbrica de evaluación (para docentes y para autoevaluarse)",
    p("Esta rúbrica sirve para corregir el proyecto o para que cada estudiante revise su propio trabajo antes de entregarlo."),
    tabla(["Criterio", "En desarrollo (1)", "Logrado (2)", "Destacado (3)"], [
        ["<strong>Clases y objetos</strong>", "Las clases existen pero mezclan responsabilidades", "Cada clase representa una idea clara con atributos y métodos", "Además usa <code>__init__</code>, <code>__str__</code> y valores por defecto con criterio"],
        ["<strong>Encapsulamiento</strong>", "Los atributos se modifican desde afuera sin control", "Usa <code>_atributo</code> o propiedades en los datos importantes", "Valida con setters y oculta los métodos auxiliares"],
        ["<strong>Herencia y polimorfismo</strong>", "No hay herencia o copia y pega código", "Al menos dos subclases con <code>super()</code>", "Sobrescribe métodos y el programa usa la misma orden para todos"],
        ["<strong>Composición y abstracción</strong>", "Los objetos no se relacionan", "Algún objeto contiene a otros", "Usa una clase abstracta o métodos especiales con sentido"],
        ["<strong>Calidad del código</strong>", "Nombres confusos, errores al ejecutar", "Funciona y los nombres son claros", "Funciona, está bien organizado y probado con ejemplos"],
        ["<strong>Explicación</strong>", "Describe qué hace el código", "Explica el diseño con el diagrama de clases", "Justifica decisiones y propone mejoras"],
    ]),
    resumen("Un programa grande se construye <strong>de a piezas</strong>, probando cada una.",
            "Diseñar el diagrama de clases <strong>antes</strong> de programar evita muchos problemas.",
            "Los cuatro pilares (abstracción, encapsulamiento, herencia y polimorfismo) trabajan juntos en un mismo proyecto."),
    p("<strong>Para seguir practicando:</strong> hacé los ejercicios de la <a href=\"practica-estatica.html\">práctica estática</a> y las preguntas de la <a href=\"practica-dinamica.html\">práctica dinámica</a>."),
))

SECCIONES = S
