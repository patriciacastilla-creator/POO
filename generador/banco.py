"""Banco de la práctica dinámica.

 * Preguntas FIJAS (conceptuales): opción múltiple y respuesta corta.
 * PLANTILLAS con datos al azar: se generan al construir el sitio y la respuesta correcta se obtiene
   EJECUTANDO el código en Python de verdad (runner.correr). Cada plantilla produce varias variantes;
   en cada intento el alumno recibe variantes distintas.
"""
import random
import textwrap
from html import escape

import runner
from plantilla import resaltar

TEMAS = [
    (1, "Clases, objetos y __init__"),
    (2, "Encapsulamiento"),
    (3, "Herencia y polimorfismo"),
    (4, "Abstracción y composición"),
    (5, "Métodos especiales y atributos de clase"),
]

FIJAS = []        # preguntas escritas a mano
PLANTILLAS = []   # funciones que generan variantes


def codigo_html(py):
    return f'<pre class="codigo"><code>{resaltar(py)}</code></pre>'


def op(tema, nivel, texto, correcta, incorrectas, expl):
    FIJAS.append(dict(tema=tema, nivel=nivel, formato="opcion", texto=texto,
                      opciones=[correcta] + list(incorrectas), respuesta=correcta, expl=expl))


def corta(tema, nivel, texto, respuesta, acepta, expl, ayuda="Tu respuesta"):
    FIJAS.append(dict(tema=tema, nivel=nivel, formato="texto", texto=texto, respuesta=respuesta,
                      acepta=acepta, expl=expl, ayuda=ayuda))


# ======================================================================= PREGUNTAS FIJAS
# ---- Tema 1
op(1, 1, "¿Qué es una <strong>clase</strong> en programación orientada a objetos?",
   "Un molde que describe qué datos y qué comportamientos tendrán los objetos",
   ["Un objeto concreto con valores reales", "Una variable que guarda un número", "Una función que no recibe parámetros"],
   "La clase es el <em>molde</em> (como el molde de las galletitas); los objetos son cada galletita que sale de él.")
op(1, 1, "¿Cómo se llama el método especial que se ejecuta <strong>automáticamente</strong> al crear un objeto?",
   "<code>__init__</code>", ["<code>__crear__</code>", "<code>__main__</code>", "<code>init</code>"],
   "Python llama a <code>__init__</code> cuando escribís <code>Clase(...)</code>. Se usa para dejar al objeto con sus valores iniciales.")
op(1, 1, "En <code>perro1 = Perro(\"Rex\")</code>, ¿qué es <code>perro1</code>?",
   "Un objeto (una instancia) de la clase Perro", ["La clase Perro", "Un método de Perro", "Un atributo de clase"],
   "<code>Perro</code> es la clase; <code>perro1</code> es una variable que apunta a un objeto creado a partir de ella.")
op(1, 1, "¿Qué es un <strong>atributo</strong>?",
   "Un dato que guarda cada objeto (por ejemplo, su nombre o su vida)",
   ["Una acción que el objeto puede hacer", "Un molde para crear objetos", "Un error del programa"],
   "Los atributos son los datos; los métodos son las acciones.")
op(1, 1, "¿Qué es un <strong>método</strong>?",
   "Una función definida dentro de una clase, que describe una acción del objeto",
   ["Una variable global", "Un tipo de error", "Un objeto sin atributos"],
   "Por ejemplo <code>ladrar()</code> o <code>atacar()</code>: acciones que un objeto sabe hacer.")
op(1, 2, "En un método, ¿qué representa <code>self</code>?",
   "El objeto que está ejecutando el método", ["La clase completa", "El nombre del método", "El módulo principal"],
   "Cuando escribís <code>rex.ladrar()</code>, Python pasa <code>rex</code> como primer parámetro (<code>self</code>).")
op(1, 2, "Si una clase define <code>def saludar(self, nombre)</code>, ¿cuántos argumentos escribís al llamar a <code>obj.saludar(...)</code>?",
   "Uno: el nombre", ["Dos: self y el nombre", "Ninguno", "Tres"],
   "<code>self</code> lo pasa Python solo. Vos solo escribís <code>obj.saludar(\"Ana\")</code>.")
