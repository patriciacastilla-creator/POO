"""Ejercicios de la práctica estática: consigna + código inicial + pruebas automáticas + pistas + solución.
build.py verifica que la solución pase todas las pruebas y que el código inicial NO las pase todas."""
import textwrap

LISTA = []
_LANZA = '''
def lanza(exc, f):
    try:
        f()
    except exc:
        return True
    except Exception:
        return False
    return False
'''


def E(tema, nivel, titulo, consigna, inicial, pruebas, pistas, solucion, explicacion, tipo=None):
    d = textwrap.dedent
    LISTA.append(dict(tema=tema, nivel=nivel, titulo=titulo, consigna=consigna.strip(),
                      inicial=d(inicial).strip("\n") + "\n", pruebas=(_LANZA + d(pruebas)).strip("\n"),
                      pistas=pistas, solucion=d(solucion).strip("\n") + "\n", explicacion=explicacion, tipo=tipo))


# ====================================================================== TEMA 1 · Clases, objetos y __init__
E(1, 1, "Tu primera clase",
  "<p>Creá una clase <code>Mascota</code> cuyo constructor reciba <code>nombre</code> y <code>especie</code> y los guarde como atributos.</p>",
  """
  class Mascota:
      pass
  """,
  """
  m = Mascota("Rex", "perro")
  verificar("El objeto guarda el nombre", lambda: m.nombre == "Rex")
  verificar("El objeto guarda la especie", lambda: m.especie == "perro")
  n = Mascota("Michi", "gato")
  verificar("Cada objeto tiene sus propios datos", lambda: n.nombre == "Michi" and m.nombre == "Rex")
  """,
  ["Necesitás un método llamado <code>__init__</code> con los parámetros <code>self, nombre, especie</code>.",
   "Dentro de <code>__init__</code> se guardan los datos con <code>self.nombre = nombre</code>."],
  """
  class Mascota:
      def __init__(self, nombre, especie):
          self.nombre = nombre
          self.especie = especie
  """,
  "<code>__init__</code> se ejecuta al crear el objeto. Con <code>self.atributo = valor</code> los datos quedan guardados <em>en ese objeto</em>.")

E(1, 1, "Un método que devuelve un texto",
  "<p>Completá el método <code>presentarse</code> para que devuelva el texto <code>\"Hola, soy Ana\"</code> (con el nombre de la persona).</p>",
  """
  class Persona:
      def __init__(self, nombre):
          self.nombre = nombre

      def presentarse(self):
          pass
  """,
  """
  verificar("Ana se presenta bien", lambda: Persona("Ana").presentarse() == "Hola, soy Ana")
  verificar("Funciona con otro nombre", lambda: Persona("Bruno").presentarse() == "Hola, soy Bruno")
  """,
  ["El método tiene que usar <code>return</code> (no <code>print</code>) para que podamos comprobar el resultado.",
   "Podés armar el texto con una f-string: <code>f\"Hola, soy {self.nombre}\"</code>."],
  """
  class Persona:
      def __init__(self, nombre):
          self.nombre = nombre

      def presentarse(self):
          return f"Hola, soy {self.nombre}"
  """,
  "Dentro del método, <code>self.nombre</code> es el nombre <em>del objeto que recibe la orden</em>.")

E(1, 1, "Valor por defecto",
  "<p>Creá la clase <code>Jugador</code> con <code>nombre</code> y <code>vida</code>. Si no se indica la vida, debe valer <code>100</code>.</p>",
  """
  class Jugador:
      def __init__(self, nombre):
          self.nombre = nombre
  """,
  """
  verificar("Sin indicar vida, vale 100", lambda: Jugador("Lu").vida == 100)
  verificar("Si se indica, se respeta", lambda: Jugador("Lu", 40).vida == 40)
  verificar("Guarda el nombre", lambda: Jugador("Lu").nombre == "Lu")
  """,
  ["Un parámetro con valor por defecto se escribe así: <code>def __init__(self, nombre, vida=100)</code>."],
  """
  class Jugador:
      def __init__(self, nombre, vida=100):
          self.nombre = nombre
          self.vida = vida
  """,
  "Con <code>vida=100</code> el parámetro es opcional: si no lo pasás, Python usa 100.")

E(1, 2, "Contador de clics",
  "<p>Completá la clase <code>Contador</code>: empieza en 0; <code>sumar()</code> aumenta el valor en 1; <code>reiniciar()</code> lo vuelve a 0.</p>",
  """
  class Contador:
      def __init__(self):
          self.valor = 0

      def sumar(self):
          pass

      def reiniciar(self):
          pass
  """,
  """
  c = Contador()
  verificar("Empieza en 0", lambda: c.valor == 0)
  c.sumar(); c.sumar(); c.sumar()
  verificar("Después de 3 sumar() vale 3", lambda: c.valor == 3)
  c.reiniciar()
  verificar("reiniciar() lo deja en 0", lambda: c.valor == 0)
  d = Contador(); d.sumar()
  verificar("Dos contadores son independientes", lambda: d.valor == 1 and c.valor == 0)
  """,
  ["Para aumentar el atributo: <code>self.valor += 1</code>.", "Para reiniciar: <code>self.valor = 0</code>."],
  """
  class Contador:
      def __init__(self):
          self.valor = 0

      def sumar(self):
          self.valor += 1

      def reiniciar(self):
          self.valor = 0
  """,
  "Los métodos modifican los atributos <em>del objeto</em> mediante <code>self</code>.")

E(1, 2, "Rectángulo",
  "<p>Creá la clase <code>Rectangulo</code> con <code>base</code> y <code>altura</code>, y los métodos <code>area()</code> y <code>perimetro()</code> que <em>devuelven</em> el resultado.</p>",
  """
  class Rectangulo:
      pass
  """,
  """
  r = Rectangulo(4, 3)
  verificar("area() de 4×3 es 12", lambda: r.area() == 12)
  verificar("perimetro() de 4×3 es 14", lambda: r.perimetro() == 14)
  verificar("Otro rectángulo 10×2", lambda: Rectangulo(10, 2).area() == 20 and Rectangulo(10, 2).perimetro() == 24)
  """,
  ["Empezá por el <code>__init__(self, base, altura)</code>.", "Área = base × altura. Perímetro = 2 × (base + altura)."],
  """
  class Rectangulo:
      def __init__(self, base, altura):
          self.base = base
          self.altura = altura

      def area(self):
          return self.base * self.altura

      def perimetro(self):
          return 2 * (self.base + self.altura)
  """,
  "Los métodos usan los atributos con <code>self</code> y devuelven el resultado con <code>return</code>.")

E(1, 2, "Promedio de una lista de objetos",
  "<p>Dada la clase <code>Alumno</code>, escribí la función <code>promedio(alumnos)</code> que reciba una lista de alumnos y devuelva el promedio de sus notas.</p>",
  """
  class Alumno:
      def __init__(self, nombre, nota):
          self.nombre = nombre
          self.nota = nota

  def promedio(alumnos):
      pass
  """,
  """
  grupo = [Alumno("Ana", 8), Alumno("Beto", 6), Alumno("Cris", 10)]
  verificar("Promedio de 8, 6 y 10 es 8", lambda: promedio(grupo) == 8)
  verificar("Un solo alumno", lambda: promedio([Alumno("Dani", 7)]) == 7)
  """,
  ["Recorré la lista con <code>for alumno in alumnos:</code> y acumulá <code>alumno.nota</code>.", "Dividí la suma por <code>len(alumnos)</code>."],
  """
  class Alumno:
      def __init__(self, nombre, nota):
          self.nombre = nombre
          self.nota = nota

  def promedio(alumnos):
      suma = 0
      for alumno in alumnos:
          suma += alumno.nota
      return suma / len(alumnos)
  """,
  "Una lista puede guardar objetos. Cada elemento es un <code>Alumno</code> y se accede a sus atributos con un punto.")

E(1, 3, "Copiar un objeto (no un alias)",
  "<p>Escribí la función <code>duplicar(p)</code> que devuelva un <strong>objeto nuevo</strong> de <code>Personaje</code> con los mismos datos que <code>p</code>. Modificar la copia no debe afectar al original.</p>",
  """
  class Personaje:
      def __init__(self, nombre, vida):
          self.nombre = nombre
          self.vida = vida

  def duplicar(p):
      return p      # ¡esto es solo otro nombre para el MISMO objeto!
  """,
  """
  a = Personaje("Zoe", 80)
  b = duplicar(a)
  verificar("La copia tiene los mismos datos", lambda: b.nombre == "Zoe" and b.vida == 80)
  verificar("La copia es otro objeto", lambda: b is not a)
  b.vida = 10
  verificar("Cambiar la copia no cambia el original", lambda: a.vida == 80)
  verificar("La copia es un Personaje", lambda: isinstance(b, Personaje))
  """,
  ["<code>return p</code> devuelve el mismo objeto. Necesitás crear uno nuevo.", "Creá otro con <code>Personaje(...)</code> pasándole los datos de <code>p</code>."],
  """
  class Personaje:
      def __init__(self, nombre, vida):
          self.nombre = nombre
          self.vida = vida

  def duplicar(p):
      return Personaje(p.nombre, p.vida)
  """,
  "Asignar (<code>b = a</code>) copia la <em>referencia</em>. Para tener otro objeto hay que construirlo llamando a la clase.")

