---
title: "UD06 · Prácticas"
weight: 2
bookToc: true
---

# UD06 · Prácticas

## Práctica 6.2 · Objetos y clases en C# {#p-6-2}

{{< teoriapro "/ud06-poo/ud06-teoria#sec-6-2" >}}

- (6.2.1) Crea una clase llamada Persona. Esta clase deberá tener un atributo "nombre", de tipo {{< g "string" "string" >}}. También deberá tener un método "SetNombre", de tipo {{< g "void" "void" >}} y con un {{< g "parametro" "parámetro" >}} string, que permita cambiar el valor del nombre. Finalmente, también tendrá un método "Saludar", que escribirá en pantalla "Hola, soy " seguido de su nombre. Crea también una clase llamada PruebaPersona. Esta clase deberá contener sólo la función Main, que creará dos objetos de tipo Persona, les asignará un nombre a cada uno y les pedirá que saluden.
- (6.2.2) Tras leer la descripción de Space Invaders que vimos en el apartado anterior, crea una clase Juego, que sólo contenga un método Lanzar, void, sin parámetros, que escriba en pantalla "Bienvenido a Console Invaders. Pulse Intro para salir" y se detendrá hasta que el usuario pulse Intro. Prepara también un Main (en la misma clase), que cree un objeto de la clase Juego y lo lance.
- (6.2.3) Para guardar información sobre libros, vamos a comenzar por crear una clase "Libro", que contendrá atributos "autor", "titulo", "ubicacion" (todos ellos strings) y métodos Get y Set adecuados para leer su valor y cambiarlo. Prepara también un Main (en la misma clase), que cree un objeto de la clase Libro, dé valores a sus tres atributos y luego los muestre.

## Práctica 6.3 · Proyectos a partir de varios fuentes {#p-6-3}

{{< teoriapro "/ud06-poo/ud06-teoria#sec-6-3" >}}