op(1, 2, "¿Qué ocurre si dentro de <code>__init__</code> escribís <code>nombre = nombre</code> en lugar de <code>self.nombre = nombre</code>?",
   "No se crea el atributo en el objeto: la asignación queda en una variable local que desaparece",
   ["Se crea el atributo igual", "Python da un error de sintaxis", "Se crea un atributo de clase"],
   "Sin <code>self.</code> el dato no se guarda en el objeto, y después <code>obj.nombre</code> da <code>AttributeError</code>.")
op(1, 3, "Si escribís <code>a = Jugador()</code> y luego <code>b = a</code>, ¿cuántos objetos Jugador hay?",
   "Uno solo, con dos nombres (a y b) que apuntan a él", ["Dos, porque hay dos variables", "Ninguno", "Depende del valor de los atributos"],
   "Asignar no copia el objeto: copia la <em>referencia</em>. Si cambiás algo usando <code>b</code>, también se ve en <code>a</code>.")
corta(1, 2, "Completá: para crear un atributo <code>vida</code> dentro de <code>__init__</code> escribimos <code>____.vida = 100</code>",
      "self", ["self"], "Se usa <code>self.vida = 100</code>: el atributo queda guardado en el objeto que se está creando.", "Una palabra")

# ---- Tema 2
op(2, 1, "¿Qué significa <strong>encapsular</strong>?",
   "Proteger los datos de un objeto y dejar que se modifiquen solo mediante métodos controlados",
   ["Copiar una clase en otra", "Borrar los atributos de un objeto", "Hacer que todo sea público"],
   "Es como una cápsula de medicamento: el contenido está protegido y se usa de la forma prevista.")
op(2, 1, "Por convención, ¿cómo se indica que un atributo es de uso interno de la clase?",
   "Con un guion bajo al principio: <code>_vida</code>", ["Escribiéndolo en mayúsculas", "Con un signo de pregunta", "Con la palabra <code>public</code>"],
   "Es una convención: Python no lo bloquea, pero avisa a los demás programadores que no deben tocarlo desde afuera.")
op(2, 1, "¿Para qué sirve el decorador <code>@property</code>?",
   "Para leer un método como si fuera un atributo, sin paréntesis", ["Para borrar un atributo", "Para crear una clase abstracta", "Para repetir un método varias veces"],
   "Con <code>@property</code> escribís <code>p.vida</code> en vez de <code>p.obtener_vida()</code>.")
op(2, 2, "¿Para qué sirve un <strong>setter</strong> (<code>@vida.setter</code>)?",
   "Para validar el valor antes de guardarlo", ["Para imprimir el atributo", "Para heredar de otra clase", "Para borrar el objeto"],
   "Por ejemplo, evita que la vida quede negativa o mayor que el máximo.")
op(2, 2, "Una clase tiene <code>self.__clave</code> (dos guiones bajos). Desde afuera, <code>obj.__clave</code> produce…",
   "<code>AttributeError</code>: Python cambió el nombre internamente", ["Imprime la clave normalmente", "<code>SyntaxError</code>", "<code>None</code>"],
   "Los dos guiones bajos activan el <em>name mangling</em>: el atributo se guarda con otro nombre y es más difícil de tocar por accidente.")
op(2, 2, "¿Cuál es una <strong>ventaja</strong> de usar un setter con validación?",
   "Los datos del objeto nunca quedan en un estado inválido", ["El programa corre más rápido", "No hace falta usar <code>__init__</code>", "Se pueden crear más objetos"],
   "La clase se hace responsable de mantener sus datos correctos.")
op(2, 3, "Un método llamado <code>_calcular_dano</code> (con guion bajo) está pensado para…",
   "Ser usado solo dentro de la clase, como ayuda interna", ["Ser llamado siempre desde el programa principal", "No ejecutarse nunca", "Reemplazar a <code>__init__</code>"],
   "Los métodos con guion bajo son <em>auxiliares internos</em>. Quien usa la clase no debería depender de ellos.")
corta(2, 3, "Una propiedad <code>@property</code> llamada <code>energia</code> no tiene setter. Si hacés <code>obj.energia = 5</code>, ¿qué error aparece?",
      "AttributeError", ["AttributeError"], "Una propiedad sin setter es de solo lectura: intentar asignarla produce <code>AttributeError</code>.", "Nombre del error")

