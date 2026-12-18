---
title: "UD09 · Prácticas"
weight: 2
bookToc: true
---

# UD09 · Prácticas

## Práctica 9.1 · Fecha y hora. Temporización {#p-9-1}

{{< teoriapro "/ud09-bibliotecas-y-winforms/ud09-teoria#sec-9-1" >}}

- (9.1.1) Crea una versión mejorada del ejemplo 09_01a que muestre el nombre del mes (usa un {{< g "array" "array" >}} para almacenar los nombres y accede a la posición correspondiente), la hora, los minutos, los segundos y las décimas de segundo (no las milésimas). Si los minutos o los segundos son inferiores a 10, deberán mostrarse con un cero inicial, de modo que siempre aparezcan con dos cifras.

- (9.1.2) Crea un reloj que se muestre en pantalla y que se actualice cada segundo (usando `Thread.Sleep`). En esta primera aproximación, el reloj se escribirá con `WriteLine`, de modo que aparecerá en la primera línea de pantalla, luego en la segunda, luego en la tercera y así sucesivamente (en el próximo apartado veremos cómo mantenerlo fijo en unas coordenadas).

- (9.1.3) Crea un programa que pida al usuario su fecha de nacimiento y diga de qué día de la semana se trataba usando `.DayOfWeek`.

- (9.1.4) Crea un programa que muestre el calendario del mes actual (pista: primero deberás calcular qué día de la semana es el día 1 de este mes). Deberá ser algo como:

  ``` sample-output
      Abril 2026

  lu ma mi ju vi sá do
         1  2  3  4  5
   6  7  8  9 10 11 12
  13 14 15 16 17 18 19
  20 21 22 23 24 25 26
  27 28 29 30
  ```

- (9.1.5) Crea un programa que muestre el calendario correspondiente al mes y el año que se indiquen como {{< g "parametro" "parámetros" >}} en línea de comandos.

- (9.1.6) Crea un programa que vuelque a un {{< g "fichero" "fichero de texto" >}} el calendario del año que se indique como parámetro en línea de comandos. Deben mostrarse tres meses en anchura: el primer bloque contendrá enero, febrero y marzo; el segundo tendrá abril, mayo y junio y así sucesivamente. *(Requiere manejo de ficheros — Tema 8.)*

- (9.1.7) Crea un programa que pregunte al usuario el día y mes en que nació y le diga cuántos días faltan hasta su próximo cumpleaños.

## Práctica 9.2 · Más posibilidades de la consola {#p-9-2}

{{< teoriapro "/ud09-bibliotecas-y-winforms/ud09-teoria#sec-9-2" >}}

- (9.2.1) Crea un programa que muestre una «pelota» (la letra `O`) rebotando en los bordes de la pantalla. Para que no se mueva demasiado rápido, haz una pausa de 50 milisegundos entre un fotograma de la animación y otro.
- (9.2.2) Crea una versión de la «base de datos de ficheros» (ejemplo 04_06a) que use colores para distinguir los mensajes del programa de las respuestas del usuario y que no necesite pulsar Intro tras escoger cada opción.
- (9.2.3) Crea un programa que permita «dibujar» en consola, moviendo el cursor con las flechas del teclado y pulsando la barra espaciadora para dibujar un punto o borrarlo.
- (9.2.4) Crea una versión del programa de dibujar en consola (9.2.3) que permita escribir más caracteres (por ejemplo, las letras), mostrar ayuda pulsando `F1`, guardar el contenido de la pantalla en un fichero de texto con `F2` o recuperarlo con `F3` *(las opciones F2/F3 requieren ficheros — Tema 8)*.
- (9.2.5) Crea una versión mejorada del programa 9.1.2 (reloj actualizado cada segundo) para que lo dibuje siempre en la esquina superior derecha de la pantalla.
- (9.2.6) Crea un programa que «dibuje» un círculo en consola usando las ecuaciones `x = xCentro + radio * cos(ángulo)` e `y = yCentro + radio * sen(ángulo)`. Si tu área es de 79 columnas × 24 filas, el centro en `SetCursorPosition(x, y)` sería `(40, 12)`.

