---
title: "UD05 · Prácticas"
weight: 2
bookToc: true
---

# UD05 · Prácticas

## Práctica 5.2 · Conceptos básicos sobre funciones {#p-5-2}

{{< teoriapro "/ud05-funciones/ud05-teoria#sec-5-2" >}}

- (5.2.1) Crea una función llamada `BorrarPantalla` que borre la pantalla dibujando 25 líneas en blanco. Crea también un `Main` que permita probarla.
- (5.2.2) Crea una función llamada `DibujarCuadrado3x3` que dibuje un cuadrado formado por 3 filas con 3 asteriscos cada una. Incluye un `Main` para probarla.
- (5.2.3) Descompón en funciones la base de datos de ficheros (ejemplo 04_06a) de modo que `Main` sea breve y legible. *(Pista: las {{< g "variable" "variables" >}} compartidas entre varias funciones deben declararse fuera de todas ellas precedidas por `static`.)*

## Práctica 5.3 · Parámetros de una función {#p-5-3}

{{< teoriapro "/ud05-funciones/ud05-teoria#sec-5-3" >}}

- (5.3.1) Crea una función `DibujarCuadrado` que dibuje en pantalla un cuadrado de asteriscos del ancho (y alto) que se indique como parámetro. Completa el programa con un `Main` que permita probarla.
- (5.3.2) Crea una función `DibujarRectangulo` que dibuje en pantalla un rectángulo del ancho y alto que se indiquen como parámetros, en ese orden. Incluye un `Main` para probarla.
- (5.3.3) Crea una función `DibujarRectanguloHueco` que dibuje un rectángulo hueco del ancho y alto indicados, formado por la letra recibida como tercer parámetro. Completa el programa con un `Main` que pida esos datos al usuario.
- (5.3.4) Crea una función `EscribirRepetido` que reciba un carácter y un número, y escriba ese carácter tantas veces como indique el número (en la misma línea).
- (5.3.5) Crea una nueva versión de `DibujarRectangulo` que se apoye en la función `EscribirRepetido` del ejercicio anterior.

## Práctica 5.4 · Valor devuelto por una función. El valor void {#p-5-4}

{{< teoriapro "/ud05-funciones/ud05-teoria#sec-5-4" >}}

- (5.4.1) Crea una función `Cubo` que calcule el cubo de un número real (`float`) indicado como parámetro y devuelva otro `float`. Pruébala con `3.2f` y `5`.
- (5.4.2) Crea una función `Menor` que calcule y devuelva el menor de dos números enteros recibidos como parámetros.
- (5.4.3) Crea una función llamada `Signo` que reciba un número real y devuelva un entero: `-1` si es negativo, `1` si es positivo o `0` si es cero.
- (5.4.4) Crea una función `Inicial` que devuelva la primera letra de una {{< g "string" "cadena de texto" >}}. Pruébala con `"Hola"`.
- (5.4.5) Crea una función `UltimaLetra` que devuelva la última letra de una cadena de texto. Pruébala con `"Hola"`.
- (5.4.6) Crea una función `MostrarPerimSuperfCuadrado` que reciba un número entero y calcule y muestre en pantalla el perímetro y la superficie de un cuadrado con ese lado, sin devolver ningún valor (`void`).

## Práctica 5.5 · Variables locales y variables globales {#p-5-5}

{{< teoriapro "/ud05-funciones/ud05-teoria#sec-5-5" >}}

- (5.5.1) Crea una función `PedirEntero` que reciba el mensaje a mostrar, el valor mínimo aceptable y el valor máximo aceptable. Deberá pedir el valor al usuario tantas veces como sea necesario hasta obtener uno válido y devolverlo. Pruébala pidiendo un año entre 1800 y 2100.

- (5.5.2) Crea una función `EscribirTablaMultiplicar` que reciba un número entero y escriba su tabla de multiplicar desde `n x 0` hasta `n x 10`.

- (5.5.3) Crea una función `EsPrimo` que reciba un número entero y devuelva `true` si es primo o `false` en caso contrario.

- (5.5.4) Crea una función `ContarLetra` que reciba una cadena y una letra, y devuelva cuántas veces aparece esa letra en la cadena (por ejemplo, en `"Barcelona"` la letra `'a'` aparece 2 veces).

- (5.5.5) Crea una función `SumarCifras` que reciba un número entero cualquiera y devuelva la suma de sus dígitos (por ejemplo, para `123` devolverá `6`).

- (5.5.6) Crea una función `DibujarTriangulo` que reciba un carácter y una anchura inicial, y dibuje un triángulo decreciente con ese carácter. Por ejemplo, para `'*'` y `4`:

  ``` sample-output
  ****
  ***
  **
  *
  ```

- (5.5.7) Crea una nueva versión del ejercicio 4.6.3 (datos de 50 personas) desglosando cada funcionalidad en su propia función independiente de `Main`: `PedirDatos`, `MostrarTodos`, `MostrarPorEdad` y `MostrarPorInicial`.

## Práctica 5.7 · Modificación de parámetros {#p-5-7}

{{< teoriapro "/ud05-funciones/ud05-teoria#sec-5-7" >}}