# ---- Tema 3
op(3, 1, "¿Qué es la <strong>herencia</strong>?",
   "Que una clase reutilice los atributos y métodos de otra clase", ["Copiar y pegar código", "Crear muchos objetos a la vez", "Borrar una clase"],
   "La subclase obtiene todo lo de la clase base y puede agregar o cambiar cosas.")
op(3, 1, "¿Cómo se escribe que <code>Gato</code> hereda de <code>Animal</code>?",
   "<code>class Gato(Animal):</code>", ["<code>class Animal(Gato):</code>", "<code>class Gato -&gt; Animal:</code>", "<code>class Gato.Animal:</code>"],
   "La clase base va entre paréntesis después del nombre de la nueva clase.")
op(3, 1, "Entre estas relaciones, ¿cuál es de <strong>herencia</strong> (&quot;es un&quot;)?",
   "Un Guerrero es un Personaje", ["Un Auto tiene un Motor", "Un Alumno tiene un Cuaderno", "Una Casa tiene una Puerta"],
   "Si podés decir &quot;X es un Y&quot;, probablemente sea herencia. Si decís &quot;X tiene un Y&quot;, es composición.")
op(3, 2, "¿Para qué se usa <code>super().__init__(...)</code> en una subclase?",
   "Para ejecutar el constructor de la clase base", ["Para borrar la clase base", "Para crear una clase abstracta", "Para repetir el constructor dos veces"],
   "Así la parte heredada del objeto se inicializa y la subclase solo agrega lo propio.")
op(3, 2, "Si la subclase define un método con el mismo nombre que el de la clase base, ¿qué sucede?",
   "Se usa el de la subclase (lo sobrescribe)", ["Se usa el de la clase base", "Python da error", "Se ejecutan ambos siempre"],
   "Esto se llama <em>sobrescritura</em> (override).")
op(3, 2, "¿Qué es el <strong>polimorfismo</strong>?",
   "Que objetos de distintas clases respondan al mismo mensaje cada uno a su manera", ["Tener muchas variables con el mismo nombre", "Crear una clase dentro de otra", "Que un atributo cambie de tipo"],
   "Por ejemplo, <code>animal.hablar()</code> da ladrido en un Perro y maullido en un Gato.")
op(3, 3, "<code>isinstance(rex, Animal)</code> devuelve <code>True</code> si <code>rex</code> es un <code>Perro</code> y <code>Perro</code> hereda de <code>Animal</code>. ¿Por qué?",
   "Porque un Perro también es un Animal", ["Porque tienen el mismo nombre", "Porque Python no distingue clases", "Es un error de Python"],
   "<code>isinstance</code> responde True para la clase del objeto y para todas sus clases base.")
op(3, 3, "Una subclase define su propio <code>__init__</code> pero se olvida de llamar a <code>super().__init__()</code>. ¿Qué puede pasar?",
   "Los atributos definidos en la clase base nunca se crean", ["Nada, Python lo llama solo", "La clase base se borra", "Los métodos dejan de existir"],
   "Python no llama solo al constructor de la clase base si la subclase define el suyo.")

# ---- Tema 4
op(4, 1, "¿Qué es una <strong>clase abstracta</strong>?",
   "Una clase que no se puede instanciar y sirve de modelo para sus subclases", ["Una clase sin ningún método", "Una clase con muchos objetos", "Una clase que no hereda de nadie"],
   "Define qué deben hacer las subclases, pero no está completa por sí sola.")
op(4, 1, "¿Qué módulo de Python se usa para crear clases abstractas?",
   "<code>abc</code>", ["<code>math</code>", "<code>random</code>", "<code>abstract</code>"],
   "<code>from abc import ABC, abstractmethod</code>.")
op(4, 2, "Si una subclase no implementa un método abstracto y tratás de crear un objeto, ¿qué pasa?",
   "Python da <code>TypeError</code>", ["Se crea el objeto sin problemas", "Python lo implementa solo", "Se crea pero con atributos vacíos"],
   "Mientras queden métodos abstractos sin implementar, la clase sigue siendo abstracta.")
op(4, 2, "Un <code>Auto</code> contiene un objeto <code>Motor</code> como atributo. Esto se llama…",
   "Composición", ["Herencia", "Polimorfismo", "Sobrescritura"],
   "Composición = relación &quot;tiene un&quot;: el Auto <em>tiene</em> un Motor.")
