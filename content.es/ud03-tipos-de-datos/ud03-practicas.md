---
title: "UD03 · Prácticas"
weight: 2
bookToc: true
---

# UD03 · Prácticas

## Práctica 3.1 · Tipo de datos entero {#p-3-1}

{{< teoriapro "/ud03-tipos-de-datos/ud03-teoria#sec-3-1" >}}

- (3.1.1.1) Calcula el producto de 1.000.000 por 1.000.000 usando una {{< g "variable" "variable" >}} llamada `producto` de tipo `long`. Prueba también a calcularlo usando una variable de tipo `int`.

- (3.1.2.1) Pregunta al usuario su edad, que se guardará en un `byte`. A continuación, le deberás decir que no aparenta tantos años (por ejemplo, `"No aparentas 20 años"`).
- (3.1.2.2) Pide al usuario dos números de dos cifras (`byte`), calcula su multiplicación, que se deberá guardar en un `int`, y muestra el resultado en pantalla.
- (3.1.2.3) Pide al usuario dos números enteros largos (`long`) y muestra su suma, su resta y su producto.

- (3.1.3.1) Crea un programa que use tres variables enteras `x`, `y`, `z`. Sus valores iniciales serán `15`, `-10`, `2147483647`. Se deberá incrementar el valor de estas variables. ¿Qué valores esperas que se obtengan? Contrástalo con el resultado obtenido por el programa.
- (3.1.3.2) ¿Cuál sería el resultado de las siguientes operaciones? `a=5; b=++a; c=a++; b=b*5; a=a*2;` Calcúlalo a mano y luego crea un programa que lo resuelva para comprobar si habías hallado la solución correcta.

- (3.1.4.1) Crea un programa que use tres variables `x`, `y`, `z` con valores iniciales `15`, `-10`, `214`. Deberás incrementar el valor de estas variables en 12 usando el formato abreviado. ¿Qué valores esperas que se obtengan? Contrástalo con el resultado obtenido por el programa.
- (3.1.4.2) ¿Cuál sería el resultado de las siguientes operaciones? `a=5; b=a+2; b-=3; c=-3; c*=2; ++c; a*=b;` Crea un programa que te lo muestre.

## Práctica 3.2 · Tipo de datos real {#p-3-2}

{{< teoriapro "/ud03-tipos-de-datos/ud03-teoria#sec-3-2" >}}

- (3.2.1.1) Crea un programa que muestre el resultado de dividir 3 entre 4, primero usando números enteros y luego usando números de coma flotante.
- (3.2.1.2) ¿Cuál sería el resultado de las siguientes operaciones usando números reales? `a=5; a/=2; a+=1; a*=3; --a;`

- (3.2.2.1) Crea un programa que muestre el resultado de dividir 13 entre 6 usando números enteros, luego usando números de coma flotante de simple precisión y luego con números de doble precisión.
- (3.2.2.2) Calcula el área de un círculo dado su radio, que será un número entero (`área = pi * radio al cuadrado`). Usa datos de doble precisión.

- (3.2.3.1) Calcula el volumen de una esfera dado su radio, que será un número de doble precisión (`volumen = pi * radio al cubo * 4/3`).

- (3.2.3.2) Crea un programa que pida al usuario una distancia (en metros) y el tiempo necesario para recorrerla (como tres números: horas, minutos, segundos), y muestre la velocidad en metros por segundo, en kilómetros por hora y en millas por hora (pista: 1 milla = 1.609 metros).

- (3.2.3.3) Halla las soluciones de una ecuación de segundo grado del tipo `y = Ax² + Bx + C`. *(Pista: la raíz cuadrada de un número `x` se calcula con `Math.Sqrt(x)`.)*

- (3.2.3.4) Si se ingresan `E` euros en el banco a un cierto interés `I` durante `N` años, el dinero obtenido viene dado por la fórmula del interés compuesto: `Resultado = e · (1 + i)`^(`n`). Aplícalo para calcular en cuánto se convierten 1.000 euros al cabo de 10 años al 3% de interés anual.

