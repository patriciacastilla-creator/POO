from plantilla import (actividad, analogia, autoevaluacion, c, codigo, definicion, errores, figura, hilo, lista, nota, p,
                       resumen, seccion, tabla)
import dibujos as D

TITULO = "2 · Encapsulamiento: proteger los datos"
BAJADA = "Aprendé a esconder los detalles internos de un objeto y a controlar cómo se modifican sus datos, para que nadie lo deje en un estado absurdo."

INTRO = (
    p("El encapsulamiento es el <strong>primer pilar</strong> de la POO. La idea es simple: un objeto debe <strong>cuidar sus propios datos</strong> y ofrecer métodos "
      "para usarlo de forma segura, en lugar de dejar que cualquiera los cambie a su antojo.")
)

S = []

# ------------------------------------------------------------------------------------------ 1
S.append(seccion(
    "problema", "El problema: datos sin protección",
    p("Con lo que hicimos hasta ahora, cualquiera puede cambiar los atributos de un objeto desde afuera. Mirá lo que pasa:"),
    codigo("sin_proteccion", '''
        class Personaje:
            def __init__(self, nombre, vida):
                self.nombre = nombre
                self.vida = vida

        luna = Personaje("Luna", 100)

        luna.vida = -500           # ¡vida negativa!
        luna.vida = "muchísima"    # ¡ni siquiera es un número!
        print(luna.nombre, "tiene", luna.vida, "de vida")
    ''', titulo="Un personaje en un estado imposible"),
    p("Python no se queja, pero nuestro juego quedó roto: ¿cómo se resta daño a una vida que es un texto? Queremos que el personaje <strong>no acepte</strong> valores sin sentido."),
    analogia("Pensá en el <strong>cajero automático</strong>. Vos no abrís la bóveda para sacar plata: usás los botones y el cajero <em>verifica</em> tu clave y tu saldo antes de entregarte dinero. "
             "Los botones son la <strong>interfaz</strong> (lo que se puede usar) y la bóveda queda <strong>protegida</strong> adentro. Un objeto bien diseñado funciona igual."),
    definicion("Encapsulamiento", "Esconder los datos internos de un objeto y permitir modificarlos <strong>solo a través de sus métodos</strong>, que pueden validar y proteger."),
))

# ------------------------------------------------------------------------------------------ 2
S.append(seccion(
    "convenciones", "Atributos privados: una convención",
    p("Python usa una convención con guiones bajos para marcar qué es «interno»:"),
    tabla(["Nombre", "Significado", "¿Qué pasa si lo usás desde afuera?"], [
        ["<code>vida</code>", "Público: se puede usar libremente", "Funciona"],
        ["<code>_vida</code>", "«Protegido»: es interno, <strong>por favor no lo toques</strong>", "Funciona, pero rompés el acuerdo entre programadores"],
        ["<code>__vida</code>", "«Privado»: Python le cambia el nombre para esconderlo", "Da <code>AttributeError</code> (es difícil de alcanzar)"],
    ]),
    codigo("privado", '''
        class Cuenta:
            def __init__(self, saldo):
                self.__saldo = saldo        # doble guion bajo: privado

            def ver_saldo(self):
                return self.__saldo

        c = Cuenta(100)
        print("Saldo:", c.ver_saldo())      # así sí

        try:
            print(c.__saldo)                # desde afuera: no existe con ese nombre
        except AttributeError:
            print("Error: el atributo __saldo no se puede usar desde afuera")

        print(c._Cuenta__saldo)             # Python lo renombró así. Se puede, pero NO se debe
    ''', titulo="Un atributo con doble guion bajo"),
    nota("En Python <strong>nada es realmente secreto</strong>: la filosofía es «somos adultos que nos ponemos de acuerdo». "
         "El guion bajo es una señal para otros programadores (y para vos dentro de seis meses) de que ese dato <em>no se toca desde afuera</em>.", "¿Es privado de verdad?"),
))

