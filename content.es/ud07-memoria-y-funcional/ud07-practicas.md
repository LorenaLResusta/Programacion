---
title: "UD07 · Prácticas"
weight: 2
bookToc: true
---

# UD07 · Prácticas

## Práctica 7.2 · Pilas en C#: Stack\<T\> {#p-7-2}

{{< teoriapro "/ud07-memoria-y-funcional/ud07-teoria#sec-7-2" >}}

- (7.2.1) Crea un programa que pida al usuario 5 números enteros y luego los muestre en orden contrario, utilizando una pila.
- (7.2.2) Crea una clase que imite el comportamiento de una pila, pero usando internamente un array (si no lo consigues, no te preocupes; en un apartado posterior veremos una forma de hacerlo).
- (7.2.3) La "notación polaca inversa" es una forma de expresar operaciones que consiste en indicar los operandos antes del correspondiente operador. Por ejemplo, en vez de "3+4" se escribiría "3 4 +". Es una notación que no necesita paréntesis y que se puede resolver usando una pila: si se recibe un dato numérico, éste se guarda en la pila; si se recibe un operador, se obtienen los dos operandos que hay en la cima de la pila, se realiza la operación y se apila su resultado. El proceso termina cuando sólo hay un dato en la pila. Por ejemplo, "3 4 +" se convierte en: apilar 3, apilar 4, sacar dos datos y sumarlos, guardar 7, terminado. Impleméntalo y comprueba si el resultado de "3 4 6 5 - + \* 6 +" es 21.

## Práctica 7.3 · Colas en C#: Queue\<T\> {#p-7-3}

{{< teoriapro "/ud07-memoria-y-funcional/ud07-teoria#sec-7-3" >}}

- (7.3.1) Crea un programa que pida al usuario 5 {{< g "real" "números reales" >}} de doble precisión, los guarde en una cola y luego los muestre en pantalla.
- (7.3.2) Crea un programa que pida frases al usuario, hasta que introduzca una frase vacía. En ese momento, mostrará todas las frases que se habían introducido.

{{< ilustra id="ud07-cola" alt="Una cola de personas: la primera que llegó es la primera en salir y las nuevas se ponen al final." pie="Antes de programar, decide qué lado es la entrada y cuál la salida." >}}

## Práctica 7.4 · Listas en C#: List\<T\> {#p-7-4}

{{< teoriapro "/ud07-memoria-y-funcional/ud07-teoria#sec-7-4" >}}

- (7.4.1) Crea un programa que pida frases al usuario (hasta que introduzca una línea vacía), las almacene en un `List<string>` y luego pregunte de forma repetitiva al usuario qué número de línea desea ver. Terminará cuando el usuario introduzca `"-1"`.
- (7.4.2) Crea un programa que pida frases al usuario (hasta que introduzca una línea vacía), las almacene en un `List<string>` y luego pregunte de forma repetitiva al usuario qué texto desea buscar y muestre las líneas que contienen ese texto. Terminará cuando el usuario introduzca una cadena vacía.
- (7.4.3) Crea un programa que pida frases al usuario (hasta que introduzca una línea vacía), las almacene en un `List<string>`, lo ordene y lo muestre ordenado en pantalla.
- (7.4.4) Crea un programa que pida frases al usuario (hasta que introduzca una línea vacía), las almacene en un `List<string>`, luego muestre en pantalla las líneas impares (primera, tercera, etc.) y finalmente muestre las líneas pares (segunda, cuarta, etc.).
- (7.4.5) Crea una nueva versión de la base de datos de ficheros (nombre, tamaño, etc.) usando una lista genérica (`List<Fichero>`) en vez de un array convencional.

## Práctica 7.5 · Diccionarios (1: SortedList\<TKey, TValue\> ) {#p-7-5}

{{< teoriapro "/ud07-memoria-y-funcional/ud07-teoria#sec-7-5" >}}

- (7.5.1) Crea un programa que, cuando el usuario introduzca el nombre de un número del 1 al 10 en inglés (por ejemplo, "two"), diga su traducción en español (por ejemplo, "dos").
- (7.5.2) Crea un programa que, cuando el usuario introduzca el nombre de un mes en español (por ejemplo, "abril"), muestre su traducción en inglés (por ejemplo, "april").
- (7.5.3) Crea un traductor básico de C# a Pascal, que tenga las traducciones almacenadas en una `SortedList<string, string>` (por ejemplo, `"{"` se convertirá a `"begin"`, `"}"` se convertirá a `"end"`, `"WriteLine"` se convertirá a `"WriteLn"`, `"ReadLine"` se convertirá a `"ReadLn"`, `"void"` se convertirá a `"procedure"` y `"Console."` se convertirá a una cadena vacía). Úsalo para que el usuario teclee (o copie y pegue) un fuente en C# y mostrar su equivalente (que no será perfecto) en Pascal.

## Práctica 7.6 · Diccionarios (2: Dictionary\<TKey, TValue\> ) {#p-7-6}

{{< teoriapro "/ud07-memoria-y-funcional/ud07-teoria#sec-7-6" >}}

- (7.6.1) Crea una versión alternativa del ejercicio 7.5.1, pero almacenando las traducciones en un `Dictionary<string, string>` y usando `TryGetValue`.
- (7.6.2) Crea una versión alternativa del ejercicio 7.5.2, pero almacenando las traducciones en un `Dictionary<string, string>` y usando `TryGetValue`.

## Práctica 7.8 · Los conjuntos: HashSet\<T\> y SortedSet\<T\> {#p-7-8}

{{< teoriapro "/ud07-memoria-y-funcional/ud07-teoria#sec-7-8" >}}

- (7.8.1) Crea un programa que pida al usuario 10 palabras. Después preguntarás una nueva palabra y dirás si está entre las 10 iniciales, empleando para ello un conjunto. La petición de palabras a buscar debe repetirse hasta que se introduzca una cadena vacía.
- (7.8.2) Crea dos `HashSet<string>` con los nombres de los alumnos matriculados en *Programación* y en *Bases de Datos*. Utilizando `UnionWith`, `IntersectWith` y `ExceptWith` (sobre copias para no perder los conjuntos originales), muestra: todos los alumnos distintos entre ambos módulos, los matriculados en ambos y los que solo cursan Programación.

## Práctica 7.9 · Ejemplo: Cómo "imitar" una pila usando arrays (ampliación) {#p-7-9}

{{< teoriapro "/ud07-memoria-y-funcional/ud07-teoria#sec-7-9" >}}

- (7.9.1) Usando esta misma estructura de programa, crea una clase "Cola", que permita introducir datos (números enteros) y obtenerlos en modo FIFO (el primer dato que se introduzca debe ser el primero que se obtenga). Debe tener un método "Encolar" y otro "Desencolar".
- (7.9.2) Crea una clase "ListaOrdenada" de "strings", que almacene un único dato (no un par clave-valor como los `SortedList`). Debe utilizar internamente un array, contener un método "Insertar", que añadirá un nuevo dato en orden en el array, un "Obtener(n)", que obtenga un elemento de la lista (el número "n") sin borrarlo de la lista, y un "Borrar(n)", que elimine el n-ésimo elemento. Deberá almacenar "strings".
- (7.9.3) Crea una pila de `double`, usando internamente un `List<double>` en vez de un array.
- (7.9.4) Crea una cola que almacene un bloque de datos (clase o `struct`, con los campos que tú elijas) usando un `List<T>`.
- (7.9.5) Crea una lista ordenada de `string`, similar a la del ejercicio 7.9.2, pero usando internamente un `List<string>`.