E(1, 3, "Mini biblioteca",
  "<p>Completá <code>Biblioteca</code>: <code>agregar(titulo)</code> suma un libro; <code>prestar(titulo)</code> devuelve <code>True</code> si el libro estaba disponible (y lo marca como prestado) o <code>False</code> si no existe o ya está prestado; <code>disponibles()</code> devuelve la lista de títulos que no están prestados.</p>",
  """
  class Libro:
      def __init__(self, titulo):
          self.titulo = titulo
          self.prestado = False

  class Biblioteca:
      def __init__(self):
          self.libros = []

      def agregar(self, titulo):
          pass

      def prestar(self, titulo):
          pass

      def disponibles(self):
          pass
  """,
  """
  b = Biblioteca()
  b.agregar("Ficciones"); b.agregar("Rayuela")
  verificar("Hay 2 libros disponibles", lambda: sorted(b.disponibles()) == ["Ficciones", "Rayuela"])
  verificar("Prestar uno existente devuelve True", lambda: b.prestar("Ficciones") is True)
  verificar("Ya no está disponible", lambda: b.disponibles() == ["Rayuela"])
  verificar("Prestarlo otra vez devuelve False", lambda: b.prestar("Ficciones") is False)
  verificar("Prestar uno que no existe devuelve False", lambda: b.prestar("Inventado") is False)
  """,
  ["En <code>agregar</code>, creá un <code>Libro(titulo)</code> y guardalo con <code>self.libros.append(...)</code>.",
   "En <code>prestar</code>, recorré <code>self.libros</code>: si el título coincide y no está prestado, marcalo y devolvé <code>True</code>.",
   "Si el bucle termina sin encontrarlo, devolvé <code>False</code>."],
  """
  class Libro:
      def __init__(self, titulo):
          self.titulo = titulo
          self.prestado = False

  class Biblioteca:
      def __init__(self):
          self.libros = []

      def agregar(self, titulo):
          self.libros.append(Libro(titulo))

      def prestar(self, titulo):
          for libro in self.libros:
              if libro.titulo == titulo and not libro.prestado:
                  libro.prestado = True
                  return True
          return False

      def disponibles(self):
          return [libro.titulo for libro in self.libros if not libro.prestado]
  """,
  "Una clase puede guardar objetos de otra clase en una lista (esto se llama <em>composición</em>). Cada método trabaja sobre esa lista.")

# ====================================================================== TEMA 2 · Encapsulamiento
E(2, 1, "Saldo de solo lectura",
  "<p>La clase <code>Cuenta</code> guarda el saldo en <code>_saldo</code>. Agregá una <strong>propiedad</strong> <code>saldo</code> que devuelva ese valor, de modo que se pueda leer pero no asignar desde afuera.</p>",
  """
  class Cuenta:
      def __init__(self, saldo):
          self._saldo = saldo
  """,
  """
  c = Cuenta(100)
  verificar("Se puede leer c.saldo", lambda: c.saldo == 100)
  def intentar():
      c.saldo = 5
  verificar("Asignar c.saldo da AttributeError", lambda: lanza(AttributeError, intentar))
  """,
  ["Usá el decorador <code>@property</code> encima de un método llamado <code>saldo</code>.", "El método debe devolver <code>self._saldo</code>."],
  """
  class Cuenta:
      def __init__(self, saldo):
          self._saldo = saldo

      @property
      def saldo(self):
          return self._saldo
  """,
  "Una propiedad sin setter es de solo lectura: se lee como atributo pero no se puede reemplazar.")

E(2, 1, "Depositar con control",
  "<p>Agregá a <code>Cuenta</code> el método <code>depositar(monto)</code>: solo suma el monto si es <strong>mayor que 0</strong>. Devuelve <code>True</code> si depositó y <code>False</code> si no.</p>",
  """
  class Cuenta:
      def __init__(self, saldo):
          self._saldo = saldo

      @property
      def saldo(self):
          return self._saldo
  """,
  """
  c = Cuenta(100)
  verificar("Depositar 50 devuelve True", lambda: c.depositar(50) is True)
  verificar("El saldo queda en 150", lambda: c.saldo == 150)
  verificar("Depositar 0 devuelve False", lambda: c.depositar(0) is False)
  verificar("Depositar un monto negativo devuelve False", lambda: c.depositar(-20) is False)
  verificar("El saldo no cambió con los depósitos inválidos", lambda: c.saldo == 150)
  """,
  ["Preguntá con un <code>if monto &gt; 0:</code>.", "Dentro del <code>if</code> sumá a <code>self._saldo</code> y devolvé <code>True</code>; afuera devolvé <code>False</code>."],
  """
  class Cuenta:
      def __init__(self, saldo):
          self._saldo = saldo

      @property
      def saldo(self):
          return self._saldo

      def depositar(self, monto):
          if monto > 0:
              self._saldo += monto
              return True
          return False
  """,
  "El método <em>protege</em> el dato: nadie puede dejar un saldo incorrecto saltándose la regla.")

E(2, 1, "Propiedad calculada",
  "<p>La clase <code>Termometro</code> guarda la temperatura en grados Celsius. Agregá la propiedad <code>fahrenheit</code> que la devuelva convertida: <code>C × 9 / 5 + 32</code>.</p>",
  """
  class Termometro:
      def __init__(self, celsius):
          self.celsius = celsius
  """,
  """
  verificar("0 °C son 32 °F", lambda: Termometro(0).fahrenheit == 32)
  verificar("100 °C son 212 °F", lambda: Termometro(100).fahrenheit == 212)
  t = Termometro(10); t.celsius = 20
  verificar("Si cambia celsius, fahrenheit se actualiza (68)", lambda: t.fahrenheit == 68)
  """,
  ["Usá <code>@property</code> y devolvé <code>self.celsius * 9 / 5 + 32</code>."],
  """
  class Termometro:
      def __init__(self, celsius):
          self.celsius = celsius

      @property
      def fahrenheit(self):
          return self.celsius * 9 / 5 + 32
  """,
  "Una propiedad puede <em>calcularse</em> en el momento: no hace falta guardar un segundo dato que podría quedar desactualizado.")

E(2, 2, "Setter con límites",
  "<p>Completá la clase <code>Salud</code>: la propiedad <code>puntos</code> debe quedar siempre entre <strong>0 y 100</strong>. Si se asigna un valor fuera de rango, se ajusta al límite más cercano.</p>",
  """
  class Salud:
      def __init__(self, puntos):
          self._puntos = 0
          self.puntos = puntos

      @property
      def puntos(self):
          return self._puntos
  """,
  """
  s = Salud(50)
  verificar("Un valor válido se guarda", lambda: s.puntos == 50)
  s.puntos = 150
  verificar("Más de 100 queda en 100", lambda: s.puntos == 100)
  s.puntos = -30
  verificar("Menos de 0 queda en 0", lambda: s.puntos == 0)
  verificar("El constructor también valida", lambda: Salud(500).puntos == 100)
  """,
  ["El setter se define con <code>@puntos.setter</code> y un método <code>puntos(self, nuevo)</code>.",
   "Para limitar: <code>max(0, min(nuevo, 100))</code>."],
  """
  class Salud:
      def __init__(self, puntos):
          self._puntos = 0
          self.puntos = puntos

      @property
      def puntos(self):
          return self._puntos

      @puntos.setter
      def puntos(self, nuevo):
          self._puntos = max(0, min(nuevo, 100))
  """,
  "El <strong>setter</strong> valida cada vez que se asigna. Fijate que el <code>__init__</code> también pasa por él.")

E(2, 2, "Edad válida con excepción",
  "<p>Completá la clase <code>Persona</code>: la propiedad <code>edad</code> debe rechazar valores negativos <strong>lanzando un <code>ValueError</code></strong> con <code>raise</code>.</p>",
  """
  class Persona:
      def __init__(self, nombre, edad):
          self.nombre = nombre
          self.edad = edad
  """,
  """
  p = Persona("Eli", 15)
  verificar("Una edad válida se guarda", lambda: p.edad == 15)
  def mala():
      p.edad = -1
  verificar("Asignar -1 lanza ValueError", lambda: lanza(ValueError, mala))
  verificar("La edad no cambió tras el error", lambda: p.edad == 15)
  verificar("El constructor también valida", lambda: lanza(ValueError, lambda: Persona("X", -5)))
  """,
  ["Convertí <code>edad</code> en propiedad: guardá el valor en <code>self._edad</code>.",
   "En el setter: <code>if nuevo &lt; 0: raise ValueError(\"edad inválida\")</code> y recién después asigná."],
  """
  class Persona:
      def __init__(self, nombre, edad):
          self.nombre = nombre
          self.edad = edad

      @property
      def edad(self):
          return self._edad

      @edad.setter
      def edad(self, nueva):
          if nueva < 0:
              raise ValueError("edad inválida")
          self._edad = nueva
  """,
  "<code>raise</code> corta el programa con un error claro. Como <code>__init__</code> usa <code>self.edad = ...</code>, también pasa por el setter.")

