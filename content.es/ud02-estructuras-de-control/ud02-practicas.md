---
title: "UD02 · Prácticas"
weight: 2
bookToc: true
---

# UD02 · Prácticas

## Práctica 2.1 · Estructuras alternativas {#p-2-1}

{{< teoriapro "/ud02-estructuras-de-control/ud02-teoria#sec-2-1" >}}

- (2.1.1.1) Crea un programa que pida al usuario un número entero y diga si es par *(pista: habrá que comprobar si el resto que se obtiene al dividir entre dos es cero: `if (x % 2 == 0) ...`)*.
- (2.1.1.2) Crea un programa que pida al usuario dos números enteros y diga cuál es el mayor de ellos.
- (2.1.1.3) Crea un programa que pida al usuario dos números enteros y diga si el primero es múltiplo del segundo *(pista: igual que en el ejercicio 2.1.1.1, habrá que ver si el resto de la división es cero: `a % b == 0`)*.

- (2.1.2.1) Crea un programa que pida al usuario un número entero. Si es múltiplo de 10, informará al usuario y pedirá un segundo número, para decir a continuación si este segundo número también es múltiplo de 10.

- (2.1.3.1) Crea un programa que multiplique dos números enteros de la siguiente forma: pedirá al usuario un primer número entero. Si el número que se teclee es 0, escribirá en pantalla `"El producto de 0 por cualquier número es 0"`. Si se ha tecleado un número distinto de cero, se pedirá al usuario un segundo número y se mostrará el producto de ambos.
- (2.1.3.2) Crea un programa que pida al usuario dos números enteros. Si el segundo no es cero, mostrará el resultado de dividir el primero entre el segundo. Por el contrario, si el segundo número es cero, escribirá `"Error: No se puede dividir entre cero"`.

- (2.1.4.1) Mejora la solución al ejercicio 2.1.3.1, usando `else`.
- (2.1.4.2) Mejora la solución al ejercicio 2.1.3.2, usando `else`.

- (2.1.5.1) Crea un programa que pida al usuario un número entero y responda si es múltiplo de 2 o de 3.
- (2.1.5.2) Crea un programa que pida al usuario un número entero y responda si es múltiplo de 2 y de 3 simultáneamente.
- (2.1.5.3) Crea un programa que pida al usuario un número entero y responda si es múltiplo de 2 pero no de 3.
- (2.1.5.4) Crea un programa que pida al usuario un número entero y responda si no es múltiplo de 2 ni de 3.
- (2.1.5.5) Crea un programa que pida al usuario dos números enteros y diga si ambos son pares.
- (2.1.5.6) Crea un programa que pida al usuario dos números enteros y diga si (al menos) uno es par.
- (2.1.5.7) Crea un programa que pida al usuario dos números enteros y diga si uno y sólo uno es par.
- (2.1.5.8) Crea un programa que pida al usuario dos números enteros y diga `"Uno de los números es positivo"`, `"Los dos números son positivos"` o bien `"Ninguno de los números es positivo"`, según corresponda.
- (2.1.5.9) Crea un programa que pida al usuario tres números y muestre cuál es el mayor de los tres.
- (2.1.5.10) Crea un programa que pida al usuario dos números enteros y diga si son iguales o, en caso contrario, cuál es el mayor de ellos.

- (2.1.6.1) Crea una variante del ejemplo `Ejemplo_02_01_06a`, en la que la comparación de igualdad sea correcta y en la que las {{< g "variable" "variables" >}} aparezcan en el lado derecho de la comparación y los números en el lado izquierdo.

- (2.1.7.1) Crea un programa que use el operador condicional para mostrar el valor absoluto de un número de la siguiente forma: si el número es positivo, se mostrará tal cual; si es negativo, se mostrará cambiado de signo.
- (2.1.7.2) Usa el operador condicional para calcular el menor de dos números.

- (2.1.8.1) Crea un programa que pida un número del 1 al 10 al usuario, y escriba el nombre de ese número, usando `switch` (por ejemplo, si introduce `"1"`, el programa escribirá `"uno"`).
- (2.1.8.2) Crea un programa que lea una letra tecleada por el usuario y diga si se trata de un signo de puntuación (`.`, `,`, `;`, `:`), una cifra numérica (del 0 al 9) o algún otro carácter, usando `switch` *(pista: necesitarás usar un dato de tipo `char`)*.
- (2.1.8.3) Crea un programa que lea una letra tecleada por el usuario y diga si se trata de una vocal, una cifra numérica o una consonante, usando `switch`.
- (2.1.8.4) Repite el ejercicio 2.1.8.1, empleando `if` en lugar de `switch`.
- (2.1.8.5) Repite el ejercicio 2.1.8.2, empleando `if` en lugar de `switch` *(pista: como las cifras numéricas del 0 al 9 están ordenadas, no hace falta comprobar los 10 valores, sino que se puede hacer con `if ((simbolo >= '0') && (simbolo <= '9'))`)*.
- (2.1.8.6) Repite el ejercicio 2.1.8.3, empleando `if` en lugar de `switch`.
- (2.1.8.7) Pide al usuario el número de un día de la semana y escribe su nombre (por ejemplo, si escribe `2`, la respuesta debería ser `"Martes"`). Hazlo primero con `if` y después con `switch`.
- (2.1.8.8) Pide al usuario un número de mes y escribe su nombre (por ejemplo, si escribe `3`, la respuesta debería ser `"Marzo"`), usando `switch`.