- (6.3.1) Crea un proyecto a partir de la clase Persona (ejercicio 6.2.1), para dividirlo en dos ficheros: la clase Persona estará en el fichero "persona.cs". Una clase PruebaPersona se encontrará en el fichero "pruebaPersona.cs", y deberá contener sólo la función Main, que creará dos objetos de tipo Persona, les asignará un nombre y les pedirá que saluden.
- (6.3.2) Crea un proyecto a partir de la clase Libro (ejercicio 6.2.3). El "Main" pasará a una segunda clase llamada "PruebaDeLibro" y desaparecerá de la clase Libro.
- (6.3.3) Amplía el esqueleto del ConsoleInvaders (ejercicio 6.2.2): crea un proyecto en Visual Studio o VS Code. Además de la clase "Juego", crea una clase "Bienvenida" y una clase "Partida". El método "Lanzar" de la clase Juego ya no escribirá nada en pantalla, sino que creará un objeto de la clase "Bienvenida" y lo lanzará y luego creará un objeto de la clase "Partida" y lo lanzará. El método Lanzar de la clase Bienvenida escribirá en pantalla "Bienvenido a Console Invaders. Pulse Intro para jugar" y esperará a que el usuario pulse Intro. El método Lanzar de la clase Partida escribirá en pantalla "Ésta sería la pantalla de juego. Pulse Intro para salir" y se detendrá hasta que el usuario pulse Intro.
- (6.3.4) Amplía el esqueleto del ConsoleInvaders (ejercicio 6.3.3): El método Lanzar de la clase Bienvenida escribirá en pantalla "Bienvenido a Console Invaders. Pulse Intro para jugar o ESC para salir" y repetirá la lectura hasta que se pulse una de esas dos teclas. Como veremos con detalle más adelante, puedes comprobar si se pulsa ESC con "`ConsoleKeyInfo tecla = Console.ReadKey(true); if (tecla.Key == ConsoleKey.Escape) salir = true;`". El código de la tecla Intro es "`ConsoleKey.Enter`". También puedes usar "`Console.Clear();`" para borrar la pantalla. Añade un método "GetSalir" a la clase Bienvenida, que devuelva "true" si el usuario ha escogido Salir o "false" si ha elegido Jugar. El método Lanzar de la clase Juego repetirá la secuencia Bienvenida-Partida hasta que el usuario escoja Salir (comprobando `!bienvenida.GetSalir()` antes de lanzar la partida para no entrar en ella al pulsar ESC).
- (6.3.5) Amplía el esqueleto del ConsoleInvaders (ejercicio 6.3.4): Crea una clase Nave, con atributos "x" e "y" en **coordenadas directas de consola** (números enteros: `x` de 0 a 78 para una consola de 80 columnas —ya que la imagen ocupa 2 caracteres— e `y` de 0 a 23 para 24 filas), e imagen (un string formado por dos caracteres, como `"/\\"` —recuerda escapar la barra invertida en C# o usar `@"/\"`—). También tendrá un método `MoverA(nuevaX, nuevaY)` que **solo actualiza las coordenadas `x` e `y` en memoria** (sin borrar ni dibujar todavía en pantalla), y un método `Dibujar()`, que sitúe el cursor con `Console.SetCursorPosition(x, y)` y escriba esa imagen en pantalla. Crea también la clase Enemigo, con los mismos atributos; su imagen podría ser `"]["`. El método Lanzar de la clase Partida creará una nave en las coordenadas `(39, 20)` y la dibujará, creará un enemigo en las coordenadas `(10, 4)` y lo dibujará, y finalmente esperará a que el usuario pulse Intro para terminar la falsa sesión de juego.

## Práctica 6.4 · La herencia {#p-6-4}

{{< teoriapro "/ud06-poo/ud06-teoria#sec-6-4" >}}

- (6.4.1) Crea una variante ampliada del ejercicio 6.3.1. En ella, la clase Persona no cambia. Se creará una nueva clase PersonaInglesa, en el fichero "personaInglesa.cs". Esta clase deberá heredar las características de la clase "Persona", y añadir un método "TomarTe", de tipo {{< g "void" "void" >}}, que escribirá en pantalla "Estoy tomando té". Crea también una clase llamada PruebaPersona2, en el fichero "pruebaPersona2.cs". Esta clase deberá contener sólo la {{< g "funcion" "función" >}} Main, que creará dos objetos de tipo Persona y uno de tipo PersonaInglesa, les asignará un nombre, les pedirá que saluden y pedirá a la persona inglesa que tome té.
- (6.4.2) Amplía el proyecto del ejercicio 6.3.2 (Libro): crea una clase "Documento", de la que Libro heredará todos sus atributos y métodos. Ahora la clase Libro contendrá sólo un atributo "paginas", número entero, con sus correspondientes Get y Set.
- (6.4.3) Amplía el esqueleto del ConsoleInvaders (ejercicio 6.3.5): Crea una clase "Sprite", de la que heredarán "Nave" y "Enemigo". La nueva clase contendrá todos los atributos y métodos que son comunes a las antiguas (todos los existentes, por ahora). A cambio, verás que tanto la nave como el enemigo tendrán la misma “imagen”, pero eso lo solucionaremos pronto.

## Práctica 6.5 · Visibilidad {#p-6-5}

{{< teoriapro "/ud06-poo/ud06-teoria#sec-6-5" >}}

- (6.5.1) Amplía las clases del ejercicio 6.4.1, creando un nuevo proyecto con las siguientes características: La clase Persona no cambia; la clase PersonaInglesa se modificará para que redefina el método "Saludar", para que escriba en pantalla "Hi, I am " seguido de su nombre; se creará una nueva clase PersonaItaliana, en el fichero "personaItaliana.cs", que deberá heredar las características de la clase "Persona", pero redefinir el método "Saludar", para que escriba en pantalla "Ciao"; crea también una clase llamada PruebaPersona3, en el fichero "pruebaPersona3.cs", que deberá contener sólo la función Main y creará un objeto de tipo Persona, uno de tipo PersonaInglesa, uno de tipo PersonaItaliana, les asignará un nombre, les pedirá que saluden y pedirá a la persona inglesa que tome té.
- (6.5.2) Retoca el proyecto del ejercicio 6.4.2 (Libro): los atributos de la clase Documento y de la clase Libro serán "protegidos".
- (6.5.3) Amplía el esqueleto del ConsoleInvaders (ejercicio 6.4.3): Amplía la clase Nave con un método "MoverDerecha", que aumente su X en 1 columna (sin pasar de 78), y un "MoverIzquierda", que disminuya su X en 1 columna (sin bajar de 0 para no provocar un error en `SetCursorPosition`). Necesitarás hacer que esos atributos sean "protected" en la clase Sprite. El método "Lanzar" de la clase Partida no esperará hasta que el usuario pulse Intro sin hacer nada, sino que ahora usará un do-while que compruebe si pulsa ESC (para salir) o flecha izquierda o flecha derecha (para mover la nave: sus códigos son `ConsoleKey.LeftArrow` y `ConsoleKey.RightArrow`). Si se pulsan las flechas, la nave se moverá a un lado o a otro (con los métodos que acabas de crear). Al principio de cada pasada del do-while se borrará toda la pantalla ("`Console.Clear();`") para no tener que borrar manualmente el rastro de la nave todavía (más adelante, en el ejercicio 6.19.6, lo sustituiremos por un borrado selectivo para evitar el parpadeo).

## Práctica 6.6 · Constructores y destructores {#p-6-6}

{{< teoriapro "/ud06-poo/ud06-teoria#sec-6-6" >}}

- (6.6.1) Amplía las clases del ejercicio 6.5.1, para que todas ellas contengan constructores. Los constructores de casi todas las clases estarán vacíos, excepto el de PersonaInglesa, que prefijará su nombre a "John". Crea también un constructor alternativo para esta clase que permita escoger cualquier otro nombre.
- (6.6.2) Amplía el proyecto del ejercicio 6.5.2 (Libro): añade a la clase `Documento` un constructor con parámetros `(autor, titulo, ubicacion)` (manteniendo también un constructor sin parámetros `Documento()` para que las subclases puedan compilar sin problemas) y añade a `Libro` un constructor que dé valores a `autor`, `titulo`, `ubicacion` y `paginas`.
- (6.6.3) Amplía el esqueleto del ConsoleInvaders (ejercicio 6.5.3): La clase Nave tendrá un constructor, sin parámetros, que prefijará su posición inicial en las coordenadas de consola `(39, 20)`. El constructor de la clase Enemigo recibirá como parámetros las coordenadas X e Y iniciales, para que se puedan cambiar desde el cuerpo del programa. La imagen de la nave y del enemigo se prefijarán en estos constructores.

## Práctica 6.7 · Polimorfismo y sobrecarga {#p-6-7}

{{< teoriapro "/ud06-poo/ud06-teoria#sec-6-7" >}}

- (6.7.1) A partir de las clases del ejercicio 6.6.1, añade a la clase "Persona" un nuevo método Saludar, que reciba un parámetro, que será el texto que debe decir esa persona cuando salude.
- (6.7.2) Amplía el proyecto del ejercicio 6.6.2 (Libro): añade en `Documento` un constructor sobrecargado con `(autor, titulo)` y en `Libro` otro con `(autor, titulo, paginas)`, de modo que cuando no se indique la ubicación ésta tome el valor por defecto "No detallada".
- (6.7.3) Amplía el esqueleto del ConsoleInvaders (6.6.3): La clase Enemigo tendrá un segundo constructor, sin parámetros, que prefijará su posición inicial a `(10, 4)` para estas primeras pruebas. La clase Nave tendrá un segundo constructor, con parámetros X e Y, para poder colocar la nave en otra posición desde `Partida`. Verás que hay código repetitivo en esos dos constructores, pero más adelante lo optimizaremos.

## Práctica 6.8 · Orden de llamada de los constructores {#p-6-8}

{{< teoriapro "/ud06-poo/ud06-teoria#sec-6-8" >}}

- (6.8.1) Crea un único fuente que contenga las siguientes clases:
  - Una clase Trabajador, cuyo constructor escriba en pantalla "Soy un trabajador".
  - Una clase Programador, que derive de Trabajador, cuyo constructor escriba en pantalla "Soy programador".
  - Una clase Analista, que derive de Trabajador, cuyo constructor escriba en pantalla "Soy analista".
  - Una clase Ingeniero, que derive de Trabajador, cuyo constructor escriba en pantalla "Soy ingeniero".
  - Una clase IngenieroInformatico, que derive de Ingeniero, cuyo constructor escriba en pantalla "Soy ingeniero informático".
  - Una clase "PruebaDeTrabajadores", que cree un objeto perteneciente a cada una de esas clases.
- (6.8.2) Crea una variante de prueba independiente del proyecto Libro (ejercicio 6.7.2) en la que el constructor sin {{< g "parametro" "parámetros" >}} de `Documento` escriba en pantalla "Creando documento" y el constructor de `Libro` escriba en pantalla "Creando libro". Comprueba su funcionamiento (en los ejercicios posteriores continuarás a partir de la versión limpia de 6.7.2).

## Práctica 6.9 · Propiedades {#p-6-9}

{{< teoriapro "/ud06-poo/ud06-teoria#sec-6-9" >}}

- (6.9.1) Crea una nueva versión del ejercicio de la clase Persona (6.7.1), en la que el "nombre" sea una propiedad, con sus correspondientes "get" y "set".

- (6.9.2) Crea una nueva versión del ejercicio de la clase Persona (6.9.1), en la que el "nombre" sea una propiedad, con "get" y "set" abreviados.
- (6.9.3) Crea una clase "Caja" con un atributo "capacidad", que será su capacidad en litros. En esta primera versión no tendremos cajas de más de 250 litros, por lo que el atributo será de tipo "byte". Aun así, para permitir futuras ampliaciones, crea una propiedad "Capacidad", de tipo "int", que oculte ese atributo.

## Práctica 6.10 · La palabra "static" {#p-6-10}

{{< teoriapro "/ud06-poo/ud06-teoria#sec-6-10" >}}

- (6.10.1) Amplía el ejemplo 06_10a con un función "static" llamada "EscribirCentrado", que escriba centrado horizontalmente el texto que se le indique como parámetro.
- (6.10.2) Amplía el ejemplo 06_10b con un función llamada "EscribirCentrado", que escriba centrado horizontalmente el texto que se le indique como parámetro. Al contrario que en el ejercicio 6.10.1, esta versión no será "static".
- (6.10.3) Crea una nueva versión del ejercicio 5.2.3 (base de datos de ficheros, descompuesta en funciones), en la que los métodos y variables no sean "static".

## Práctica 6.11 · Arrays de objetos {#p-6-11}

{{< teoriapro "/ud06-poo/ud06-teoria#sec-6-11" >}}

- (6.11.1) Crea una versión ampliada del ejercicio 6.8.1 (clase Trabajador y relacionadas), en la que no se cree un único objeto de cada clase, sino un array de tres objetos.
- (6.11.2) Amplía el proyecto Libro (ejercicio 6.7.2), de modo que permita guardar hasta 1.000 libros. "Main" mostrará un menú que permita añadir un nuevo libro o ver los datos de los ya existentes.
- (6.11.3) Amplía el esqueleto del ConsoleInvaders (6.7.3), para que haya 10 enemigos en una misma fila (por ejemplo, todos en `y = 4` y separados en `x` de 5 en 5 columnas, empezando en `x = 10`). Necesitarás usar el constructor en la clase Enemigo que recibe los parámetros X e Y.

- (6.11.4) A partir del ejemplo 06_11b y del ejercicio 6.8.1 (clase Trabajador y relacionadas), crea un array de trabajadores en el que no sean todos de la misma clase.
- (6.11.5) Amplía el proyecto Libro (ejercicio 6.11.2), de modo que permita guardar 1000 documentos de cualquier tipo. A la hora de añadir un documento, se preguntará al usuario si desea guardar un documento genérico o un libro, para usar el constructor adecuado.
- (6.11.6) Amplía el esqueleto del ConsoleInvaders (6.11.3), para que haya tres tipos de enemigos, y un array que contenga 3x10 enemigos (3 filas, cada una con 10 enemigos de un mismo tipo, pero distinto del tipo de los elementos de las otras filas). Cada tipo de enemigos será una subclase de Enemigo, que se distinguirá por usar una "imagen" diferente (por ejemplo `"}{"`, `"XX"` o `"[]"`). Si redefines `Dibujar()` en cada subclase con `new`, comprobarás que desde el array de `Enemigo` no se ejecuta la versión específica; lo solucionaremos en el siguiente apartado con `virtual` y `override`.

## Práctica 6.12 · Funciones virtuales. La palabra "override" {#p-6-12}

{{< teoriapro "/ud06-poo/ud06-teoria#sec-6-12" >}}

- (6.12.1) Crea una versión ampliada del ejercicio 6.5.1 (Persona, PersonaInglesa, etc.), en la que se cree un único array que contenga personas de varios tipos y todos saluden correctamente usando `virtual` y `override`.
- (6.12.2) Crea una variante del ejercicio 6.11.4 (array de `Trabajador` y derivadas), en la que exista un método `Saludar` declarado como `virtual` en `Trabajador` y sobrescrito con `override` en todas las clases hijas, recorriendo el array desde `Main` para comprobar el {{< g "polimorfismo" "polimorfismo" >}}.
- (6.12.3) Amplía el esqueleto de ConsoleInvaders (6.11.6) declarando `Dibujar()` como `virtual` en `Sprite` y sobrescribiéndolo con `override` en cada subclase de `Enemigo` y en `Nave` para que cada tipo de enemigo se muestre con su imagen y de un color distinto (nota: para cambiar el color puedes usar `Console.ForegroundColor = ConsoleColor.Green;` antes de escribir y `Console.ResetColor();` al terminar). La nave que maneja el usuario debe ser blanca.

## Práctica 6.13 · El método "ToString" {#p-6-13}

{{< teoriapro "/ud06-poo/ud06-teoria#sec-6-13" >}}

- (6.13.1) Crea una clase Persona, con atributos "nombre" y "apellidos", incluye un constructor que permita dar valores a ambos y un ToString que devuelva primero los apellidos, luego una coma y después el nombre.
- (6.13.2) Amplía el proyecto Libro (ejercicio 6.11.5): tanto la clase `Documento` como la clase `Libro` sobrescribirán `ToString()` para devolver una {{< g "string" "cadena de texto" >}} formada por título, autor y ubicación separados por guiones (añadiendo además el número de páginas en `Libro`). Crea una clase `Articulo` (heredando de `Documento`) que añada el campo `procedencia`, su constructor `Articulo(autor, titulo, ubicacion, procedencia)` y su propio `ToString()` incluyendo la procedencia. El cuerpo del programa permitirá añadir Artículos o Libros (no documentos genéricos) y la opción de mostrar datos llamará a `ToString()`. Recuerda usar `public override string ToString()` en las tres clases (no hace falta `virtual` porque `Object.ToString()` ya lo es).

## Práctica 6.15 · Llamando a un método de la clase "padre" {#p-6-15}

{{< teoriapro "/ud06-poo/ud06-teoria#sec-6-15" >}}

- (6.15.1) Crea una versión de la clase Persona (ejercicio 6.13.1), ampliado con una clase PersonaConEdad. En esta clase existirá un nuevo atributo, la edad. El constructor deberá recibir nombre, apellidos y edad, y deberá apoyarse en el constructor de persona que recibe nombre y apellidos. El método ToString deberá añadir " - " y la edad al de la clase Persona.
- (6.15.2) Crea una versión ampliada del ejercicio 6.12.2, en la que el método `Saludar` de todas las clases hijas se apoye en el de la clase `Trabajador` mediante `base.Saludar()`.
- (6.15.3) Crea una versión ampliada del ejercicio 6.15.2, en la que el constructor de todas las clases hijas se apoye en el de la clase "Trabajador".
- (6.15.4) Refina el proyecto Libro (ejercicio 6.13.2), para que tanto el método `ToString()` como los constructores de `Libro` y `Articulo` se apoyen en los de la clase `Documento` mediante `base.ToString()` y `: base(autor, titulo, ubicacion)`.
- (6.15.5) Amplía el esqueleto de ConsoleInvaders (6.12.3) para que en la clase Enemigo haya un único constructor que reciba las coordenadas X e Y iniciales. Los constructores de los tres tipos de enemigos deben basarse en éste.

## Práctica 6.16 · La palabra "this": el objeto actual {#p-6-16}

{{< teoriapro "/ud06-poo/ud06-teoria#sec-6-16" >}}

- (6.16.1) Crea una versión del ejercicio 6.15.1 (clases Persona y PersonaConEdad) en la que los constructores reciban parámetros que se llamen igual que los atributos. Además, existirá un constructor alternativo para PersonaConEdad, que no recibirá edad, y la prefijará a 18 años, apoyándose en el constructor que sí la recibe.
- (6.16.2) Crea una versión ampliada del ejercicio 6.15.3, en la que el constructor sin parámetros de la clase "Trabajador" se apoye en otro constructor que reciba como parámetro el nombre de esa persona. La versión sin parámetros asignará el valor "Nombre no detallado" al nombre de esa persona.
- (6.16.3) Crea una clase Casa, con una superficie (por ejemplo, 90 m²) y un método "MostrarEstado" que escriba su superficie. Cada casa debe contener 3 puertas. Las puertas tendrán un ancho, un alto y un método "MostrarEstado" que muestre su ancho, su alto y la superficie de la casa en la que se encuentran (pasando `this` desde `Casa` al crear cada puerta). Crea un programa de prueba que cree una casa y muestre sus datos y los de sus tres puertas.
- (6.16.4) Amplía el esqueleto de ConsoleInvaders (6.15.5), de modo que el constructor sin parámetros de la clase Nave se apoye en el constructor con parámetros de la misma clase, prefijando las coordenadas que te parezcan más adecuadas.

## Práctica 6.17 · Asociación de objetos {#p-6-17}

{{< teoriapro "/ud06-poo/ud06-teoria#sec-6-17" >}}

- (6.17.1) Crea una versión ampliada del ejercicio 6.16.1 (clases Persona y PersonaConEdad), en la que cada persona pueda tener un padre, una madre y varios hijos. Crea métodos IndicarPadre(Persona p), IndicarMadre(Persona p) y AnyadirHijo(Persona p) que permitan dar valor a esos nuevos atributos. Añade también un método MostrarFamilia, que muestre el nombre del padre, de la madre y de los hijos (si existen).

## Práctica 6.18 · Clases abstractas e interfaces {#p-6-18}

{{< teoriapro "/ud06-poo/ud06-teoria#sec-6-18" >}}

- (6.18.1) Crea una clase abstracta `Vehiculo` con la propiedad `Marca`, un constructor que la inicialice y un método abstracto `string TipoCombustible()`. Deriva dos clases concretas (`CocheElectrico` y `Moto`), crea un array de `Vehiculo` con instancias de ambas y muestra en consola la marca y el combustible de cada uno.
- (6.18.2) Define una interfaz `IImprimible` con un método `void Imprimir()` e impleméntala en dos clases no emparentadas: `Factura` (número e importe) e `Informe` (título y autor). Crea un array de `IImprimible` con varios objetos de ambos tipos y recórrelo llamando a `Imprimir()`.
- (6.18.3) Crea una clase `Producto` con propiedades `Nombre` (`string`) y `Precio` (`double`) que implemente `IComparable<Producto>` para ordenarse por precio ascendente (y, en caso de empate, alfabéticamente por nombre). Crea un array con varios productos, ordénalo con `Array.Sort` y muéstralo usando `ToString()`.

## Práctica 6.19 · Proyectos completos propuestos (ampliación) {#p-6-19}

{{< teoriapro "/ud06-poo/ud06-teoria#sec-6-19" >}}

- (6.19.1) Crea un proyecto "SistemaDomotico", que simule un sistema domótico para automatizar ciertas {{< g "funcion" "funciones" >}} en una casa: apertura y cierre de ventanas y puertas, encendido de calefacción, etc. Además de esos elementos físicos de la casa, también existirá un panel de control, desde el que el usuario podría controlar el resto de elementos, así como programar el comportamiento del sistema (por ejemplo, subir una persiana inmediatamente o hacer que la calefacción se encienda todos los días desde las 19h hasta las 23h, a una cierta temperatura).
- (6.19.2) Completa el proyecto "Libro" (ejercicio 6.15.4), añadiendo en `Documento` un método `virtual bool Contiene(string texto)` que devuelva `true` si `texto` aparece en el título o en el autor, y sobrescríbelo con `override` en `Articulo` (apoyándote en `base.Contiene(texto)`) para comprobar también la procedencia. El `Main` deberá permitir al usuario realizar búsquedas sobre el array de documentos aprovechando este {{< g "polimorfismo" "polimorfismo" >}}.
- (6.19.3) Añade al proyecto "Libro" cualquier otra funcionalidad que te parezca interesante, como la de modificar datos, borrarlos u ordenarlos (para ordenarlos con `Array.Sort` puedes hacer que `Documento` implemente `IComparable<Documento>`, tal como viste en el apartado 6.18.2).
- (6.19.4) Crea en el proyecto "Libro" una clase ListaDeDocumentos, que oculte a Main los detalles de que internamente se trata de un array: deberá permitir opciones como añadir un documento, obtener los datos de uno de ellos, buscar entre la lista de todos ellos, etc. Los detalles de diseño quedan a tu criterio. Por ejemplo, puedes hacer que la búsqueda devuelva un array con los números de ficha encontrados, o un array con el contenido de esas fichas, o el contenido de la siguiente ficha que cumpla con esos criterios (en ese caso, quizá te interese distinguir entre un método "BuscarPrimero", que localice la primera aparición, y otro "BuscarSiguiente" que trate de encontrar a partir de la posición actual).
- (6.19.5) Amplía el esqueleto de ConsoleInvaders (6.16.4), con una nueva clase "BloqueDeEnemigos", que será la que contenga el array de 3x10 enemigos, de modo que se simplifique la lógica de la clase Partida. Esta clase tendrá un método Dibujar, que mostrará todo el array en pantalla, y un método Mover, que moverá todo el bloque hacia la derecha y la izquierda de forma alternativa (comprobando la X mínima y máxima de los enemigos del bloque para invertir la dirección al llegar a los bordes). En cada pasada por el {{< g "bucle" "bucle" >}} de juego deberás llamar a Mover, de modo que los enemigos permanecerán quietos si nuestra nave no se mueve, y se moverán cuando pulsemos las teclas para desplazar nuestra nave.
- (6.19.6) Amplía la versión 6.19.5 de ConsoleInvaders para que los enemigos se muevan "solos". La forma es no hacer siempre "Console.ReadKey();", que deja el programa bloqueado hasta que se pulse una tecla, sino mirar el teclado sólo cuando haya teclas disponibles, lo que se puede saber con "if (Console.KeyAvailable)" (verás más herramientas de consola en el Tema 9). El juego irá demasiado rápido si no fuerzas una pausa (por ejemplo, de 100 milisegundos) al final de cada pasada por el bucle principal, para lo que puedes usar "`Thread.Sleep(100);`" (que necesita al principio del programa "`using System.Threading;`" y que veremos con más detalle más adelante). **Mejora anti-parpadeo (borrado selectivo):** al redibujar de forma continua notarás parpadeo si mantienes `Console.Clear()` dentro del bucle; para evitarlo, añade un método `Borrar()` en `Sprite` que escriba `new string(' ', imagen.Length)` en la posición actual `(x, y)`, haz `Console.Clear()` una sola vez al iniciar la partida y sigue el ciclo *Borrar posición anterior → Mover → Dibujar* (acordándote en los pasos siguientes de llamar también a `Borrar()` justo antes de desactivar un sprite al llegar a un borde o tras una colisión).
- (6.19.7) Añade un atributo `protected bool activo` (inicialmente `true`, con su propiedad `Activo`) a la clase `Sprite` de forma que `Dibujar()` solo dibuje los sprites activos. A continuación, crea una clase `Disparo` (que herede de `Sprite`) en ConsoleInvaders: cuando el usuario pulse Espacio, se activará encima de la nave y se moverá hacia arriba hasta desaparecer por la parte superior de la pantalla. Existirá un único disparo, inicialmente desactivado (`activo = false`), no se podrá volver a disparar mientras esté activo y volverá a desactivarse al alcanzar el borde superior.
- (6.19.8) En ConsoleInvaders, crea un método "ColisionaCon" en la clase Sprite, que reciba otro Sprite como {{< g "parametro" "parámetro" >}} y devuelva el valor {{< g "booleano" "booleano" >}} "true" si ambos sprites están **activos** y "chocando", o "false" en caso contrario (si alguno tiene `activo == false`, no puede colisionar). Tendrás que pensar qué relación habrá entre sus coordenadas X e Y de consola (teniendo en cuenta el ancho en caracteres de cada sprite) para que "choquen".
- (6.19.9) En ConsoleInvaders, crea una clase `Ovni` que herede de `Sprite` (o de `Enemigo`, llamando a `: base(x, y)`) y que comience desactivada (`activo = false`). Su método `Mover` hará que avance hacia la derecha si está activo (desactivándose al salir por el borde derecho) o, en caso contrario, generará un número al azar con `Random` para decidir si debe activarse en la parte superior izquierda.
- (6.19.10) En ConsoleInvaders, añade una clase "Marcador", que almacene y muestre en la parte superior de la pantalla la puntuación actual (inicialmente 0) y la cantidad de vidas restantes (que por ahora será 3), con métodos como `IncrementarPuntos(int puntos)` y `RestarVida()`.
- (6.19.11) En ConsoleInvaders, comprueba colisiones entre el disparo y el Ovni. Si hay colisión, ambos se desactivarán (`Activo = false`) y se sumarán 50 puntos en el `Marcador`.
- (6.19.12) En ConsoleInvaders, comprueba colisiones entre el disparo y el bloque de enemigos. Si el disparo toca algún enemigo activo, ambos se desactivarán y el jugador sumará puntos en el `Marcador` (10 puntos por enemigo, o 10/20/30 según el tipo de enemigo como en el apartado 6.1).
- (6.19.13) En ConsoleInvaders, añade la posibilidad de que algunos enemigos al azar puedan disparar (sus disparos "van hacia abajo"; piensa si crear una nueva clase o ampliar las funcionalidades de la clase Disparo que ya tienes). Ajusta la frecuencia de disparos, de modo que el juego continúe siendo jugable. Si uno de esos disparos impacta con la nave, se perderá una vida y el disparo desaparecerá. Si se pierden las 3 vidas, acaba la partida y se volverá a la pantalla de presentación.
- (6.19.14) En ConsoleInvaders, crea la estructura que sea necesaria para almacenar las "mejores puntuaciones" (por ejemplo un array de enteros, o de "{{< g "struct" "struct" >}}" si también vas a pedir su nombre al usuario), que se actualizarán al terminar cada partida y se mostrarán en la pantalla de bienvenida.
- (6.19.15) En ConsoleInvaders, añade las "torres defensivas", que protegen al jugador y que se van rompiendo poco a poco cada vez que un disparo (del jugador o de los enemigos) impacta con ellas.