E(2, 3, "Contraseña segura",
  "<p>Completá <code>Cuenta</code>: <code>cambiar_clave(nueva)</code> acepta la clave solo si <strong>tiene al menos 8 caracteres y contiene algún dígito</strong>; devuelve <code>True</code> o <code>False</code>. Usá el método auxiliar <em>privado</em> <code>_es_segura</code> para la regla. <code>verificar_clave(texto)</code> devuelve si coincide con la clave actual.</p>",
  """
  class Cuenta:
      def __init__(self, clave):
          self._clave = clave

      def _es_segura(self, clave):
          pass

      def cambiar_clave(self, nueva):
          pass

      def verificar_clave(self, texto):
          return texto == self._clave
  """,
  """
  c = Cuenta("inicial1")
  verificar("Clave corta rechazada", lambda: c.cambiar_clave("abc1") is False)
  verificar("Clave sin dígitos rechazada", lambda: c.cambiar_clave("sinnumeros") is False)
  verificar("La clave no cambió", lambda: c.verificar_clave("inicial1"))
  verificar("Clave segura aceptada", lambda: c.cambiar_clave("nueva1234") is True)
  verificar("La clave nueva queda guardada", lambda: c.verificar_clave("nueva1234") and not c.verificar_clave("inicial1"))
  verificar("_es_segura devuelve un booleano", lambda: c._es_segura("abcdefg1") is True and c._es_segura("abcdefgh") is False)
  """,
  ["<code>_es_segura</code> debe devolver <code>len(clave) &gt;= 8 and any(ch.isdigit() for ch in clave)</code>.",
   "En <code>cambiar_clave</code>: si <code>self._es_segura(nueva)</code>, guardala y devolvé <code>True</code>; si no, <code>False</code>."],
  """
  class Cuenta:
      def __init__(self, clave):
          self._clave = clave

      def _es_segura(self, clave):
          return len(clave) >= 8 and any(ch.isdigit() for ch in clave)

      def cambiar_clave(self, nueva):
          if self._es_segura(nueva):
              self._clave = nueva
              return True
          return False

      def verificar_clave(self, texto):
          return texto == self._clave
  """,
  "El guion bajo de <code>_es_segura</code> indica que es una ayuda interna. Desde afuera solo se usa <code>cambiar_clave</code>.")

E(2, 3, "Pila encapsulada",
  "<p>Armá la clase <code>Pila</code> que esconde su lista interna <code>_items</code>. Métodos: <code>apilar(x)</code> agrega al final; <code>desapilar()</code> quita y devuelve el último (o <code>None</code> si está vacía); propiedad <code>tope</code> devuelve el último sin quitarlo (o <code>None</code>); propiedad <code>vacia</code> devuelve <code>True</code>/<code>False</code>.</p>",
  """
  class Pila:
      def __init__(self):
          self._items = []
  """,
  """
  p = Pila()
  verificar("Una pila nueva está vacía", lambda: p.vacia is True)
  verificar("tope de pila vacía es None", lambda: p.tope is None)
  p.apilar(1); p.apilar(2); p.apilar(3)
  verificar("tope es el último apilado", lambda: p.tope == 3)
  verificar("desapilar devuelve el último", lambda: p.desapilar() == 3)
  verificar("después el tope es 2", lambda: p.tope == 2 and p.vacia is False)
  p.desapilar(); p.desapilar()
  verificar("desapilar en pila vacía devuelve None", lambda: p.desapilar() is None)
  """,
  ["<code>tope</code> y <code>vacia</code> son propiedades: llevan <code>@property</code> y se usan sin paréntesis.",
   "<code>list.pop()</code> quita y devuelve el último elemento; pero falla en una lista vacía, así que preguntá antes."],
  """
  class Pila:
      def __init__(self):
          self._items = []

      def apilar(self, x):
          self._items.append(x)

      def desapilar(self):
          if self._items:
              return self._items.pop()
          return None

      @property
      def tope(self):
          return self._items[-1] if self._items else None

      @property
      def vacia(self):
          return len(self._items) == 0
  """,
  "Quien usa la pila no necesita saber que adentro hay una lista: podría cambiarse sin romper nada. Eso es encapsulamiento.")

# ====================================================================== TEMA 3 · Herencia y polimorfismo
E(3, 1, "Tu primera subclase",
  "<p>Creá la clase <code>Perro</code> que herede de <code>Animal</code> y sobrescriba <code>sonido()</code> para que devuelva <code>\"Guau\"</code>.</p>",
  """
  class Animal:
      def sonido(self):
          return "..."
  """,
  """
  verificar("Perro es subclase de Animal", lambda: issubclass(Perro, Animal))
  verificar("El perro dice Guau", lambda: Perro().sonido() == "Guau")
  verificar("Animal sigue diciendo ...", lambda: Animal().sonido() == "...")
  """,
  ["La herencia se escribe poniendo la clase base entre paréntesis: <code>class Perro(Animal):</code>.", "Dentro, definí <code>def sonido(self):</code> y devolvé el texto."],
  """
  class Animal:
      def sonido(self):
          return "..."

  class Perro(Animal):
      def sonido(self):
          return "Guau"
  """,
  "La subclase reemplaza (sobrescribe) el método de la clase base con su propia versión.")

E(3, 1, "Heredar y agregar",
  "<p>Creá <code>Estudiante</code> como subclase de <code>Persona</code>. Debe agregar el método <code>estudiar()</code> que devuelva <code>\"Ana está estudiando\"</code> (con el nombre). No repitas el constructor: se hereda.</p>",
  """
  class Persona:
      def __init__(self, nombre):
          self.nombre = nombre

      def saludar(self):
          return f"Hola, soy {self.nombre}"
  """,
  """
  e = Estudiante("Ana")
  verificar("Hereda el nombre", lambda: e.nombre == "Ana")
  verificar("Hereda saludar()", lambda: e.saludar() == "Hola, soy Ana")
  verificar("estudiar() devuelve el texto", lambda: e.estudiar() == "Ana está estudiando")
  verificar("No es Persona suelta: tiene estudiar", lambda: not hasattr(Persona("X"), "estudiar"))
  """,
  ["<code>class Estudiante(Persona):</code> ya hereda <code>__init__</code> y <code>saludar</code>.", "Solo escribí el método nuevo <code>estudiar</code>."],
  """
  class Persona:
      def __init__(self, nombre):
          self.nombre = nombre

      def saludar(self):
          return f"Hola, soy {self.nombre}"

  class Estudiante(Persona):
      def estudiar(self):
          return f"{self.nombre} está estudiando"
  """,
  "Heredar significa <em>reutilizar</em>: la subclase obtiene todo y solo escribe lo que la diferencia.")

E(3, 1, "Sobrescribir el área",
  "<p><code>Forma.area()</code> devuelve 0. Creá <code>Cuadrado</code> (con <code>lado</code>) que herede de <code>Forma</code> y sobrescriba <code>area()</code>.</p>",
  """
  class Forma:
      def area(self):
          return 0
  """,
  """
  verificar("Cuadrado hereda de Forma", lambda: issubclass(Cuadrado, Forma))
  verificar("Área de lado 5 es 25", lambda: Cuadrado(5).area() == 25)
  verificar("Forma sigue devolviendo 0", lambda: Forma().area() == 0)
  """,
  ["Necesitás un <code>__init__(self, lado)</code> propio, porque Forma no guarda ningún dato.", "El área es <code>self.lado * self.lado</code>."],
  """
  class Forma:
      def area(self):
          return 0

  class Cuadrado(Forma):
      def __init__(self, lado):
          self.lado = lado

      def area(self):
          return self.lado * self.lado
  """,
  "Cada subclase define cómo calcula su área; el resto del programa llama <code>area()</code> sin importar el tipo.")

E(3, 2, "Guerrero con super()",
  "<p>Creá <code>Guerrero</code>, subclase de <code>Personaje</code>. Su constructor recibe solo <code>nombre</code> y llama a <code>super().__init__</code> con vida <strong>120</strong> y ataque <strong>15</strong>; además agrega el atributo <code>armadura = 5</code>.</p>",
  """
  class Personaje:
      def __init__(self, nombre, vida, ataque):
          self.nombre = nombre
          self.vida = vida
          self.ataque = ataque
  """,
  """
  g = Guerrero("Thor")
  verificar("Nombre heredado", lambda: g.nombre == "Thor")
  verificar("Vida 120", lambda: g.vida == 120)
  verificar("Ataque 15", lambda: g.ataque == 15)
  verificar("Armadura 5", lambda: g.armadura == 5)
  verificar("Es un Personaje", lambda: isinstance(g, Personaje))
  """,
  ["Definí <code>def __init__(self, nombre):</code> en Guerrero.", "Primero <code>super().__init__(nombre, 120, 15)</code>, después <code>self.armadura = 5</code>."],
  """
  class Personaje:
      def __init__(self, nombre, vida, ataque):
          self.nombre = nombre
          self.vida = vida
          self.ataque = ataque

  class Guerrero(Personaje):
      def __init__(self, nombre):
          super().__init__(nombre, 120, 15)
          self.armadura = 5
  """,
  "<code>super().__init__(...)</code> deja listo lo heredado; después la subclase agrega lo suyo.")