## Práctica 2.2 · Estructuras repetitivas {#p-2-2}

{{< teoriapro "/ud02-estructuras-de-control/ud02-teoria#sec-2-2" >}}

- (2.2.1.1.1) Crea un programa que pida al usuario su contraseña (numérica). Deberá terminar cuando introduzca como contraseña el número `1111`, pero volvérsela a pedir tantas veces como sea necesario.
- (2.2.1.1.2) Crea un «calculador de cuadrados»: pedirá al usuario un número y mostrará su cuadrado. Se repetirá mientras el número introducido no sea cero (usa `while` para conseguirlo).
- (2.2.1.1.3) Crea un programa que pida de forma repetitiva pares de números al usuario. Tras introducir cada par de números, responderá si el primero es múltiplo del segundo. Se repetirá mientras los dos números sean distintos de cero (terminará cuando uno de ellos sea cero).
- (2.2.1.1.4) Crea una versión mejorada del programa anterior que, tras introducir cada par de números, responderá si el primero es múltiplo del segundo, o el segundo es múltiplo del primero, o ninguno de ellos es múltiplo del otro.

- (2.2.1.2.1) Crea un programa que escriba en pantalla los números del 1 al 10, usando `while`.
- (2.2.1.2.2) Crea un programa que escriba en pantalla los números pares del 26 al 10 (descendiendo), usando `while`.
- (2.2.1.2.3) Crea un programa que calcule cuántas cifras tiene un número entero positivo *(pista: se puede hacer dividiendo varias veces entre 10)*.
- (2.2.1.2.4) Haz un programa que muestre tantos asteriscos (en la misma línea) como indique el usuario.

- (2.2.2.1) Crea un programa que pida números positivos al usuario, y vaya calculando y mostrando la suma de todos ellos (terminará cuando se teclee un número negativo o cero).
- (2.2.2.2) Crea un programa que escriba en pantalla los números del 1 al 10, usando `do..while`.
- (2.2.2.3) Crea un programa que escriba en pantalla los números pares del 26 al 10 (descendiendo), usando `do..while`.
- (2.2.2.4) Crea un programa que pida al usuario su identificador y su contraseña (ambos numéricos), y no le permita seguir hasta que introduzca como identificador `1234` y como contraseña `1111`.
- (2.2.2.5) Crea un programa que pida al usuario su identificador y su contraseña, y no le permita seguir hasta que introduzca como nombre `"Pedro"` y como contraseña `"Peter"`.

- (2.2.3.1) Crea un programa que muestre los números del 10 al 20, ambos incluidos, usando `for`.
- (2.2.3.2) Crea un programa que escriba en pantalla los números del 1 al 50 que sean múltiplos de 3 *(pista: habrá que recorrer todos esos números y ver si el resto de la división entre 3 resulta 0)*.
- (2.2.3.3) Crea un programa que muestre los números del 100 al 200 (ambos incluidos) que sean divisibles entre 7 y a la vez entre 3.
- (2.2.3.4) Crea un programa que muestre la tabla de multiplicar del 9.
- (2.2.3.5) Crea un programa que muestre los primeros ocho números pares: `2 4 6 8 10 12 14 16` *(pista: en cada pasada habrá que aumentar de 2 en 2, o bien mostrar el doble del valor que hace de contador)*.
- (2.2.3.6) Crea un programa que muestre los números del 15 al 5, descendiendo *(pista: en cada pasada habrá que descontar 1, por ejemplo haciendo `i = i - 1`, que se puede abreviar `i--`)*.

- (2.2.4.1) Crea un programa que contenga un bucle sin fin que escriba `"Hola "` en pantalla, sin avanzar de línea.
- (2.2.4.2) Crea un programa que contenga un bucle sin fin que muestre los números enteros positivos a partir del uno, separados por un espacio en blanco.

- (2.2.5.1) Crea un programa que escriba 4 veces los números del 1 al 5, en una misma línea, usando `for`: `12345123451234512345`.
- (2.2.5.2) Crea un programa que escriba 4 veces los números del 1 al 5, en una misma línea, usando `while`: `12345123451234512345`.
- (2.2.5.3) Crea un programa que, para los números entre el 10 y el 20 (ambos incluidos), diga si son divisibles entre 5, si son divisibles entre 6 y si son divisibles entre 7, usando dos bucles anidados.

- (2.2.6.1) Crea un programa que escriba 4 líneas de texto, cada una de las cuales estará formada por los números del 1 al 5.

- (2.2.6.2) Crea un programa que pida al usuario el ancho (por ejemplo, 4) y el alto (por ejemplo, 3) y escriba un rectángulo formado por esa cantidad de asteriscos:

  ``` sample-output
  ****
  ****
  ****
  ```