## Práctica 9.3 · Números aleatorios {#p-9-3}

{{< teoriapro "/ud09-bibliotecas-y-winforms/ud09-teoria#sec-9-3" >}}

- (9.3.1) Crea un programa que imite el lanzamiento de un dado, generando un número al azar entre 1 y 6.
- (9.3.2) Crea un programa que genere un número al azar entre 1 y 100. El usuario tendrá 6 oportunidades para acertarlo.
- (9.3.3) Mejora el programa del ahorcado (4.4.9.3) para que la palabra a adivinar no sea tecleada por un segundo usuario, sino que se escoja al azar de un array de palabras prefijadas (por ejemplo, nombres de ciudades).
- (9.3.4) Crea un programa que genere un array relleno con 100 números enteros al azar entre −10000 y 10000. Luego deberá calcular y mostrar su media.
- (9.3.5) Crea un programa que «dibuje» asteriscos en 100 posiciones al azar de la pantalla. Puedes apoyarte en un array de dos dimensiones (24×79) que primero rellenes y luego muestres, o emplear directamente `Console.SetCursorPosition`.
- (9.3.6) Crea un programa que genere un array de 100 {{< g "real" "números reales" >}} al azar entre −1000 y 1000 con dos cifras decimales (por ejemplo, −123,45). Luego deberá ordenar los datos y mostrarlos.

## Práctica 9.4 · Lectura de directorios {#p-9-4}

{{< teoriapro "/ud09-bibliotecas-y-winforms/ud09-teoria#sec-9-4" >}}

- (9.4.1) Crea un programa que muestre en pantalla el contenido de un fichero de texto cuyo nombre escoja el usuario. Si el usuario no sabe el nombre, podrá pulsar Intro vacío y se le mostrará la lista de ficheros existentes en el directorio actual, para luego volver a preguntarle. *(Requiere lectura de ficheros — Tema 8.)*
- (9.4.2) Crea un programa que genere un nuevo fichero de texto uniendo el contenido de todos los ficheros `.txt` existentes en la carpeta actual. *(Requiere manejo de ficheros — Tema 8.)*
- (9.4.3) Crea un programa que permita «pasear» por la carpeta actual al estilo del clásico *Comandante Norton*: mostrará la lista de ficheros y subdirectorios y permitirá moverse arriba y abajo con las flechas del cursor, resaltando el elemento seleccionado en un color distinto.
- (9.4.4) Mejora el ejercicio 9.4.3 para que muestre los directorios en primer lugar y los ficheros a continuación, y permita entrar en un directorio al pulsar Intro sobre él (actualizando la lista con su contenido).
- (9.4.5) Mejora el ejercicio 9.4.4 para que contenga dos paneles, uno al lado del otro, cada uno mostrando el contenido de un directorio distinto. Al pulsar `Tab` cambiará el panel activo.
- (9.4.6) Mejora el ejercicio 9.4.5 para poder seleccionar ficheros pulsando `Espacio` o `Insert` (mostrándolos en un color distinto y pudiendo deseleccionarlos con la misma tecla). Si se pulsa `F5`, los ficheros seleccionados en el panel activo se copiarán a la carpeta del otro panel.
- (9.4.7) Mejora el ejercicio 9.4.6 para que, mientras se están copiando los ficheros, muestre una barra de progreso de color amarillo indicando el porcentaje completado.

## Práctica 9.5 · Llamadas al sistema {#p-9-5}

{{< teoriapro "/ud09-bibliotecas-y-winforms/ud09-teoria#sec-9-5" >}}