E(3, 2, "Mago: ataque especial",
  "<p>Creá <code>Mago</code> (hereda de <code>Personaje</code>) con <code>mana = 20</code>. Su método <code>atacar()</code> <em>devuelve</em> el daño: si tiene al menos 10 de maná, gasta 10 y hace <code>ataque * 3</code>; si no, hace el daño normal (<code>super().atacar()</code>).</p>",
  """
  class Personaje:
      def __init__(self, nombre, ataque):
          self.nombre = nombre
          self.ataque = ataque

      def atacar(self):
          return self.ataque
  """,
  """
  m = Mago("Merlina", 8)
  verificar("Empieza con 20 de maná", lambda: m.mana == 20)
  verificar("Primer ataque: hechizo (24)", lambda: m.atacar() == 24)
  verificar("Gastó 10 de maná", lambda: m.mana == 10)
  verificar("Segundo ataque: hechizo (24)", lambda: m.atacar() == 24)
  verificar("Sin maná: ataque normal (8)", lambda: m.atacar() == 8 and m.mana == 0)
  """,
  ["El constructor: <code>super().__init__(nombre, ataque)</code> y <code>self.mana = 20</code>.", "En <code>atacar</code>: <code>if self.mana &gt;= 10:</code> …; <code>else: return super().atacar()</code>."],
  """
  class Personaje:
      def __init__(self, nombre, ataque):
          self.nombre = nombre
          self.ataque = ataque

      def atacar(self):
          return self.ataque

  class Mago(Personaje):
      def __init__(self, nombre, ataque):
          super().__init__(nombre, ataque)
          self.mana = 20

      def atacar(self):
          if self.mana >= 10:
              self.mana -= 10
              return self.ataque * 3
          return super().atacar()
  """,
  "<code>super().atacar()</code> permite <em>reutilizar</em> la versión de la clase base cuando no se aplica el comportamiento especial.")

E(3, 2, "Una lista, muchos animales",
  "<p>Escribí la función <code>sonidos(animales)</code> que reciba una lista de animales y devuelva la lista con el sonido de cada uno. No preguntes de qué clase es cada animal: el polimorfismo lo resuelve.</p>",
  """
  class Animal:
      def sonido(self):
          return "..."

  class Perro(Animal):
      def sonido(self):
          return "Guau"

  class Gato(Animal):
      def sonido(self):
          return "Miau"

  def sonidos(animales):
      pass
  """,
  """
  verificar("Perro y gato", lambda: sonidos([Perro(), Gato()]) == ["Guau", "Miau"])
  verificar("Con un animal genérico", lambda: sonidos([Animal(), Gato(), Perro()]) == ["...", "Miau", "Guau"])
  verificar("Lista vacía", lambda: sonidos([]) == [])
  """,
  ["Recorré la lista y llamá <code>animal.sonido()</code> en cada vuelta.", "Podés usar una lista por comprensión: <code>[a.sonido() for a in animales]</code>."],
  """
  class Animal:
      def sonido(self):
          return "..."

  class Perro(Animal):
      def sonido(self):
          return "Guau"

  class Gato(Animal):
      def sonido(self):
          return "Miau"

  def sonidos(animales):
      return [a.sonido() for a in animales]
  """,
  "La misma orden (<code>sonido()</code>) produce resultados distintos según el objeto: eso es <strong>polimorfismo</strong>.")

E(3, 3, "Sueldos de empleados",
  "<p>Un <code>Empleado</code> cobra su <code>sueldo</code>. Un <code>Gerente</code> (subclase) cobra su sueldo <strong>más un bono</strong> (atributo propio). Sobrescribí <code>sueldo_mensual()</code> en Gerente y escribí <code>total_sueldos(lista)</code> que sume lo que cobra cada uno.</p>",
  """
  class Empleado:
      def __init__(self, nombre, sueldo):
          self.nombre = nombre
          self.sueldo = sueldo

      def sueldo_mensual(self):
          return self.sueldo

  def total_sueldos(lista):
      pass
  """,
  """
  g = Gerente("Rita", 1000, 300)
  verificar("Gerente hereda de Empleado", lambda: issubclass(Gerente, Empleado))
  verificar("Gerente cobra sueldo + bono", lambda: g.sueldo_mensual() == 1300)
  verificar("Empleado cobra su sueldo", lambda: Empleado("Tomi", 800).sueldo_mensual() == 800)
  verificar("Total de una plantilla mixta", lambda: total_sueldos([g, Empleado("Tomi", 800), Empleado("Uma", 900)]) == 3000)
  """,
  ["Gerente: <code>__init__(self, nombre, sueldo, bono)</code> llama a <code>super().__init__(nombre, sueldo)</code> y guarda <code>self.bono</code>.",
   "<code>sueldo_mensual</code> del Gerente: <code>return super().sueldo_mensual() + self.bono</code>.",
   "<code>total_sueldos</code> suma <code>e.sueldo_mensual()</code> de cada elemento (sin usar <code>isinstance</code>)."],
  """
  class Empleado:
      def __init__(self, nombre, sueldo):
          self.nombre = nombre
          self.sueldo = sueldo

      def sueldo_mensual(self):
          return self.sueldo

  class Gerente(Empleado):
      def __init__(self, nombre, sueldo, bono):
          super().__init__(nombre, sueldo)
          self.bono = bono

      def sueldo_mensual(self):
          return super().sueldo_mensual() + self.bono

  def total_sueldos(lista):
      total = 0
      for e in lista:
          total += e.sueldo_mensual()
      return total
  """,
  "<code>total_sueldos</code> funciona con cualquier tipo de empleado, presente o futuro: no necesita conocer las subclases.")

# ====================================================================== TEMA 4 · Abstracción y composición
E(4, 1, "Un auto tiene un motor",
  "<p>Completá <code>Auto</code>: en su constructor debe crear su propio <code>Motor</code> (guardado en <code>self.motor</code>) con la potencia recibida. El método <code>arrancar()</code> debe encender el motor.</p>",
  """
  class Motor:
      def __init__(self, potencia):
          self.potencia = potencia
          self.encendido = False

      def encender(self):
          self.encendido = True

  class Auto:
      def __init__(self, marca, potencia):
          self.marca = marca

      def arrancar(self):
          pass
  """,
  """
  a = Auto("Fiat", 90)
  verificar("El auto tiene un Motor", lambda: isinstance(a.motor, Motor))
  verificar("Con la potencia indicada", lambda: a.motor.potencia == 90)
  verificar("Empieza apagado", lambda: a.motor.encendido is False)
  a.arrancar()
  verificar("arrancar() enciende el motor", lambda: a.motor.encendido is True)
  verificar("Otro auto tiene su propio motor", lambda: Auto("Ford", 50).motor is not a.motor)
  """,
  ["En <code>__init__</code>: <code>self.motor = Motor(potencia)</code>.", "En <code>arrancar</code>: <code>self.motor.encender()</code>."],
  """
  class Motor:
      def __init__(self, potencia):
          self.potencia = potencia
          self.encendido = False

      def encender(self):
          self.encendido = True

  class Auto:
      def __init__(self, marca, potencia):
          self.marca = marca
          self.motor = Motor(potencia)

      def arrancar(self):
          self.motor.encender()
  """,
  "<strong>Composición</strong>: un objeto contiene a otros y les delega trabajo. El auto <em>tiene un</em> motor.")

E(4, 1, "Clase abstracta Figura",
  "<p>Convertí <code>Figura</code> en una clase abstracta con el método abstracto <code>area()</code>. Luego creá <code>Cuadrado(lado)</code> que implemente <code>area()</code>.</p>",
  """
  from abc import ABC, abstractmethod

  class Figura:
      def area(self):
          pass
  """,
  """
  verificar("No se puede crear una Figura", lambda: lanza(TypeError, lambda: Figura()))
  verificar("Cuadrado(3).area() es 9", lambda: Cuadrado(3).area() == 9)
  verificar("Cuadrado es una Figura", lambda: isinstance(Cuadrado(2), Figura))
  """,
  ["La clase abstracta hereda de <code>ABC</code>: <code>class Figura(ABC):</code>.", "Poné <code>@abstractmethod</code> encima de <code>def area(self):</code>.", "Cuadrado hereda de Figura y define <code>area</code>."],
  """
  from abc import ABC, abstractmethod

  class Figura(ABC):
      @abstractmethod
      def area(self):
          pass

  class Cuadrado(Figura):
      def __init__(self, lado):
          self.lado = lado

      def area(self):
          return self.lado ** 2
  """,
  "Una clase abstracta no se puede instanciar: es un contrato que obliga a las subclases a implementar <code>area()</code>.")