- (2.2.6.3) Haz un programa que dibuje un cuadrado de asteriscos, cuyo ancho (y alto, que tendrá el mismo valor) será introducido por el usuario.

- (2.2.6.4) Crea un triángulo de asteriscos, que mostrará uno en la primera fila, dos en la segunda, tres en la tercera y así sucesivamente, hasta llegar al tamaño indicado por el usuario.

- (2.2.6.5) Dibuja un triángulo de asteriscos descendente. Por ejemplo, si el usuario escoge `4` como tamaño, la primera fila tendrá 4 asteriscos, la segunda tendrá 3, la siguiente tendrá 2 y la última tendrá 1.

- (2.2.7.1) Crea un programa que muestre las letras de la `Z` (mayúscula) a la `A` (mayúscula, descendiendo).
- (2.2.7.2) Crea un programa que muestre 5 veces las letras de la `L` (mayúscula) a la `N` (mayúscula), en la misma línea, empleando dos `for` anidados.

- (2.2.8.1) Crea un programa que escriba 6 líneas de texto, cada una de las cuales estará formada por los números del 1 al 7. Debes usar dos variables llamadas `linea` y `numero`, y ambas deben estar declaradas en el `for`.
- (2.2.8.2) Crea un programa que pida al usuario el ancho (por ejemplo, 4) y el alto (por ejemplo, 3) y escriba un rectángulo formado por esa cantidad de asteriscos, como en el ejercicio 2.2.6.2. Deberás usar las variables `ancho` y `alto` para los datos que pidas al usuario, y las variables `filaActual` y `columnaActual` (declaradas en el `for`) para el bloque repetitivo.

- (2.2.9.1) Crea un programa que pida un número al usuario y escriba los múltiplos de 9 que haya entre 1 y ese número. Debes usar llaves en todas las estructuras de control, aunque sólo incluyan una sentencia.
- (2.2.9.2) Crea un programa que pida al usuario dos números y escriba sus divisores comunes. Debes usar llaves en todas las estructuras de control, aunque sólo incluyan una sentencia.

- (2.2.10.1) Crea un programa que pida al usuario dos números y escriba su máximo común divisor *(pista: una solución lenta pero sencilla es probar con un `for` todos los números descendiendo a partir del menor de ambos, hasta llegar a 1; cuando encuentres un número que sea divisor de ambos, interrumpe la búsqueda con `break`)*.
- (2.2.10.2) Crea un programa que pida al usuario dos números y escriba su mínimo común múltiplo *(pista: una solución lenta pero sencilla es probar con un `for` todos los números a partir del mayor de ambos, de forma creciente; cuando encuentres un número que sea múltiplo de ambos, interrumpes la búsqueda con `break`)*.
- (2.2.10.3) Crea una versión alternativa del ejercicio 2.2.10.1 (máximo común divisor) usando `while`, en vez de `for` y `break`.
- (2.2.10.4) Crea una versión alternativa del ejercicio 2.2.10.2 (mínimo común múltiplo) usando `while`, en vez de `for` y `break`.

- (2.2.11.1) Crea un programa que escriba los números del 20 al 10, descendiendo, excepto el 13, usando `continue`.
- (2.2.11.2) Crea un programa que escriba los números pares del 2 al 106, excepto los que sean múltiplos de 10, usando `continue`.
- (2.2.11.3) Crea una versión alternativa del ejercicio 2.2.11.1, que no utilice `continue` sino el `if` contrario.
- (2.2.11.4) Crea una versión alternativa del ejercicio 2.2.11.2, que no emplee `continue` sino el `if` contrario.

- (2.2.12.1) Crea un programa que escriba los números del 100 al 200, separados por un espacio, sin avanzar de línea, usando `for`. En la siguiente línea, vuelve a escribirlos usando `while`.
- (2.2.12.2) Crea un programa que escriba los números pares del 20 al 10, descendiendo, excepto el 14, primero con `for` y luego con `while`.

- (2.2.14.1) Crea un programa que escriba los números del 1 al 10, separados por un espacio, sin avanzar de línea. No puedes usar `for`, ni `while`, ni `do..while`, sólo `if` y `goto`.

## Práctica 2.3 · foreach {#p-2-3}

{{< teoriapro "/ud02-estructuras-de-control/ud02-teoria#sec-2-3" >}}

- (2.3.1) Crea un programa que cuente cuántas veces aparece la letra `'a'` en una frase que teclee el usuario, utilizando `foreach`.

## Práctica 2.5 · Una alternativa para el control de errores: las excepciones {#p-2-5}

{{< teoriapro "/ud02-estructuras-de-control/ud02-teoria#sec-2-5" >}}

- (2.5.1) Crea un programa que pregunte al usuario su edad y su año de nacimiento. Si la edad que introduce no es un número válido, mostrará un mensaje de aviso y se detendrá. Lo mismo ocurrirá si el año de nacimiento no es un número válido.
- (2.5.2) Crea un programa que pregunte al usuario su edad y su año de nacimiento. Si la edad que introduce no es un número válido, mostrará un mensaje de aviso, pero aun así le preguntará su año de nacimiento.
