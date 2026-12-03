window.BANCO = [
 {
  "id": "f01",
  "tema": 1,
  "nivel": 1,
  "formato": "opcion",
  "texto": "¿Qué es una <strong>clase</strong> en programación orientada a objetos?",
  "respuesta": "Un molde que describe qué datos y qué comportamientos tendrán los objetos",
  "expl": "La clase es el <em>molde</em> (como el molde de las galletitas); los objetos son cada galletita que sale de él.",
  "grupo": "f01",
  "origen": "fijo",
  "opciones": [
   "Un molde que describe qué datos y qué comportamientos tendrán los objetos",
   "Un objeto concreto con valores reales",
   "Una variable que guarda un número",
   "Una función que no recibe parámetros"
  ]
 },
 {
  "id": "f02",
  "tema": 1,
  "nivel": 1,
  "formato": "opcion",
  "texto": "¿Cómo se llama el método especial que se ejecuta <strong>automáticamente</strong> al crear un objeto?",
  "respuesta": "<code>__init__</code>",
  "expl": "Python llama a <code>__init__</code> cuando escribís <code>Clase(...)</code>. Se usa para dejar al objeto con sus valores iniciales.",
  "grupo": "f02",
  "origen": "fijo",
  "opciones": [
   "<code>__init__</code>",
   "<code>__crear__</code>",
   "<code>__main__</code>",
   "<code>init</code>"
  ]
 },
 {
  "id": "f03",
  "tema": 1,
  "nivel": 1,
  "formato": "opcion",
  "texto": "En <code>perro1 = Perro(\"Rex\")</code>, ¿qué es <code>perro1</code>?",
  "respuesta": "Un objeto (una instancia) de la clase Perro",
  "expl": "<code>Perro</code> es la clase; <code>perro1</code> es una variable que apunta a un objeto creado a partir de ella.",
  "grupo": "f03",
  "origen": "fijo",
  "opciones": [
   "Un objeto (una instancia) de la clase Perro",
   "La clase Perro",
   "Un método de Perro",
   "Un atributo de clase"
  ]
 },
 {
  "id": "f04",
  "tema": 1,
  "nivel": 1,
  "formato": "opcion",
  "texto": "¿Qué es un <strong>atributo</strong>?",
  "respuesta": "Un dato que guarda cada objeto (por ejemplo, su nombre o su vida)",
  "expl": "Los atributos son los datos; los métodos son las acciones.",
  "grupo": "f04",
  "origen": "fijo",
  "opciones": [
   "Un dato que guarda cada objeto (por ejemplo, su nombre o su vida)",
   "Una acción que el objeto puede hacer",
   "Un molde para crear objetos",
   "Un error del programa"
  ]
 },
 {
  "id": "f05",
  "tema": 1,
  "nivel": 1,
  "formato": "opcion",
  "texto": "¿Qué es un <strong>método</strong>?",
  "respuesta": "Una función definida dentro de una clase, que describe una acción del objeto",
  "expl": "Por ejemplo <code>ladrar()</code> o <code>atacar()</code>: acciones que un objeto sabe hacer.",
  "grupo": "f05",
  "origen": "fijo",
  "opciones": [
   "Una función definida dentro de una clase, que describe una acción del objeto",
   "Una variable global",
   "Un tipo de error",
   "Un objeto sin atributos"
  ]
 },
 {
  "id": "f06",
  "tema": 1,
  "nivel": 2,
  "formato": "opcion",
  "texto": "En un método, ¿qué representa <code>self</code>?",
  "respuesta": "El objeto que está ejecutando el método",
  "expl": "Cuando escribís <code>rex.ladrar()</code>, Python pasa <code>rex</code> como primer parámetro (<code>self</code>).",
  "grupo": "f06",
  "origen": "fijo",
  "opciones": [
   "El objeto que está ejecutando el método",
   "La clase completa",
   "El nombre del método",
   "El módulo principal"
  ]
 },
 {
  "id": "f07",
  "tema": 1,
  "nivel": 2,
  "formato": "opcion",
  "texto": "Si una clase define <code>def saludar(self, nombre)</code>, ¿cuántos argumentos escribís al llamar a <code>obj.saludar(...)</code>?",
  "respuesta": "Uno: el nombre",
  "expl": "<code>self</code> lo pasa Python solo. Vos solo escribís <code>obj.saludar(\"Ana\")</code>.",
  "grupo": "f07",
  "origen": "fijo",
  "opciones": [
   "Uno: el nombre",
   "Dos: self y el nombre",
   "Ninguno",
   "Tres"
  ]
 },
 {
  "id": "f08",
  "tema": 1,
  "nivel": 2,
  "formato": "opcion",
  "texto": "¿Qué ocurre si dentro de <code>__init__</code> escribís <code>nombre = nombre</code> en lugar de <code>self.nombre = nombre</code>?",
  "respuesta": "No se crea el atributo en el objeto: la asignación queda en una variable local que desaparece",
  "expl": "Sin <code>self.</code> el dato no se guarda en el objeto, y después <code>obj.nombre</code> da <code>AttributeError</code>.",
  "grupo": "f08",
  "origen": "fijo",
  "opciones": [
   "No se crea el atributo en el objeto: la asignación queda en una variable local que desaparece",
   "Se crea el atributo igual",
   "Python da un error de sintaxis",
   "Se crea un atributo de clase"
  ]
 },
 {
  "id": "f09",
  "tema": 1,
  "nivel": 3,
  "formato": "opcion",
  "texto": "Si escribís <code>a = Jugador()</code> y luego <code>b = a</code>, ¿cuántos objetos Jugador hay?",
  "respuesta": "Uno solo, con dos nombres (a y b) que apuntan a él",
  "expl": "Asignar no copia el objeto: copia la <em>referencia</em>. Si cambiás algo usando <code>b</code>, también se ve en <code>a</code>.",
  "grupo": "f09",
  "origen": "fijo",
  "opciones": [
   "Uno solo, con dos nombres (a y b) que apuntan a él",
   "Dos, porque hay dos variables",
   "Ninguno",
   "Depende del valor de los atributos"
  ]
 },
 {
  "id": "f10",
  "tema": 1,
  "nivel": 2,
  "formato": "texto",
  "texto": "Completá: para crear un atributo <code>vida</code> dentro de <code>__init__</code> escribimos <code>____.vida = 100</code>",
  "respuesta": "self",
  "expl": "Se usa <code>self.vida = 100</code>: el atributo queda guardado en el objeto que se está creando.",
  "grupo": "f10",
  "origen": "fijo",
  "acepta": [
   "self"
  ],
  "ayuda": "Una palabra"
 },
 {
  "id": "f11",
  "tema": 2,
  "nivel": 1,
  "formato": "opcion",
  "texto": "¿Qué significa <strong>encapsular</strong>?",
  "respuesta": "Proteger los datos de un objeto y dejar que se modifiquen solo mediante métodos controlados",
  "expl": "Es como una cápsula de medicamento: el contenido está protegido y se usa de la forma prevista.",
  "grupo": "f11",
  "origen": "fijo",
  "opciones": [
   "Proteger los datos de un objeto y dejar que se modifiquen solo mediante métodos controlados",
   "Copiar una clase en otra",
   "Borrar los atributos de un objeto",
   "Hacer que todo sea público"
  ]
 },
 {
  "id": "f12",
  "tema": 2,
  "nivel": 1,
  "formato": "opcion",
  "texto": "Por convención, ¿cómo se indica que un atributo es de uso interno de la clase?",
  "respuesta": "Con un guion bajo al principio: <code>_vida</code>",
  "expl": "Es una convención: Python no lo bloquea, pero avisa a los demás programadores que no deben tocarlo desde afuera.",
  "grupo": "f12",
  "origen": "fijo",
  "opciones": [
   "Con un guion bajo al principio: <code>_vida</code>",
   "Escribiéndolo en mayúsculas",
   "Con un signo de pregunta",
   "Con la palabra <code>public</code>"
  ]
 },
 {
  "id": "f13",
  "tema": 2,
  "nivel": 1,
  "formato": "opcion",
  "texto": "¿Para qué sirve el decorador <code>@property</code>?",
  "respuesta": "Para leer un método como si fuera un atributo, sin paréntesis",
  "expl": "Con <code>@property</code> escribís <code>p.vida</code> en vez de <code>p.obtener_vida()</code>.",
  "grupo": "f13",
  "origen": "fijo",
  "opciones": [
   "Para leer un método como si fuera un atributo, sin paréntesis",
   "Para borrar un atributo",
   "Para crear una clase abstracta",
   "Para repetir un método varias veces"
  ]
 },
 {
  "id": "f14",
  "tema": 2,
  "nivel": 2,
  "formato": "opcion",
  "texto": "¿Para qué sirve un <strong>setter</strong> (<code>@vida.setter</code>)?",
  "respuesta": "Para validar el valor antes de guardarlo",
  "expl": "Por ejemplo, evita que la vida quede negativa o mayor que el máximo.",
  "grupo": "f14",
  "origen": "fijo",
  "opciones": [
   "Para validar el valor antes de guardarlo",
   "Para imprimir el atributo",
   "Para heredar de otra clase",
   "Para borrar el objeto"
  ]
 },
 {
  "id": "f15",
  "tema": 2,
  "nivel": 2,
  "formato": "opcion",
  "texto": "Una clase tiene <code>self.__clave</code> (dos guiones bajos). Desde afuera, <code>obj.__clave</code> produce…",
  "respuesta": "<code>AttributeError</code>: Python cambió el nombre internamente",
  "expl": "Los dos guiones bajos activan el <em>name mangling</em>: el atributo se guarda con otro nombre y es más difícil de tocar por accidente.",
  "grupo": "f15",
  "origen": "fijo",
  "opciones": [
   "<code>AttributeError</code>: Python cambió el nombre internamente",
   "Imprime la clave normalmente",
   "<code>SyntaxError</code>",
   "<code>None</code>"
  ]
 },
 {
  "id": "f16",
  "tema": 2,
  "nivel": 2,
  "formato": "opcion",
  "texto": "¿Cuál es una <strong>ventaja</strong> de usar un setter con validación?",
  "respuesta": "Los datos del objeto nunca quedan en un estado inválido",
  "expl": "La clase se hace responsable de mantener sus datos correctos.",
  "grupo": "f16",
  "origen": "fijo",
  "opciones": [
   "Los datos del objeto nunca quedan en un estado inválido",
   "El programa corre más rápido",
   "No hace falta usar <code>__init__</code>",
   "Se pueden crear más objetos"
  ]
 },
 {
  "id": "f17",
  "tema": 2,
  "nivel": 3,
  "formato": "opcion",
  "texto": "Un método llamado <code>_calcular_dano</code> (con guion bajo) está pensado para…",
  "respuesta": "Ser usado solo dentro de la clase, como ayuda interna",
  "expl": "Los métodos con guion bajo son <em>auxiliares internos</em>. Quien usa la clase no debería depender de ellos.",
  "grupo": "f17",
  "origen": "fijo",
  "opciones": [
   "Ser usado solo dentro de la clase, como ayuda interna",
   "Ser llamado siempre desde el programa principal",
   "No ejecutarse nunca",
   "Reemplazar a <code>__init__</code>"
  ]
 },
 {
  "id": "f18",
  "tema": 2,
  "nivel": 3,
  "formato": "texto",
  "texto": "Una propiedad <code>@property</code> llamada <code>energia</code> no tiene setter. Si hacés <code>obj.energia = 5</code>, ¿qué error aparece?",
  "respuesta": "AttributeError",
  "expl": "Una propiedad sin setter es de solo lectura: intentar asignarla produce <code>AttributeError</code>.",
  "grupo": "f18",
  "origen": "fijo",
  "acepta": [
   "AttributeError"
  ],
  "ayuda": "Nombre del error"
 },
 {
  "id": "f19",
  "tema": 3,
  "nivel": 1,
  "formato": "opcion",
  "texto": "¿Qué es la <strong>herencia</strong>?",
  "respuesta": "Que una clase reutilice los atributos y métodos de otra clase",
  "expl": "La subclase obtiene todo lo de la clase base y puede agregar o cambiar cosas.",
  "grupo": "f19",
  "origen": "fijo",
  "opciones": [
   "Que una clase reutilice los atributos y métodos de otra clase",
   "Copiar y pegar código",
   "Crear muchos objetos a la vez",
   "Borrar una clase"
  ]
 },
 {
  "id": "f20",
  "tema": 3,
  "nivel": 1,
  "formato": "opcion",
  "texto": "¿Cómo se escribe que <code>Gato</code> hereda de <code>Animal</code>?",
  "respuesta": "<code>class Gato(Animal):</code>",
  "expl": "La clase base va entre paréntesis después del nombre de la nueva clase.",
  "grupo": "f20",
  "origen": "fijo",
  "opciones": [
   "<code>class Gato(Animal):</code>",
   "<code>class Animal(Gato):</code>",
   "<code>class Gato -&gt; Animal:</code>",
   "<code>class Gato.Animal:</code>"
  ]
 },
 {
  "id": "f21",
  "tema": 3,
  "nivel": 1,
  "formato": "opcion",
  "texto": "Entre estas relaciones, ¿cuál es de <strong>herencia</strong> (&quot;es un&quot;)?",
  "respuesta": "Un Guerrero es un Personaje",
  "expl": "Si podés decir &quot;X es un Y&quot;, probablemente sea herencia. Si decís &quot;X tiene un Y&quot;, es composición.",
  "grupo": "f21",
  "origen": "fijo",
  "opciones": [
   "Un Guerrero es un Personaje",
   "Un Auto tiene un Motor",
   "Un Alumno tiene un Cuaderno",
   "Una Casa tiene una Puerta"
  ]
 },
 {
  "id": "f22",
  "tema": 3,
  "nivel": 2,
  "formato": "opcion",
  "texto": "¿Para qué se usa <code>super().__init__(...)</code> en una subclase?",
  "respuesta": "Para ejecutar el constructor de la clase base",
  "expl": "Así la parte heredada del objeto se inicializa y la subclase solo agrega lo propio.",
  "grupo": "f22",
  "origen": "fijo",
  "opciones": [
   "Para ejecutar el constructor de la clase base",
   "Para borrar la clase base",
   "Para crear una clase abstracta",
   "Para repetir el constructor dos veces"
  ]
 },
 {
  "id": "f23",
  "tema": 3,
  "nivel": 2,
  "formato": "opcion",
  "texto": "Si la subclase define un método con el mismo nombre que el de la clase base, ¿qué sucede?",
  "respuesta": "Se usa el de la subclase (lo sobrescribe)",
  "expl": "Esto se llama <em>sobrescritura</em> (override).",
  "grupo": "f23",
  "origen": "fijo",
  "opciones": [
   "Se usa el de la subclase (lo sobrescribe)",
   "Se usa el de la clase base",
   "Python da error",
   "Se ejecutan ambos siempre"
  ]
 },
 {
  "id": "f24",
  "tema": 3,
  "nivel": 2,
  "formato": "opcion",
  "texto": "¿Qué es el <strong>polimorfismo</strong>?",
  "respuesta": "Que objetos de distintas clases respondan al mismo mensaje cada uno a su manera",
  "expl": "Por ejemplo, <code>animal.hablar()</code> da ladrido en un Perro y maullido en un Gato.",
  "grupo": "f24",
  "origen": "fijo",
  "opciones": [
   "Que objetos de distintas clases respondan al mismo mensaje cada uno a su manera",
   "Tener muchas variables con el mismo nombre",
   "Crear una clase dentro de otra",
   "Que un atributo cambie de tipo"
  ]
 },
 {
  "id": "f25",
  "tema": 3,
  "nivel": 3,
  "formato": "opcion",
  "texto": "<code>isinstance(rex, Animal)</code> devuelve <code>True</code> si <code>rex</code> es un <code>Perro</code> y <code>Perro</code> hereda de <code>Animal</code>. ¿Por qué?",
  "respuesta": "Porque un Perro también es un Animal",
  "expl": "<code>isinstance</code> responde True para la clase del objeto y para todas sus clases base.",
  "grupo": "f25",
  "origen": "fijo",
  "opciones": [
   "Porque un Perro también es un Animal",
   "Porque tienen el mismo nombre",
   "Porque Python no distingue clases",
   "Es un error de Python"
  ]
 },
 {
  "id": "f26",
  "tema": 3,
  "nivel": 3,
  "formato": "opcion",
  "texto": "Una subclase define su propio <code>__init__</code> pero se olvida de llamar a <code>super().__init__()</code>. ¿Qué puede pasar?",
  "respuesta": "Los atributos definidos en la clase base nunca se crean",
  "expl": "Python no llama solo al constructor de la clase base si la subclase define el suyo.",
  "grupo": "f26",
  "origen": "fijo",
  "opciones": [
   "Los atributos definidos en la clase base nunca se crean",
   "Nada, Python lo llama solo",
   "La clase base se borra",
   "Los métodos dejan de existir"
  ]
 },
 {
  "id": "f27",
  "tema": 4,
  "nivel": 1,
  "formato": "opcion",
  "texto": "¿Qué es una <strong>clase abstracta</strong>?",
  "respuesta": "Una clase que no se puede instanciar y sirve de modelo para sus subclases",
  "expl": "Define qué deben hacer las subclases, pero no está completa por sí sola.",
  "grupo": "f27",
  "origen": "fijo",
  "opciones": [
   "Una clase que no se puede instanciar y sirve de modelo para sus subclases",
   "Una clase sin ningún método",
   "Una clase con muchos objetos",
   "Una clase que no hereda de nadie"
  ]
 },
 {
  "id": "f28",
  "tema": 4,
  "nivel": 1,
  "formato": "opcion",
  "texto": "¿Qué módulo de Python se usa para crear clases abstractas?",
  "respuesta": "<code>abc</code>",
  "expl": "<code>from abc import ABC, abstractmethod</code>.",
  "grupo": "f28",
  "origen": "fijo",
  "opciones": [
   "<code>abc</code>",
   "<code>math</code>",
   "<code>random</code>",
   "<code>abstract</code>"
  ]
 },
 {
  "id": "f29",
  "tema": 4,
  "nivel": 2,
  "formato": "opcion",
  "texto": "Si una subclase no implementa un método abstracto y tratás de crear un objeto, ¿qué pasa?",
  "respuesta": "Python da <code>TypeError</code>",
  "expl": "Mientras queden métodos abstractos sin implementar, la clase sigue siendo abstracta.",
  "grupo": "f29",
  "origen": "fijo",
  "opciones": [
   "Python da <code>TypeError</code>",
   "Se crea el objeto sin problemas",
   "Python lo implementa solo",
   "Se crea pero con atributos vacíos"
  ]
 },
 {
  "id": "f30",
  "tema": 4,
  "nivel": 2,
  "formato": "opcion",
  "texto": "Un <code>Auto</code> contiene un objeto <code>Motor</code> como atributo. Esto se llama…",
  "respuesta": "Composición",
  "expl": "Composición = relación &quot;tiene un&quot;: el Auto <em>tiene</em> un Motor.",
  "grupo": "f30",
  "origen": "fijo",
  "opciones": [
   "Composición",
   "Herencia",
   "Polimorfismo",
   "Sobrescritura"
  ]
 },
 {
  "id": "f31",
  "tema": 4,
  "nivel": 2,
  "formato": "opcion",
  "texto": "¿Cuándo conviene usar <strong>composición</strong> en lugar de herencia?",
  "respuesta": "Cuando la relación es &quot;tiene un&quot; y no &quot;es un&quot;",
  "expl": "Que un Auto herede de Motor sería un error de diseño: un auto no <em>es</em> un motor.",
  "grupo": "f31",
  "origen": "fijo",
  "opciones": [
   "Cuando la relación es &quot;tiene un&quot; y no &quot;es un&quot;",
   "Cuando querés ahorrar memoria",
   "Cuando no usás clases",
   "Nunca, la herencia siempre es mejor"
  ]
 },
 {
  "id": "f32",
  "tema": 4,
  "nivel": 3,
  "formato": "opcion",
  "texto": "¿Qué es la <strong>abstracción</strong>?",
  "respuesta": "Mostrar solo lo esencial de un objeto y ocultar los detalles internos",
  "expl": "Cuando usás un control remoto, no necesitás saber cómo funciona por dentro: usás sus botones.",
  "grupo": "f32",
  "origen": "fijo",
  "opciones": [
   "Mostrar solo lo esencial de un objeto y ocultar los detalles internos",
   "Hacer el código más largo",
   "Usar solo variables globales",
   "Escribir comentarios en todas las líneas"
  ]
 },
 {
  "id": "f33",
  "tema": 4,
  "nivel": 3,
  "formato": "opcion",
  "texto": "Una clase abstracta <code>Habilidad</code> declara <code>usar()</code> como abstracto. ¿Qué ventaja da esto?",
  "respuesta": "Asegura que toda habilidad concreta tendrá el método <code>usar()</code>",
  "expl": "El código que usa habilidades puede confiar en que todas responden a <code>usar()</code>.",
  "grupo": "f33",
  "origen": "fijo",
  "opciones": [
   "Asegura que toda habilidad concreta tendrá el método <code>usar()</code>",
   "Permite crear objetos Habilidad",
   "Elimina la necesidad de subclases",
   "Hace que usar() devuelva siempre None"
  ]
 },
 {
  "id": "f34",
  "tema": 5,
  "nivel": 1,
  "formato": "opcion",
  "texto": "¿Para qué sirve el método especial <code>__str__</code>?",
  "respuesta": "Para definir el texto que se muestra al hacer <code>print(objeto)</code>",
  "expl": "Sin <code>__str__</code>, <code>print</code> muestra algo poco útil como <code>&lt;__main__.Personaje object at 0x...&gt;</code>.",
  "grupo": "f34",
  "origen": "fijo",
  "opciones": [
   "Para definir el texto que se muestra al hacer <code>print(objeto)</code>",
   "Para convertir un texto en objeto",
   "Para borrar el objeto",
   "Para comparar dos objetos"
  ]
 },
 {
  "id": "f35",
  "tema": 5,
  "nivel": 1,
  "formato": "opcion",
  "texto": "Un <strong>atributo de clase</strong> es un atributo…",
  "respuesta": "Compartido por todos los objetos de la clase",
  "expl": "Se define dentro de la clase pero fuera de los métodos. Un cambio se ve en todos los objetos.",
  "grupo": "f35",
  "origen": "fijo",
  "opciones": [
   "Compartido por todos los objetos de la clase",
   "Distinto para cada objeto",
   "Que solo existe dentro de <code>__init__</code>",
   "Que no se puede leer"
  ]
 },
 {
  "id": "f36",
  "tema": 5,
  "nivel": 2,
  "formato": "opcion",
  "texto": "¿Qué método especial define la suma <code>a + b</code> entre dos objetos?",
  "respuesta": "<code>__add__</code>",
  "expl": "Python traduce <code>a + b</code> en <code>a.__add__(b)</code>.",
  "grupo": "f36",
  "origen": "fijo",
  "opciones": [
   "<code>__add__</code>",
   "<code>__sum__</code>",
   "<code>__plus__</code>",
   "<code>__mas__</code>"
  ]
 },
 {
  "id": "f37",
  "tema": 5,
  "nivel": 2,
  "formato": "opcion",
  "texto": "¿Qué método especial hace que <code>len(objeto)</code> funcione?",
  "respuesta": "<code>__len__</code>",
  "expl": "Debe devolver un número entero.",
  "grupo": "f37",
  "origen": "fijo",
  "opciones": [
   "<code>__len__</code>",
   "<code>__largo__</code>",
   "<code>__size__</code>",
   "<code>__count__</code>"
  ]
 },
 {
  "id": "f38",
  "tema": 5,
  "nivel": 2,
  "formato": "opcion",
  "texto": "¿Cómo se define un <strong>método estático</strong>?",
  "respuesta": "Con el decorador <code>@staticmethod</code> y sin parámetro <code>self</code>",
  "expl": "Es una función que vive dentro de la clase pero no usa los datos del objeto.",
  "grupo": "f38",
  "origen": "fijo",
  "opciones": [
   "Con el decorador <code>@staticmethod</code> y sin parámetro <code>self</code>",
   "Con <code>@property</code>",
   "Con el parámetro <code>self</code> obligatorio",
   "Con <code>super()</code>"
  ]
 },
 {
  "id": "f39",
  "tema": 5,
  "nivel": 3,
  "formato": "opcion",
  "texto": "Un <code>@classmethod</code> recibe como primer parámetro…",
  "respuesta": "La clase (por convención <code>cls</code>)",
  "expl": "Se usa, por ejemplo, para crear objetos de formas alternativas: <code>Personaje.desde_texto(...)</code>.",
  "grupo": "f39",
  "origen": "fijo",
  "opciones": [
   "La clase (por convención <code>cls</code>)",
   "El objeto (<code>self</code>)",
   "Nada",
   "Un número"
  ]
 },
 {
  "id": "f40",
  "tema": 5,
  "nivel": 3,
  "formato": "opcion",
  "texto": "Dos objetos de una clase sin <code>__eq__</code> tienen exactamente los mismos datos. ¿Qué devuelve <code>a == b</code>?",
  "respuesta": "<code>False</code>: por defecto se compara si son el mismo objeto",
  "expl": "Para comparar por contenido hay que definir <code>__eq__</code>.",
  "grupo": "f40",
  "origen": "fijo",
  "opciones": [
   "<code>False</code>: por defecto se compara si son el mismo objeto",
   "<code>True</code>",
   "<code>None</code>",
   "Un error"
  ]
 },
 {
  "id": "v-atributos-1",
  "tema": 1,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Perro</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">nombre</span><span class=\"t-p\">,</span> <span class=\"t-n\">edad</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">nombre</span> <span class=\"t-o\">=</span> <span class=\"t-n\">nombre</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">edad</span> <span class=\"t-o\">=</span> <span class=\"t-n\">edad</span>\n\n<span class=\"t-n\">obj</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Perro</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Toby\"</span><span class=\"t-p\">,</span> <span class=\"t-mi\">9</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">obj</span><span class=\"t-o\">.</span><span class=\"t-n\">nombre</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">obj</span><span class=\"t-o\">.</span><span class=\"t-n\">edad</span> <span class=\"t-o\">+</span> <span class=\"t-mi\">1</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "Toby\n10",
  "expl": "<code>__init__</code> guarda <code>nombre</code> = <code>Toby</code> y <code>edad</code> = <code>9</code>. Primero se imprime <code>obj.nombre</code>; después <code>obj.edad + 1</code> = 10.",
  "grupo": "v-atributos",
  "origen": "variante"
 },
 {
  "id": "v-atributos-2",
  "tema": 1,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Jugador</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">nick</span><span class=\"t-p\">,</span> <span class=\"t-n\">puntos</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">nick</span> <span class=\"t-o\">=</span> <span class=\"t-n\">nick</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span> <span class=\"t-o\">=</span> <span class=\"t-n\">puntos</span>\n\n<span class=\"t-n\">obj</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Jugador</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Rayo\"</span><span class=\"t-p\">,</span> <span class=\"t-mi\">452</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">obj</span><span class=\"t-o\">.</span><span class=\"t-n\">nick</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">obj</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span> <span class=\"t-o\">+</span> <span class=\"t-mi\">1</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "Rayo\n453",
  "expl": "<code>__init__</code> guarda <code>nick</code> = <code>Rayo</code> y <code>puntos</code> = <code>452</code>. Primero se imprime <code>obj.nick</code>; después <code>obj.puntos + 1</code> = 453.",
  "grupo": "v-atributos",
  "origen": "variante"
 },
 {
  "id": "v-atributos-3",
  "tema": 1,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Libro</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">titulo</span><span class=\"t-p\">,</span> <span class=\"t-n\">paginas</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">titulo</span> <span class=\"t-o\">=</span> <span class=\"t-n\">titulo</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">paginas</span> <span class=\"t-o\">=</span> <span class=\"t-n\">paginas</span>\n\n<span class=\"t-n\">obj</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Libro</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Ficciones\"</span><span class=\"t-p\">,</span> <span class=\"t-mi\">582</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">obj</span><span class=\"t-o\">.</span><span class=\"t-n\">titulo</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">obj</span><span class=\"t-o\">.</span><span class=\"t-n\">paginas</span> <span class=\"t-o\">+</span> <span class=\"t-mi\">1</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "Ficciones\n583",
  "expl": "<code>__init__</code> guarda <code>titulo</code> = <code>Ficciones</code> y <code>paginas</code> = <code>582</code>. Primero se imprime <code>obj.titulo</code>; después <code>obj.paginas + 1</code> = 583.",
  "grupo": "v-atributos",
  "origen": "variante"
 },
 {
  "id": "v-atributos-4",
  "tema": 1,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Jugador</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">nick</span><span class=\"t-p\">,</span> <span class=\"t-n\">puntos</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">nick</span> <span class=\"t-o\">=</span> <span class=\"t-n\">nick</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span> <span class=\"t-o\">=</span> <span class=\"t-n\">puntos</span>\n\n<span class=\"t-n\">obj</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Jugador</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Pixel\"</span><span class=\"t-p\">,</span> <span class=\"t-mi\">122</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">obj</span><span class=\"t-o\">.</span><span class=\"t-n\">nick</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">obj</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span> <span class=\"t-o\">+</span> <span class=\"t-mi\">1</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "Pixel\n123",
  "expl": "<code>__init__</code> guarda <code>nick</code> = <code>Pixel</code> y <code>puntos</code> = <code>122</code>. Primero se imprime <code>obj.nick</code>; después <code>obj.puntos + 1</code> = 123.",
  "grupo": "v-atributos",
  "origen": "variante"
 },
 {
  "id": "v-atributos-5",
  "tema": 1,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Perro</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">nombre</span><span class=\"t-p\">,</span> <span class=\"t-n\">edad</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">nombre</span> <span class=\"t-o\">=</span> <span class=\"t-n\">nombre</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">edad</span> <span class=\"t-o\">=</span> <span class=\"t-n\">edad</span>\n\n<span class=\"t-n\">obj</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Perro</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Rex\"</span><span class=\"t-p\">,</span> <span class=\"t-mi\">2</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">obj</span><span class=\"t-o\">.</span><span class=\"t-n\">nombre</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">obj</span><span class=\"t-o\">.</span><span class=\"t-n\">edad</span> <span class=\"t-o\">+</span> <span class=\"t-mi\">1</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "Rex\n3",
  "expl": "<code>__init__</code> guarda <code>nombre</code> = <code>Rex</code> y <code>edad</code> = <code>2</code>. Primero se imprime <code>obj.nombre</code>; después <code>obj.edad + 1</code> = 3.",
  "grupo": "v-atributos",
  "origen": "variante"
 },
 {
  "id": "v-atributos-6",
  "tema": 1,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Celular</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">marca</span><span class=\"t-p\">,</span> <span class=\"t-n\">bateria</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">marca</span> <span class=\"t-o\">=</span> <span class=\"t-n\">marca</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">bateria</span> <span class=\"t-o\">=</span> <span class=\"t-n\">bateria</span>\n\n<span class=\"t-n\">obj</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Celular</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Zeta\"</span><span class=\"t-p\">,</span> <span class=\"t-mi\">67</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">obj</span><span class=\"t-o\">.</span><span class=\"t-n\">marca</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">obj</span><span class=\"t-o\">.</span><span class=\"t-n\">bateria</span> <span class=\"t-o\">+</span> <span class=\"t-mi\">1</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "Zeta\n68",
  "expl": "<code>__init__</code> guarda <code>marca</code> = <code>Zeta</code> y <code>bateria</code> = <code>67</code>. Primero se imprime <code>obj.marca</code>; después <code>obj.bateria + 1</code> = 68.",
  "grupo": "v-atributos",
  "origen": "variante"
 },
 {
  "id": "v-metodo-contador-1",
  "tema": 1,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Contador</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">5</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">sumar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">n</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">+=</span> <span class=\"t-n\">n</span>\n\n<span class=\"t-n\">c</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Contador</span><span class=\"t-p\">()</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">sumar</span><span class=\"t-p\">(</span><span class=\"t-mi\">6</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">sumar</span><span class=\"t-p\">(</span><span class=\"t-mi\">4</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">sumar</span><span class=\"t-p\">(</span><span class=\"t-mi\">7</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "22",
  "expl": "Empieza en 5 y se le suma 6 + 4 + 7. Resultado: 22.",
  "grupo": "v-metodo-contador",
  "origen": "variante"
 },
 {
  "id": "v-metodo-contador-2",
  "tema": 1,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Caja</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">2</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">sumar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">n</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">+=</span> <span class=\"t-n\">n</span>\n\n<span class=\"t-n\">c</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Caja</span><span class=\"t-p\">()</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">sumar</span><span class=\"t-p\">(</span><span class=\"t-mi\">7</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">sumar</span><span class=\"t-p\">(</span><span class=\"t-mi\">9</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">sumar</span><span class=\"t-p\">(</span><span class=\"t-mi\">2</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "20",
  "expl": "Empieza en 2 y se le suma 7 + 9 + 2. Resultado: 20.",
  "grupo": "v-metodo-contador",
  "origen": "variante"
 },
 {
  "id": "v-metodo-contador-3",
  "tema": 1,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Caja</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">0</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">sumar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">n</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">+=</span> <span class=\"t-n\">n</span>\n\n<span class=\"t-n\">c</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Caja</span><span class=\"t-p\">()</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">sumar</span><span class=\"t-p\">(</span><span class=\"t-mi\">5</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">sumar</span><span class=\"t-p\">(</span><span class=\"t-mi\">8</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">sumar</span><span class=\"t-p\">(</span><span class=\"t-mi\">3</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "16",
  "expl": "Empieza en 0 y se le suma 5 + 8 + 3. Resultado: 16.",
  "grupo": "v-metodo-contador",
  "origen": "variante"
 },
 {
  "id": "v-metodo-contador-4",
  "tema": 1,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Caja</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">0</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">sumar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">n</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">+=</span> <span class=\"t-n\">n</span>\n\n<span class=\"t-n\">c</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Caja</span><span class=\"t-p\">()</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">sumar</span><span class=\"t-p\">(</span><span class=\"t-mi\">6</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">sumar</span><span class=\"t-p\">(</span><span class=\"t-mi\">8</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">sumar</span><span class=\"t-p\">(</span><span class=\"t-mi\">7</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "21",
  "expl": "Empieza en 0 y se le suma 6 + 8 + 7. Resultado: 21.",
  "grupo": "v-metodo-contador",
  "origen": "variante"
 },
 {
  "id": "v-metodo-contador-5",
  "tema": 1,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Contador</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">3</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">sumar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">n</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">+=</span> <span class=\"t-n\">n</span>\n\n<span class=\"t-n\">c</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Contador</span><span class=\"t-p\">()</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">sumar</span><span class=\"t-p\">(</span><span class=\"t-mi\">2</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">sumar</span><span class=\"t-p\">(</span><span class=\"t-mi\">7</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">sumar</span><span class=\"t-p\">(</span><span class=\"t-mi\">9</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "21",
  "expl": "Empieza en 3 y se le suma 2 + 7 + 9. Resultado: 21.",
  "grupo": "v-metodo-contador",
  "origen": "variante"
 },
 {
  "id": "v-metodo-contador-6",
  "tema": 1,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Marcador</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">3</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">sumar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">n</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">+=</span> <span class=\"t-n\">n</span>\n\n<span class=\"t-n\">c</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Marcador</span><span class=\"t-p\">()</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">sumar</span><span class=\"t-p\">(</span><span class=\"t-mi\">7</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">sumar</span><span class=\"t-p\">(</span><span class=\"t-mi\">8</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">sumar</span><span class=\"t-p\">(</span><span class=\"t-mi\">9</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "27",
  "expl": "Empieza en 3 y se le suma 7 + 8 + 9. Resultado: 27.",
  "grupo": "v-metodo-contador",
  "origen": "variante"
 },
 {
  "id": "v-alias-o-copia-1",
  "tema": 1,
  "nivel": 3,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Robot</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">puntos</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span> <span class=\"t-o\">=</span> <span class=\"t-n\">puntos</span>\n\n<span class=\"t-n\">a</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Robot</span><span class=\"t-p\">(</span><span class=\"t-mi\">11</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">b</span> <span class=\"t-o\">=</span> <span class=\"t-n\">a</span>\n<span class=\"t-n\">b</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">87</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "87",
  "expl": "<code>b = a</code> no crea otro objeto: <code>a</code> y <code>b</code> son dos nombres del <em>mismo</em> objeto. Cambiar <code>b.puntos</code> cambia lo que ve <code>a</code>.",
  "grupo": "v-alias-o-copia",
  "origen": "variante"
 },
 {
  "id": "v-alias-o-copia-2",
  "tema": 1,
  "nivel": 3,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Jugador</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">puntos</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span> <span class=\"t-o\">=</span> <span class=\"t-n\">puntos</span>\n\n<span class=\"t-n\">a</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Jugador</span><span class=\"t-p\">(</span><span class=\"t-mi\">13</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">b</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Jugador</span><span class=\"t-p\">(</span><span class=\"t-mi\">13</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">b</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">96</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "13",
  "expl": "<code>b = Jugador(13)</code> crea un objeto <em>distinto</em>. Cambiar <code>b.puntos</code> no afecta a <code>a</code>, que sigue en 13.",
  "grupo": "v-alias-o-copia",
  "origen": "variante"
 },
 {
  "id": "v-alias-o-copia-3",
  "tema": 1,
  "nivel": 3,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Robot</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">puntos</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span> <span class=\"t-o\">=</span> <span class=\"t-n\">puntos</span>\n\n<span class=\"t-n\">a</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Robot</span><span class=\"t-p\">(</span><span class=\"t-mi\">16</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">b</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Robot</span><span class=\"t-p\">(</span><span class=\"t-mi\">16</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">b</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">96</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "16",
  "expl": "<code>b = Robot(16)</code> crea un objeto <em>distinto</em>. Cambiar <code>b.puntos</code> no afecta a <code>a</code>, que sigue en 16.",
  "grupo": "v-alias-o-copia",
  "origen": "variante"
 },
 {
  "id": "v-alias-o-copia-4",
  "tema": 1,
  "nivel": 3,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Equipo</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">puntos</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span> <span class=\"t-o\">=</span> <span class=\"t-n\">puntos</span>\n\n<span class=\"t-n\">a</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Equipo</span><span class=\"t-p\">(</span><span class=\"t-mi\">19</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">b</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Equipo</span><span class=\"t-p\">(</span><span class=\"t-mi\">19</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">b</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">81</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "19",
  "expl": "<code>b = Equipo(19)</code> crea un objeto <em>distinto</em>. Cambiar <code>b.puntos</code> no afecta a <code>a</code>, que sigue en 19.",
  "grupo": "v-alias-o-copia",
  "origen": "variante"
 },
 {
  "id": "v-alias-o-copia-5",
  "tema": 1,
  "nivel": 3,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Jugador</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">puntos</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span> <span class=\"t-o\">=</span> <span class=\"t-n\">puntos</span>\n\n<span class=\"t-n\">a</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Jugador</span><span class=\"t-p\">(</span><span class=\"t-mi\">50</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">b</span> <span class=\"t-o\">=</span> <span class=\"t-n\">a</span>\n<span class=\"t-n\">b</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">95</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "95",
  "expl": "<code>b = a</code> no crea otro objeto: <code>a</code> y <code>b</code> son dos nombres del <em>mismo</em> objeto. Cambiar <code>b.puntos</code> cambia lo que ve <code>a</code>.",
  "grupo": "v-alias-o-copia",
  "origen": "variante"
 },
 {
  "id": "v-alias-o-copia-6",
  "tema": 1,
  "nivel": 3,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Equipo</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">puntos</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span> <span class=\"t-o\">=</span> <span class=\"t-n\">puntos</span>\n\n<span class=\"t-n\">a</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Equipo</span><span class=\"t-p\">(</span><span class=\"t-mi\">44</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">b</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Equipo</span><span class=\"t-p\">(</span><span class=\"t-mi\">44</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">b</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">67</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "44",
  "expl": "<code>b = Equipo(44)</code> crea un objeto <em>distinto</em>. Cambiar <code>b.puntos</code> no afecta a <code>a</code>, que sigue en 44.",
  "grupo": "v-alias-o-copia",
  "origen": "variante"
 },
 {
  "id": "v-setter-limite-1",
  "tema": 2,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Energia</span><span class=\"t-p\">:</span>\n    <span class=\"t-n\">MAXIMO</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">100</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">valor</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_valor</span> <span class=\"t-o\">=</span> <span class=\"t-n\">valor</span>\n\n    <span class=\"t-nd\">@property</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">valor</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_valor</span>\n\n    <span class=\"t-nd\">@valor</span><span class=\"t-o\">.</span><span class=\"t-n\">setter</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">valor</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">nuevo</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_valor</span> <span class=\"t-o\">=</span> <span class=\"t-nb\">max</span><span class=\"t-p\">(</span><span class=\"t-mi\">0</span><span class=\"t-p\">,</span> <span class=\"t-nb\">min</span><span class=\"t-p\">(</span><span class=\"t-n\">nuevo</span><span class=\"t-p\">,</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">MAXIMO</span><span class=\"t-p\">))</span>\n\n<span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Energia</span><span class=\"t-p\">(</span><span class=\"t-mi\">80</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">=</span> <span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">+</span> <span class=\"t-mi\">151</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "100",
  "expl": "Se intenta guardar 231, pero el setter lo limita con <code>min(nuevo, MAXIMO)</code> y queda en 100.",
  "grupo": "v-setter-limite",
  "origen": "variante"
 },
 {
  "id": "v-setter-limite-2",
  "tema": 2,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Bateria</span><span class=\"t-p\">:</span>\n    <span class=\"t-n\">MAXIMO</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">120</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">valor</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_valor</span> <span class=\"t-o\">=</span> <span class=\"t-n\">valor</span>\n\n    <span class=\"t-nd\">@property</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">valor</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_valor</span>\n\n    <span class=\"t-nd\">@valor</span><span class=\"t-o\">.</span><span class=\"t-n\">setter</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">valor</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">nuevo</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_valor</span> <span class=\"t-o\">=</span> <span class=\"t-nb\">max</span><span class=\"t-p\">(</span><span class=\"t-mi\">0</span><span class=\"t-p\">,</span> <span class=\"t-nb\">min</span><span class=\"t-p\">(</span><span class=\"t-n\">nuevo</span><span class=\"t-p\">,</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">MAXIMO</span><span class=\"t-p\">))</span>\n\n<span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Bateria</span><span class=\"t-p\">(</span><span class=\"t-mi\">61</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">=</span> <span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">+</span> <span class=\"t-mi\">147</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "120",
  "expl": "Se intenta guardar 208, pero el setter lo limita con <code>min(nuevo, MAXIMO)</code> y queda en 120.",
  "grupo": "v-setter-limite",
  "origen": "variante"
 },
 {
  "id": "v-setter-limite-3",
  "tema": 2,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Bateria</span><span class=\"t-p\">:</span>\n    <span class=\"t-n\">MAXIMO</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">100</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">valor</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_valor</span> <span class=\"t-o\">=</span> <span class=\"t-n\">valor</span>\n\n    <span class=\"t-nd\">@property</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">valor</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_valor</span>\n\n    <span class=\"t-nd\">@valor</span><span class=\"t-o\">.</span><span class=\"t-n\">setter</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">valor</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">nuevo</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_valor</span> <span class=\"t-o\">=</span> <span class=\"t-nb\">max</span><span class=\"t-p\">(</span><span class=\"t-mi\">0</span><span class=\"t-p\">,</span> <span class=\"t-nb\">min</span><span class=\"t-p\">(</span><span class=\"t-n\">nuevo</span><span class=\"t-p\">,</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">MAXIMO</span><span class=\"t-p\">))</span>\n\n<span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Bateria</span><span class=\"t-p\">(</span><span class=\"t-mi\">44</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">=</span> <span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">+</span> <span class=\"t-mi\">100</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "100",
  "expl": "Se intenta guardar 144, pero el setter lo limita con <code>min(nuevo, MAXIMO)</code> y queda en 100.",
  "grupo": "v-setter-limite",
  "origen": "variante"
 },
 {
  "id": "v-setter-limite-4",
  "tema": 2,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Energia</span><span class=\"t-p\">:</span>\n    <span class=\"t-n\">MAXIMO</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">80</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">valor</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_valor</span> <span class=\"t-o\">=</span> <span class=\"t-n\">valor</span>\n\n    <span class=\"t-nd\">@property</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">valor</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_valor</span>\n\n    <span class=\"t-nd\">@valor</span><span class=\"t-o\">.</span><span class=\"t-n\">setter</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">valor</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">nuevo</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_valor</span> <span class=\"t-o\">=</span> <span class=\"t-nb\">max</span><span class=\"t-p\">(</span><span class=\"t-mi\">0</span><span class=\"t-p\">,</span> <span class=\"t-nb\">min</span><span class=\"t-p\">(</span><span class=\"t-n\">nuevo</span><span class=\"t-p\">,</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">MAXIMO</span><span class=\"t-p\">))</span>\n\n<span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Energia</span><span class=\"t-p\">(</span><span class=\"t-mi\">51</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">=</span> <span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">+</span> <span class=\"t-mi\">136</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "80",
  "expl": "Se intenta guardar 187, pero el setter lo limita con <code>min(nuevo, MAXIMO)</code> y queda en 80.",
  "grupo": "v-setter-limite",
  "origen": "variante"
 },
 {
  "id": "v-setter-limite-5",
  "tema": 2,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Salud</span><span class=\"t-p\">:</span>\n    <span class=\"t-n\">MAXIMO</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">120</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">valor</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_valor</span> <span class=\"t-o\">=</span> <span class=\"t-n\">valor</span>\n\n    <span class=\"t-nd\">@property</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">valor</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_valor</span>\n\n    <span class=\"t-nd\">@valor</span><span class=\"t-o\">.</span><span class=\"t-n\">setter</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">valor</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">nuevo</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_valor</span> <span class=\"t-o\">=</span> <span class=\"t-nb\">max</span><span class=\"t-p\">(</span><span class=\"t-mi\">0</span><span class=\"t-p\">,</span> <span class=\"t-nb\">min</span><span class=\"t-p\">(</span><span class=\"t-n\">nuevo</span><span class=\"t-p\">,</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">MAXIMO</span><span class=\"t-p\">))</span>\n\n<span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Salud</span><span class=\"t-p\">(</span><span class=\"t-mi\">76</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">=</span> <span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">+</span> <span class=\"t-mi\">179</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "120",
  "expl": "Se intenta guardar 255, pero el setter lo limita con <code>min(nuevo, MAXIMO)</code> y queda en 120.",
  "grupo": "v-setter-limite",
  "origen": "variante"
 },
 {
  "id": "v-setter-limite-6",
  "tema": 2,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Energia</span><span class=\"t-p\">:</span>\n    <span class=\"t-n\">MAXIMO</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">100</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">valor</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_valor</span> <span class=\"t-o\">=</span> <span class=\"t-n\">valor</span>\n\n    <span class=\"t-nd\">@property</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">valor</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_valor</span>\n\n    <span class=\"t-nd\">@valor</span><span class=\"t-o\">.</span><span class=\"t-n\">setter</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">valor</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">nuevo</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_valor</span> <span class=\"t-o\">=</span> <span class=\"t-nb\">max</span><span class=\"t-p\">(</span><span class=\"t-mi\">0</span><span class=\"t-p\">,</span> <span class=\"t-nb\">min</span><span class=\"t-p\">(</span><span class=\"t-n\">nuevo</span><span class=\"t-p\">,</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">MAXIMO</span><span class=\"t-p\">))</span>\n\n<span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Energia</span><span class=\"t-p\">(</span><span class=\"t-mi\">35</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">=</span> <span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span> <span class=\"t-o\">+</span> <span class=\"t-mi\">116</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">valor</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "100",
  "expl": "Se intenta guardar 151, pero el setter lo limita con <code>min(nuevo, MAXIMO)</code> y queda en 100.",
  "grupo": "v-setter-limite",
  "origen": "variante"
 },
 {
  "id": "v-cuenta-retiro-1",
  "tema": 2,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Cuenta</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">saldo</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span> <span class=\"t-o\">=</span> <span class=\"t-n\">saldo</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">retirar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">monto</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">if</span> <span class=\"t-n\">monto</span> <span class=\"t-o\">&gt;</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span><span class=\"t-p\">:</span>\n            <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Fondos insuficientes\"</span><span class=\"t-p\">)</span>\n        <span class=\"t-k\">else</span><span class=\"t-p\">:</span>\n            <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span> <span class=\"t-o\">-=</span> <span class=\"t-n\">monto</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">depositar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">monto</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span> <span class=\"t-o\">+=</span> <span class=\"t-n\">monto</span>\n\n    <span class=\"t-nd\">@property</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">saldo</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span>\n\n<span class=\"t-n\">c</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Cuenta</span><span class=\"t-p\">(</span><span class=\"t-mi\">500</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">retirar</span><span class=\"t-p\">(</span><span class=\"t-mi\">139</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">retirar</span><span class=\"t-p\">(</span><span class=\"t-mi\">281</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">depositar</span><span class=\"t-p\">(</span><span class=\"t-mi\">73</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">saldo</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "153",
  "expl": "Empieza con 500. Cada <code>retirar</code> solo funciona si alcanza el saldo; si no, imprime el aviso y no cambia nada. Después se depositan 73.",
  "grupo": "v-cuenta-retiro",
  "origen": "variante"
 },
 {
  "id": "v-cuenta-retiro-2",
  "tema": 2,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Cuenta</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">saldo</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span> <span class=\"t-o\">=</span> <span class=\"t-n\">saldo</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">retirar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">monto</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">if</span> <span class=\"t-n\">monto</span> <span class=\"t-o\">&gt;</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span><span class=\"t-p\">:</span>\n            <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Fondos insuficientes\"</span><span class=\"t-p\">)</span>\n        <span class=\"t-k\">else</span><span class=\"t-p\">:</span>\n            <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span> <span class=\"t-o\">-=</span> <span class=\"t-n\">monto</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">depositar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">monto</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span> <span class=\"t-o\">+=</span> <span class=\"t-n\">monto</span>\n\n    <span class=\"t-nd\">@property</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">saldo</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span>\n\n<span class=\"t-n\">c</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Cuenta</span><span class=\"t-p\">(</span><span class=\"t-mi\">500</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">retirar</span><span class=\"t-p\">(</span><span class=\"t-mi\">28</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">retirar</span><span class=\"t-p\">(</span><span class=\"t-mi\">168</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">depositar</span><span class=\"t-p\">(</span><span class=\"t-mi\">50</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">saldo</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "354",
  "expl": "Empieza con 500. Cada <code>retirar</code> solo funciona si alcanza el saldo; si no, imprime el aviso y no cambia nada. Después se depositan 50.",
  "grupo": "v-cuenta-retiro",
  "origen": "variante"
 },
 {
  "id": "v-cuenta-retiro-3",
  "tema": 2,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Cuenta</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">saldo</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span> <span class=\"t-o\">=</span> <span class=\"t-n\">saldo</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">retirar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">monto</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">if</span> <span class=\"t-n\">monto</span> <span class=\"t-o\">&gt;</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span><span class=\"t-p\">:</span>\n            <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Fondos insuficientes\"</span><span class=\"t-p\">)</span>\n        <span class=\"t-k\">else</span><span class=\"t-p\">:</span>\n            <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span> <span class=\"t-o\">-=</span> <span class=\"t-n\">monto</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">depositar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">monto</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span> <span class=\"t-o\">+=</span> <span class=\"t-n\">monto</span>\n\n    <span class=\"t-nd\">@property</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">saldo</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span>\n\n<span class=\"t-n\">c</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Cuenta</span><span class=\"t-p\">(</span><span class=\"t-mi\">500</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">retirar</span><span class=\"t-p\">(</span><span class=\"t-mi\">45</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">retirar</span><span class=\"t-p\">(</span><span class=\"t-mi\">244</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">depositar</span><span class=\"t-p\">(</span><span class=\"t-mi\">98</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">saldo</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "309",
  "expl": "Empieza con 500. Cada <code>retirar</code> solo funciona si alcanza el saldo; si no, imprime el aviso y no cambia nada. Después se depositan 98.",
  "grupo": "v-cuenta-retiro",
  "origen": "variante"
 },
 {
  "id": "v-cuenta-retiro-4",
  "tema": 2,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Cuenta</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">saldo</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span> <span class=\"t-o\">=</span> <span class=\"t-n\">saldo</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">retirar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">monto</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">if</span> <span class=\"t-n\">monto</span> <span class=\"t-o\">&gt;</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span><span class=\"t-p\">:</span>\n            <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Fondos insuficientes\"</span><span class=\"t-p\">)</span>\n        <span class=\"t-k\">else</span><span class=\"t-p\">:</span>\n            <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span> <span class=\"t-o\">-=</span> <span class=\"t-n\">monto</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">depositar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">monto</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span> <span class=\"t-o\">+=</span> <span class=\"t-n\">monto</span>\n\n    <span class=\"t-nd\">@property</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">saldo</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span>\n\n<span class=\"t-n\">c</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Cuenta</span><span class=\"t-p\">(</span><span class=\"t-mi\">300</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">retirar</span><span class=\"t-p\">(</span><span class=\"t-mi\">135</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">retirar</span><span class=\"t-p\">(</span><span class=\"t-mi\">113</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">depositar</span><span class=\"t-p\">(</span><span class=\"t-mi\">64</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">saldo</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "116",
  "expl": "Empieza con 300. Cada <code>retirar</code> solo funciona si alcanza el saldo; si no, imprime el aviso y no cambia nada. Después se depositan 64.",
  "grupo": "v-cuenta-retiro",
  "origen": "variante"
 },
 {
  "id": "v-cuenta-retiro-5",
  "tema": 2,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Cuenta</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">saldo</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span> <span class=\"t-o\">=</span> <span class=\"t-n\">saldo</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">retirar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">monto</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">if</span> <span class=\"t-n\">monto</span> <span class=\"t-o\">&gt;</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span><span class=\"t-p\">:</span>\n            <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Fondos insuficientes\"</span><span class=\"t-p\">)</span>\n        <span class=\"t-k\">else</span><span class=\"t-p\">:</span>\n            <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span> <span class=\"t-o\">-=</span> <span class=\"t-n\">monto</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">depositar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">monto</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span> <span class=\"t-o\">+=</span> <span class=\"t-n\">monto</span>\n\n    <span class=\"t-nd\">@property</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">saldo</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span>\n\n<span class=\"t-n\">c</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Cuenta</span><span class=\"t-p\">(</span><span class=\"t-mi\">500</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">retirar</span><span class=\"t-p\">(</span><span class=\"t-mi\">36</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">retirar</span><span class=\"t-p\">(</span><span class=\"t-mi\">352</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">depositar</span><span class=\"t-p\">(</span><span class=\"t-mi\">44</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">saldo</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "156",
  "expl": "Empieza con 500. Cada <code>retirar</code> solo funciona si alcanza el saldo; si no, imprime el aviso y no cambia nada. Después se depositan 44.",
  "grupo": "v-cuenta-retiro",
  "origen": "variante"
 },
 {
  "id": "v-cuenta-retiro-6",
  "tema": 2,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Cuenta</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">saldo</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span> <span class=\"t-o\">=</span> <span class=\"t-n\">saldo</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">retirar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">monto</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">if</span> <span class=\"t-n\">monto</span> <span class=\"t-o\">&gt;</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span><span class=\"t-p\">:</span>\n            <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Fondos insuficientes\"</span><span class=\"t-p\">)</span>\n        <span class=\"t-k\">else</span><span class=\"t-p\">:</span>\n            <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span> <span class=\"t-o\">-=</span> <span class=\"t-n\">monto</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">depositar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">monto</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span> <span class=\"t-o\">+=</span> <span class=\"t-n\">monto</span>\n\n    <span class=\"t-nd\">@property</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">saldo</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">_saldo</span>\n\n<span class=\"t-n\">c</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Cuenta</span><span class=\"t-p\">(</span><span class=\"t-mi\">500</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">retirar</span><span class=\"t-p\">(</span><span class=\"t-mi\">114</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">retirar</span><span class=\"t-p\">(</span><span class=\"t-mi\">69</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">depositar</span><span class=\"t-p\">(</span><span class=\"t-mi\">34</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span><span class=\"t-o\">.</span><span class=\"t-n\">saldo</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "351",
  "expl": "Empieza con 500. Cada <code>retirar</code> solo funciona si alcanza el saldo; si no, imprime el aviso y no cambia nada. Después se depositan 34.",
  "grupo": "v-cuenta-retiro",
  "origen": "variante"
 },
 {
  "id": "v-error-privado-1",
  "tema": 2,
  "nivel": 3,
  "formato": "texto",
  "texto": "<p>Este programa termina con un error. ¿Cuál es el <strong>tipo de error</strong>?</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Usuario</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">__clave</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">8362</span>\n\n<span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Usuario</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">__clave</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "AttributeError",
  "expl": "Un atributo que empieza con dos guiones bajos se guarda con otro nombre (<em>name mangling</em>), así que <code>x.__clave</code> no existe desde afuera: <code>AttributeError</code>.",
  "grupo": "v-error-privado",
  "origen": "variante",
  "acepta": [
   "AttributeError"
  ],
  "ayuda": "Nombre del error"
 },
 {
  "id": "v-error-privado-2",
  "tema": 2,
  "nivel": 3,
  "formato": "texto",
  "texto": "<p>Este programa termina con un error. ¿Cuál es el <strong>tipo de error</strong>?</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Caja</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">__clave</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">1003</span>\n\n<span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Caja</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">__clave</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "AttributeError",
  "expl": "Un atributo que empieza con dos guiones bajos se guarda con otro nombre (<em>name mangling</em>), así que <code>x.__clave</code> no existe desde afuera: <code>AttributeError</code>.",
  "grupo": "v-error-privado",
  "origen": "variante",
  "acepta": [
   "AttributeError"
  ],
  "ayuda": "Nombre del error"
 },
 {
  "id": "v-error-privado-3",
  "tema": 2,
  "nivel": 3,
  "formato": "texto",
  "texto": "<p>Este programa termina con un error. ¿Cuál es el <strong>tipo de error</strong>?</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Usuario</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">__pin</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">9955</span>\n\n<span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Usuario</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">__pin</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "AttributeError",
  "expl": "Un atributo que empieza con dos guiones bajos se guarda con otro nombre (<em>name mangling</em>), así que <code>x.__pin</code> no existe desde afuera: <code>AttributeError</code>.",
  "grupo": "v-error-privado",
  "origen": "variante",
  "acepta": [
   "AttributeError"
  ],
  "ayuda": "Nombre del error"
 },
 {
  "id": "v-error-privado-4",
  "tema": 2,
  "nivel": 3,
  "formato": "texto",
  "texto": "<p>Este programa termina con un error. ¿Cuál es el <strong>tipo de error</strong>?</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Caja</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">__pin</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">4257</span>\n\n<span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Caja</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">__pin</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "AttributeError",
  "expl": "Un atributo que empieza con dos guiones bajos se guarda con otro nombre (<em>name mangling</em>), así que <code>x.__pin</code> no existe desde afuera: <code>AttributeError</code>.",
  "grupo": "v-error-privado",
  "origen": "variante",
  "acepta": [
   "AttributeError"
  ],
  "ayuda": "Nombre del error"
 },
 {
  "id": "v-error-privado-5",
  "tema": 2,
  "nivel": 3,
  "formato": "texto",
  "texto": "<p>Este programa termina con un error. ¿Cuál es el <strong>tipo de error</strong>?</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Boveda</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">__clave</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">1731</span>\n\n<span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Boveda</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">__clave</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "AttributeError",
  "expl": "Un atributo que empieza con dos guiones bajos se guarda con otro nombre (<em>name mangling</em>), así que <code>x.__clave</code> no existe desde afuera: <code>AttributeError</code>.",
  "grupo": "v-error-privado",
  "origen": "variante",
  "acepta": [
   "AttributeError"
  ],
  "ayuda": "Nombre del error"
 },
 {
  "id": "v-error-privado-6",
  "tema": 2,
  "nivel": 3,
  "formato": "texto",
  "texto": "<p>Este programa termina con un error. ¿Cuál es el <strong>tipo de error</strong>?</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Diario</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">__pin</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">6853</span>\n\n<span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Diario</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">x</span><span class=\"t-o\">.</span><span class=\"t-n\">__pin</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "AttributeError",
  "expl": "Un atributo que empieza con dos guiones bajos se guarda con otro nombre (<em>name mangling</em>), así que <code>x.__pin</code> no existe desde afuera: <code>AttributeError</code>.",
  "grupo": "v-error-privado",
  "origen": "variante",
  "acepta": [
   "AttributeError"
  ],
  "ayuda": "Nombre del error"
 },
 {
  "id": "v-herencia-hablar-1",
  "tema": 3,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Animal</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">hablar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"...\"</span><span class=\"t-p\">)</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Gato</span><span class=\"t-p\">(</span><span class=\"t-n\">Animal</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">hablar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Miau\"</span><span class=\"t-p\">)</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Perro</span><span class=\"t-p\">(</span><span class=\"t-n\">Animal</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">pass</span>\n\n<span class=\"t-k\">for</span> <span class=\"t-n\">animal</span> <span class=\"t-ow\">in</span> <span class=\"t-p\">[</span><span class=\"t-n\">Gato</span><span class=\"t-p\">(),</span> <span class=\"t-n\">Perro</span><span class=\"t-p\">()]:</span>\n    <span class=\"t-n\">animal</span><span class=\"t-o\">.</span><span class=\"t-n\">hablar</span><span class=\"t-p\">()</span></code></pre>",
  "respuesta": "Miau\n...",
  "expl": "<code>Gato</code> sobrescribe <code>hablar</code> y dice <em>Miau</em>. <code>Perro</code> no lo sobrescribe, así que hereda el de <code>Animal</code> y imprime <code>...</code>.",
  "grupo": "v-herencia-hablar",
  "origen": "variante"
 },
 {
  "id": "v-herencia-hablar-2",
  "tema": 3,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Animal</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">hablar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"...\"</span><span class=\"t-p\">)</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Oveja</span><span class=\"t-p\">(</span><span class=\"t-n\">Animal</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">hablar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Beee\"</span><span class=\"t-p\">)</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Gallo</span><span class=\"t-p\">(</span><span class=\"t-n\">Animal</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">hablar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Quiquiriquí\"</span><span class=\"t-p\">)</span>\n\n<span class=\"t-k\">for</span> <span class=\"t-n\">animal</span> <span class=\"t-ow\">in</span> <span class=\"t-p\">[</span><span class=\"t-n\">Oveja</span><span class=\"t-p\">(),</span> <span class=\"t-n\">Gallo</span><span class=\"t-p\">()]:</span>\n    <span class=\"t-n\">animal</span><span class=\"t-o\">.</span><span class=\"t-n\">hablar</span><span class=\"t-p\">()</span></code></pre>",
  "respuesta": "Beee\nQuiquiriquí",
  "expl": "Cada subclase sobrescribe <code>hablar</code>: Oveja dice <em>Beee</em> y Gallo dice <em>Quiquiriquí</em>. Es polimorfismo.",
  "grupo": "v-herencia-hablar",
  "origen": "variante"
 },
 {
  "id": "v-herencia-hablar-3",
  "tema": 3,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Animal</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">hablar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"...\"</span><span class=\"t-p\">)</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Pato</span><span class=\"t-p\">(</span><span class=\"t-n\">Animal</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">hablar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Cuac\"</span><span class=\"t-p\">)</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Gato</span><span class=\"t-p\">(</span><span class=\"t-n\">Animal</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">hablar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Miau\"</span><span class=\"t-p\">)</span>\n\n<span class=\"t-k\">for</span> <span class=\"t-n\">animal</span> <span class=\"t-ow\">in</span> <span class=\"t-p\">[</span><span class=\"t-n\">Pato</span><span class=\"t-p\">(),</span> <span class=\"t-n\">Gato</span><span class=\"t-p\">()]:</span>\n    <span class=\"t-n\">animal</span><span class=\"t-o\">.</span><span class=\"t-n\">hablar</span><span class=\"t-p\">()</span></code></pre>",
  "respuesta": "Cuac\nMiau",
  "expl": "Cada subclase sobrescribe <code>hablar</code>: Pato dice <em>Cuac</em> y Gato dice <em>Miau</em>. Es polimorfismo.",
  "grupo": "v-herencia-hablar",
  "origen": "variante"
 },
 {
  "id": "v-herencia-hablar-4",
  "tema": 3,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Animal</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">hablar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"...\"</span><span class=\"t-p\">)</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Pato</span><span class=\"t-p\">(</span><span class=\"t-n\">Animal</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">hablar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Cuac\"</span><span class=\"t-p\">)</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Oveja</span><span class=\"t-p\">(</span><span class=\"t-n\">Animal</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">pass</span>\n\n<span class=\"t-k\">for</span> <span class=\"t-n\">animal</span> <span class=\"t-ow\">in</span> <span class=\"t-p\">[</span><span class=\"t-n\">Pato</span><span class=\"t-p\">(),</span> <span class=\"t-n\">Oveja</span><span class=\"t-p\">()]:</span>\n    <span class=\"t-n\">animal</span><span class=\"t-o\">.</span><span class=\"t-n\">hablar</span><span class=\"t-p\">()</span></code></pre>",
  "respuesta": "Cuac\n...",
  "expl": "<code>Pato</code> sobrescribe <code>hablar</code> y dice <em>Cuac</em>. <code>Oveja</code> no lo sobrescribe, así que hereda el de <code>Animal</code> y imprime <code>...</code>.",
  "grupo": "v-herencia-hablar",
  "origen": "variante"
 },
 {
  "id": "v-herencia-hablar-5",
  "tema": 3,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Animal</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">hablar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"...\"</span><span class=\"t-p\">)</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Oveja</span><span class=\"t-p\">(</span><span class=\"t-n\">Animal</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">hablar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Beee\"</span><span class=\"t-p\">)</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Gallo</span><span class=\"t-p\">(</span><span class=\"t-n\">Animal</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">pass</span>\n\n<span class=\"t-k\">for</span> <span class=\"t-n\">animal</span> <span class=\"t-ow\">in</span> <span class=\"t-p\">[</span><span class=\"t-n\">Oveja</span><span class=\"t-p\">(),</span> <span class=\"t-n\">Gallo</span><span class=\"t-p\">()]:</span>\n    <span class=\"t-n\">animal</span><span class=\"t-o\">.</span><span class=\"t-n\">hablar</span><span class=\"t-p\">()</span></code></pre>",
  "respuesta": "Beee\n...",
  "expl": "<code>Oveja</code> sobrescribe <code>hablar</code> y dice <em>Beee</em>. <code>Gallo</code> no lo sobrescribe, así que hereda el de <code>Animal</code> y imprime <code>...</code>.",
  "grupo": "v-herencia-hablar",
  "origen": "variante"
 },
 {
  "id": "v-herencia-hablar-6",
  "tema": 3,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Animal</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">hablar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"...\"</span><span class=\"t-p\">)</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Oveja</span><span class=\"t-p\">(</span><span class=\"t-n\">Animal</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">hablar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Beee\"</span><span class=\"t-p\">)</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Vaca</span><span class=\"t-p\">(</span><span class=\"t-n\">Animal</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">hablar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Muu\"</span><span class=\"t-p\">)</span>\n\n<span class=\"t-k\">for</span> <span class=\"t-n\">animal</span> <span class=\"t-ow\">in</span> <span class=\"t-p\">[</span><span class=\"t-n\">Oveja</span><span class=\"t-p\">(),</span> <span class=\"t-n\">Vaca</span><span class=\"t-p\">()]:</span>\n    <span class=\"t-n\">animal</span><span class=\"t-o\">.</span><span class=\"t-n\">hablar</span><span class=\"t-p\">()</span></code></pre>",
  "respuesta": "Beee\nMuu",
  "expl": "Cada subclase sobrescribe <code>hablar</code>: Oveja dice <em>Beee</em> y Vaca dice <em>Muu</em>. Es polimorfismo.",
  "grupo": "v-herencia-hablar",
  "origen": "variante"
 },
 {
  "id": "v-super-init-1",
  "tema": 3,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Criatura</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">vida</span><span class=\"t-p\">,</span> <span class=\"t-n\">ataque</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">vida</span> <span class=\"t-o\">=</span> <span class=\"t-n\">vida</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">ataque</span> <span class=\"t-o\">=</span> <span class=\"t-n\">ataque</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Guerrero</span><span class=\"t-p\">(</span><span class=\"t-n\">Criatura</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">super</span><span class=\"t-p\">()</span><span class=\"t-o\">.</span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-mi\">99</span><span class=\"t-p\">,</span> <span class=\"t-mi\">9</span><span class=\"t-p\">)</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">armadura</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">5</span>\n\n<span class=\"t-n\">h</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Guerrero</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">h</span><span class=\"t-o\">.</span><span class=\"t-n\">vida</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">h</span><span class=\"t-o\">.</span><span class=\"t-n\">ataque</span> <span class=\"t-o\">+</span> <span class=\"t-n\">h</span><span class=\"t-o\">.</span><span class=\"t-n\">armadura</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "99\n14",
  "expl": "<code>super().__init__(99, 9)</code> crea <code>vida</code> y <code>ataque</code>. Luego se suma el atributo propio: 9 + 5 = 14.",
  "grupo": "v-super-init",
  "origen": "variante"
 },
 {
  "id": "v-super-init-2",
  "tema": 3,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Criatura</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">vida</span><span class=\"t-p\">,</span> <span class=\"t-n\">ataque</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">vida</span> <span class=\"t-o\">=</span> <span class=\"t-n\">vida</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">ataque</span> <span class=\"t-o\">=</span> <span class=\"t-n\">ataque</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Mago</span><span class=\"t-p\">(</span><span class=\"t-n\">Criatura</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">super</span><span class=\"t-p\">()</span><span class=\"t-o\">.</span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-mi\">99</span><span class=\"t-p\">,</span> <span class=\"t-mi\">7</span><span class=\"t-p\">)</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">armadura</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">2</span>\n\n<span class=\"t-n\">h</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Mago</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">h</span><span class=\"t-o\">.</span><span class=\"t-n\">vida</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">h</span><span class=\"t-o\">.</span><span class=\"t-n\">ataque</span> <span class=\"t-o\">+</span> <span class=\"t-n\">h</span><span class=\"t-o\">.</span><span class=\"t-n\">armadura</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "99\n9",
  "expl": "<code>super().__init__(99, 7)</code> crea <code>vida</code> y <code>ataque</code>. Luego se suma el atributo propio: 7 + 2 = 9.",
  "grupo": "v-super-init",
  "origen": "variante"
 },
 {
  "id": "v-super-init-3",
  "tema": 3,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Unidad</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">vida</span><span class=\"t-p\">,</span> <span class=\"t-n\">ataque</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">vida</span> <span class=\"t-o\">=</span> <span class=\"t-n\">vida</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">ataque</span> <span class=\"t-o\">=</span> <span class=\"t-n\">ataque</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Mago</span><span class=\"t-p\">(</span><span class=\"t-n\">Unidad</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">super</span><span class=\"t-p\">()</span><span class=\"t-o\">.</span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-mi\">53</span><span class=\"t-p\">,</span> <span class=\"t-mi\">20</span><span class=\"t-p\">)</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">sigilo</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">7</span>\n\n<span class=\"t-n\">h</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Mago</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">h</span><span class=\"t-o\">.</span><span class=\"t-n\">vida</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">h</span><span class=\"t-o\">.</span><span class=\"t-n\">ataque</span> <span class=\"t-o\">+</span> <span class=\"t-n\">h</span><span class=\"t-o\">.</span><span class=\"t-n\">sigilo</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "53\n27",
  "expl": "<code>super().__init__(53, 20)</code> crea <code>vida</code> y <code>ataque</code>. Luego se suma el atributo propio: 20 + 7 = 27.",
  "grupo": "v-super-init",
  "origen": "variante"
 },
 {
  "id": "v-super-init-4",
  "tema": 3,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Criatura</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">vida</span><span class=\"t-p\">,</span> <span class=\"t-n\">ataque</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">vida</span> <span class=\"t-o\">=</span> <span class=\"t-n\">vida</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">ataque</span> <span class=\"t-o\">=</span> <span class=\"t-n\">ataque</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Arquero</span><span class=\"t-p\">(</span><span class=\"t-n\">Criatura</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">super</span><span class=\"t-p\">()</span><span class=\"t-o\">.</span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-mi\">91</span><span class=\"t-p\">,</span> <span class=\"t-mi\">8</span><span class=\"t-p\">)</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">precision</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">9</span>\n\n<span class=\"t-n\">h</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Arquero</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">h</span><span class=\"t-o\">.</span><span class=\"t-n\">vida</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">h</span><span class=\"t-o\">.</span><span class=\"t-n\">ataque</span> <span class=\"t-o\">+</span> <span class=\"t-n\">h</span><span class=\"t-o\">.</span><span class=\"t-n\">precision</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "91\n17",
  "expl": "<code>super().__init__(91, 8)</code> crea <code>vida</code> y <code>ataque</code>. Luego se suma el atributo propio: 8 + 9 = 17.",
  "grupo": "v-super-init",
  "origen": "variante"
 },
 {
  "id": "v-super-init-5",
  "tema": 3,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Unidad</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">vida</span><span class=\"t-p\">,</span> <span class=\"t-n\">ataque</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">vida</span> <span class=\"t-o\">=</span> <span class=\"t-n\">vida</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">ataque</span> <span class=\"t-o\">=</span> <span class=\"t-n\">ataque</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Mago</span><span class=\"t-p\">(</span><span class=\"t-n\">Unidad</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">super</span><span class=\"t-p\">()</span><span class=\"t-o\">.</span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-mi\">125</span><span class=\"t-p\">,</span> <span class=\"t-mi\">11</span><span class=\"t-p\">)</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">sigilo</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">8</span>\n\n<span class=\"t-n\">h</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Mago</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">h</span><span class=\"t-o\">.</span><span class=\"t-n\">vida</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">h</span><span class=\"t-o\">.</span><span class=\"t-n\">ataque</span> <span class=\"t-o\">+</span> <span class=\"t-n\">h</span><span class=\"t-o\">.</span><span class=\"t-n\">sigilo</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "125\n19",
  "expl": "<code>super().__init__(125, 11)</code> crea <code>vida</code> y <code>ataque</code>. Luego se suma el atributo propio: 11 + 8 = 19.",
  "grupo": "v-super-init",
  "origen": "variante"
 },
 {
  "id": "v-super-init-6",
  "tema": 3,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Unidad</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">vida</span><span class=\"t-p\">,</span> <span class=\"t-n\">ataque</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">vida</span> <span class=\"t-o\">=</span> <span class=\"t-n\">vida</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">ataque</span> <span class=\"t-o\">=</span> <span class=\"t-n\">ataque</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Ninja</span><span class=\"t-p\">(</span><span class=\"t-n\">Unidad</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">super</span><span class=\"t-p\">()</span><span class=\"t-o\">.</span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-mi\">126</span><span class=\"t-p\">,</span> <span class=\"t-mi\">12</span><span class=\"t-p\">)</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">armadura</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">3</span>\n\n<span class=\"t-n\">h</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Ninja</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">h</span><span class=\"t-o\">.</span><span class=\"t-n\">vida</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">h</span><span class=\"t-o\">.</span><span class=\"t-n\">ataque</span> <span class=\"t-o\">+</span> <span class=\"t-n\">h</span><span class=\"t-o\">.</span><span class=\"t-n\">armadura</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "126\n15",
  "expl": "<code>super().__init__(126, 12)</code> crea <code>vida</code> y <code>ataque</code>. Luego se suma el atributo propio: 12 + 3 = 15.",
  "grupo": "v-super-init",
  "origen": "variante"
 },
 {
  "id": "v-polimorfismo-areas-1",
  "tema": 3,
  "nivel": 3,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Forma</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">area</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-mi\">0</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Cuadrado</span><span class=\"t-p\">(</span><span class=\"t-n\">Forma</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">lado</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">lado</span> <span class=\"t-o\">=</span> <span class=\"t-n\">lado</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">area</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">lado</span> <span class=\"t-o\">*</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">lado</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Rectangulo</span><span class=\"t-p\">(</span><span class=\"t-n\">Forma</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">base</span><span class=\"t-p\">,</span> <span class=\"t-n\">altura</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">base</span> <span class=\"t-o\">=</span> <span class=\"t-n\">base</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">altura</span> <span class=\"t-o\">=</span> <span class=\"t-n\">altura</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">area</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">base</span> <span class=\"t-o\">*</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">altura</span>\n\n<span class=\"t-n\">formas</span> <span class=\"t-o\">=</span> <span class=\"t-p\">[</span><span class=\"t-n\">Cuadrado</span><span class=\"t-p\">(</span><span class=\"t-mi\">5</span><span class=\"t-p\">),</span> <span class=\"t-n\">Rectangulo</span><span class=\"t-p\">(</span><span class=\"t-mi\">2</span><span class=\"t-p\">,</span> <span class=\"t-mi\">2</span><span class=\"t-p\">),</span> <span class=\"t-n\">Forma</span><span class=\"t-p\">(),</span> <span class=\"t-n\">Cuadrado</span><span class=\"t-p\">(</span><span class=\"t-mi\">4</span><span class=\"t-p\">)]</span>\n<span class=\"t-n\">total</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">0</span>\n<span class=\"t-k\">for</span> <span class=\"t-n\">f</span> <span class=\"t-ow\">in</span> <span class=\"t-n\">formas</span><span class=\"t-p\">:</span>\n    <span class=\"t-n\">total</span> <span class=\"t-o\">+=</span> <span class=\"t-n\">f</span><span class=\"t-o\">.</span><span class=\"t-n\">area</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">total</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "45",
  "expl": "Cada objeto calcula su área a su manera: 5² + 2×2 + 0 (la Forma genérica) + 4² = 45.",
  "grupo": "v-polimorfismo-areas",
  "origen": "variante"
 },
 {
  "id": "v-polimorfismo-areas-2",
  "tema": 3,
  "nivel": 3,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Forma</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">area</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-mi\">0</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Cuadrado</span><span class=\"t-p\">(</span><span class=\"t-n\">Forma</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">lado</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">lado</span> <span class=\"t-o\">=</span> <span class=\"t-n\">lado</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">area</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">lado</span> <span class=\"t-o\">*</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">lado</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Rectangulo</span><span class=\"t-p\">(</span><span class=\"t-n\">Forma</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">base</span><span class=\"t-p\">,</span> <span class=\"t-n\">altura</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">base</span> <span class=\"t-o\">=</span> <span class=\"t-n\">base</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">altura</span> <span class=\"t-o\">=</span> <span class=\"t-n\">altura</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">area</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">base</span> <span class=\"t-o\">*</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">altura</span>\n\n<span class=\"t-n\">formas</span> <span class=\"t-o\">=</span> <span class=\"t-p\">[</span><span class=\"t-n\">Cuadrado</span><span class=\"t-p\">(</span><span class=\"t-mi\">5</span><span class=\"t-p\">),</span> <span class=\"t-n\">Rectangulo</span><span class=\"t-p\">(</span><span class=\"t-mi\">2</span><span class=\"t-p\">,</span> <span class=\"t-mi\">4</span><span class=\"t-p\">),</span> <span class=\"t-n\">Forma</span><span class=\"t-p\">(),</span> <span class=\"t-n\">Cuadrado</span><span class=\"t-p\">(</span><span class=\"t-mi\">9</span><span class=\"t-p\">)]</span>\n<span class=\"t-n\">total</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">0</span>\n<span class=\"t-k\">for</span> <span class=\"t-n\">f</span> <span class=\"t-ow\">in</span> <span class=\"t-n\">formas</span><span class=\"t-p\">:</span>\n    <span class=\"t-n\">total</span> <span class=\"t-o\">+=</span> <span class=\"t-n\">f</span><span class=\"t-o\">.</span><span class=\"t-n\">area</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">total</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "114",
  "expl": "Cada objeto calcula su área a su manera: 5² + 2×4 + 0 (la Forma genérica) + 9² = 114.",
  "grupo": "v-polimorfismo-areas",
  "origen": "variante"
 },
 {
  "id": "v-polimorfismo-areas-3",
  "tema": 3,
  "nivel": 3,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Forma</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">area</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-mi\">0</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Cuadrado</span><span class=\"t-p\">(</span><span class=\"t-n\">Forma</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">lado</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">lado</span> <span class=\"t-o\">=</span> <span class=\"t-n\">lado</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">area</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">lado</span> <span class=\"t-o\">*</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">lado</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Rectangulo</span><span class=\"t-p\">(</span><span class=\"t-n\">Forma</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">base</span><span class=\"t-p\">,</span> <span class=\"t-n\">altura</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">base</span> <span class=\"t-o\">=</span> <span class=\"t-n\">base</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">altura</span> <span class=\"t-o\">=</span> <span class=\"t-n\">altura</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">area</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">base</span> <span class=\"t-o\">*</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">altura</span>\n\n<span class=\"t-n\">formas</span> <span class=\"t-o\">=</span> <span class=\"t-p\">[</span><span class=\"t-n\">Cuadrado</span><span class=\"t-p\">(</span><span class=\"t-mi\">4</span><span class=\"t-p\">),</span> <span class=\"t-n\">Rectangulo</span><span class=\"t-p\">(</span><span class=\"t-mi\">4</span><span class=\"t-p\">,</span> <span class=\"t-mi\">8</span><span class=\"t-p\">),</span> <span class=\"t-n\">Forma</span><span class=\"t-p\">(),</span> <span class=\"t-n\">Cuadrado</span><span class=\"t-p\">(</span><span class=\"t-mi\">4</span><span class=\"t-p\">)]</span>\n<span class=\"t-n\">total</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">0</span>\n<span class=\"t-k\">for</span> <span class=\"t-n\">f</span> <span class=\"t-ow\">in</span> <span class=\"t-n\">formas</span><span class=\"t-p\">:</span>\n    <span class=\"t-n\">total</span> <span class=\"t-o\">+=</span> <span class=\"t-n\">f</span><span class=\"t-o\">.</span><span class=\"t-n\">area</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">total</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "64",
  "expl": "Cada objeto calcula su área a su manera: 4² + 4×8 + 0 (la Forma genérica) + 4² = 64.",
  "grupo": "v-polimorfismo-areas",
  "origen": "variante"
 },
 {
  "id": "v-polimorfismo-areas-4",
  "tema": 3,
  "nivel": 3,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Forma</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">area</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-mi\">0</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Cuadrado</span><span class=\"t-p\">(</span><span class=\"t-n\">Forma</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">lado</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">lado</span> <span class=\"t-o\">=</span> <span class=\"t-n\">lado</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">area</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">lado</span> <span class=\"t-o\">*</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">lado</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Rectangulo</span><span class=\"t-p\">(</span><span class=\"t-n\">Forma</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">base</span><span class=\"t-p\">,</span> <span class=\"t-n\">altura</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">base</span> <span class=\"t-o\">=</span> <span class=\"t-n\">base</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">altura</span> <span class=\"t-o\">=</span> <span class=\"t-n\">altura</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">area</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">base</span> <span class=\"t-o\">*</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">altura</span>\n\n<span class=\"t-n\">formas</span> <span class=\"t-o\">=</span> <span class=\"t-p\">[</span><span class=\"t-n\">Cuadrado</span><span class=\"t-p\">(</span><span class=\"t-mi\">8</span><span class=\"t-p\">),</span> <span class=\"t-n\">Rectangulo</span><span class=\"t-p\">(</span><span class=\"t-mi\">3</span><span class=\"t-p\">,</span> <span class=\"t-mi\">8</span><span class=\"t-p\">),</span> <span class=\"t-n\">Forma</span><span class=\"t-p\">(),</span> <span class=\"t-n\">Cuadrado</span><span class=\"t-p\">(</span><span class=\"t-mi\">8</span><span class=\"t-p\">)]</span>\n<span class=\"t-n\">total</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">0</span>\n<span class=\"t-k\">for</span> <span class=\"t-n\">f</span> <span class=\"t-ow\">in</span> <span class=\"t-n\">formas</span><span class=\"t-p\">:</span>\n    <span class=\"t-n\">total</span> <span class=\"t-o\">+=</span> <span class=\"t-n\">f</span><span class=\"t-o\">.</span><span class=\"t-n\">area</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">total</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "152",
  "expl": "Cada objeto calcula su área a su manera: 8² + 3×8 + 0 (la Forma genérica) + 8² = 152.",
  "grupo": "v-polimorfismo-areas",
  "origen": "variante"
 },
 {
  "id": "v-polimorfismo-areas-5",
  "tema": 3,
  "nivel": 3,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Forma</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">area</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-mi\">0</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Cuadrado</span><span class=\"t-p\">(</span><span class=\"t-n\">Forma</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">lado</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">lado</span> <span class=\"t-o\">=</span> <span class=\"t-n\">lado</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">area</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">lado</span> <span class=\"t-o\">*</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">lado</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Rectangulo</span><span class=\"t-p\">(</span><span class=\"t-n\">Forma</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">base</span><span class=\"t-p\">,</span> <span class=\"t-n\">altura</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">base</span> <span class=\"t-o\">=</span> <span class=\"t-n\">base</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">altura</span> <span class=\"t-o\">=</span> <span class=\"t-n\">altura</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">area</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">base</span> <span class=\"t-o\">*</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">altura</span>\n\n<span class=\"t-n\">formas</span> <span class=\"t-o\">=</span> <span class=\"t-p\">[</span><span class=\"t-n\">Cuadrado</span><span class=\"t-p\">(</span><span class=\"t-mi\">4</span><span class=\"t-p\">),</span> <span class=\"t-n\">Rectangulo</span><span class=\"t-p\">(</span><span class=\"t-mi\">4</span><span class=\"t-p\">,</span> <span class=\"t-mi\">6</span><span class=\"t-p\">),</span> <span class=\"t-n\">Forma</span><span class=\"t-p\">(),</span> <span class=\"t-n\">Cuadrado</span><span class=\"t-p\">(</span><span class=\"t-mi\">7</span><span class=\"t-p\">)]</span>\n<span class=\"t-n\">total</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">0</span>\n<span class=\"t-k\">for</span> <span class=\"t-n\">f</span> <span class=\"t-ow\">in</span> <span class=\"t-n\">formas</span><span class=\"t-p\">:</span>\n    <span class=\"t-n\">total</span> <span class=\"t-o\">+=</span> <span class=\"t-n\">f</span><span class=\"t-o\">.</span><span class=\"t-n\">area</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">total</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "89",
  "expl": "Cada objeto calcula su área a su manera: 4² + 4×6 + 0 (la Forma genérica) + 7² = 89.",
  "grupo": "v-polimorfismo-areas",
  "origen": "variante"
 },
 {
  "id": "v-polimorfismo-areas-6",
  "tema": 3,
  "nivel": 3,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Forma</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">area</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-mi\">0</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Cuadrado</span><span class=\"t-p\">(</span><span class=\"t-n\">Forma</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">lado</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">lado</span> <span class=\"t-o\">=</span> <span class=\"t-n\">lado</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">area</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">lado</span> <span class=\"t-o\">*</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">lado</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Rectangulo</span><span class=\"t-p\">(</span><span class=\"t-n\">Forma</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">base</span><span class=\"t-p\">,</span> <span class=\"t-n\">altura</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">base</span> <span class=\"t-o\">=</span> <span class=\"t-n\">base</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">altura</span> <span class=\"t-o\">=</span> <span class=\"t-n\">altura</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">area</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">base</span> <span class=\"t-o\">*</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">altura</span>\n\n<span class=\"t-n\">formas</span> <span class=\"t-o\">=</span> <span class=\"t-p\">[</span><span class=\"t-n\">Cuadrado</span><span class=\"t-p\">(</span><span class=\"t-mi\">9</span><span class=\"t-p\">),</span> <span class=\"t-n\">Rectangulo</span><span class=\"t-p\">(</span><span class=\"t-mi\">6</span><span class=\"t-p\">,</span> <span class=\"t-mi\">9</span><span class=\"t-p\">),</span> <span class=\"t-n\">Forma</span><span class=\"t-p\">(),</span> <span class=\"t-n\">Cuadrado</span><span class=\"t-p\">(</span><span class=\"t-mi\">8</span><span class=\"t-p\">)]</span>\n<span class=\"t-n\">total</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">0</span>\n<span class=\"t-k\">for</span> <span class=\"t-n\">f</span> <span class=\"t-ow\">in</span> <span class=\"t-n\">formas</span><span class=\"t-p\">:</span>\n    <span class=\"t-n\">total</span> <span class=\"t-o\">+=</span> <span class=\"t-n\">f</span><span class=\"t-o\">.</span><span class=\"t-n\">area</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">total</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "199",
  "expl": "Cada objeto calcula su área a su manera: 9² + 6×9 + 0 (la Forma genérica) + 8² = 199.",
  "grupo": "v-polimorfismo-areas",
  "origen": "variante"
 },
 {
  "id": "v-es-un-tiene-un-1",
  "tema": 4,
  "nivel": 1,
  "formato": "opcion",
  "texto": "<p>Para modelar la relación entre <code>Computadora</code> y <code>Teclado</code> en un programa, ¿qué conviene usar?</p>",
  "respuesta": "Composición",
  "expl": "Un Computadora <em>tiene</em> Teclado(s): relación &quot;tiene un&quot; → composición (un atributo que guarda objetos Teclado).",
  "grupo": "v-es-un-tiene-un",
  "origen": "variante",
  "opciones": [
   "Herencia",
   "Composición"
  ]
 },
 {
  "id": "v-es-un-tiene-un-2",
  "tema": 4,
  "nivel": 1,
  "formato": "opcion",
  "texto": "<p>Para modelar la relación entre <code>Perro</code> y <code>Mamífero</code> en un programa, ¿qué conviene usar?</p>",
  "respuesta": "Herencia",
  "expl": "Un Perro <em>es un</em> Mamífero: relación &quot;es un&quot; → herencia (<code>class Perro(Mamífero)</code>).",
  "grupo": "v-es-un-tiene-un",
  "origen": "variante",
  "opciones": [
   "Herencia",
   "Composición"
  ]
 },
 {
  "id": "v-es-un-tiene-un-3",
  "tema": 4,
  "nivel": 1,
  "formato": "opcion",
  "texto": "<p>Para modelar la relación entre <code>Biblioteca</code> y <code>Libro</code> en un programa, ¿qué conviene usar?</p>",
  "respuesta": "Composición",
  "expl": "Un Biblioteca <em>tiene</em> Libro(s): relación &quot;tiene un&quot; → composición (un atributo que guarda objetos Libro).",
  "grupo": "v-es-un-tiene-un",
  "origen": "variante",
  "opciones": [
   "Herencia",
   "Composición"
  ]
 },
 {
  "id": "v-es-un-tiene-un-4",
  "tema": 4,
  "nivel": 1,
  "formato": "opcion",
  "texto": "<p>Para modelar la relación entre <code>Auto</code> y <code>Motor</code> en un programa, ¿qué conviene usar?</p>",
  "respuesta": "Composición",
  "expl": "Un Auto <em>tiene</em> Motor(s): relación &quot;tiene un&quot; → composición (un atributo que guarda objetos Motor).",
  "grupo": "v-es-un-tiene-un",
  "origen": "variante",
  "opciones": [
   "Herencia",
   "Composición"
  ]
 },
 {
  "id": "v-es-un-tiene-un-5",
  "tema": 4,
  "nivel": 1,
  "formato": "opcion",
  "texto": "<p>Para modelar la relación entre <code>Alumno</code> y <code>Persona</code> en un programa, ¿qué conviene usar?</p>",
  "respuesta": "Herencia",
  "expl": "Un Alumno <em>es un</em> Persona: relación &quot;es un&quot; → herencia (<code>class Alumno(Persona)</code>).",
  "grupo": "v-es-un-tiene-un",
  "origen": "variante",
  "opciones": [
   "Herencia",
   "Composición"
  ]
 },
 {
  "id": "v-es-un-tiene-un-6",
  "tema": 4,
  "nivel": 1,
  "formato": "opcion",
  "texto": "<p>Para modelar la relación entre <code>Casa</code> y <code>Puerta</code> en un programa, ¿qué conviene usar?</p>",
  "respuesta": "Composición",
  "expl": "Un Casa <em>tiene</em> Puerta(s): relación &quot;tiene un&quot; → composición (un atributo que guarda objetos Puerta).",
  "grupo": "v-es-un-tiene-un",
  "origen": "variante",
  "opciones": [
   "Herencia",
   "Composición"
  ]
 },
 {
  "id": "v-composicion-motor-1",
  "tema": 4,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Motor</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">potencia</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">potencia</span> <span class=\"t-o\">=</span> <span class=\"t-n\">potencia</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span> <span class=\"t-o\">=</span> <span class=\"t-kc\">False</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">encender</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span> <span class=\"t-o\">=</span> <span class=\"t-kc\">True</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Auto</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">marca</span><span class=\"t-p\">,</span> <span class=\"t-n\">potencia</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">marca</span> <span class=\"t-o\">=</span> <span class=\"t-n\">marca</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Motor</span><span class=\"t-p\">(</span><span class=\"t-n\">potencia</span><span class=\"t-p\">)</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">arrancar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">encender</span><span class=\"t-p\">()</span>\n\n<span class=\"t-n\">a</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Auto</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Rayo\"</span><span class=\"t-p\">,</span> <span class=\"t-mi\">75</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">arrancar</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">potencia</span> <span class=\"t-o\">*</span> <span class=\"t-mi\">2</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "False\nTrue\n150",
  "expl": "El auto <em>tiene</em> un motor (composición). Antes de <code>arrancar()</code> el motor está apagado (<code>False</code>); después, encendido (<code>True</code>). Por último 75 × 2 = 150.",
  "grupo": "v-composicion-motor",
  "origen": "variante"
 },
 {
  "id": "v-composicion-motor-2",
  "tema": 4,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Motor</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">potencia</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">potencia</span> <span class=\"t-o\">=</span> <span class=\"t-n\">potencia</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span> <span class=\"t-o\">=</span> <span class=\"t-kc\">False</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">encender</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span> <span class=\"t-o\">=</span> <span class=\"t-kc\">True</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Auto</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">marca</span><span class=\"t-p\">,</span> <span class=\"t-n\">potencia</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">marca</span> <span class=\"t-o\">=</span> <span class=\"t-n\">marca</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Motor</span><span class=\"t-p\">(</span><span class=\"t-n\">potencia</span><span class=\"t-p\">)</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">arrancar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">encender</span><span class=\"t-p\">()</span>\n\n<span class=\"t-n\">a</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Auto</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Andes\"</span><span class=\"t-p\">,</span> <span class=\"t-mi\">110</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">arrancar</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">potencia</span> <span class=\"t-o\">*</span> <span class=\"t-mi\">3</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "False\nTrue\n330",
  "expl": "El auto <em>tiene</em> un motor (composición). Antes de <code>arrancar()</code> el motor está apagado (<code>False</code>); después, encendido (<code>True</code>). Por último 110 × 3 = 330.",
  "grupo": "v-composicion-motor",
  "origen": "variante"
 },
 {
  "id": "v-composicion-motor-3",
  "tema": 4,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Motor</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">potencia</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">potencia</span> <span class=\"t-o\">=</span> <span class=\"t-n\">potencia</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span> <span class=\"t-o\">=</span> <span class=\"t-kc\">False</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">encender</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span> <span class=\"t-o\">=</span> <span class=\"t-kc\">True</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Auto</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">marca</span><span class=\"t-p\">,</span> <span class=\"t-n\">potencia</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">marca</span> <span class=\"t-o\">=</span> <span class=\"t-n\">marca</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Motor</span><span class=\"t-p\">(</span><span class=\"t-n\">potencia</span><span class=\"t-p\">)</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">arrancar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">encender</span><span class=\"t-p\">()</span>\n\n<span class=\"t-n\">a</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Auto</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Turbo\"</span><span class=\"t-p\">,</span> <span class=\"t-mi\">150</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">arrancar</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">potencia</span> <span class=\"t-o\">*</span> <span class=\"t-mi\">2</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "False\nTrue\n300",
  "expl": "El auto <em>tiene</em> un motor (composición). Antes de <code>arrancar()</code> el motor está apagado (<code>False</code>); después, encendido (<code>True</code>). Por último 150 × 2 = 300.",
  "grupo": "v-composicion-motor",
  "origen": "variante"
 },
 {
  "id": "v-composicion-motor-4",
  "tema": 4,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Motor</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">potencia</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">potencia</span> <span class=\"t-o\">=</span> <span class=\"t-n\">potencia</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span> <span class=\"t-o\">=</span> <span class=\"t-kc\">False</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">encender</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span> <span class=\"t-o\">=</span> <span class=\"t-kc\">True</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Auto</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">marca</span><span class=\"t-p\">,</span> <span class=\"t-n\">potencia</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">marca</span> <span class=\"t-o\">=</span> <span class=\"t-n\">marca</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Motor</span><span class=\"t-p\">(</span><span class=\"t-n\">potencia</span><span class=\"t-p\">)</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">arrancar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">encender</span><span class=\"t-p\">()</span>\n\n<span class=\"t-n\">a</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Auto</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Turbo\"</span><span class=\"t-p\">,</span> <span class=\"t-mi\">90</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">arrancar</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">potencia</span> <span class=\"t-o\">*</span> <span class=\"t-mi\">3</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "False\nTrue\n270",
  "expl": "El auto <em>tiene</em> un motor (composición). Antes de <code>arrancar()</code> el motor está apagado (<code>False</code>); después, encendido (<code>True</code>). Por último 90 × 3 = 270.",
  "grupo": "v-composicion-motor",
  "origen": "variante"
 },
 {
  "id": "v-composicion-motor-5",
  "tema": 4,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Motor</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">potencia</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">potencia</span> <span class=\"t-o\">=</span> <span class=\"t-n\">potencia</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span> <span class=\"t-o\">=</span> <span class=\"t-kc\">False</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">encender</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span> <span class=\"t-o\">=</span> <span class=\"t-kc\">True</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Auto</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">marca</span><span class=\"t-p\">,</span> <span class=\"t-n\">potencia</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">marca</span> <span class=\"t-o\">=</span> <span class=\"t-n\">marca</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Motor</span><span class=\"t-p\">(</span><span class=\"t-n\">potencia</span><span class=\"t-p\">)</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">arrancar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">encender</span><span class=\"t-p\">()</span>\n\n<span class=\"t-n\">a</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Auto</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Andes\"</span><span class=\"t-p\">,</span> <span class=\"t-mi\">150</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">arrancar</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">potencia</span> <span class=\"t-o\">*</span> <span class=\"t-mi\">4</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "False\nTrue\n600",
  "expl": "El auto <em>tiene</em> un motor (composición). Antes de <code>arrancar()</code> el motor está apagado (<code>False</code>); después, encendido (<code>True</code>). Por último 150 × 4 = 600.",
  "grupo": "v-composicion-motor",
  "origen": "variante"
 },
 {
  "id": "v-composicion-motor-6",
  "tema": 4,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Motor</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">potencia</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">potencia</span> <span class=\"t-o\">=</span> <span class=\"t-n\">potencia</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span> <span class=\"t-o\">=</span> <span class=\"t-kc\">False</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">encender</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span> <span class=\"t-o\">=</span> <span class=\"t-kc\">True</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Auto</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">marca</span><span class=\"t-p\">,</span> <span class=\"t-n\">potencia</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">marca</span> <span class=\"t-o\">=</span> <span class=\"t-n\">marca</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Motor</span><span class=\"t-p\">(</span><span class=\"t-n\">potencia</span><span class=\"t-p\">)</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">arrancar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">encender</span><span class=\"t-p\">()</span>\n\n<span class=\"t-n\">a</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Auto</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Turbo\"</span><span class=\"t-p\">,</span> <span class=\"t-mi\">150</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">arrancar</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">encendido</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">a</span><span class=\"t-o\">.</span><span class=\"t-n\">motor</span><span class=\"t-o\">.</span><span class=\"t-n\">potencia</span> <span class=\"t-o\">*</span> <span class=\"t-mi\">4</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "False\nTrue\n600",
  "expl": "El auto <em>tiene</em> un motor (composición). Antes de <code>arrancar()</code> el motor está apagado (<code>False</code>); después, encendido (<code>True</code>). Por último 150 × 4 = 600.",
  "grupo": "v-composicion-motor",
  "origen": "variante"
 },
 {
  "id": "v-abstracta-incompleta-1",
  "tema": 4,
  "nivel": 3,
  "formato": "texto",
  "texto": "<p>Este programa termina con un error. ¿Cuál es el <strong>tipo de error</strong>?</p><pre class=\"codigo\"><code><span class=\"t-kn\">from</span><span class=\"t-w\"> </span><span class=\"t-nn\">abc</span><span class=\"t-w\"> </span><span class=\"t-kn\">import</span> <span class=\"t-n\">ABC</span><span class=\"t-p\">,</span> <span class=\"t-n\">abstractmethod</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Instrumento</span><span class=\"t-p\">(</span><span class=\"t-n\">ABC</span><span class=\"t-p\">):</span>\n    <span class=\"t-nd\">@abstractmethod</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">tocar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">pass</span>\n\n    <span class=\"t-nd\">@abstractmethod</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">descripcion</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">pass</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Especial</span><span class=\"t-p\">(</span><span class=\"t-n\">Instrumento</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">tocar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"listo\"</span><span class=\"t-p\">)</span>\n\n<span class=\"t-n\">obj</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Especial</span><span class=\"t-p\">()</span>\n<span class=\"t-n\">obj</span><span class=\"t-o\">.</span><span class=\"t-n\">tocar</span><span class=\"t-p\">()</span></code></pre>",
  "respuesta": "TypeError",
  "expl": "<code>Especial</code> implementó <code>tocar</code> pero le falta <code>descripcion</code>, que sigue siendo abstracto. Mientras falte alguno, no se puede crear el objeto: <code>TypeError</code>.",
  "grupo": "v-abstracta-incompleta",
  "origen": "variante",
  "acepta": [
   "TypeError"
  ],
  "ayuda": "Nombre del error"
 },
 {
  "id": "v-abstracta-incompleta-2",
  "tema": 4,
  "nivel": 3,
  "formato": "texto",
  "texto": "<p>Este programa termina con un error. ¿Cuál es el <strong>tipo de error</strong>?</p><pre class=\"codigo\"><code><span class=\"t-kn\">from</span><span class=\"t-w\"> </span><span class=\"t-nn\">abc</span><span class=\"t-w\"> </span><span class=\"t-kn\">import</span> <span class=\"t-n\">ABC</span><span class=\"t-p\">,</span> <span class=\"t-n\">abstractmethod</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Figura</span><span class=\"t-p\">(</span><span class=\"t-n\">ABC</span><span class=\"t-p\">):</span>\n    <span class=\"t-nd\">@abstractmethod</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">usar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">pass</span>\n\n    <span class=\"t-nd\">@abstractmethod</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">nombre_corto</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">pass</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Concreta</span><span class=\"t-p\">(</span><span class=\"t-n\">Figura</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">usar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"listo\"</span><span class=\"t-p\">)</span>\n\n<span class=\"t-n\">obj</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Concreta</span><span class=\"t-p\">()</span>\n<span class=\"t-n\">obj</span><span class=\"t-o\">.</span><span class=\"t-n\">usar</span><span class=\"t-p\">()</span></code></pre>",
  "respuesta": "TypeError",
  "expl": "<code>Concreta</code> implementó <code>usar</code> pero le falta <code>nombre_corto</code>, que sigue siendo abstracto. Mientras falte alguno, no se puede crear el objeto: <code>TypeError</code>.",
  "grupo": "v-abstracta-incompleta",
  "origen": "variante",
  "acepta": [
   "TypeError"
  ],
  "ayuda": "Nombre del error"
 },
 {
  "id": "v-abstracta-incompleta-3",
  "tema": 4,
  "nivel": 3,
  "formato": "texto",
  "texto": "<p>Este programa termina con un error. ¿Cuál es el <strong>tipo de error</strong>?</p><pre class=\"codigo\"><code><span class=\"t-kn\">from</span><span class=\"t-w\"> </span><span class=\"t-nn\">abc</span><span class=\"t-w\"> </span><span class=\"t-kn\">import</span> <span class=\"t-n\">ABC</span><span class=\"t-p\">,</span> <span class=\"t-n\">abstractmethod</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Vehiculo</span><span class=\"t-p\">(</span><span class=\"t-n\">ABC</span><span class=\"t-p\">):</span>\n    <span class=\"t-nd\">@abstractmethod</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">dibujar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">pass</span>\n\n    <span class=\"t-nd\">@abstractmethod</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">costo</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">pass</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Especial</span><span class=\"t-p\">(</span><span class=\"t-n\">Vehiculo</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">dibujar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"listo\"</span><span class=\"t-p\">)</span>\n\n<span class=\"t-n\">obj</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Especial</span><span class=\"t-p\">()</span>\n<span class=\"t-n\">obj</span><span class=\"t-o\">.</span><span class=\"t-n\">dibujar</span><span class=\"t-p\">()</span></code></pre>",
  "respuesta": "TypeError",
  "expl": "<code>Especial</code> implementó <code>dibujar</code> pero le falta <code>costo</code>, que sigue siendo abstracto. Mientras falte alguno, no se puede crear el objeto: <code>TypeError</code>.",
  "grupo": "v-abstracta-incompleta",
  "origen": "variante",
  "acepta": [
   "TypeError"
  ],
  "ayuda": "Nombre del error"
 },
 {
  "id": "v-abstracta-incompleta-4",
  "tema": 4,
  "nivel": 3,
  "formato": "texto",
  "texto": "<p>Este programa termina con un error. ¿Cuál es el <strong>tipo de error</strong>?</p><pre class=\"codigo\"><code><span class=\"t-kn\">from</span><span class=\"t-w\"> </span><span class=\"t-nn\">abc</span><span class=\"t-w\"> </span><span class=\"t-kn\">import</span> <span class=\"t-n\">ABC</span><span class=\"t-p\">,</span> <span class=\"t-n\">abstractmethod</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Habilidad</span><span class=\"t-p\">(</span><span class=\"t-n\">ABC</span><span class=\"t-p\">):</span>\n    <span class=\"t-nd\">@abstractmethod</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">tocar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">pass</span>\n\n    <span class=\"t-nd\">@abstractmethod</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">descripcion</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">pass</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Concreta</span><span class=\"t-p\">(</span><span class=\"t-n\">Habilidad</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">tocar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"listo\"</span><span class=\"t-p\">)</span>\n\n<span class=\"t-n\">obj</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Concreta</span><span class=\"t-p\">()</span>\n<span class=\"t-n\">obj</span><span class=\"t-o\">.</span><span class=\"t-n\">tocar</span><span class=\"t-p\">()</span></code></pre>",
  "respuesta": "TypeError",
  "expl": "<code>Concreta</code> implementó <code>tocar</code> pero le falta <code>descripcion</code>, que sigue siendo abstracto. Mientras falte alguno, no se puede crear el objeto: <code>TypeError</code>.",
  "grupo": "v-abstracta-incompleta",
  "origen": "variante",
  "acepta": [
   "TypeError"
  ],
  "ayuda": "Nombre del error"
 },
 {
  "id": "v-abstracta-incompleta-5",
  "tema": 4,
  "nivel": 3,
  "formato": "texto",
  "texto": "<p>Este programa termina con un error. ¿Cuál es el <strong>tipo de error</strong>?</p><pre class=\"codigo\"><code><span class=\"t-kn\">from</span><span class=\"t-w\"> </span><span class=\"t-nn\">abc</span><span class=\"t-w\"> </span><span class=\"t-kn\">import</span> <span class=\"t-n\">ABC</span><span class=\"t-p\">,</span> <span class=\"t-n\">abstractmethod</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Habilidad</span><span class=\"t-p\">(</span><span class=\"t-n\">ABC</span><span class=\"t-p\">):</span>\n    <span class=\"t-nd\">@abstractmethod</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">tocar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">pass</span>\n\n    <span class=\"t-nd\">@abstractmethod</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">nombre_corto</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">pass</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Especial</span><span class=\"t-p\">(</span><span class=\"t-n\">Habilidad</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">tocar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"listo\"</span><span class=\"t-p\">)</span>\n\n<span class=\"t-n\">obj</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Especial</span><span class=\"t-p\">()</span>\n<span class=\"t-n\">obj</span><span class=\"t-o\">.</span><span class=\"t-n\">tocar</span><span class=\"t-p\">()</span></code></pre>",
  "respuesta": "TypeError",
  "expl": "<code>Especial</code> implementó <code>tocar</code> pero le falta <code>nombre_corto</code>, que sigue siendo abstracto. Mientras falte alguno, no se puede crear el objeto: <code>TypeError</code>.",
  "grupo": "v-abstracta-incompleta",
  "origen": "variante",
  "acepta": [
   "TypeError"
  ],
  "ayuda": "Nombre del error"
 },
 {
  "id": "v-abstracta-incompleta-6",
  "tema": 4,
  "nivel": 3,
  "formato": "texto",
  "texto": "<p>Este programa termina con un error. ¿Cuál es el <strong>tipo de error</strong>?</p><pre class=\"codigo\"><code><span class=\"t-kn\">from</span><span class=\"t-w\"> </span><span class=\"t-nn\">abc</span><span class=\"t-w\"> </span><span class=\"t-kn\">import</span> <span class=\"t-n\">ABC</span><span class=\"t-p\">,</span> <span class=\"t-n\">abstractmethod</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Habilidad</span><span class=\"t-p\">(</span><span class=\"t-n\">ABC</span><span class=\"t-p\">):</span>\n    <span class=\"t-nd\">@abstractmethod</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">tocar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">pass</span>\n\n    <span class=\"t-nd\">@abstractmethod</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">nombre_corto</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">pass</span>\n\n<span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Concreta</span><span class=\"t-p\">(</span><span class=\"t-n\">Habilidad</span><span class=\"t-p\">):</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-nf\">tocar</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"listo\"</span><span class=\"t-p\">)</span>\n\n<span class=\"t-n\">obj</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Concreta</span><span class=\"t-p\">()</span>\n<span class=\"t-n\">obj</span><span class=\"t-o\">.</span><span class=\"t-n\">tocar</span><span class=\"t-p\">()</span></code></pre>",
  "respuesta": "TypeError",
  "expl": "<code>Concreta</code> implementó <code>tocar</code> pero le falta <code>nombre_corto</code>, que sigue siendo abstracto. Mientras falte alguno, no se puede crear el objeto: <code>TypeError</code>.",
  "grupo": "v-abstracta-incompleta",
  "origen": "variante",
  "acepta": [
   "TypeError"
  ],
  "ayuda": "Nombre del error"
 },
 {
  "id": "v-str-personalizado-1",
  "tema": 5,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Celular</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">marca</span><span class=\"t-p\">,</span> <span class=\"t-n\">bateria</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">marca</span> <span class=\"t-o\">=</span> <span class=\"t-n\">marca</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">bateria</span> <span class=\"t-o\">=</span> <span class=\"t-n\">bateria</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__str__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-sa\">f</span><span class=\"t-s2\">\"Celular: </span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">marca</span><span class=\"t-si\">}</span><span class=\"t-s2\"> (</span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">bateria</span><span class=\"t-si\">}</span><span class=\"t-s2\">)\"</span>\n\n<span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Celular</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Orbe\"</span><span class=\"t-p\">,</span> <span class=\"t-mi\">18</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">x</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "Celular: Orbe (18)",
  "expl": "<code>print(x)</code> usa <code>__str__</code>, que arma el texto con los valores Orbe y 18.",
  "grupo": "v-str-personalizado",
  "origen": "variante"
 },
 {
  "id": "v-str-personalizado-2",
  "tema": 5,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Perro</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">nombre</span><span class=\"t-p\">,</span> <span class=\"t-n\">edad</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">nombre</span> <span class=\"t-o\">=</span> <span class=\"t-n\">nombre</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">edad</span> <span class=\"t-o\">=</span> <span class=\"t-n\">edad</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__str__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-sa\">f</span><span class=\"t-s2\">\"Perro: </span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">nombre</span><span class=\"t-si\">}</span><span class=\"t-s2\"> (</span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">edad</span><span class=\"t-si\">}</span><span class=\"t-s2\">)\"</span>\n\n<span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Perro</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Mora\"</span><span class=\"t-p\">,</span> <span class=\"t-mi\">5</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">x</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "Perro: Mora (5)",
  "expl": "<code>print(x)</code> usa <code>__str__</code>, que arma el texto con los valores Mora y 5.",
  "grupo": "v-str-personalizado",
  "origen": "variante"
 },
 {
  "id": "v-str-personalizado-3",
  "tema": 5,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Alumno</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">nombre</span><span class=\"t-p\">,</span> <span class=\"t-n\">nota</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">nombre</span> <span class=\"t-o\">=</span> <span class=\"t-n\">nombre</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">nota</span> <span class=\"t-o\">=</span> <span class=\"t-n\">nota</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__str__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-sa\">f</span><span class=\"t-s2\">\"Alumno: </span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">nombre</span><span class=\"t-si\">}</span><span class=\"t-s2\"> (</span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">nota</span><span class=\"t-si\">}</span><span class=\"t-s2\">)\"</span>\n\n<span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Alumno</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Ana\"</span><span class=\"t-p\">,</span> <span class=\"t-mi\">1</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">x</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "Alumno: Ana (1)",
  "expl": "<code>print(x)</code> usa <code>__str__</code>, que arma el texto con los valores Ana y 1.",
  "grupo": "v-str-personalizado",
  "origen": "variante"
 },
 {
  "id": "v-str-personalizado-4",
  "tema": 5,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Perro</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">nombre</span><span class=\"t-p\">,</span> <span class=\"t-n\">edad</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">nombre</span> <span class=\"t-o\">=</span> <span class=\"t-n\">nombre</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">edad</span> <span class=\"t-o\">=</span> <span class=\"t-n\">edad</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__str__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-sa\">f</span><span class=\"t-s2\">\"Perro: </span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">nombre</span><span class=\"t-si\">}</span><span class=\"t-s2\"> (</span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">edad</span><span class=\"t-si\">}</span><span class=\"t-s2\">)\"</span>\n\n<span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Perro</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Luna\"</span><span class=\"t-p\">,</span> <span class=\"t-mi\">1</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">x</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "Perro: Luna (1)",
  "expl": "<code>print(x)</code> usa <code>__str__</code>, que arma el texto con los valores Luna y 1.",
  "grupo": "v-str-personalizado",
  "origen": "variante"
 },
 {
  "id": "v-str-personalizado-5",
  "tema": 5,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Celular</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">marca</span><span class=\"t-p\">,</span> <span class=\"t-n\">bateria</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">marca</span> <span class=\"t-o\">=</span> <span class=\"t-n\">marca</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">bateria</span> <span class=\"t-o\">=</span> <span class=\"t-n\">bateria</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__str__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-sa\">f</span><span class=\"t-s2\">\"Celular: </span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">marca</span><span class=\"t-si\">}</span><span class=\"t-s2\"> (</span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">bateria</span><span class=\"t-si\">}</span><span class=\"t-s2\">)\"</span>\n\n<span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Celular</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Zeta\"</span><span class=\"t-p\">,</span> <span class=\"t-mi\">22</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">x</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "Celular: Zeta (22)",
  "expl": "<code>print(x)</code> usa <code>__str__</code>, que arma el texto con los valores Zeta y 22.",
  "grupo": "v-str-personalizado",
  "origen": "variante"
 },
 {
  "id": "v-str-personalizado-6",
  "tema": 5,
  "nivel": 1,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Jugador</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">nick</span><span class=\"t-p\">,</span> <span class=\"t-n\">puntos</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">nick</span> <span class=\"t-o\">=</span> <span class=\"t-n\">nick</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span> <span class=\"t-o\">=</span> <span class=\"t-n\">puntos</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__str__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-sa\">f</span><span class=\"t-s2\">\"Jugador: </span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">nick</span><span class=\"t-si\">}</span><span class=\"t-s2\"> (</span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">puntos</span><span class=\"t-si\">}</span><span class=\"t-s2\">)\"</span>\n\n<span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Jugador</span><span class=\"t-p\">(</span><span class=\"t-s2\">\"Lobo\"</span><span class=\"t-p\">,</span> <span class=\"t-mi\">161</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">x</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "Jugador: Lobo (161)",
  "expl": "<code>print(x)</code> usa <code>__str__</code>, que arma el texto con los valores Lobo y 161.",
  "grupo": "v-str-personalizado",
  "origen": "variante"
 },
 {
  "id": "v-atributo-de-clase-1",
  "tema": 5,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Mascota</span><span class=\"t-p\">:</span>\n    <span class=\"t-n\">total</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">3</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-n\">Mascota</span><span class=\"t-o\">.</span><span class=\"t-n\">total</span> <span class=\"t-o\">+=</span> <span class=\"t-mi\">1</span>\n\n<span class=\"t-k\">for</span> <span class=\"t-n\">_</span> <span class=\"t-ow\">in</span> <span class=\"t-nb\">range</span><span class=\"t-p\">(</span><span class=\"t-mi\">2</span><span class=\"t-p\">):</span>\n    <span class=\"t-n\">Mascota</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">Mascota</span><span class=\"t-o\">.</span><span class=\"t-n\">total</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "5",
  "expl": "<code>total</code> es un atributo de <em>clase</em>: lo comparten todos los objetos. Empieza en 3 y cada objeto creado le suma 1 (2 veces): 5.",
  "grupo": "v-atributo-de-clase",
  "origen": "variante"
 },
 {
  "id": "v-atributo-de-clase-2",
  "tema": 5,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Jugador</span><span class=\"t-p\">:</span>\n    <span class=\"t-n\">total</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">3</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-n\">Jugador</span><span class=\"t-o\">.</span><span class=\"t-n\">total</span> <span class=\"t-o\">+=</span> <span class=\"t-mi\">1</span>\n\n<span class=\"t-k\">for</span> <span class=\"t-n\">_</span> <span class=\"t-ow\">in</span> <span class=\"t-nb\">range</span><span class=\"t-p\">(</span><span class=\"t-mi\">3</span><span class=\"t-p\">):</span>\n    <span class=\"t-n\">Jugador</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">Jugador</span><span class=\"t-o\">.</span><span class=\"t-n\">total</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "6",
  "expl": "<code>total</code> es un atributo de <em>clase</em>: lo comparten todos los objetos. Empieza en 3 y cada objeto creado le suma 1 (3 veces): 6.",
  "grupo": "v-atributo-de-clase",
  "origen": "variante"
 },
 {
  "id": "v-atributo-de-clase-3",
  "tema": 5,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Mascota</span><span class=\"t-p\">:</span>\n    <span class=\"t-n\">total</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">2</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-n\">Mascota</span><span class=\"t-o\">.</span><span class=\"t-n\">total</span> <span class=\"t-o\">+=</span> <span class=\"t-mi\">1</span>\n\n<span class=\"t-k\">for</span> <span class=\"t-n\">_</span> <span class=\"t-ow\">in</span> <span class=\"t-nb\">range</span><span class=\"t-p\">(</span><span class=\"t-mi\">2</span><span class=\"t-p\">):</span>\n    <span class=\"t-n\">Mascota</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">Mascota</span><span class=\"t-o\">.</span><span class=\"t-n\">total</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "4",
  "expl": "<code>total</code> es un atributo de <em>clase</em>: lo comparten todos los objetos. Empieza en 2 y cada objeto creado le suma 1 (2 veces): 4.",
  "grupo": "v-atributo-de-clase",
  "origen": "variante"
 },
 {
  "id": "v-atributo-de-clase-4",
  "tema": 5,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Jugador</span><span class=\"t-p\">:</span>\n    <span class=\"t-n\">total</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">2</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-n\">Jugador</span><span class=\"t-o\">.</span><span class=\"t-n\">total</span> <span class=\"t-o\">+=</span> <span class=\"t-mi\">1</span>\n\n<span class=\"t-k\">for</span> <span class=\"t-n\">_</span> <span class=\"t-ow\">in</span> <span class=\"t-nb\">range</span><span class=\"t-p\">(</span><span class=\"t-mi\">5</span><span class=\"t-p\">):</span>\n    <span class=\"t-n\">Jugador</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">Jugador</span><span class=\"t-o\">.</span><span class=\"t-n\">total</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "7",
  "expl": "<code>total</code> es un atributo de <em>clase</em>: lo comparten todos los objetos. Empieza en 2 y cada objeto creado le suma 1 (5 veces): 7.",
  "grupo": "v-atributo-de-clase",
  "origen": "variante"
 },
 {
  "id": "v-atributo-de-clase-5",
  "tema": 5,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Jugador</span><span class=\"t-p\">:</span>\n    <span class=\"t-n\">total</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">3</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-n\">Jugador</span><span class=\"t-o\">.</span><span class=\"t-n\">total</span> <span class=\"t-o\">+=</span> <span class=\"t-mi\">1</span>\n\n<span class=\"t-k\">for</span> <span class=\"t-n\">_</span> <span class=\"t-ow\">in</span> <span class=\"t-nb\">range</span><span class=\"t-p\">(</span><span class=\"t-mi\">2</span><span class=\"t-p\">):</span>\n    <span class=\"t-n\">Jugador</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">Jugador</span><span class=\"t-o\">.</span><span class=\"t-n\">total</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "5",
  "expl": "<code>total</code> es un atributo de <em>clase</em>: lo comparten todos los objetos. Empieza en 3 y cada objeto creado le suma 1 (2 veces): 5.",
  "grupo": "v-atributo-de-clase",
  "origen": "variante"
 },
 {
  "id": "v-atributo-de-clase-6",
  "tema": 5,
  "nivel": 2,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Alumno</span><span class=\"t-p\">:</span>\n    <span class=\"t-n\">total</span> <span class=\"t-o\">=</span> <span class=\"t-mi\">2</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-n\">Alumno</span><span class=\"t-o\">.</span><span class=\"t-n\">total</span> <span class=\"t-o\">+=</span> <span class=\"t-mi\">1</span>\n\n<span class=\"t-k\">for</span> <span class=\"t-n\">_</span> <span class=\"t-ow\">in</span> <span class=\"t-nb\">range</span><span class=\"t-p\">(</span><span class=\"t-mi\">4</span><span class=\"t-p\">):</span>\n    <span class=\"t-n\">Alumno</span><span class=\"t-p\">()</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">Alumno</span><span class=\"t-o\">.</span><span class=\"t-n\">total</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "6",
  "expl": "<code>total</code> es un atributo de <em>clase</em>: lo comparten todos los objetos. Empieza en 2 y cada objeto creado le suma 1 (4 veces): 6.",
  "grupo": "v-atributo-de-clase",
  "origen": "variante"
 },
 {
  "id": "v-suma-de-objetos-1",
  "tema": 5,
  "nivel": 3,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Vector</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">x</span><span class=\"t-p\">,</span> <span class=\"t-n\">y</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">x</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span> <span class=\"t-o\">=</span> <span class=\"t-n\">y</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__add__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">otro</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-n\">Vector</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span> <span class=\"t-o\">+</span> <span class=\"t-n\">otro</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span><span class=\"t-p\">,</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span> <span class=\"t-o\">+</span> <span class=\"t-n\">otro</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span><span class=\"t-p\">)</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__str__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-sa\">f</span><span class=\"t-s2\">\"(</span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span><span class=\"t-si\">}</span><span class=\"t-s2\">, </span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span><span class=\"t-si\">}</span><span class=\"t-s2\">)\"</span>\n\n<span class=\"t-n\">a</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Vector</span><span class=\"t-p\">(</span><span class=\"t-mi\">5</span><span class=\"t-p\">,</span> <span class=\"t-mi\">2</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">b</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Vector</span><span class=\"t-p\">(</span><span class=\"t-mi\">5</span><span class=\"t-p\">,</span> <span class=\"t-mi\">7</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span> <span class=\"t-o\">=</span> <span class=\"t-n\">a</span> <span class=\"t-o\">+</span> <span class=\"t-n\">b</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span> <span class=\"t-o\">+</span> <span class=\"t-n\">a</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "(10, 9)\n(15, 11)",
  "expl": "<code>a + b</code> llama a <code>__add__</code> y crea un Vector nuevo: (5+5, 2+7). Después se le suma <code>a</code> otra vez.",
  "grupo": "v-suma-de-objetos",
  "origen": "variante"
 },
 {
  "id": "v-suma-de-objetos-2",
  "tema": 5,
  "nivel": 3,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Vector</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">x</span><span class=\"t-p\">,</span> <span class=\"t-n\">y</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">x</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span> <span class=\"t-o\">=</span> <span class=\"t-n\">y</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__add__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">otro</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-n\">Vector</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span> <span class=\"t-o\">+</span> <span class=\"t-n\">otro</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span><span class=\"t-p\">,</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span> <span class=\"t-o\">+</span> <span class=\"t-n\">otro</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span><span class=\"t-p\">)</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__str__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-sa\">f</span><span class=\"t-s2\">\"(</span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span><span class=\"t-si\">}</span><span class=\"t-s2\">, </span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span><span class=\"t-si\">}</span><span class=\"t-s2\">)\"</span>\n\n<span class=\"t-n\">a</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Vector</span><span class=\"t-p\">(</span><span class=\"t-mi\">1</span><span class=\"t-p\">,</span> <span class=\"t-mi\">9</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">b</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Vector</span><span class=\"t-p\">(</span><span class=\"t-mi\">6</span><span class=\"t-p\">,</span> <span class=\"t-mi\">4</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span> <span class=\"t-o\">=</span> <span class=\"t-n\">a</span> <span class=\"t-o\">+</span> <span class=\"t-n\">b</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span> <span class=\"t-o\">+</span> <span class=\"t-n\">a</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "(7, 13)\n(8, 22)",
  "expl": "<code>a + b</code> llama a <code>__add__</code> y crea un Vector nuevo: (1+6, 9+4). Después se le suma <code>a</code> otra vez.",
  "grupo": "v-suma-de-objetos",
  "origen": "variante"
 },
 {
  "id": "v-suma-de-objetos-3",
  "tema": 5,
  "nivel": 3,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Vector</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">x</span><span class=\"t-p\">,</span> <span class=\"t-n\">y</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">x</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span> <span class=\"t-o\">=</span> <span class=\"t-n\">y</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__add__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">otro</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-n\">Vector</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span> <span class=\"t-o\">+</span> <span class=\"t-n\">otro</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span><span class=\"t-p\">,</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span> <span class=\"t-o\">+</span> <span class=\"t-n\">otro</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span><span class=\"t-p\">)</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__str__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-sa\">f</span><span class=\"t-s2\">\"(</span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span><span class=\"t-si\">}</span><span class=\"t-s2\">, </span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span><span class=\"t-si\">}</span><span class=\"t-s2\">)\"</span>\n\n<span class=\"t-n\">a</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Vector</span><span class=\"t-p\">(</span><span class=\"t-mi\">1</span><span class=\"t-p\">,</span> <span class=\"t-mi\">2</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">b</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Vector</span><span class=\"t-p\">(</span><span class=\"t-mi\">3</span><span class=\"t-p\">,</span> <span class=\"t-mi\">2</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span> <span class=\"t-o\">=</span> <span class=\"t-n\">a</span> <span class=\"t-o\">+</span> <span class=\"t-n\">b</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span> <span class=\"t-o\">+</span> <span class=\"t-n\">a</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "(4, 4)\n(5, 6)",
  "expl": "<code>a + b</code> llama a <code>__add__</code> y crea un Vector nuevo: (1+3, 2+2). Después se le suma <code>a</code> otra vez.",
  "grupo": "v-suma-de-objetos",
  "origen": "variante"
 },
 {
  "id": "v-suma-de-objetos-4",
  "tema": 5,
  "nivel": 3,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Vector</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">x</span><span class=\"t-p\">,</span> <span class=\"t-n\">y</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">x</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span> <span class=\"t-o\">=</span> <span class=\"t-n\">y</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__add__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">otro</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-n\">Vector</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span> <span class=\"t-o\">+</span> <span class=\"t-n\">otro</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span><span class=\"t-p\">,</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span> <span class=\"t-o\">+</span> <span class=\"t-n\">otro</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span><span class=\"t-p\">)</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__str__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-sa\">f</span><span class=\"t-s2\">\"(</span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span><span class=\"t-si\">}</span><span class=\"t-s2\">, </span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span><span class=\"t-si\">}</span><span class=\"t-s2\">)\"</span>\n\n<span class=\"t-n\">a</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Vector</span><span class=\"t-p\">(</span><span class=\"t-mi\">1</span><span class=\"t-p\">,</span> <span class=\"t-mi\">3</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">b</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Vector</span><span class=\"t-p\">(</span><span class=\"t-mi\">9</span><span class=\"t-p\">,</span> <span class=\"t-mi\">6</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span> <span class=\"t-o\">=</span> <span class=\"t-n\">a</span> <span class=\"t-o\">+</span> <span class=\"t-n\">b</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span> <span class=\"t-o\">+</span> <span class=\"t-n\">a</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "(10, 9)\n(11, 12)",
  "expl": "<code>a + b</code> llama a <code>__add__</code> y crea un Vector nuevo: (1+9, 3+6). Después se le suma <code>a</code> otra vez.",
  "grupo": "v-suma-de-objetos",
  "origen": "variante"
 },
 {
  "id": "v-suma-de-objetos-5",
  "tema": 5,
  "nivel": 3,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Vector</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">x</span><span class=\"t-p\">,</span> <span class=\"t-n\">y</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">x</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span> <span class=\"t-o\">=</span> <span class=\"t-n\">y</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__add__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">otro</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-n\">Vector</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span> <span class=\"t-o\">+</span> <span class=\"t-n\">otro</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span><span class=\"t-p\">,</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span> <span class=\"t-o\">+</span> <span class=\"t-n\">otro</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span><span class=\"t-p\">)</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__str__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-sa\">f</span><span class=\"t-s2\">\"(</span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span><span class=\"t-si\">}</span><span class=\"t-s2\">, </span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span><span class=\"t-si\">}</span><span class=\"t-s2\">)\"</span>\n\n<span class=\"t-n\">a</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Vector</span><span class=\"t-p\">(</span><span class=\"t-mi\">5</span><span class=\"t-p\">,</span> <span class=\"t-mi\">1</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">b</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Vector</span><span class=\"t-p\">(</span><span class=\"t-mi\">7</span><span class=\"t-p\">,</span> <span class=\"t-mi\">3</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span> <span class=\"t-o\">=</span> <span class=\"t-n\">a</span> <span class=\"t-o\">+</span> <span class=\"t-n\">b</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span> <span class=\"t-o\">+</span> <span class=\"t-n\">a</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "(12, 4)\n(17, 5)",
  "expl": "<code>a + b</code> llama a <code>__add__</code> y crea un Vector nuevo: (5+7, 1+3). Después se le suma <code>a</code> otra vez.",
  "grupo": "v-suma-de-objetos",
  "origen": "variante"
 },
 {
  "id": "v-suma-de-objetos-6",
  "tema": 5,
  "nivel": 3,
  "formato": "salida",
  "texto": "<p>¿Qué imprime este programa? Escribí cada línea de la salida en una línea distinta.</p><pre class=\"codigo\"><code><span class=\"t-k\">class</span><span class=\"t-w\"> </span><span class=\"t-nc\">Vector</span><span class=\"t-p\">:</span>\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__init__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">x</span><span class=\"t-p\">,</span> <span class=\"t-n\">y</span><span class=\"t-p\">):</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span> <span class=\"t-o\">=</span> <span class=\"t-n\">x</span>\n        <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span> <span class=\"t-o\">=</span> <span class=\"t-n\">y</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__add__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">,</span> <span class=\"t-n\">otro</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-n\">Vector</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span> <span class=\"t-o\">+</span> <span class=\"t-n\">otro</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span><span class=\"t-p\">,</span> <span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span> <span class=\"t-o\">+</span> <span class=\"t-n\">otro</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span><span class=\"t-p\">)</span>\n\n    <span class=\"t-k\">def</span><span class=\"t-w\"> </span><span class=\"t-fm\">__str__</span><span class=\"t-p\">(</span><span class=\"t-bp\">self</span><span class=\"t-p\">):</span>\n        <span class=\"t-k\">return</span> <span class=\"t-sa\">f</span><span class=\"t-s2\">\"(</span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">x</span><span class=\"t-si\">}</span><span class=\"t-s2\">, </span><span class=\"t-si\">{</span><span class=\"t-bp\">self</span><span class=\"t-o\">.</span><span class=\"t-n\">y</span><span class=\"t-si\">}</span><span class=\"t-s2\">)\"</span>\n\n<span class=\"t-n\">a</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Vector</span><span class=\"t-p\">(</span><span class=\"t-mi\">7</span><span class=\"t-p\">,</span> <span class=\"t-mi\">7</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">b</span> <span class=\"t-o\">=</span> <span class=\"t-n\">Vector</span><span class=\"t-p\">(</span><span class=\"t-mi\">7</span><span class=\"t-p\">,</span> <span class=\"t-mi\">4</span><span class=\"t-p\">)</span>\n<span class=\"t-n\">c</span> <span class=\"t-o\">=</span> <span class=\"t-n\">a</span> <span class=\"t-o\">+</span> <span class=\"t-n\">b</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span><span class=\"t-p\">)</span>\n<span class=\"t-nb\">print</span><span class=\"t-p\">(</span><span class=\"t-n\">c</span> <span class=\"t-o\">+</span> <span class=\"t-n\">a</span><span class=\"t-p\">)</span></code></pre>",
  "respuesta": "(14, 11)\n(21, 18)",
  "expl": "<code>a + b</code> llama a <code>__add__</code> y crea un Vector nuevo: (7+7, 7+4). Después se le suma <code>a</code> otra vez.",
  "grupo": "v-suma-de-objetos",
  "origen": "variante"
 }
];