- (3.2.3.5) Crea un programa que muestre los primeros 20 valores de la {{< g "funcion" "función" >}} `y = x² − 1`.

- (3.2.3.6) Crea un programa que «dibuje» la gráfica de `y = (x − 5)²` para valores de `x` entre 1 y 10. Deberá hacerlo dibujando varios espacios en pantalla y luego un asterisco, dependiendo la cantidad de espacios del valor obtenido para `y` (gráfica «girada» con `y` creciendo hacia la derecha):

  ``` sample-output
                  *
           *
      *
   *
  *
   *
      *
           *
                  *
                           *
  ```

- (3.2.3.7) Escribe un programa que calcule una aproximación de PI mediante la expresión: `pi/4 = 1/1 − 1/3 + 1/5 − 1/7 + 1/9 − 1/11 + 1/13 ...` El usuario deberá indicar la cantidad de términos a utilizar y el programa mostrará todos los resultados hasta esa cantidad de términos. Haz todas las operaciones con `double`.

- (3.2.4.1) Crea un programa que calcule la raíz cuadrada del número que introduzca el usuario. La raíz se deberá calcular como `double`, pero el resultado se mostrará como `float`. *(Recuerda: `Math.Sqrt(x)`.)*
- (3.2.4.2) Crea una nueva versión del programa que calcula una aproximación de PI mediante la expresión `pi/4 = 1/1 − 1/3 + 1/5 − 1/7 + 1/9 − 1/11 + 1/13 (...)` con tantos términos como indique el usuario. Haz todas las operaciones con `double`, pero muestra el resultado como `float`.

- (3.2.5.1) El usuario podrá teclear dos números de hasta 12 cifras significativas. El programa deberá mostrar el resultado de dividir el primer número entre el segundo utilizando tres cifras decimales.
- (3.2.5.2) Crea un programa que use tres variables reales `x`, `y`, `z` de simple precisión. Pide sus valores al usuario y muestra el valor de `x² + y − z` con exactamente dos cifras decimales.
- (3.2.5.3) Calcula el perímetro, área y diagonal de un rectángulo a partir de su ancho y alto (perímetro = suma de los cuatro lados; área = base × altura; diagonal = hipotenusa usando el teorema de Pitágoras). Muestra todos ellos con una cifra decimal.
- (3.2.5.4) Calcula la superficie y el volumen de una esfera a partir de su radio (`superficie = 4 * pi * radio²`; `volumen = 4/3 * pi * radio³`). Usa datos `double` y muestra los resultados con 5 cifras decimales. *(Cuidado: escribe `4.0 / 3` para evitar la división entera.)*

- (3.2.6.1) Crea un programa que pida números (en base 10) al usuario y muestre su equivalente en sistema binario y en hexadecimal. Debe repetirse hasta que el usuario introduzca el número 0.
- (3.2.6.2) Crea un programa que pida al usuario la cantidad de rojo (por ejemplo, 255), verde (por ejemplo, 160) y azul (por ejemplo, 0) de un color, y muestre ese color RGB en notación hexadecimal (por ejemplo, `FFA000`).
- (3.2.6.3) Crea un programa para mostrar los números del 0 al 255 en hexadecimal, en 16 filas de 16 columnas cada una (la primera fila contendrá del 0 al 15 decimal, la segunda del 16 al 31, y así sucesivamente).

- (3.2.6.4) Crea un programa que pida números binarios al usuario y muestre su equivalente en sistema hexadecimal y en decimal. Debe repetirse hasta que el usuario introduzca la palabra `"fin"`.

- (3.2.7.1) Crea un programa que halle y muestre la raíz cuadrada del número que introduzca el usuario. Se repetirá hasta que introduzca 0.
- (3.2.7.2) Diseña un programa que calcule cualquier raíz (de cualquier orden) de un número. El usuario indicará el número (por ejemplo, 2) y el índice de la raíz (por ejemplo, 3 para la raíz cúbica). *(Pista: hallar la raíz cúbica de 2 es lo mismo que elevar 2 a 1/3.)*
- (3.2.7.3) Crea un programa que calcule la distancia entre dos puntos `(x1, y1)` y `(x2, y2)` usando la expresión `d = raíz[ (x1 − x2)² + (y1 − y2)² ]`.
- (3.2.7.4) Crea un programa que pida al usuario un ángulo (en grados) y muestre su seno, coseno y tangente. Recuerda que las funciones trigonométricas esperan el ángulo en radianes (180 grados = PI radianes).