op(4, 2, "¿Cuándo conviene usar <strong>composición</strong> en lugar de herencia?",
   "Cuando la relación es &quot;tiene un&quot; y no &quot;es un&quot;", ["Cuando querés ahorrar memoria", "Cuando no usás clases", "Nunca, la herencia siempre es mejor"],
   "Que un Auto herede de Motor sería un error de diseño: un auto no <em>es</em> un motor.")
op(4, 3, "¿Qué es la <strong>abstracción</strong>?",
   "Mostrar solo lo esencial de un objeto y ocultar los detalles internos", ["Hacer el código más largo", "Usar solo variables globales", "Escribir comentarios en todas las líneas"],
   "Cuando usás un control remoto, no necesitás saber cómo funciona por dentro: usás sus botones.")
op(4, 3, "Una clase abstracta <code>Habilidad</code> declara <code>usar()</code> como abstracto. ¿Qué ventaja da esto?",
   "Asegura que toda habilidad concreta tendrá el método <code>usar()</code>", ["Permite crear objetos Habilidad", "Elimina la necesidad de subclases", "Hace que usar() devuelva siempre None"],
   "El código que usa habilidades puede confiar en que todas responden a <code>usar()</code>.")

# ---- Tema 5
op(5, 1, "¿Para qué sirve el método especial <code>__str__</code>?",
   "Para definir el texto que se muestra al hacer <code>print(objeto)</code>", ["Para convertir un texto en objeto", "Para borrar el objeto", "Para comparar dos objetos"],
   "Sin <code>__str__</code>, <code>print</code> muestra algo poco útil como <code>&lt;__main__.Personaje object at 0x...&gt;</code>.")
op(5, 1, "Un <strong>atributo de clase</strong> es un atributo…",
   "Compartido por todos los objetos de la clase", ["Distinto para cada objeto", "Que solo existe dentro de <code>__init__</code>", "Que no se puede leer"],
   "Se define dentro de la clase pero fuera de los métodos. Un cambio se ve en todos los objetos.")
op(5, 2, "¿Qué método especial define la suma <code>a + b</code> entre dos objetos?",
   "<code>__add__</code>", ["<code>__sum__</code>", "<code>__plus__</code>", "<code>__mas__</code>"],
   "Python traduce <code>a + b</code> en <code>a.__add__(b)</code>.")
op(5, 2, "¿Qué método especial hace que <code>len(objeto)</code> funcione?",
   "<code>__len__</code>", ["<code>__largo__</code>", "<code>__size__</code>", "<code>__count__</code>"],
   "Debe devolver un número entero.")
op(5, 2, "¿Cómo se define un <strong>método estático</strong>?",
   "Con el decorador <code>@staticmethod</code> y sin parámetro <code>self</code>", ["Con <code>@property</code>", "Con el parámetro <code>self</code> obligatorio", "Con <code>super()</code>"],
   "Es una función que vive dentro de la clase pero no usa los datos del objeto.")
op(5, 3, "Un <code>@classmethod</code> recibe como primer parámetro…",
   "La clase (por convención <code>cls</code>)", ["El objeto (<code>self</code>)", "Nada", "Un número"],
   "Se usa, por ejemplo, para crear objetos de formas alternativas: <code>Personaje.desde_texto(...)</code>.")
op(5, 3, "Dos objetos de una clase sin <code>__eq__</code> tienen exactamente los mismos datos. ¿Qué devuelve <code>a == b</code>?",
   "<code>False</code>: por defecto se compara si son el mismo objeto", ["<code>True</code>", "<code>None</code>", "Un error"],
   "Para comparar por contenido hay que definir <code>__eq__</code>.")


# ======================================================================= PLANTILLAS (datos al azar)
def plantilla(tema, nivel, nombre):
    def deco(fn):
        PLANTILLAS.append(dict(tema=tema, nivel=nivel, nombre=nombre, fn=fn))
        return fn
    return deco


def ejecutar(py):
    r = runner.correr(py)
    return r


def salida(py):
    r = runner.correr(py)
    assert not r["error"], (py, r["error"])
    return r["salida"].rstrip("\n")


def tipo_error(py):
    r = runner.correr(py)
    assert r["error"], py
    return r["error"]["tipo"]


def pregunta_salida(py, intro="¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta."):
    py = textwrap.dedent(py).strip("\n")
    return py, salida(py), f"<p>{intro}</p>" + codigo_html(py)