E(4, 1, "La mochila",
  "<p>Creá la clase <code>Mochila</code> que guarde objetos en una lista <code>items</code>. Métodos: <code>guardar(objeto)</code> y <code>cantidad()</code> (cuántos hay).</p>",
  """
  class Mochila:
      pass
  """,
  """
  m = Mochila()
  verificar("Empieza vacía", lambda: m.cantidad() == 0)
  m.guardar("linterna"); m.guardar("mapa")
  verificar("Después de guardar 2 hay 2", lambda: m.cantidad() == 2)
  verificar("Los objetos están en items", lambda: m.items == ["linterna", "mapa"])
  verificar("Otra mochila es independiente", lambda: Mochila().cantidad() == 0)
  """,
  ["Creá la lista dentro de <code>__init__</code> (no en la clase): <code>self.items = []</code>.", "<code>cantidad</code> devuelve <code>len(self.items)</code>."],
  """
  class Mochila:
      def __init__(self):
          self.items = []

      def guardar(self, objeto):
          self.items.append(objeto)

      def cantidad(self):
          return len(self.items)
  """,
  "Cada mochila crea <em>su propia</em> lista en <code>__init__</code>. Si la lista estuviera en la clase, todas las mochilas la compartirían.")

E(4, 2, "Instrumentos abstractos",
  "<p>Definí la clase abstracta <code>Instrumento</code> con el método abstracto <code>tocar()</code>. Creá <code>Guitarra</code> (<code>tocar()</code> devuelve <code>\"Rasguido\"</code>) y <code>Tambor</code> (devuelve <code>\"Pum pum\"</code>). Luego escribí <code>concierto(instrumentos)</code> que devuelva la lista de lo que toca cada uno.</p>",
  """
  from abc import ABC, abstractmethod
  """,
  """
  verificar("Instrumento es abstracta", lambda: lanza(TypeError, lambda: Instrumento()))
  verificar("Guitarra", lambda: Guitarra().tocar() == "Rasguido")
  verificar("Tambor", lambda: Tambor().tocar() == "Pum pum")
  verificar("concierto de una lista mixta", lambda: concierto([Tambor(), Guitarra(), Tambor()]) == ["Pum pum", "Rasguido", "Pum pum"])
  verificar("Son Instrumentos", lambda: isinstance(Guitarra(), Instrumento) and isinstance(Tambor(), Instrumento))
  """,
  ["<code>class Instrumento(ABC):</code> con <code>@abstractmethod def tocar(self): pass</code>.", "Cada subclase define su propio <code>tocar</code>.", "<code>concierto</code> puede ser <code>[i.tocar() for i in instrumentos]</code>."],
  """
  from abc import ABC, abstractmethod

  class Instrumento(ABC):
      @abstractmethod
      def tocar(self):
          pass

  class Guitarra(Instrumento):
      def tocar(self):
          return "Rasguido"

  class Tambor(Instrumento):
      def tocar(self):
          return "Pum pum"

  def concierto(instrumentos):
      return [i.tocar() for i in instrumentos]
  """,
  "La abstracción define <em>qué</em> debe hacer todo instrumento; cada subclase decide <em>cómo</em>.")

E(4, 2, "Equipo de jugadores",
  "<p>Completá <code>Equipo</code>: guarda una lista de jugadores. <code>agregar(jugador)</code> lo suma; <code>total_puntos()</code> devuelve la suma de los puntos de todos; <code>mejor()</code> devuelve el jugador con más puntos (o <code>None</code> si no hay).</p>",
  """
  class Jugador:
      def __init__(self, nombre, puntos):
          self.nombre = nombre
          self.puntos = puntos

  class Equipo:
      def __init__(self):
          self.jugadores = []
  """,
  """
  e = Equipo()
  verificar("Equipo vacío: total 0", lambda: e.total_puntos() == 0)
  verificar("Equipo vacío: mejor es None", lambda: e.mejor() is None)
  a, b, c = Jugador("A", 10), Jugador("B", 25), Jugador("C", 7)
  e.agregar(a); e.agregar(b); e.agregar(c)
  verificar("Total 42", lambda: e.total_puntos() == 42)
  verificar("El mejor es B", lambda: e.mejor() is b)
  """,
  ["<code>agregar</code> usa <code>self.jugadores.append(jugador)</code>.", "Para el mejor podés usar <code>max(self.jugadores, key=lambda j: j.puntos)</code> (cuidado con la lista vacía)."],
  """
  class Jugador:
      def __init__(self, nombre, puntos):
          self.nombre = nombre
          self.puntos = puntos

  class Equipo:
      def __init__(self):
          self.jugadores = []

      def agregar(self, jugador):
          self.jugadores.append(jugador)

      def total_puntos(self):
          return sum(j.puntos for j in self.jugadores)

      def mejor(self):
          if not self.jugadores:
              return None
          return max(self.jugadores, key=lambda j: j.puntos)
  """,
  "El <code>Equipo</code> <em>tiene</em> jugadores (composición) y delega: cada jugador sabe sus puntos, el equipo los junta.")

E(4, 3, "Medios de pago",
  "<p>Definí la clase abstracta <code>MedioDePago</code> con <code>pagar(monto)</code> abstracto, que devuelve cuánto se cobra en total. <code>Efectivo</code> cobra el monto exacto; <code>Tarjeta</code> cobra un 10 % de recargo. Luego escribí <code>cobrar_todo(medios, monto)</code> que devuelva lo que se cobraría con cada medio, en una lista.</p>",
  """
  from abc import ABC, abstractmethod
  """,
  """
  verificar("MedioDePago es abstracta", lambda: lanza(TypeError, lambda: MedioDePago()))
  verificar("Efectivo cobra 200", lambda: Efectivo().pagar(200) == 200)
  verificar("Tarjeta cobra 220 por 200", lambda: round(Tarjeta().pagar(200), 2) == 220)
  verificar("cobrar_todo", lambda: [round(x, 2) for x in cobrar_todo([Efectivo(), Tarjeta()], 100)] == [100, 110])
  """,
  ["<code>MedioDePago(ABC)</code> con un método marcado <code>@abstractmethod</code>.", "Tarjeta: <code>return monto * 1.10</code>.", "<code>cobrar_todo</code> devuelve <code>[m.pagar(monto) for m in medios]</code>."],
  """
  from abc import ABC, abstractmethod

  class MedioDePago(ABC):
      @abstractmethod
      def pagar(self, monto):
          pass

  class Efectivo(MedioDePago):
      def pagar(self, monto):
          return monto

  class Tarjeta(MedioDePago):
      def pagar(self, monto):
          return monto * 1.10

  def cobrar_todo(medios, monto):
      return [m.pagar(monto) for m in medios]
  """,
  "Si mañana se agrega <code>Transferencia</code>, <code>cobrar_todo</code> funciona sin cambios: depende de la abstracción, no de las clases concretas.")

E(4, 3, "Habilidades para personajes",
  "<p>Definí la clase abstracta <code>Habilidad</code> con <code>aplicar(objetivo)</code> abstracto. <code>Curacion(cantidad)</code> suma esa cantidad a <code>objetivo.vida</code>; <code>Veneno(cantidad)</code> la resta (sin bajar de 0). Luego <code>aplicar_todas(habilidades, objetivo)</code> las aplica en orden.</p>",
  """
  from abc import ABC, abstractmethod

  class Personaje:
      def __init__(self, vida):
          self.vida = vida
  """,
  """
  verificar("Habilidad es abstracta", lambda: lanza(TypeError, lambda: Habilidad()))
  p = Personaje(50)
  Curacion(30).aplicar(p)
  verificar("Curación suma 30", lambda: p.vida == 80)
  Veneno(20).aplicar(p)
  verificar("Veneno resta 20", lambda: p.vida == 60)
  q = Personaje(10)
  Veneno(50).aplicar(q)
  verificar("La vida no baja de 0", lambda: q.vida == 0)
  r = Personaje(40)
  aplicar_todas([Curacion(10), Veneno(30), Curacion(5)], r)
  verificar("aplicar_todas en orden: 40+10-30+5 = 25", lambda: r.vida == 25)
  """,
  ["Cada habilidad guarda su <code>cantidad</code> en <code>__init__</code> y define <code>aplicar(self, objetivo)</code>.", "Veneno: <code>objetivo.vida = max(0, objetivo.vida - self.cantidad)</code>.", "<code>aplicar_todas</code> recorre la lista y llama <code>h.aplicar(objetivo)</code>."],
  """
  from abc import ABC, abstractmethod

  class Personaje:
      def __init__(self, vida):
          self.vida = vida

  class Habilidad(ABC):
      @abstractmethod
      def aplicar(self, objetivo):
          pass

  class Curacion(Habilidad):
      def __init__(self, cantidad):
          self.cantidad = cantidad

      def aplicar(self, objetivo):
          objetivo.vida += self.cantidad

  class Veneno(Habilidad):
      def __init__(self, cantidad):
          self.cantidad = cantidad

      def aplicar(self, objetivo):
          objetivo.vida = max(0, objetivo.vida - self.cantidad)

  def aplicar_todas(habilidades, objetivo):
      for h in habilidades:
          h.aplicar(objetivo)
  """,
  "Abstracción + polimorfismo + composición juntos: una lista de habilidades distintas se trata de la misma forma.")