- (9.5.1) Crea un programa que muestre un menú que permita lanzar aplicaciones que uses con frecuencia pulsando una sola tecla (por ejemplo, del 0 al 9).
- (9.5.2) Haz un programa que mida el tiempo que tarda en ejecutarse un proceso indicado como {{< g "parametro" "parámetro" >}} en la línea de comandos.
- (9.5.3) Crea un programa que lance un compresor de línea de comandos (como `7z` o `zip`) para comprimir un fichero escogido por el usuario usando la contraseña `"1234"`.
- (9.5.4) Crea un programa que trate de descomprimir el fichero del ejercicio anterior probando todas las contraseñas numéricas de 4 cifras (`"0000"` a `"9999"`). Sabrás que has acertado cuando `proc.ExitCode == 0` (en los intentos fallidos devolverá un código distinto de cero). Conviene ejecutar el descompresor sin ventana visible para no bloquear el escritorio.
- (9.5.5) Mejora el ejercicio 9.4.3 (versión básica del programa tipo Comandante Norton) para que, al pulsar Intro sobre un fichero, lance la aplicación asociada o el proceso correspondiente.
- (9.5.6) Aplica esta misma mejora al ejercicio 9.4.5 (versión de dos paneles).

## Práctica 9.6 · Datos sobre el entorno {#p-9-6}

{{< teoriapro "/ud09-bibliotecas-y-winforms/ud09-teoria#sec-9-6" >}}

- (9.6.1) Haz un programa que muestre el espacio disponible y total en GB de todas las unidades de disco del equipo. Para ello utiliza `DriveInfo.GetDrives()` (en `System.IO`) y sus propiedades `Name`, `IsReady` (importante en unidades extraíbles), `AvailableFreeSpace` y `TotalSize`.
- (9.6.2) Mejora tu versión más completa del programa «tipo Comandante Norton» para permitir cambiar de unidad de disco (`Alt+F1` para el panel izquierdo, `Alt+F2` para el derecho) y añade una combinación de teclas que muestre información del sistema similar al ejemplo 09_06a.

## Práctica 9.7 · Introducción a las expresiones regulares {#p-9-7}

{{< teoriapro "/ud09-bibliotecas-y-winforms/ud09-teoria#sec-9-7" >}}

- (9.7.1) Crea una {{< g "funcion" "función" >}} que valide códigos postales españoles (5 cifras numéricas, la primera de 0 a 5 y el resto de 0 a 9): devolverá `true` si la cadena recibida como parámetro es un código postal válido.
- (9.7.2) Crea una función que compruebe si una cadena tiene formato básico de correo electrónico válido: una `@` precedida por al menos una letra, seguida por letras o números, un punto y más letras o números.

## Práctica 9.8 · Algunos servicios de red (ampliación) {#p-9-8}

{{< teoriapro "/ud09-bibliotecas-y-winforms/ud09-teoria#sec-9-8" >}}

- (9.8.1) Crea un juego de «3 en raya» en red para dos jugadores, en el que cada jugador escoja un movimiento en turnos alternos viendo ambos el mismo estado del tablero.
- (9.8.2) Crea un programa básico de chat en el que dos usuarios puedan comunicarse sin necesidad de seguir turnos estrictos.
- (9.8.3) Crea un programa que monitorice cambios en una página web comparando el contenido actual con una copia guardada en fichero, avisando al usuario si ha habido cambios.
- (9.8.4) Crea un programa que descargue todo un sitio web partiendo de una URL indicada por el usuario, analizando sus enlaces internos y descargando de forma {{< g "recursividad" "recursiva" >}} las páginas del mismo dominio (sin seguir enlaces externos).
- (9.8.5) Crea un juego de «barquitos» en red para dos jugadores sobre un tablero de 8×8 (4 barcos de longitud 1, 3 de longitud 2, 2 de longitud 3 y 1 de longitud 4, en horizontal o vertical). Por turnos cada jugador dispara a una casilla (p. ej., `B5`) recibiendo «impacto» o «agua», hasta hundir toda la flota rival.
- (9.8.6) Mejora el juego de «barquitos» (9.8.5) para que el aviso de impacto distinga entre «tocado» y «hundido».
- (9.8.7) Mejora el juego de «barquitos» (9.8.6) para permitir aplazar la partida guardando el estado en fichero y reanudarla en la siguiente sesión.