CLASES1 = [
    ("Perro", "nombre", "edad", ["Rex", "Luna", "Toby", "Mora"], (1, 12)),
    ("Libro", "titulo", "paginas", ["Rayuela", "Martín Fierro", "El Eternauta", "Ficciones"], (80, 600)),
    ("Celular", "marca", "bateria", ["Zeta", "Nova", "Orbe", "Pixel"], (10, 100)),
    ("Alumno", "nombre", "nota", ["Ana", "Bruno", "Camila", "Diego"], (1, 10)),
    ("Jugador", "nick", "puntos", ["Rayo", "Sombra", "Lobo", "Pixel"], (0, 500)),
]


@plantilla(1, 1, "atributos")
def t_atributos(R):
    cls, a, b, nombres, (lo, hi) = R.choice(CLASES1)
    v1, v2 = R.choice(nombres), R.randint(lo, hi)
    py = f'''
class {cls}:
    def __init__(self, {a}, {b}):
        self.{a} = {a}
        self.{b} = {b}

obj = {cls}("{v1}", {v2})
print(obj.{a})
print(obj.{b} + 1)
'''
    py, sal, texto = pregunta_salida(py)
    return dict(texto=texto, respuesta=sal, formato="salida",
                expl=f"<code>__init__</code> guarda <code>{a}</code> = <code>{v1}</code> y <code>{b}</code> = <code>{v2}</code>. Primero se imprime <code>obj.{a}</code>; después <code>obj.{b} + 1</code> = {v2 + 1}.")


@plantilla(1, 2, "metodo-contador")
def t_contador(R):
    nom = R.choice(["Contador", "Puntaje", "Caja", "Marcador"])
    ini = R.randint(0, 5)
    pasos = [R.randint(1, 9) for _ in range(R.randint(2, 3))]
    llamadas = "\n".join(f"c.sumar({n})" for n in pasos)
    py = f'''
class {nom}:
    def __init__(self):
        self.valor = {ini}

    def sumar(self, n):
        self.valor += n

c = {nom}()
{llamadas}
print(c.valor)
'''
    py, sal, texto = pregunta_salida(py)
    return dict(texto=texto, respuesta=sal, formato="salida",
                expl=f"Empieza en {ini} y se le suma " + " + ".join(map(str, pasos)) + f". Resultado: {sal}.")


@plantilla(1, 3, "alias-o-copia")
def t_alias(R):
    cls = R.choice(["Jugador", "Equipo", "Robot"])
    v1, v2 = R.randint(10, 50), R.randint(51, 99)
    alias = R.random() < 0.5
    segunda = "b = a" if alias else f"b = {cls}({v1})"
    py = f'''
class {cls}:
    def __init__(self, puntos):
        self.puntos = puntos

a = {cls}({v1})
{segunda}
b.puntos = {v2}
print(a.puntos)
'''
    py, sal, texto = pregunta_salida(py)
    if alias:
        e = f"<code>b = a</code> no crea otro objeto: <code>a</code> y <code>b</code> son dos nombres del <em>mismo</em> objeto. Cambiar <code>b.puntos</code> cambia lo que ve <code>a</code>."
    else:
        e = f"<code>b = {cls}({v1})</code> crea un objeto <em>distinto</em>. Cambiar <code>b.puntos</code> no afecta a <code>a</code>, que sigue en {v1}."
    return dict(texto=texto, respuesta=sal, formato="salida", expl=e)


@plantilla(2, 1, "setter-limite")
def t_setter_limite(R):
    maximo = R.choice([50, 80, 100, 120])
    ini = R.randint(10, maximo - 10)
    suma = R.randint(maximo, maximo + 60)
    cls = R.choice(["Bateria", "Salud", "Energia"])
    py = f'''
class {cls}:
    MAXIMO = {maximo}

    def __init__(self, valor):
        self._valor = valor

    @property
    def valor(self):
        return self._valor

    @valor.setter
    def valor(self, nuevo):
        self._valor = max(0, min(nuevo, self.MAXIMO))

x = {cls}({ini})
x.valor = x.valor + {suma}
print(x.valor)
'''
    py, sal, texto = pregunta_salida(py)
    return dict(texto=texto, respuesta=sal, formato="salida",
                expl=f"Se intenta guardar {ini + suma}, pero el setter lo limita con <code>min(nuevo, MAXIMO)</code> y queda en {maximo}.")


