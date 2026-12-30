---
title: "UD04 · Prácticas"
weight: 2
bookToc: true
---

# UD04 · Prácticas

## Práctica 4.1 · Conceptos básicos sobre arrays o tablas {#p-4-1}

{{< teoriapro "/ud04-arrays-y-cadenas/ud04-teoria#sec-4-1" >}}

- (4.1.1.1) Crea un programa que pida al usuario 4 números, los memorice en un array, calcule su media aritmética y después muestre en pantalla la media y los datos tecleados.
- (4.1.1.2) Crea un programa que pida al usuario 5 {{< g "real" "números reales" >}} (`float`) y luego los muestre en el orden contrario al que se introdujeron.

- (4.1.2.1) Almacena en un array el número de días que tiene cada mes (año no bisiesto), pide al usuario un número de mes (1 = enero, 12 = diciembre) y muestra cuántos días tiene ese mes.

- (4.1.3.1) Pide al usuario 6 números enteros cortos (`short`) y muéstralos en orden inverso usando un array y un bucle `for`.
- (4.1.3.2) Pregunta al usuario cuántos enteros va a introducir, guárdalos en un array y muestra su media.
- (4.1.3.3) Pide al usuario 10 números `double`, calcula su media y muestra los que están por encima de ella.
- (4.1.3.4) Almacena en un array los días de cada mes (año no bisiesto), pide un mes y un día, y calcula qué número de día es dentro del año (p. ej., 15 de febrero = día 46; 31 de diciembre = día 365).
- (4.1.3.5) A partir del ejercicio anterior, calcula cuántos días faltan desde la fecha introducida hasta final de año.
- (4.1.3.6) Pide 10 nombres y guárdalos en un array de `string`. Después pide nombres repetidamente e indica si están o no entre los 10 introducidos, hasta que el usuario teclee `"fin"`.
- (4.1.3.7) Prepara espacio para un máximo de 100 nombres. Pide nombres uno a uno hasta pulsar Intro vacío, y entonces muestra todos los introducidos.
- (4.1.3.8) Pide las 3 componentes de un vector (p. ej. `[2, -5, 7]`) y muestra su módulo (√(x² + y² + z²); para el ejemplo, √78 ≈ 8,83).
- (4.1.3.9) Pide dos vectores de 3 componentes y calcula su vector suma (`x1 + y1`, `x2 + y2`, `x3 + y3`).
- (4.1.3.10) Pide dos vectores de 3 componentes y calcula su producto escalar (`x1 · y1 + x2 · y2 + x3 · y3`).
- (4.1.3.11) Pide 4 enteros y muestra el mayor de ellos (inicializando el máximo provisional con el primer elemento del array, no con 0).

- (4.1.4.1) Crea una variante del ejemplo `04_01_04a` que pida el dato a buscar, avise si no aparece y, en caso contrario, indique cuántas veces se encontró.
- (4.1.4.2) Crea una variante de `04_01_04a` que añada un dato introducido por el usuario al final de los existentes (si queda capacidad).
- (4.1.4.3) Crea una variante de `04_01_04a` que inserte un dato en la posición elegida por el usuario, avisando si la posición no es válida.
- (4.1.4.4) Crea una variante de `04_01_04a` que borre el dato en la posición elegida por el usuario, avisando si la posición no es válida.
- (4.1.4.5) Prepara espacio para un máximo de 10 nombres y muestra un menú repetitivo que permita:
  - Añadir un nombre al final.
  - Insertar un nombre en una posición concreta (desplazando los posteriores a la derecha).
  - Borrar el nombre de una posición concreta (desplazando los posteriores a la izquierda).
  - Mostrar todos los nombres guardados.
  - Salir del programa.

- (4.1.5.1) Crea un programa con un array de los nombres de los meses del año y permite al usuario verlos de enero a diciembre o de diciembre a enero, usando una constante para el tamaño.
- (4.1.5.2) Crea una versión del ejercicio anterior usando `.Length` en lugar de la constante.

## Práctica 4.2 · Arrays bidimensionales {#p-4-2}

{{< teoriapro "/ud04-arrays-y-cadenas/ud04-teoria#sec-4-2" >}}

