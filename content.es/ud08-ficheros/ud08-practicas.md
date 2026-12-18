---
title: "UD08 · Prácticas"
weight: 2
bookToc: true
---

# UD08 · Prácticas

## Práctica 8.1 · Escritura en un fichero de texto {#p-8-1}

{{< teoriapro "/ud08-ficheros/ud08-teoria#sec-8-1" >}}

- (8.1.1) Crea un programa que vaya leyendo las frases que el usuario teclea y las guarde en un fichero de texto llamado `"registroDeUsuario.txt"`. Terminará cuando la frase introducida sea `"fin"` (esa frase no deberá guardarse en el fichero).
- (8.1.2) Crea una versión de una pequeña base de datos de ficheros (nombre, tamaño en KB, etc.), de modo que todos los datos se vuelquen a un fichero de texto al terminar la ejecución del programa. Deberás decidir qué formato usar, por ejemplo:
  - Cada campo en una línea, con una línea en blanco adicional tras cada registro.
  - Cada campo en una línea, pero sin línea en blanco que actúe de separador.
  - Todos los campos de cada registro en una misma línea, empleando un carácter poco habitual que actúe de separador de campos.
  - Cada registro en una línea, además de una primera línea adicional que contenga la cantidad de registros que se van a volcar, para facilitar la lectura.
  - Cualquier otra alternativa que te parezca razonable.
- (8.1.3) Amplía un proyecto de gestión de libros (clase `Libro` con título, autor, ubicación, etc.), de modo que todos los datos se vuelquen a un fichero de texto al terminar la ejecución del programa. Nuevamente, tú decides el formato que emplearás.

## Práctica 8.2 · Lectura de una línea de un fichero de texto {#p-8-2}

{{< teoriapro "/ud08-ficheros/ud08-teoria#sec-8-2" >}}

- (8.2.1) Crea un programa que lea las tres primeras líneas del fichero creado en el ejercicio 8.1.1 (`"registroDeUsuario.txt"`) y las muestre en pantalla, usando `StreamReader` dentro de un bloque `using`.

## Práctica 8.3 · Lectura hasta el final del fichero {#p-8-3}

{{< teoriapro "/ud08-ficheros/ud08-teoria#sec-8-3" >}}

- (8.3.1) Prepara un programa que pregunte un nombre de fichero y muestre en pantalla el contenido de ese fichero, haciendo una pausa después de cada 24 líneas, para que dé tiempo a leerlo. Cuando el usuario pulse la tecla Intro, se mostrarán las siguientes 24 líneas, y así sucesivamente hasta que termine el fichero. Pista: puedes usar `Console.ReadLine()` para hacer esa pausa.
- (8.3.2) Amplía la base de datos de ficheros (ejercicio 8.1.2), de modo que los datos se lean desde fichero (si existe) en el momento de lanzar el programa (puedes usar `try-catch` para que el programa no falle en el momento inicial, en el que quizá todavía no existan datos en fichero; dentro de poco veremos formas alternativas de saber si existe; si no recuerdas el manejo de `try-catch`, puedes repasar el tema de control de flujo o adelantar un momento al apartado 8.9).
- (8.3.3) Amplía el proyecto Libro (ejercicio 8.1.3), de modo que los datos se lean desde fichero (si existe) en el momento de poner el programa en marcha.
- (8.3.4) Crea un programa que pida al usuario el nombre de un fichero de texto y una frase a buscar, y que muestre en pantalla todas las líneas de ese fichero que contengan esa frase. Cada frase se debe preceder del número de línea (la primera línea del fichero será la 1, la segunda será la 2, y así sucesivamente). Al final de la lectura se debe avisar, en caso de que no se haya encontrado el texto buscado.
- (8.3.5) Crea un programa que pida al usuario el nombre de un fichero de texto y muestre en orden inverso las líneas que lo forman, empleando una pila.
- (8.3.6) Crea un programa que lea el contenido de un fichero de texto, lo almacene línea por línea en una cola, luego muestre este contenido en pantalla y finalmente lo vuelque a otro fichero de texto.
- (8.3.7) Crea un programa que lea el contenido de un fichero de texto, lo almacene línea por línea en un `List<string>`, y luego pregunte de forma repetitiva al usuario qué línea desea ver y la muestre en pantalla. Terminará cuando el usuario introduzca el número de línea `"-1"`.
- (8.3.8) Crea un programa que lea el contenido de un fichero de texto, lo almacene línea por línea en un `List<string>`, y luego pregunte de forma repetitiva al usuario qué texto desea buscar y muestre las líneas que contienen ese texto. Terminará cuando el usuario introduzca una cadena vacía.
- (8.3.9) Crea un programa que lea el contenido de un fichero de texto, lo almacene línea por línea en un `List<string>`, lo ordene y lo muestre ordenado en pantalla.
- (8.3.10) Crea un programa que lea el contenido de un fichero de texto, lo almacene línea por línea en un `List<string>`, lo ordene y vuelque a un nuevo fichero las líneas que no estén duplicadas.
- (8.3.11) Crea un programa que lea el contenido de un fichero de texto, lo almacene línea por línea en un `List<string>`, luego muestre en pantalla las líneas impares (primera, tercera, etc.) y finalmente vuelque a otro fichero de texto las líneas pares (segunda, cuarta, etc.).