# ------------------------------------------------------------------------------------------ 3
S.append(seccion(
    "metodos-acceso", "Métodos para leer y modificar con control",
    p("Ahora que el atributo es interno (<code>_vida</code>), ofrecemos métodos públicos para leerlo y cambiarlo. El método que modifica puede <strong>validar</strong> y rechazar valores inválidos "
      "levantando un error con <code>raise</code>:"),
    codigo("getters_setters", '''
        class Personaje:
            def __init__(self, nombre, vida):
                self._nombre = nombre
                self._vida = vida

            def obtener_vida(self):
                return self._vida

            def cambiar_vida(self, nueva):
                if not isinstance(nueva, int):
                    raise TypeError("La vida tiene que ser un número entero")
                if nueva < 0:
                    raise ValueError("La vida no puede ser negativa")
                self._vida = nueva

        luna = Personaje("Luna", 100)
        luna.cambiar_vida(80)
        print("Vida:", luna.obtener_vida())

        try:
            luna.cambiar_vida(-500)
        except ValueError as error:
            print("No se pudo:", error)

        try:
            luna.cambiar_vida("mucha")
        except TypeError as error:
            print("No se pudo:", error)

        print("Vida final:", luna.obtener_vida())
    ''', titulo="Validar antes de cambiar"),
    p("Este esquema se llama <strong>getter</strong> (método que obtiene un dato) y <strong>setter</strong> (método que lo cambia). Funciona, pero escribir <code>luna.cambiar_vida(80)</code> es más "
      "incómodo que <code>luna.vida = 80</code>. Python tiene una herramienta para tener las dos cosas: la validación <em>y</em> la comodidad."),
))

# ------------------------------------------------------------------------------------------ 4
S.append(seccion(
    "property", "@property: validación sin perder comodidad",
    p("Con el <strong>decorador</strong> <code>@property</code> un método se usa <em>como si fuera un atributo</em>, sin paréntesis. "
      "Con <code>@nombre.setter</code> definís qué pasa cuando alguien le asigna un valor:"),
    codigo("property_vida", '''
        class Personaje:
            VIDA_MAXIMA = 100

            def __init__(self, nombre, vida=100):
                self._nombre = nombre
                self._vida = 0
                self.vida = vida              # usa el setter: también valida al crear

            @property
            def nombre(self):                 # solo lectura: no hay setter
                return self._nombre

            @property
            def vida(self):                   # getter
                return self._vida

            @vida.setter
            def vida(self, valor):            # setter con validación
                if not isinstance(valor, int):
                    raise TypeError("La vida tiene que ser un número entero")
                self._vida = max(0, min(valor, Personaje.VIDA_MAXIMA))   # entre 0 y 100

            @property
            def esta_vivo(self):              # un dato calculado, que se lee como atributo
                return self._vida > 0

        luna = Personaje("Luna", 70)
        print(luna.nombre, luna.vida)

        luna.vida = 999                       # parece una asignación común...
        print("Después de ponerle 999:", luna.vida)
        luna.vida = -500
        print("Después de ponerle -500:", luna.vida, "- ¿vive?", luna.esta_vivo)

        try:
            luna.nombre = "Otra"              # no tiene setter: es de solo lectura
        except AttributeError:
            print("El nombre no se puede cambiar")

        try:
            luna.vida = "mucha"
        except TypeError as error:
            print("Error:", error)
    ''', titulo="Personaje encapsulado con @property"),
    p("Desde afuera se sigue escribiendo <code>luna.vida = 999</code>, pero por detrás Python ejecuta el <strong>setter</strong>, que corrige el valor. "
      "La clase que usa a <code>Personaje</code> no necesita saber que hay una validación."),
    hilo("Ahora nuestro personaje <strong>no puede tener vida negativa ni mayor que 100</strong>, y su nombre queda fijo. Si más adelante queremos agregar una regla nueva, la agregamos en un solo lugar: el setter."),
    actividad("predeci", "En el ejemplo anterior, ¿qué imprime la línea <code>print(\"Después de ponerle 999:\", luna.vida)</code>? ¿Y la siguiente? Pensalo mirando la línea del <code>max(0, min(valor, ...))</code>.",
              "<p>Imprime <strong>100</strong> (el máximo permitido) y luego <strong>0</strong> con <code>¿vive? False</code>. <code>min(999, 100)</code> da 100 y <code>max(0, min(-500, 100))</code> da 0.</p>"),
    actividad("modifica", "Agregá un atributo <code>_energia</code> con su <code>@property</code> y un setter que la mantenga siempre entre 0 y 50. Probalo asignando <code>luna.energia = 80</code>.",
              codigo("sol_energia", '''
                  class Personaje:
                      def __init__(self, nombre):
                          self._nombre = nombre
                          self._energia = 0
                          self.energia = 50

                      @property
                      def energia(self):
                          return self._energia

                      @energia.setter
                      def energia(self, valor):
                          self._energia = max(0, min(valor, 50))

                  luna = Personaje("Luna")
                  luna.energia = 80
                  print(luna.energia)
              ''', titulo="Una solución posible")),
    errores("Que el setter se llame igual que el atributo guardado: si guardás en <code>self.vida</code> dentro del setter de <code>vida</code>, el método se llama a sí mismo sin parar (<code>RecursionError</code>). Por eso el dato real se guarda como <code>_vida</code>.",
            "Ponerle paréntesis a una propiedad: <code>luna.vida()</code> da <code>TypeError</code> porque <code>luna.vida</code> ya es el número.",
            "Definir el setter sin haber definido antes el getter con <code>@property</code> (y con el mismo nombre)."),
))