- (4.2.1) Pide al usuario dos bloques de 10 enteros (usando un array bidimensional) y muestra el mayor valor de cada bloque.
- (4.2.2) Pide al usuario dos bloques de 6 {{< g "string" "cadenas de texto" >}}. Después pide una nueva cadena y comprueba si aparece en alguno de los dos bloques.
- (4.2.3) Pregunta al usuario el tamaño de dos bloques de enteros (pueden ser distintos, usa `int[][]`), pide sus datos y muestra el mayor de cada bloque.
- (4.2.4) *(Álgebra matricial)* Calcula el determinante de una matriz 2×2.
- (4.2.5) *(Álgebra matricial)* Calcula el determinante de una matriz 3×3.
- (4.2.6) *(Álgebra matricial)* Comprueba si las filas de una matriz 4×4 son linealmente dependientes.
- (4.2.7) *(Álgebra matricial)* Resuelve un sistema de 3 ecuaciones lineales con 3 incógnitas mediante el método de Gauss.

{{< ilustra id="ud04-bidimensional" alt="Un array rectangular de 3 filas y 5 columnas. La casilla datos[1, 3] está en la fila 1 y la columna 3. A la derecha, un array de arrays con filas de distinto tamaño." pie="Primero la fila y después la columna, y las dos empiezan en 0." >}}

## Práctica 4.3 · Estructuras o registros ( struct ) {#p-4-3}

{{< teoriapro "/ud04-arrays-y-cadenas/ud04-teoria#sec-4-3" >}}

- (4.3.1.1) Crea un `struct` para almacenar los datos de una canción MP3 (artista, título, duración en segundos y tamaño en KB). Pide los datos de una canción al usuario y muéstralos por pantalla.

- (4.3.2.1) Amplía el ejercicio 4.3.1.1 para almacenar hasta 100 canciones con un menú que permita añadir canción, mostrar todos los títulos y buscar canciones que contengan un texto (en el artista o en el título).
- (4.3.2.2) Crea un gestor de hasta 700 imágenes (nombre, ancho en px, alto en px y tamaño en KB) que avise si está lleno y permita añadir ficha, listar número y nombre de todas las fichas, y buscar una ficha por nombre mostrando todos sus datos.

- (4.3.3.1) Amplía el ejercicio 4.3.2.1 para que la duración de cada canción se guarde como minutos y segundos mediante un `struct` anidado.

## Práctica 4.4 · Cadenas de caracteres ( string ) {#p-4-4}

{{< teoriapro "/ud04-arrays-y-cadenas/ud04-teoria#sec-4-4" >}}

- (4.4.1.1) Pide al usuario su nombre y escríbelo 5 veces.
- (4.4.1.2) Pide al usuario su nombre; si coincide con el tuyo responderá `"Bienvenido, jefe"` y, en caso contrario, lo saludará por su nombre.
- (4.4.1.3) Pide nombre, día y mes de nacimiento y forma una única cadena con el formato `"Juan, nacido el 31/12"`.
- (4.4.1.4) Pide dos enteros y una operación como cadena (`"suma"`, `"resta"`, `"multiplicación"`, `"división"`, o bien `"+"`, `"-"`, `"*"`, `"x"`, `"X"`, `"/"`) y resuélvela con un `switch`.

- (4.4.2.1) Pregunta al usuario su nombre y muestra cuál es su inicial.
- (4.4.3.1) Pide tu nombre y muéstralo separando cada letra con un espacio (p. ej., `"J u a n"`).
- (4.4.3.2) Pide una frase al usuario y muéstrala en orden inverso (de la última letra a la primera).
- (4.4.3.3) Pide una frase y una letra e indica si esa letra aparece en la frase.
- (4.4.3.4) Suma dos números enteros muy grandes (p. ej., de 50 cifras) leídos como `string`, operando cifra a cifra con acarreo.
- (4.4.3.5) Multiplica dos enteros muy grandes (p. ej., de 50 cifras) leídos como `string`, simulando el {{< g "algoritmo" "algoritmo" >}} manual.

- (4.4.4.1) Muestra tu nombre separando cada letra con un espacio usando `Substring`.

- (4.4.4.2) Pide tu nombre y muéstralo en forma de triángulo creciente:

  ``` sample-output
  J
  Ju
  Jua
  Juan
  ```

- (4.4.4.3) Pide tu nombre y muéstralo como triángulo creciente alineado a la derecha:

  ``` sample-output
     n
    an
   uan
  Juan
  ```

- (4.4.5.1) Pide 10 frases, guárdalas en un array y pregunta textos repetidamente indicando si aparecen dentro de alguna frase, hasta teclear `"fin"`.

- (4.4.5.2) Amplía el ejercicio 4.4.5.1 para avisar además si el texto se encuentra exactamente al principio de alguna frase (puedes usar `StartsWith` o comprobar `IndexOf(...) == 0`).