# ====================================================================== TEMA 5 · Métodos especiales, atributos de clase
E(5, 1, "Mostrar un libro con __str__",
  "<p>Agregá <code>__str__</code> a <code>Libro</code> para que <code>print(libro)</code> muestre <code>Ficciones (200 págs.)</code> (título y cantidad de páginas).</p>",
  """
  class Libro:
      def __init__(self, titulo, paginas):
          self.titulo = titulo
          self.paginas = paginas
  """,
  """
  verificar("str del libro", lambda: str(Libro("Ficciones", 200)) == "Ficciones (200 págs.)")
  verificar("Con otros datos", lambda: str(Libro("Rayuela", 600)) == "Rayuela (600 págs.)")
  """,
  ["El método se llama <code>__str__(self)</code> y debe devolver un texto con <code>return</code>.", "Usá una f-string: <code>f\"{self.titulo} ({self.paginas} págs.)\"</code>."],
  """
  class Libro:
      def __init__(self, titulo, paginas):
          self.titulo = titulo
          self.paginas = paginas

      def __str__(self):
          return f"{self.titulo} ({self.paginas} págs.)"
  """,
  "<code>print</code> y <code>str()</code> llaman a <code>__str__</code>. Devuelve el texto, no lo imprime.")

E(5, 1, "Contar los objetos creados",
  "<p>Agregá a <code>Alumno</code> un <strong>atributo de clase</strong> <code>cantidad</code> que cuente cuántos alumnos se crearon. Empieza en 0 y cada vez que se crea uno aumenta en 1.</p>",
  """
  class Alumno:
      def __init__(self, nombre):
          self.nombre = nombre
  """,
  """
  verificar("Empieza en 0", lambda: Alumno.cantidad == 0)
  Alumno("Ana"); Alumno("Beto")
  verificar("Después de crear 2 vale 2", lambda: Alumno.cantidad == 2)
  x = Alumno("Cris")
  verificar("Se ve desde la clase y desde el objeto", lambda: Alumno.cantidad == 3 and x.cantidad == 3)
  """,
  ["Un atributo de clase se escribe dentro de la clase pero <em>fuera</em> de los métodos: <code>cantidad = 0</code>.", "En <code>__init__</code>: <code>Alumno.cantidad += 1</code>."],
  """
  class Alumno:
      cantidad = 0

      def __init__(self, nombre):
          self.nombre = nombre
          Alumno.cantidad += 1
  """,
  "El atributo de clase es compartido: un solo valor para todos los alumnos.")

E(5, 1, "Largo de una mochila con __len__",
  "<p>Agregá <code>__len__</code> a <code>Mochila</code> para que <code>len(mochila)</code> devuelva cuántos objetos tiene.</p>",
  """
  class Mochila:
      def __init__(self):
          self.items = []

      def guardar(self, objeto):
          self.items.append(objeto)
  """,
  """
  m = Mochila()
  verificar("len de mochila vacía es 0", lambda: len(m) == 0)
  m.guardar("a"); m.guardar("b"); m.guardar("c")
  verificar("len con 3 objetos es 3", lambda: len(m) == 3)
  """,
  ["El método especial se llama <code>__len__(self)</code> y devuelve un número entero."],
  """
  class Mochila:
      def __init__(self):
          self.items = []

      def guardar(self, objeto):
          self.items.append(objeto)

      def __len__(self):
          return len(self.items)
  """,
  "Con <code>__len__</code>, tus objetos se comportan como los de Python: <code>len(objeto)</code> funciona.")

E(5, 2, "Comparar puntos con __eq__",
  "<p>Dos <code>Punto</code> con las mismas coordenadas deben ser iguales con <code>==</code>. Agregá <code>__eq__</code>.</p>",
  """
  class Punto:
      def __init__(self, x, y):
          self.x = x
          self.y = y
  """,
  """
  verificar("Mismas coordenadas: iguales", lambda: Punto(1, 2) == Punto(1, 2))
  verificar("Distintas coordenadas: distintos", lambda: not (Punto(1, 2) == Punto(2, 1)))
  verificar("Comparar con otro tipo da False", lambda: (Punto(1, 2) == 5) is False)
  """,
  ["La firma es <code>def __eq__(self, otro):</code> y devuelve <code>True</code> o <code>False</code>.", "Comparás <code>self.x == otro.x and self.y == otro.y</code>. Primero fijate con <code>isinstance(otro, Punto)</code>."],
  """
  class Punto:
      def __init__(self, x, y):
          self.x = x
          self.y = y

      def __eq__(self, otro):
          if not isinstance(otro, Punto):
              return False
          return self.x == otro.x and self.y == otro.y
  """,
  "Sin <code>__eq__</code>, <code>==</code> solo es <code>True</code> si es <em>el mismo objeto</em>.")

E(5, 2, "Sumar vectores con __add__",
  "<p>Agregá <code>__add__</code> a <code>Vector</code> para que <code>a + b</code> devuelva un <strong>nuevo</strong> Vector con las coordenadas sumadas.</p>",
  """
  class Vector:
      def __init__(self, x, y):
          self.x = x
          self.y = y
  """,
  """
  a, b = Vector(1, 2), Vector(10, 20)
  c = a + b
  verificar("La suma es un Vector", lambda: isinstance(c, Vector))
  verificar("Coordenadas sumadas (11, 22)", lambda: (c.x, c.y) == (11, 22))
  verificar("Los originales no cambian", lambda: (a.x, a.y) == (1, 2) and (b.x, b.y) == (10, 20))
  """,
  ["<code>def __add__(self, otro):</code>", "Devolvé <code>Vector(self.x + otro.x, self.y + otro.y)</code>."],
  """
  class Vector:
      def __init__(self, x, y):
          self.x = x
          self.y = y

      def __add__(self, otro):
          return Vector(self.x + otro.x, self.y + otro.y)
  """,
  "Python traduce <code>a + b</code> en <code>a.__add__(b)</code>. Así tus objetos pueden usar operadores.")

E(5, 2, "Método estático",
  "<p>Agregá a <code>Temperatura</code> el método <strong>estático</strong> <code>celsius_a_fahrenheit(c)</code> que devuelva <code>c * 9 / 5 + 32</code>. Debe poder llamarse sin crear ningún objeto: <code>Temperatura.celsius_a_fahrenheit(100)</code>.</p>",
  """
  class Temperatura:
      pass
  """,
  """
  verificar("100 °C = 212 °F", lambda: Temperatura.celsius_a_fahrenheit(100) == 212)
  verificar("0 °C = 32 °F", lambda: Temperatura.celsius_a_fahrenheit(0) == 32)
  verificar("También se puede llamar desde un objeto", lambda: Temperatura().celsius_a_fahrenheit(10) == 50)
  """,
  ["Poné el decorador <code>@staticmethod</code> encima del método.", "Un método estático <strong>no</strong> lleva <code>self</code>."],
  """
  class Temperatura:
      @staticmethod
      def celsius_a_fahrenheit(c):
          return c * 9 / 5 + 32
  """,
  "Un método estático es una función que vive dentro de la clase porque pertenece al tema, pero no necesita los datos de ningún objeto.")

E(5, 3, "Crear un objeto desde un texto",
  "<p>Agregá a <code>Personaje</code> un <strong>método de clase</strong> <code>desde_texto(texto)</code> que reciba un texto como <code>\"Ana,80\"</code> (nombre y vida separados por coma) y devuelva un <code>Personaje</code> con esos datos (la vida como número entero).</p>",
  """
  class Personaje:
      def __init__(self, nombre, vida):
          self.nombre = nombre
          self.vida = vida
  """,
  """
  p = Personaje.desde_texto("Ana,80")
  verificar("Devuelve un Personaje", lambda: isinstance(p, Personaje))
  verificar("Nombre Ana", lambda: p.nombre == "Ana")
  verificar("Vida 80 (número entero)", lambda: p.vida == 80 and isinstance(p.vida, int))
  verificar("Otro texto", lambda: (Personaje.desde_texto("Zeta,5").nombre, Personaje.desde_texto("Zeta,5").vida) == ("Zeta", 5))
  """,
  ["Usá el decorador <code>@classmethod</code> y como primer parámetro <code>cls</code>.", "Separá con <code>texto.split(\",\")</code> y convertí la vida con <code>int(...)</code>.", "Terminá con <code>return cls(nombre, vida)</code>."],
  """
  class Personaje:
      def __init__(self, nombre, vida):
          self.nombre = nombre
          self.vida = vida

      @classmethod
      def desde_texto(cls, texto):
          nombre, vida = texto.split(",")
          return cls(nombre, int(vida))
  """,
  "Un método de clase recibe la <em>clase</em> (<code>cls</code>) y sirve como «constructor alternativo».")