## Práctica 8.4 · Añadir a un fichero existente {#p-8-4}

{{< teoriapro "/ud08-ficheros/ud08-teoria#sec-8-4" >}}

- (8.4.1) Un programa que pida al usuario que teclee frases, y las almacene en el fichero `"log.txt"`, que puede existir anteriormente (y que no deberá borrarse, sino añadir al final de su contenido). Cada sesión acabará cuando el usuario pulse Intro sin teclear nada.

## Práctica 8.5 · Leer a un array y guardar desde un array {#p-8-5}

{{< teoriapro "/ud08-ficheros/ud08-teoria#sec-8-5" >}}

- (8.5.1) Crea una nueva versión del ejercicio 8.3.4: un programa que pida al usuario el nombre de un fichero de texto y una frase a buscar, y que muestre en pantalla todas las líneas de ese fichero que contengan esa frase. Cada frase se debe preceder del número de línea (la primera línea del fichero será la 1, la segunda será la 2, y así sucesivamente). Al final de la lectura se debe avisar, en caso de que no se haya encontrado el texto buscado. Debes leer todos los datos a un array.
- (8.5.2) Crea una nueva versión del ejercicio 8.3.5: un programa que pida al usuario el nombre de un fichero de texto y muestre en orden inverso las líneas que lo forman, tras leer todo su contenido a un array.
- (8.5.3) Crea un programa que lea el contenido de un fichero de texto, lo almacene en un array, lo ordene y lo vuelque a un nuevo fichero.

## Práctica 8.6 · Leer y escribir con una única cadena de texto {#p-8-6}

{{< teoriapro "/ud08-ficheros/ud08-teoria#sec-8-6" >}}

- (8.6.1) Crea un programa que pida al usuario el nombre de un fichero de texto, lea todas sus líneas en una única cadena de texto (con `ReadToEnd` o `ReadAllText`), y diga cuántas veces contiene la letra `"a"` (independientemente de si está en mayúsculas o minúsculas).

## Práctica 8.7 · Ficheros en otras carpetas {#p-8-7}

{{< teoriapro "/ud08-ficheros/ud08-teoria#sec-8-7" >}}

- (8.7.1) Crea un programa que pida al usuario pares de números enteros y escriba su suma (con el formato `"20 + 3 = 23"`) en pantalla y en un fichero llamado `"sumas.txt"`, que se encontrará en un subdirectorio llamado `"resultados"` (créalo con `Directory.CreateDirectory` si no existe). Cada vez que se ejecute el programa, deberá añadir los nuevos resultados a continuación de los resultados de las ejecuciones anteriores.

## Práctica 8.8 · Saber si un fichero existe {#p-8-8}

{{< teoriapro "/ud08-ficheros/ud08-teoria#sec-8-8" >}}

- (8.8.1) Mejora el ejercicio 8.5.1 (buscar texto en un fichero) para que compruebe antes si el fichero existe, y muestre un mensaje de aviso en caso de que no sea así.

## Práctica 8.9 · Más comprobaciones de errores: excepciones {#p-8-9}

{{< teoriapro "/ud08-ficheros/ud08-teoria#sec-8-9" >}}

- (8.9.1) Un programa que pida al usuario el nombre de un fichero de origen y el de un fichero de destino, y que vuelque al segundo fichero el contenido del primero, convertido a mayúsculas. Se debe controlar los posibles errores, como que el fichero de origen no exista, o que el fichero de destino no se pueda crear.
- (8.9.2) Un programa que pida al usuario repetidamente pares de números y la operación a realizar con ellos (`+`, `-`, `*`, `/`) y guarde en un fichero `"calculadora.txt"` el resultado de dichos cálculos (con la forma `"15 * 6 = 90"`). Debe controlar los posibles errores, como que los datos no sean numéricos, la división entre cero, o que el fichero no se haya podido crear.