@plantilla(2, 2, "cuenta-retiro")
def t_cuenta(R):
    saldo = R.choice([100, 200, 300, 500])
    r1 = R.randint(20, 150)
    r2 = R.randint(20, 400)
    dep = R.randint(10, 100)
    py = f'''
class Cuenta:
    def __init__(self, saldo):
        self._saldo = saldo

    def retirar(self, monto):
        if monto > self._saldo:
            print("Fondos insuficientes")
        else:
            self._saldo -= monto

    def depositar(self, monto):
        self._saldo += monto

    @property
    def saldo(self):
        return self._saldo

c = Cuenta({saldo})
c.retirar({r1})
c.retirar({r2})
c.depositar({dep})
print(c.saldo)
'''
    py, sal, texto = pregunta_salida(py)
    return dict(texto=texto, respuesta=sal, formato="salida",
                expl=f"Empieza con {saldo}. Cada <code>retirar</code> solo funciona si alcanza el saldo; si no, imprime el aviso y no cambia nada. Después se depositan {dep}.")


@plantilla(2, 3, "error-privado")
def t_privado(R):
    cls = R.choice(["Caja", "Boveda", "Diario", "Usuario"])
    attr = R.choice(["clave", "secreto", "pin"])
    py = f'''
class {cls}:
    def __init__(self):
        self.__{attr} = {R.randint(1000, 9999)}

x = {cls}()
print(x.__{attr})
'''
    py = textwrap.dedent(py).strip("\n")
    e = tipo_error(py)
    texto = "<p>Este programa termina con un error. ¿Cuál es el <strong>tipo de error</strong>?</p>" + codigo_html(py)
    return dict(texto=texto, respuesta=e, formato="texto", acepta=[e], ayuda="Nombre del error",
                expl=f"Un atributo que empieza con dos guiones bajos se guarda con otro nombre (<em>name mangling</em>), así que <code>x.__{attr}</code> no existe desde afuera: <code>{e}</code>.")


ANIMALES = [("Perro", "Guau"), ("Gato", "Miau"), ("Vaca", "Muu"), ("Pato", "Cuac"), ("Oveja", "Beee"), ("Gallo", "Quiquiriquí")]


@plantilla(3, 1, "herencia-hablar")
def t_herencia_hablar(R):
    a, b = R.sample(ANIMALES, 2)
    sin_override = R.random() < 0.5
    cuerpo_b = "    pass" if sin_override else f'    def hablar(self):\n        print("{b[1]}")'
    py = f'''
class Animal:
    def hablar(self):
        print("...")

class {a[0]}(Animal):
    def hablar(self):
        print("{a[1]}")

class {b[0]}(Animal):
{cuerpo_b}

for animal in [{a[0]}(), {b[0]}()]:
    animal.hablar()
'''
    py, sal, texto = pregunta_salida(py)
    if sin_override:
        e = f"<code>{a[0]}</code> sobrescribe <code>hablar</code> y dice <em>{a[1]}</em>. <code>{b[0]}</code> no lo sobrescribe, así que hereda el de <code>Animal</code> y imprime <code>...</code>."
    else:
        e = f"Cada subclase sobrescribe <code>hablar</code>: {a[0]} dice <em>{a[1]}</em> y {b[0]} dice <em>{b[1]}</em>. Es polimorfismo."
    return dict(texto=texto, respuesta=sal, formato="salida", expl=e)


@plantilla(3, 2, "super-init")
def t_super(R):
    vida, atk = R.randint(50, 150), R.randint(5, 20)
    extra = R.randint(2, 9)
    base = R.choice(["Personaje", "Criatura", "Unidad"])
    sub = R.choice(["Guerrero", "Arquero", "Mago", "Ninja"])
    attr = R.choice(["armadura", "precision", "mana", "sigilo"])
    py = f'''
class {base}:
    def __init__(self, vida, ataque):
        self.vida = vida
        self.ataque = ataque

class {sub}({base}):
    def __init__(self):
        super().__init__({vida}, {atk})
        self.{attr} = {extra}

h = {sub}()
print(h.vida)
print(h.ataque + h.{attr})
'''
    py, sal, texto = pregunta_salida(py)
    return dict(texto=texto, respuesta=sal, formato="salida",
                expl=f"<code>super().__init__({vida}, {atk})</code> crea <code>vida</code> y <code>ataque</code>. Luego se suma el atributo propio: {atk} + {extra} = {atk + extra}.")