E(5, 3, "Ordenar alumnos con __lt__",
  "<p>Agregá a <code>Alumno</code> el método <code>__lt__</code> para que <code>sorted(lista)</code> los ordene de <strong>menor a mayor nota</strong>. Después escribí <code>ranking(alumnos)</code> que devuelva los <em>nombres</em> ordenados de mayor a menor nota.</p>",
  """
  class Alumno:
      def __init__(self, nombre, nota):
          self.nombre = nombre
          self.nota = nota

  def ranking(alumnos):
      pass
  """,
  """
  a, b, c = Alumno("Ana", 8), Alumno("Beto", 5), Alumno("Cris", 9)
  verificar("a < b según la nota", lambda: (b < a) is True and (a < b) is False)
  verificar("sorted ordena de menor a mayor", lambda: [x.nombre for x in sorted([a, b, c])] == ["Beto", "Ana", "Cris"])
  verificar("ranking de mayor a menor", lambda: ranking([a, b, c]) == ["Cris", "Ana", "Beto"])
  """,
  ["<code>def __lt__(self, otro): return self.nota &lt; otro.nota</code>.", "<code>sorted(alumnos, reverse=True)</code> los ordena de mayor a menor usando <code>__lt__</code>."],
  """
  class Alumno:
      def __init__(self, nombre, nota):
          self.nombre = nombre
          self.nota = nota

      def __lt__(self, otro):
          return self.nota < otro.nota

  def ranking(alumnos):
      return [a.nombre for a in sorted(alumnos, reverse=True)]
  """,
  "<code>sorted</code> compara con <code>&lt;</code>; si definís <code>__lt__</code>, tus objetos se pueden ordenar como números.")


# ====================================================================== CAZAERRORES (código con un error para corregir)
def BUG(tema, nivel, titulo, que, inicial, pruebas, pistas, solucion, explicacion):
    E(tema, nivel, "🐞 " + titulo,
      "<p><strong>Cazaerrores.</strong> " + que + " Ejecutá el código, leé el mensaje (si lo hay), encontrá el error y corregilo hasta que pasen todas las pruebas.</p>",
      inicial, pruebas, pistas, solucion, explicacion, tipo="error")


BUG(1, 1, "El nombre que desaparece", "Este programa crea una mascota, pero <code>m.nombre</code> da error.",
    """
    class Mascota:
        def __init__(self, nombre):
            nombre = nombre

    m = Mascota("Rex")
    """,
    """
    verificar("El objeto tiene nombre", lambda: Mascota("Rex").nombre == "Rex")
    verificar("Cada mascota guarda el suyo", lambda: Mascota("A").nombre == "A" and Mascota("B").nombre == "B")
    """,
    ["Fijate en la línea de <code>__init__</code>: ¿el dato se guarda <em>en el objeto</em>?", "Falta el <code>self.</code> antes del nombre del atributo."],
    """
    class Mascota:
        def __init__(self, nombre):
            self.nombre = nombre

    m = Mascota("Rex")
    """,
    "Sin <code>self.</code> la asignación crea una variable local que desaparece cuando termina <code>__init__</code>.")

BUG(1, 2, "El método que no recibe self", "Al llamar <code>c.sumar(5)</code> aparece un <code>TypeError</code>.",
    """
    class Contador:
        def __init__(self):
            self.valor = 0

        def sumar(n):
            self.valor += n
    """,
    """
    c = Contador()
    c.sumar(5)
    verificar("sumar(5) deja el valor en 5", lambda: c.valor == 5)
    c.sumar(2)
    verificar("sumar(2) lo deja en 7", lambda: c.valor == 7)
    """,
    ["Python pasa el objeto automáticamente como primer parámetro de todo método.", "A <code>def sumar(n)</code> le falta el parámetro <code>self</code>."],
    """
    class Contador:
        def __init__(self):
            self.valor = 0

        def sumar(self, n):
            self.valor += n
    """,
    "Todo método de instancia debe declarar <code>self</code> como primer parámetro, aunque al llamarlo no lo escribas.")

BUG(1, 3, "Equipos que comparten miembros", "Se crean dos equipos, pero al agregar un jugador al primero <em>también aparece en el segundo</em>.",
    """
    class Equipo:
        miembros = []

        def __init__(self, nombre):
            self.nombre = nombre

        def agregar(self, jugador):
            self.miembros.append(jugador)
    """,
    """
    a, b = Equipo("Rojo"), Equipo("Azul")
    a.agregar("Ana")
    verificar("El equipo Rojo tiene a Ana", lambda: a.miembros == ["Ana"])
    verificar("El equipo Azul sigue vacío", lambda: b.miembros == [])
    """,
    ["La lista está definida <em>dentro de la clase</em> pero fuera de los métodos: es un atributo de clase y lo comparten todos.", "Creá la lista dentro de <code>__init__</code> con <code>self.miembros = []</code>."],
    """
    class Equipo:
        def __init__(self, nombre):
            self.nombre = nombre
            self.miembros = []

        def agregar(self, jugador):
            self.miembros.append(jugador)
    """,
    "Un dato <em>mutable</em> (como una lista) definido en la clase se comparte entre todos los objetos. Lo que debe ser propio de cada objeto va en <code>__init__</code> con <code>self</code>.")

BUG(2, 2, "El setter que no termina", "Al crear una persona el programa falla con <code>RecursionError</code>.",
    """
    class Persona:
        def __init__(self, edad):
            self.edad = edad

        @property
        def edad(self):
            return self._edad

        @edad.setter
        def edad(self, nueva):
            if nueva >= 0:
                self.edad = nueva
    """,
    """
    p = Persona(15)
    verificar("La edad se guarda", lambda: p.edad == 15)
    p.edad = 20
    verificar("Se puede cambiar", lambda: p.edad == 20)
    p.edad = -5
    verificar("Una edad negativa se ignora", lambda: p.edad == 20)
    """,
    ["Dentro del setter, <code>self.edad = nueva</code> vuelve a llamar al mismo setter, una y otra vez.", "El valor real se guarda en el atributo con guion bajo: <code>self._edad</code>."],
    """
    class Persona:
        def __init__(self, edad):
            self.edad = edad

        @property
        def edad(self):
            return self._edad

        @edad.setter
        def edad(self, nueva):
            if nueva >= 0:
                self._edad = nueva
    """,
    "El setter debe guardar en el atributo interno (<code>_edad</code>), no en la propiedad, porque eso lo llamaría de nuevo.")

BUG(2, 3, "Retiros que dejan saldo negativo", "Con un saldo de 100, retirar 150 <em>debería rechazarse</em>, pero hoy se acepta.",
    """
    class Cuenta:
        def __init__(self, saldo):
            self._saldo = saldo

        @property
        def saldo(self):
            return self._saldo

        def retirar(self, monto):
            if monto < self._saldo:
                self._saldo -= monto
                return True
            return False
    """,
    """
    c = Cuenta(100)
    verificar("Retirar 150 con 100 se rechaza", lambda: c.retirar(150) is False and c.saldo == 100)
    verificar("Retirar 40 funciona", lambda: c.retirar(40) is True and c.saldo == 60)
    verificar("Retirar todo el saldo (60) funciona", lambda: c.retirar(60) is True and c.saldo == 0)
    verificar("Con saldo 0 no se puede retirar más", lambda: c.retirar(1) is False)
    """,
    ["Probá con casos límite: ¿qué pasa si el monto es <em>igual</em> al saldo?", "La condición correcta es <code>monto &lt;= self._saldo</code>."],
    """
    class Cuenta:
        def __init__(self, saldo):
            self._saldo = saldo

        @property
        def saldo(self):
            return self._saldo

        def retirar(self, monto):
            if monto <= self._saldo:
                self._saldo -= monto
                return True
            return False
    """,
    "Los errores de lógica no dan mensaje: hay que probar los <strong>casos límite</strong> (justo igual, cero, vacío). Los errores suelen esconderse ahí.")

BUG(3, 1, "El perro que no ladra", "El perro debería decir <code>\"Guau\"</code>, pero dice <code>\"...\"</code>.",
    """
    class Animal:
        def sonido(self):
            return "..."

    class Perro(Animal):
        def sonid(self):
            return "Guau"
    """,
    """
    verificar("Perro dice Guau", lambda: Perro().sonido() == "Guau")
    verificar("Animal dice ...", lambda: Animal().sonido() == "...")
    """,
    ["Para sobrescribir, el método de la subclase debe tener <em>exactamente</em> el mismo nombre.", "Leé con atención el nombre del método en <code>Perro</code>."],
    """
    class Animal:
        def sonido(self):
            return "..."

    class Perro(Animal):
        def sonido(self):
            return "Guau"
    """,
    "Con un error de tipeo, Python crea un método nuevo en vez de sobrescribir; el perro sigue usando <code>sonido</code> heredado.")