- (4.4.6.1) Variante de 4.4.5.1 que no distinga entre mayúsculas y minúsculas al buscar.
- (4.4.6.2) Pide una frase al usuario y elimina los espacios redundantes, dejando un único espacio entre cada palabra.
- (4.4.7.1) Pide una frase y muestra sus palabras en orden inverso usando `Split`.
- (4.4.7.2) Pide varios números separados por espacios en una sola línea y muestra su suma.
- (4.4.8.1) Pide dos frases y muestra cuál sería la «mayor» alfabéticamente.
- (4.4.8.2) Pide cinco frases, guárdalas en un array y muestra la «mayor» alfabéticamente.

- (4.4.9.1) Pide una cadena al usuario y sustituye todas sus vocales por `'o'` usando `StringBuilder`.
- (4.4.9.2) Pide una cadena y devuelve otra donde las letras en posiciones impares (1ª, 3ª...) estén en minúsculas y las pares en mayúsculas (p. ej., `"Nacho"` → `"nAcHo"`).
- (4.4.9.3) Crea un juego del **ahorcado**: un primer usuario escribe la palabra secreta, se muestra oculta con guiones (`-----`) y un segundo usuario va diciendo letras para descubrirla (usando `StringBuilder`), con un máximo de 8 fallos.
- (4.4.10.1) Pide una frase y muéstrala subrayada con tantos guiones como caracteres tenga usando `new string('-', ...)`.

## Práctica 4.5 · Recorriendo arrays y cadenas con foreach {#p-4-5}

{{< teoriapro "/ud04-arrays-y-cadenas/ud04-teoria#sec-4-5" >}}

- (4.5.1) Pide tu nombre y muéstralo con un espacio entre cada letra usando `foreach`.
- (4.5.2) Pide una frase, pártela con `Split` y muestra cada palabra en una línea nueva usando `foreach`.
- (4.5.3) Pide varios números separados por espacios y muestra su suma empleando `foreach`.

## Práctica 4.6 · Ejemplo completo {#p-4-6}

{{< teoriapro "/ud04-arrays-y-cadenas/ud04-teoria#sec-4-6" >}}

- (4.6.1) Pide nombre, apellido y edad de una persona, guárdalos en un `struct` y muéstralos en una sola línea separados por comas.
- (4.6.2) Pide datos de 8 personas (nombre, día, mes y año de nacimiento) en un array de `struct`. Luego pregunta repetidamente un número de mes (hasta introducir 0) y muestra quién cumple años ese mes.
- (4.6.3) Almacena hasta 50 personas (nombre, dirección, teléfono, edad) hasta introducir un nombre vacío, y después ofrece un menú repetitivo para listar todos los nombres, filtrar por edad, filtrar por inicial o salir.
- (4.6.4) Mejora `04_06a` para impedir nombres vacíos y tamaños negativos.
- (4.6.5) Amplía `04_06a` con búsqueda parcial sin distinguir mayúsculas ni minúsculas.
- (4.6.6) Amplía 4.6.5 para realizar búsqueda incremental letra a letra (`"j"`, `"ju"`, `"jua"`...).
- (4.6.7) Amplía `04_06a` para permitir borrar una ficha desplazando las posteriores hacia atrás y decrementando `numeroFichas`.
- (4.6.8) Mejora `04_06a` para modificar una ficha por su número, permitiendo pulsar Intro vacío para conservar el valor anterior.
- (4.6.9) Amplía `04_06a` para ordenar las fichas alfabéticamente por nombre aplicando un {{< g "algoritmo" "algoritmo" >}} de ordenación del apartado siguiente.

## Práctica 4.7 · Ordenaciones simples y búsqueda binaria (ampliación) {#p-4-7}

{{< teoriapro "/ud04-arrays-y-cadenas/ud04-teoria#sec-4-7" >}}

- (4.7.1) Pide 6 números en coma flotante y muéstralos ordenados de menor a mayor con el método de ordenación simple que prefieras.
- (4.7.2) Pide 5 nombres y muéstralos ordenados alfabéticamente usando `CompareTo`.
- (4.7.3) Pide números al usuario uno a uno (hasta teclear `"fin"`), mantén el array ordenado tras cada inserción y muéstralo en una línea tras cada nuevo dato.
- (4.7.4) Amplía 4.7.3 con una fase de búsqueda que se detenga en cuanto encuentre el valor buscado o uno mayor que él.
- (4.7.5) Variante de 4.7.4 utilizando búsqueda binaria.
- (4.7.6) Variante de 4.7.3 utilizando `Array.Sort(datos, 0, cantidad)` tras cada inserción.