@plantilla(3, 3, "polimorfismo-areas")
def t_poli(R):
    l1, l2 = R.randint(2, 9), R.randint(2, 9)
    a, b, r = R.randint(2, 9), R.randint(2, 9), R.randint(2, 9)
    py = f'''
class Forma:
    def area(self):
        return 0

class Cuadrado(Forma):
    def __init__(self, lado):
        self.lado = lado
    def area(self):
        return self.lado * self.lado

class Rectangulo(Forma):
    def __init__(self, base, altura):
        self.base = base
        self.altura = altura
    def area(self):
        return self.base * self.altura

formas = [Cuadrado({l1}), Rectangulo({a}, {b}), Forma(), Cuadrado({l2})]
total = 0
for f in formas:
    total += f.area()
print(total)
'''
    py, sal, texto = pregunta_salida(py)
    return dict(texto=texto, respuesta=sal, formato="salida",
                expl=f"Cada objeto calcula su área a su manera: {l1}² + {a}×{b} + 0 (la Forma genérica) + {l2}² = {sal}.")


PARES_RELACION = [
    ("Gato", "Animal", "Herencia"), ("Auto", "Motor", "Composición"), ("Guerrero", "Personaje", "Herencia"),
    ("Casa", "Puerta", "Composición"), ("Alumno", "Persona", "Herencia"), ("Computadora", "Teclado", "Composición"),
    ("Cuadrado", "Figura", "Herencia"), ("Biblioteca", "Libro", "Composición"), ("Perro", "Mamífero", "Herencia"),
    ("Mochila", "Cuaderno", "Composición"), ("Mago", "Personaje", "Herencia"), ("Equipo", "Jugador", "Composición"),
]


@plantilla(4, 1, "es-un-tiene-un")
def t_relacion(R):
    a, b, resp = R.choice(PARES_RELACION)
    texto = f"<p>Para modelar la relación entre <code>{a}</code> y <code>{b}</code> en un programa, ¿qué conviene usar?</p>"
    if resp == "Herencia":
        e = f"Un {a} <em>es un</em> {b}: relación &quot;es un&quot; → herencia (<code>class {a}({b})</code>)."
    else:
        e = f"Un {a} <em>tiene</em> {b}(s): relación &quot;tiene un&quot; → composición (un atributo que guarda objetos {b})."
    return dict(texto=texto, formato="opcion", opciones=["Herencia", "Composición"], respuesta=resp, expl=e)


@plantilla(4, 2, "composicion-motor")
def t_composicion(R):
    pot = R.choice([50, 75, 90, 110, 150])
    marca = R.choice(["Rayo", "Turbo", "Andes", "Delta"])
    n = R.randint(2, 4)
    py = f'''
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

a = Auto("{marca}", {pot})
print(a.motor.encendido)
a.arrancar()
print(a.motor.encendido)
print(a.motor.potencia * {n})
'''
    py, sal, texto = pregunta_salida(py)
    return dict(texto=texto, respuesta=sal, formato="salida",
                expl=f"El auto <em>tiene</em> un motor (composición). Antes de <code>arrancar()</code> el motor está apagado (<code>False</code>); después, encendido (<code>True</code>). Por último {pot} × {n} = {pot * n}.")


@plantilla(4, 3, "abstracta-incompleta")
def t_abstracta(R):
    base = R.choice(["Habilidad", "Figura", "Instrumento", "Vehiculo"])
    m1 = R.choice(["usar", "dibujar", "tocar", "mover"])
    m2 = R.choice(["costo", "nombre_corto", "descripcion"])
    sub = R.choice(["Concreta", "Basica", "Especial"])
    py = f'''
from abc import ABC, abstractmethod

class {base}(ABC):
    @abstractmethod
    def {m1}(self):
        pass

    @abstractmethod
    def {m2}(self):
        pass

class {sub}({base}):
    def {m1}(self):
        print("listo")

obj = {sub}()
obj.{m1}()
'''
    py = textwrap.dedent(py).strip("\n")
    e = tipo_error(py)
    texto = f"<p>Este programa termina con un error. ¿Cuál es el <strong>tipo de error</strong>?</p>" + codigo_html(py)
    return dict(texto=texto, respuesta=e, formato="texto", acepta=[e], ayuda="Nombre del error",
                expl=f"<code>{sub}</code> implementó <code>{m1}</code> pero le falta <code>{m2}</code>, que sigue siendo abstracto. Mientras falte alguno, no se puede crear el objeto: <code>{e}</code>.")