BUG(3, 2, "El guerrero sin vida", "Crear un <code>Guerrero</code> funciona, pero al pedir <code>g.vida</code> aparece un <code>AttributeError</code>.",
    """
    class Personaje:
        def __init__(self, nombre, vida):
            self.nombre = nombre
            self.vida = vida

    class Guerrero(Personaje):
        def __init__(self, nombre):
            self.armadura = 5
    """,
    """
    g = Guerrero("Thor")
    verificar("Tiene nombre", lambda: g.nombre == "Thor")
    verificar("Tiene vida", lambda: g.vida == 120)
    verificar("Tiene armadura", lambda: g.armadura == 5)
    """,
    ["Cuando la subclase define su propio <code>__init__</code>, Python ya no ejecuta el de la clase base.", "Agregá <code>super().__init__(nombre, 120)</code> (vida 120)."],
    """
    class Personaje:
        def __init__(self, nombre, vida):
            self.nombre = nombre
            self.vida = vida

    class Guerrero(Personaje):
        def __init__(self, nombre):
            super().__init__(nombre, 120)
            self.armadura = 5
    """,
    "Si la subclase define <code>__init__</code>, tiene que llamar a <code>super().__init__(...)</code> para inicializar lo heredado.")

BUG(3, 3, "El ataque que se llama a sí mismo", "El <code>Mago</code> tiene que atacar normal cuando se queda sin maná, pero el programa falla con <code>RecursionError</code>.",
    """
    class Personaje:
        def __init__(self, ataque):
            self.ataque = ataque

        def atacar(self):
            return self.ataque

    class Mago(Personaje):
        def __init__(self, ataque):
            super().__init__(ataque)
            self.mana = 10

        def atacar(self):
            if self.mana >= 10:
                self.mana -= 10
                return self.ataque * 3
            return self.atacar()
    """,
    """
    m = Mago(8)
    verificar("Primer ataque: hechizo", lambda: m.atacar() == 24)
    verificar("Sin maná: ataque normal", lambda: m.atacar() == 8)
    """,
    ["La última línea llama al método que se está ejecutando, sin fin.", "Para usar la versión de la clase base: <code>super().atacar()</code>."],
    """
    class Personaje:
        def __init__(self, ataque):
            self.ataque = ataque

        def atacar(self):
            return self.ataque

    class Mago(Personaje):
        def __init__(self, ataque):
            super().__init__(ataque)
            self.mana = 10

        def atacar(self):
            if self.mana >= 10:
                self.mana -= 10
                return self.ataque * 3
            return super().atacar()
    """,
    "<code>self.atacar()</code> vuelve a entrar en el mismo método. Para llegar al de la clase base se usa <code>super()</code>.")

BUG(4, 2, "El tambor que no se puede crear", "Al crear <code>Tambor()</code> aparece un <code>TypeError</code> aunque parece que está completo.",
    """
    from abc import ABC, abstractmethod

    class Instrumento(ABC):
        @abstractmethod
        def tocar(self):
            pass

    class Tambor(Instrumento):
        def toca(self):
            return "Pum"
    """,
    """
    verificar("Se puede crear un Tambor", lambda: Tambor() is not None)
    verificar("Toca Pum", lambda: Tambor().tocar() == "Pum")
    """,
    ["Una clase abstracta exige que las subclases implementen sus métodos abstractos con <em>el mismo nombre</em>.", "Compará <code>tocar</code> con <code>toca</code>."],
    """
    from abc import ABC, abstractmethod

    class Instrumento(ABC):
        @abstractmethod
        def tocar(self):
            pass

    class Tambor(Instrumento):
        def tocar(self):
            return "Pum"
    """,
    "Mientras quede un método abstracto sin implementar, la subclase sigue siendo abstracta y no se puede instanciar.")

BUG(4, 3, "Dos autos, un solo motor", "Dos autos distintos comparten el mismo motor: al encender uno, <em>se enciende el otro</em>.",
    """
    class Motor:
        def __init__(self):
            self.encendido = False

    class Auto:
        def __init__(self, marca, motor=Motor()):
            self.marca = marca
            self.motor = motor

        def arrancar(self):
            self.motor.encendido = True
    """,
    """
    a, b = Auto("Fiat"), Auto("Ford")
    a.arrancar()
    verificar("El auto a tiene el motor encendido", lambda: a.motor.encendido is True)
    verificar("El auto b NO se encendió", lambda: b.motor.encendido is False)
    verificar("Cada auto tiene su propio motor", lambda: a.motor is not b.motor)
    """,
    ["El valor por defecto <code>Motor()</code> se crea <em>una sola vez</em>, cuando se define la función.", "Usá <code>None</code> como valor por defecto y creá el motor dentro: <code>self.motor = motor if motor is not None else Motor()</code>."],
    """
    class Motor:
        def __init__(self):
            self.encendido = False

    class Auto:
        def __init__(self, marca, motor=None):
            self.marca = marca
            self.motor = motor if motor is not None else Motor()

        def arrancar(self):
            self.motor.encendido = True
    """,
    "Un objeto mutable como valor por defecto se comparte entre todas las llamadas. Es uno de los errores más clásicos de Python.")

BUG(5, 1, "El __str__ que imprime pero no devuelve", "<code>print(libro)</code> da un <code>TypeError</code>.",
    """
    class Libro:
        def __init__(self, titulo):
            self.titulo = titulo

        def __str__(self):
            print(f"Libro: {self.titulo}")
    """,
    """
    verificar("str(libro) devuelve el texto", lambda: str(Libro("Ficciones")) == "Libro: Ficciones")
    """,
    ["<code>__str__</code> tiene que <em>devolver</em> el texto; no es quien lo imprime.", "Cambiá <code>print(...)</code> por <code>return ...</code>."],
    """
    class Libro:
        def __init__(self, titulo):
            self.titulo = titulo

        def __str__(self):
            return f"Libro: {self.titulo}"
    """,
    "<code>print(objeto)</code> llama a <code>__str__</code> y luego imprime lo que este devolvió. Si no devuelve un texto, falla.")

BUG(5, 2, "Contar objetos que siempre da 0", "Después de crear tres alumnos, <code>Alumno.cantidad</code> sigue valiendo 0.",
    """
    class Alumno:
        cantidad = 0

        def __init__(self, nombre):
            self.nombre = nombre
            self.cantidad += 1
    """,
    """
    Alumno("Ana"); Alumno("Beto"); Alumno("Cris")
    verificar("La clase cuenta 3 alumnos", lambda: Alumno.cantidad == 3)
    """,
    ["<code>self.cantidad += 1</code> crea un atributo nuevo <em>en el objeto</em> y no toca el de la clase.", "Para modificar el atributo de clase usá el nombre de la clase: <code>Alumno.cantidad += 1</code>."],
    """
    class Alumno:
        cantidad = 0

        def __init__(self, nombre):
            self.nombre = nombre
            Alumno.cantidad += 1
    """,
    "Leer <code>self.cantidad</code> encuentra el valor de la clase, pero asignar crea un atributo de instancia que lo «tapa». Para cambiar el compartido, nombrá la clase.")

BUG(5, 2, "La suma que modifica el original", "Al hacer <code>c = a + b</code>, el vector <code>a</code> <em>cambia también</em>.",
    """
    class Vector:
        def __init__(self, x, y):
            self.x = x
            self.y = y

        def __add__(self, otro):
            self.x += otro.x
            self.y += otro.y
            return self
    """,
    """
    a, b = Vector(1, 2), Vector(10, 20)
    c = a + b
    verificar("El resultado es (11, 22)", lambda: (c.x, c.y) == (11, 22))
    verificar("a no cambió", lambda: (a.x, a.y) == (1, 2))
    verificar("El resultado es un objeto nuevo", lambda: c is not a)
    """,
    ["Sumar dos números no modifica ninguno de los dos; un <code>__add__</code> bien hecho tampoco.", "Devolvé un <code>Vector(...)</code> nuevo con las coordenadas sumadas."],
    """
    class Vector:
        def __init__(self, x, y):
            self.x = x
            self.y = y

        def __add__(self, otro):
            return Vector(self.x + otro.x, self.y + otro.y)
    """,
    "Los operadores deben devolver un objeto nuevo y dejar intactos a los operandos, igual que hacen los números.")


def construir():
    out = []
    for i, e in enumerate(sorted(LISTA, key=lambda x: (x["nivel"], x["tema"])), 1):
        d = dict(e)
        d["num"] = i
        d["id"] = f"ej{i:02d}"
        out.append(d)
    return out