- (5.7.4.1) Crea un programa que pida tu edad tantas veces como sea necesario hasta que introduzcas un valor numérico aceptable, usando `int.TryParse`.

## Práctica 5.8 · El orden no importa {#p-5-8}

{{< teoriapro "/ud05-funciones/ud05-teoria#sec-5-8" >}}

- (5.8.1) Crea una nueva versión del ejercicio 5.7.2.1 en la que la función `Intercambiar` esté declarada después de `Main`.

## Práctica 5.9 · Recursividad {#p-5-9}

{{< teoriapro "/ud05-funciones/ud05-teoria#sec-5-9" >}}

- (5.9.1) Crea una función recursiva que calcule la potencia de un entero elevado a otro entero no negativo (por ejemplo, 5³ = 5 · 5 · 5 = 125). Piensa cuál es el caso base (5⁰ = 1) y cómo pasar del caso `n − 1` al caso `n` (por ejemplo, si sabes 5⁷, cómo calcular 5⁸ a partir de él).
- (5.9.2) Como alternativa, crea la misma función de potencia de forma *iterativa* (no recursiva), usando un bucle `for`.
- (5.9.3) Crea un programa que emplee recursividad para calcular el término *n* de la serie de Fibonacci (los dos primeros elementos valen 1 y cada elemento siguiente es la suma de los dos anteriores).
- (5.9.4) Crea una función recursiva `SumaVector(v, desde, hasta)` que calcule la suma de los elementos de un array de enteros entre las posiciones indicadas.
- (5.9.5) Crea una función recursiva que calcule el mayor de los elementos de un array de enteros.
- (5.9.6) Crea una función recursiva `Invertir(cadena)` que devuelva una cadena del revés (por ejemplo, de `"Hola"` devolvería `"aloH"`).
- (5.9.7) Crea, tanto de forma recursiva como iterativa, una función que diga si una cadena es simétrica (un palíndromo), como `"OSO"`, `"RADAR"` o `"DABALEARROZALAZORRAELABAD"`.
- (5.9.8) Crea una función recursiva que calcule el máximo común divisor (MCD) de dos enteros positivos mediante el algoritmo de Euclides: si `r = m % n` es 0, el MCD es `n`; en caso contrario, el MCD es `MCD(n, r)`.
- (5.9.9) Crea dos funciones (una iterativa y otra recursiva) que indiquen si un texto es subcadena de otro, analizando letra a letra sin usar `Contains` ni `IndexOf`.
- (5.9.10) Crea una función recursiva que reciba una cadena y una subcadena y devuelva cuántas veces aparece la subcadena como *subsecuencia* respetando el orden de sus letras (por ejemplo, `"hola"` en `"Hhoola"` aparece 4 veces; en `"hobla"`, 1 vez; en `"ohla"`, 0 veces).
- (5.9.11) Implementa el algoritmo recursivo de ordenación **Quicksort**: elige un pivote, recoloca los menores a su izquierda y los mayores a su derecha, y ordena recursivamente ambas mitades (caso base: subarrays de tamaño 0 o 1).

## Práctica 5.10 · Parámetros y valor de retorno de Main {#p-5-10}

{{< teoriapro "/ud05-funciones/ud05-teoria#sec-5-10" >}}

- (5.10.1) Crea un programa llamado `suma` que sume los números pasados como argumentos en línea de comandos: con `suma 2 3` responderá `5`, con `suma 2` responderá `2`, y sin argumentos mostrará `"No hay suficientes datos"` y devolverá el código de error `1`.
- (5.10.2) Crea una calculadora de consola llamada `calcula` que sume, reste, multiplique o divida los dos números recibidos como argumentos (por ejemplo, `calcula 2 + 3` o `calcula 5 * 60`).
- (5.10.3) Crea una variante del ejercicio 5.10.2 en la que `Main` devuelva `1` si el operador no es válido o `0` si es correcto.
- (5.10.4) Crea una variante del ejercicio 5.10.3 en la que `Main` devuelva además el código `2` si alguno de los dos operandos no es un número válido.

## Práctica 5.11 · Parámetros con valores por defecto y con nombre {#p-5-11}

{{< teoriapro "/ud05-funciones/ud05-teoria#sec-5-11" >}}

- (5.11.1) Crea una función `DibujarRecuadro` que dibuje un recuadro del ancho, alto y carácter indicados. El carácter será opcional (por defecto `'#'`) y el alto también será opcional (por defecto `3`). Pruébala desde `Main` con 1, 2 y 3 argumentos.
- (5.11.2) Crea un segundo programa que invoque `DibujarRecuadro` pasando los argumentos con nombre en orden inverso (primero el carácter, luego el alto y finalmente el ancho).

## Práctica 5.12 · Contacto con las expresiones lambda (ampliación) {#p-5-12}

{{< teoriapro "/ud05-funciones/ud05-teoria#sec-5-12" >}}

- (5.12.1) Calcula la suma de los elementos positivos de un array de enteros (ignorando los negativos) usando una expresión lambda y `Array.ForEach`.
- (5.12.2) Crea un array con las raíces cuadradas de los números contenidos en otro array de {{< g "real" "números reales" >}}, empleando `Array.ConvertAll` y una expresión lambda.