@plantilla(5, 1, "str-personalizado")
def t_str(R):
    cls, a, b, nombres, (lo, hi) = R.choice(CLASES1)
    v1, v2 = R.choice(nombres), R.randint(lo, hi)
    py = f'''
class {cls}:
    def __init__(self, {a}, {b}):
        self.{a} = {a}
        self.{b} = {b}

    def __str__(self):
        return f"{cls}: {{self.{a}}} ({{self.{b}}})"

x = {cls}("{v1}", {v2})
print(x)
'''
    py, sal, texto = pregunta_salida(py)
    return dict(texto=texto, respuesta=sal, formato="salida",
                expl=f"<code>print(x)</code> usa <code>__str__</code>, que arma el texto con los valores {v1} y {v2}.")


@plantilla(5, 2, "atributo-de-clase")
def t_clase(R):
    cls = R.choice(["Alumno", "Robot", "Jugador", "Mascota"])
    k = R.randint(2, 5)
    ini = R.randint(0, 3)
    py = f'''
class {cls}:
    total = {ini}

    def __init__(self):
        {cls}.total += 1

for _ in range({k}):
    {cls}()
print({cls}.total)
'''
    py, sal, texto = pregunta_salida(py)
    return dict(texto=texto, respuesta=sal, formato="salida",
                expl=f"<code>total</code> es un atributo de <em>clase</em>: lo comparten todos los objetos. Empieza en {ini} y cada objeto creado le suma 1 ({k} veces): {sal}.")


@plantilla(5, 3, "suma-de-objetos")
def t_add(R):
    x1, y1, x2, y2 = (R.randint(1, 9) for _ in range(4))
    k = R.randint(2, 4)
    py = f'''
class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, otro):
        return Vector(self.x + otro.x, self.y + otro.y)

    def __str__(self):
        return f"({{self.x}}, {{self.y}})"

a = Vector({x1}, {y1})
b = Vector({x2}, {y2})
c = a + b
print(c)
print(c + a)
'''
    py, sal, texto = pregunta_salida(py)
    return dict(texto=texto, respuesta=sal, formato="salida",
                expl=f"<code>a + b</code> llama a <code>__add__</code> y crea un Vector nuevo: ({x1}+{x2}, {y1}+{y2}). Después se le suma <code>a</code> otra vez.")


# ======================================================================= EXPORTACIÓN
VARIANTES = 6


def exportar():
    R = random.Random(2026)
    out = []
    for i, q in enumerate(FIJAS, 1):
        d = dict(id=f"f{i:02d}", tema=q["tema"], nivel=q["nivel"], formato=q["formato"], texto=q["texto"],
                 respuesta=q["respuesta"], expl=q["expl"], grupo=f"f{i:02d}", origen="fijo")
        if q["formato"] == "opcion":
            d["opciones"] = q["opciones"]
        else:
            d["acepta"] = q["acepta"]
            d["ayuda"] = q.get("ayuda", "")
        out.append(d)
    for p in PLANTILLAS:
        vistos = set()
        n = 0
        intentos = 0
        while n < VARIANTES and intentos < 200:
            intentos += 1
            d = p["fn"](R)
            clave = (d["texto"], d["respuesta"])
            if clave in vistos:
                continue
            vistos.add(clave)
            n += 1
            item = dict(id=f'v-{p["nombre"]}-{n}', tema=p["tema"], nivel=p["nivel"], formato=d["formato"], texto=d["texto"],
                        respuesta=d["respuesta"], expl=d["expl"], grupo=f'v-{p["nombre"]}', origen="variante")
            if d["formato"] == "opcion":
                item["opciones"] = d["opciones"]
            if d["formato"] == "texto":
                item["acepta"] = d["acepta"]
                item["ayuda"] = d.get("ayuda", "")
            out.append(item)
        assert n >= 3, f"plantilla {p['nombre']}: pocas variantes ({n})"
    return out