## Práctica 3.3 · Tipo de datos carácter {#p-3-3}

{{< teoriapro "/ud03-tipos-de-datos/ud03-teoria#sec-3-3" >}}

- (3.3.1.1) Crea un programa que pida una letra al usuario y diga si se trata de una vocal.

- (3.3.1.2) Crea un programa que muestre letras alternas (una sí y una no) entre la que teclee el usuario y la `'z'`. Por ejemplo, si el usuario introduce una `'a'`, se escribirá `"aceg..."`.

- (3.3.1.3) Crea un programa que pida al usuario el ancho (por ejemplo, 4), el alto (por ejemplo, 3) y una letra (por ejemplo, `X`), y escriba un rectángulo formado por esa cantidad de letras:

  ``` sample-output
  XXXX
  XXXX
  XXXX
  ```

- (3.3.2.1) Crea un programa que pida al usuario que teclee cuatro letras y las muestre en pantalla juntas, pero en orden inverso y entre comillas dobles. Por ejemplo, si las letras que se teclean son `a`, `l`, `o`, `h`, escribiría `"hola"`.

## Práctica 3.4 · Toma de contacto con las cadenas de texto {#p-3-4}

{{< teoriapro "/ud03-tipos-de-datos/ud03-teoria#sec-3-4" >}}

- (3.4.1) Crea un programa que pida al usuario su nombre y le diga `"Hola"` si se llama `"Juan"`, o bien le diga `"No te conozco"` si teclea otro nombre.
- (3.4.2) Crea un programa que pida al usuario un nombre y una contraseña. La contraseña se debe introducir dos veces; si no coinciden, se avisará al usuario y se volverán a pedir ambas contraseñas tantas veces como sea necesario hasta que coincidan.

## Práctica 3.5 · Los valores «booleanos» {#p-3-5}

{{< teoriapro "/ud03-tipos-de-datos/ud03-teoria#sec-3-5" >}}

- (3.5.1) Crea un programa que use el operador condicional (`? :`) para dar a una variable booleana llamada `iguales` el valor `true` si los dos números tecleados por el usuario son iguales, o `false` si son distintos.
- (3.5.2) Crea una versión alternativa del ejercicio 3.5.1 que use `if` en vez del operador condicional.
- (3.5.3) Crea una versión alternativa del ejercicio 3.5.1 que asigne directamente el valor al booleano a partir de una comparación.
- (3.5.4) Crea un programa que use el operador condicional para dar a una variable booleana llamada `ambosPares` el valor `true` si dos números introducidos por el usuario son pares, o `false` si alguno es impar.
- (3.5.5) Crea una versión alternativa del ejercicio 3.5.4 que use `if` en vez del operador condicional.
- (3.5.6) Crea una versión alternativa del ejercicio 3.5.5 que asigne directamente el valor al booleano a partir de una comparación.

## Práctica 3.6 · Constantes y enumeraciones {#p-3-6}

{{< teoriapro "/ud03-tipos-de-datos/ud03-teoria#sec-3-6" >}}

- (3.6.1) Crea un programa que permita convertir de millas a metros. El valor necesario para la conversión debe estar almacenado en una {{< g "constante" "constante" >}}.

- (3.6.2) Crea una enumeración para los meses del año, desde `ENERO` (con valor 1) hasta `DICIEMBRE` (con valor 12). Muestra el valor numérico correspondiente a `OCTUBRE`.

## Práctica 3.7 · Variables con tipo implícito {#p-3-7}

{{< teoriapro "/ud03-tipos-de-datos/ud03-teoria#sec-3-7" >}}

- (3.7.1) Crea un programa que pida al usuario una cantidad de kilómetros y muestre su equivalencia en millas. El valor de conversión debe estar en una variable definida con `var`.