# ------------------------------------------------------------------------------------------ 5
S.append(seccion(
    "metodos-privados", "Métodos internos: ocultar el «cómo»",
    p("El encapsulamiento no es solo para datos. Los métodos de ayuda que <em>solo usa la propia clase</em> también se marcan con <code>_</code>. "
      "Quien usa la clase solo necesita conocer los métodos públicos:"),
    codigo("metodo_privado", '''
        class Personaje:
            def __init__(self, nombre, vida, ataque, defensa):
                self.nombre = nombre
                self.vida = vida
                self.ataque = ataque
                self.defensa = defensa

            def _calcular_dano(self, otro):          # interno: el "cómo" se calcula el daño
                return max(1, self.ataque - otro.defensa)

            def atacar(self, otro):                  # público: lo que usa el resto del programa
                dano = self._calcular_dano(otro)
                otro.vida = max(0, otro.vida - dano)
                print(f"{self.nombre} ataca a {otro.nombre}: -{dano} (le quedan {otro.vida})")

        luna = Personaje("Luna", 100, 20, 5)
        orco = Personaje("Orco", 50, 12, 8)
        luna.atacar(orco)
        orco.atacar(luna)
    ''', titulo="Método público que usa un método interno"),
    p("Si mañana cambiamos la <em>fórmula</em> del daño, modificamos solo <code>_calcular_dano</code>; todo el que llama a <code>atacar</code> sigue funcionando igual. Esa es la gran ventaja del encapsulamiento."),
    errores("Creer que <code>__</code> «protege» de verdad: es una ayuda contra errores accidentales, no seguridad.",
            "Usar atributos privados pero igual cambiar <code>_vida</code> desde afuera «porque es más rápido»: se pierden todas las validaciones.",
            "Hacer <code>privado</code> todo sin pensar: lo que <em>sí</em> necesita el resto del programa debe quedar público."),
))

S.append(seccion(
    "cierre-encap", "Para cerrar el tema",
    autoevaluacion(
        ("¿Qué problema resuelve el encapsulamiento?",
         "Evita que los datos de un objeto queden en estados inválidos (como vida negativa) obligando a usar métodos que validan."),
        ("¿Qué diferencia hay entre <code>_vida</code> y <code>__vida</code>?",
         "<code>_vida</code> es solo una convención («no lo toques»). <code>__vida</code> hace que Python cambie el nombre internamente, así que no se puede usar con ese nombre desde afuera."),
        ("¿Para qué sirve el <code>@vida.setter</code>?",
         "Para ejecutar código (por ejemplo, validar) cada vez que alguien hace <code>objeto.vida = valor</code>."),
        ("Si una propiedad tiene getter pero no setter, ¿qué pasa al asignarle un valor?",
         "Da <code>AttributeError</code>: es de solo lectura."),
    ),
    resumen("<strong>Encapsulamiento</strong> = ocultar los datos internos y exponer métodos seguros.",
            "<code>_x</code> es una convención de «uso interno»; <code>__x</code> lo esconde un poco más.",
            "<code>@property</code> + <code>@x.setter</code> permiten validar sin cambiar la forma de usar el atributo.",
            "Si una regla cambia, se modifica en un solo lugar: la clase."),
    p("<strong>Siguiente paso:</strong> en <a href=\"herencia.html\">3 · Herencia</a> vas a crear guerreros y magos <em>sin repetir código</em>."),
))

SECCIONES = S
