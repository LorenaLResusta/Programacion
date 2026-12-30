---
title: "UD04 · Teoría"
weight: 1
bookToc: true
---

# UD04 · Arrays, estructuras y cadenas de texto

## 4.1. Conceptos básicos sobre arrays o tablas {#sec-4-1}

### 4.1.1. Definición de un array y acceso a los datos {#sec-4-1-1}

Un **{{< g "array" "array" >}}** (tabla o vector) es un conjunto de elementos del **mismo tipo** almacenados bajo un mismo nombre, a los que se accede mediante su índice numérico. En C# los índices comienzan siempre en **0** (un array de 4 elementos tiene índices `0, 1, 2, 3`). Por convenio, sus nombres se escriben en plural:

**Declaración y acceso a elementos de un array**

{{< ilustra id="ud04-array" alt="Un array de cuatro enteros dibujado como cuatro casillas seguidas, con los índices 0, 1, 2 y 3. Pedir el índice 4 da error porque no existe." pie="El primer índice es 0, así que el último es siempre el tamaño menos uno." >}}

```csharp
int[] ejemplo;              // Declaración del array
ejemplo = new int[4];       // Reserva de espacio para 4 enteros

// Declaración y reserva en una sola línea:
int[] datos = new int[100];
ejemplo[0] = 15;            // Acceso al primer elemento (índice 0)
```

**Ejemplo_04_01_01a.cs**

```csharp
// Ejemplo_04_01_01a.cs
// Primer ejemplo de tablas (arrays)

using System;

class Ejemplo_04_01_01a
{
    static void Main()
    {
        int[] numeros = new int[5];  // Un array de 5 números enteros
        int suma;

        numeros[0] = 200;            // Les damos valores
        numeros[1] = 150;
        numeros[2] = 100;
        numeros[3] = -50;
        numeros[4] = 300;
        suma = numeros[0] + numeros[1] + numeros[2] + numeros[3] + numeros[4];
        Console.WriteLine("Su suma es {0}", suma);
        // Nota: esta forma es incómoda e ineficiente; la mejoraremos con bucles.
    }
}
```

### 4.1.2. Valor inicial de un array {#sec-4-1-2}

Si conocemos todos sus valores desde el principio, podemos inicializar el array directamente entre llaves `{ ... }` (el compilador deduce el tamaño automáticamente):

**Ejemplo_04_01_02a.cs**

```csharp
// Ejemplo_04_01_02a.cs
// Valores iniciales de un array con llaves {}

using System;

class Ejemplo_04_01_02a
{
    static void Main()
    {
        // Forma abreviada (equivalente a: new int[5] { 200, 150, 100, -50, 300 })
        int[] numeros = { 200, 150, 100, -50, 300 };

        int suma = numeros[0] + numeros[1] + numeros[2] + numeros[3] + numeros[4];
        Console.WriteLine("Su suma es {0}", suma);
    }
}
```

### 4.1.3. Recorriendo los elementos de una tabla {#sec-4-1-3}

Para evitar repetir acceso a cada posición manualmente, recorremos el array con un {{< g "bucle" "bucle" >}} `for` (la forma más idiomática es `for (int i = 0; i < 5; i++)`):

**Ejemplo_04_01_03a.cs**

```csharp
// Ejemplo_04_01_03a.cs
// Valores iniciales y recorrido con "for"

using System;

class Ejemplo_04_01_03a
{
    static void Main()
    {
        int[] numeros = { 200, 150, 100, -50, 300 };
        int suma = 0;

        for (int i = 0; i < 5; i++)
            suma += numeros[i];

        Console.WriteLine("Su suma es {0}", suma);
    }
}
```

De igual modo, cuando los datos los introduce el usuario los leemos con un bucle:

**Ejemplo_04_01_03b.cs**

```csharp
// Ejemplo_04_01_03b.cs
// Introducción repetitiva de datos en un array

using System;

class Ejemplo_04_01_03b
{
    static void Main()
    {
        int[] numeros = new int[5];
        int suma = 0;

        for (int i = 0; i < 5; i++)
        {
            Console.Write("Introduce el dato número {0}: ", i + 1);
            numeros[i] = Convert.ToInt32(Console.ReadLine());
        }

        for (int i = 0; i < 5; i++)
            suma += numeros[i];

        Console.WriteLine("Su suma es {0}", suma);
    }
}
```

### 4.1.4. Operaciones habituales: buscar, máximo, añadir, insertar y borrar {#sec-4-1-4}

Cuando un array tiene capacidad máxima fija pero se llena progresivamente usando un contador `cantidad`, hablamos de un **array sobredimensionado** (más adelante veremos `List<T>`, que crece dinámicamente). Estas son las cinco operaciones esenciales:

**Patrones básicos sobre arrays**

```csharp
// 1. Búsqueda correcta (suponiendo inicialmente que no está)
bool encontrado = false;
for (int i = 0; i < cantidad; i++)
    if (datos[i] == 15)
        encontrado = true;

// 2. Búsqueda de máximo (inicializando con el PRIMER elemento, nunca con 0)
int maximo = datos[0];
for (int i = 1; i < cantidad; i++)
    if (datos[i] > maximo)
        maximo = datos[i];

// 3. Añadir al final de un array sobredimensionado
if (cantidad < capacidad)
{
    datos[cantidad] = 6;
    cantidad++;
}

// 4. Insertar en una posición (comprobando capacidad y rango; desplazar a la derecha)
if (cantidad < capacidad && posicionInsertar >= 0 && posicionInsertar <= cantidad)
{
    for (int i = cantidad; i > posicionInsertar; i--)
        datos[i] = datos[i - 1];
    datos[posicionInsertar] = 30;
    cantidad++;
}

// 5. Borrar de una posición (comprobando rango; desplazar hacia la izquierda)
if (posicionBorrar >= 0 && posicionBorrar < cantidad)
{
    for (int i = posicionBorrar; i < cantidad - 1; i++)
        datos[i] = datos[i + 1];
    cantidad--;
}
```

> **Dos errores clásicos a evitar:**
>
> - Al buscar un dato, **no pongas `else encontrado = false;`** dentro del `for`, o solo comprobarías la última posición.
> - Al buscar el máximo o el mínimo, **no inicialices a `0`** (fallaría si todos los números son negativos); inicializa siempre con `datos[0]`.

**Ejemplo_04_01_04a.cs**

```csharp
// Ejemplo_04_01_04a.cs
// Buscar, máximo, añadir, borrar e insertar en un array sobredimensionado

using System;

class Ejemplo_04_01_04a
{
    static void Main()
    {
        int[] datos = { 10, 15, 12, 0, 0 };
        int capacidad = 5;  // Capacidad máxima del array
        int cantidad = 3;   // Número real de datos guardados
        int i;

        // Mostramos el array
        for (i = 0; i < cantidad; i++)
            Console.Write("{0} ", datos[i]);
        Console.WriteLine();

        // Buscamos el dato "15"
        for (i = 0; i < cantidad; i++)
            if (datos[i] == 15)
                Console.WriteLine("15 encontrado en la posición {0}", i + 1);

        // Buscamos el máximo
        int maximo = datos[0];
        for (i = 1; i < cantidad; i++)
            if (datos[i] > maximo)
                maximo = datos[i];
        Console.WriteLine("El máximo es {0}", maximo);

        // Añadimos un dato al final
        Console.WriteLine("Añadiendo 6 al final");
        if (cantidad < capacidad)
        {
            datos[cantidad] = 6;
            cantidad++;
        }

        for (i = 0; i < cantidad; i++)
            Console.Write("{0} ", datos[i]);
        Console.WriteLine();

        // Borramos el segundo dato (índice 1)
        Console.WriteLine("Borrando el segundo dato");
        int posicionBorrar = 1;
        for (i = posicionBorrar; i < cantidad - 1; i++)
            datos[i] = datos[i + 1];
        cantidad--;

        for (i = 0; i < cantidad; i++)
            Console.Write("{0} ", datos[i]);
        Console.WriteLine();

        // Insertamos 30 en la tercera posición (índice 2)
        if (cantidad < capacidad)
        {
            Console.WriteLine("Insertando 30 en la posición 3");
            int posicionInsertar = 2;
            for (i = cantidad; i > posicionInsertar; i--)
                datos[i] = datos[i - 1];
            datos[posicionInsertar] = 30;
            cantidad++;
        }

        for (i = 0; i < cantidad; i++)
            Console.Write("{0} ", datos[i]);
        Console.WriteLine();
    }
}
```

10 15 12 15 encontrado en la posición 2 El máximo es 15 Añadiendo 6 al final 10 15 12 6 Borrando el segundo dato 10 12 6 Insertando 30 en la posición 3 10 12 30 6

Veamos explícitamente la diferencia entre una búsqueda incorrecta con `else` y una búsqueda correcta con {{< g "variable" "variable" >}} booleana testigo o contador:

**Ejemplo_04_01_04b.cs**

```csharp
// Ejemplo_04_01_04b.cs
// Búsqueda incorrecta (con else dentro del bucle) vs búsqueda correcta (testigo bool)

using System;

class Ejemplo_04_01_04b
{
    static void Main()
    {
        int[] datos = { 10, 15, 12, 23, -5 };
        int cantidad = 5;

        // Incorrecto: imprime un mensaje en CADA iteración
        Console.WriteLine("Búsqueda incorrecta:");
        for (int i = 0; i < cantidad; i++)
            if (datos[i] != 23)
                Console.WriteLine("No existe 23");
            else
                Console.WriteLine("Existe 23");

        // Correcto: usar una variable booleana testigo
        Console.WriteLine();
        Console.WriteLine("Búsqueda correcta:");
        bool encontrado = false;
        for (int i = 0; i < cantidad; i++)
            if (datos[i] == -6)
                encontrado = true;
        Console.WriteLine(encontrado ? "Existe -6" : "No existe -6");

        encontrado = false;
        for (int i = 0; i < cantidad; i++)
            if (datos[i] == 12)
                encontrado = true;
        Console.WriteLine(encontrado ? "Existe 12" : "No existe 12");
    }
}
```

**Ejemplo_04_01_04c.cs**

```csharp
// Ejemplo_04_01_04c.cs
// Búsqueda contando apariciones

using System;

class Ejemplo_04_01_04c
{
    static void Main()
    {
        int[] datos = { 10, 15, 12, 23, -5 };
        int veces = 0;

        for (int i = 0; i < datos.Length; i++)
            if (datos[i] == 12)
                veces++;

        if (veces == 0)
            Console.WriteLine("No existe el dato");
        else
            Console.WriteLine("El dato aparece {0} vez/veces", veces);
    }
}
```

{{< ilustra id="ud04-insertar-borrar" alt="Insertar el valor 7 en la posición 1 de un array sobredimensionado: los elementos de la derecha se mueven un hueco, empezando por el último. Borrar la posición 1: los de la derecha se mueven a la izquierda, empezando por el primero." pie="Fíjate en el orden de los números rojos: si empiezas por el otro lado, machacas datos." >}}

### 4.1.5. Constantes y tamaño del array (.Length ) {#sec-4-1-5}

En arrays sobredimensionados es buena práctica declarar la capacidad máxima como {{< g "constante" "constante" >}} (`const int MAXIMO = 5;`). Si vamos a recorrer un array completo, es aún más seguro usar su propiedad **`.Length`**:

**Ejemplo_04_01_05a.cs**

```csharp
// Ejemplo_04_01_05a.cs
// Uso de constantes para el tamaño del array

using System;

class Ejemplo_04_01_05a
{
    static void Main()
    {
        const int MAXIMO = 5;
        int[] numeros = new int[MAXIMO];
        int suma = 0;

        for (int i = 0; i < MAXIMO; i++)
        {
            Console.Write("Introduce el dato número {0}: ", i + 1);
            numeros[i] = Convert.ToInt32(Console.ReadLine());
        }

        for (int i = 0; i < MAXIMO; i++)
            suma += numeros[i];

        Console.WriteLine("Su suma es {0}", suma);
    }
}
```

**Ejemplo_04_01_05b.cs**

```csharp
// Ejemplo_04_01_05b.cs
// Consultar el tamaño del array con .Length

using System;

class Ejemplo_04_01_05b
{
    static void Main()
    {
        int[] numeros = new int[5];
        int suma = 0;

        for (int i = 0; i < numeros.Length; i++)
        {
            Console.Write("Introduce el dato número {0}: ", i + 1);
            numeros[i] = Convert.ToInt32(Console.ReadLine());
        }

        for (int i = 0; i < numeros.Length; i++)
            suma += numeros[i];

        Console.WriteLine("Su suma es {0}", suma);
    }
}
```

{{< animacion titulo="Un array y sus índices" alto="230" >}}
nodos:
  - {id: cod, x: 320, y: 28, t: "int[] n = new int[5];", forma: etiqueta, w: 340, h: 28, c: 1}
  - {id: c0, x: 100, y: 110, t: "0", w: 76, h: 52, c: 1}
  - {id: c1, x: 190, y: 110, t: "0", w: 76, h: 52, c: 1}
  - {id: c2, x: 280, y: 110, t: "0", w: 76, h: 52, c: 1}
  - {id: c3, x: 370, y: 110, t: "0", w: 76, h: 52, c: 1}
  - {id: c4, x: 460, y: 110, t: "0", w: 76, h: 52, c: 1}
  - {id: i0, x: 100, y: 150, t: "n[0]", forma: texto, w: 70, h: 18}
  - {id: i1, x: 190, y: 150, t: "n[1]", forma: texto, w: 70, h: 18}
  - {id: i2, x: 280, y: 150, t: "n[2]", forma: texto, w: 70, h: 18}
  - {id: i3, x: 370, y: 150, t: "n[3]", forma: texto, w: 70, h: 18}
  - {id: i4, x: 460, y: 150, t: "n[4]", forma: texto, w: 70, h: 18}
  - {id: msg, x: 320, y: 205, t: "", forma: etiqueta, w: 520, h: 30, c: 3}
pasos:
  - texto: "Un **array** es una fila de cajas del mismo tipo. `new int[5]` reserva **5 casillas**, todas con el valor 0. Se numeran desde el **0**."
    mostrar: [cod, c0, c1, c2, c3, c4, i0, i1, i2, i3, i4, msg]
    cambiar: {msg: "5 casillas: índices del 0 al 4"}
  - texto: "`n[2] = 7;` escribe en la casilla de **índice 2**, que es la tercera."
    cambiar: {cod: "n[2] = 7;", c2: "7", msg: "La tercera casilla vale 7"}
    resaltar: [c2, i2]
  - texto: "`Console.WriteLine(n[2]);` **lee** esa casilla: el contenido no cambia."
    cambiar: {cod: "Console.WriteLine(n[2]);", msg: "Se muestra 7"}
    viaje: [{de: c2, a: msg, t: "7", c: 3}]
  - texto: "El último índice válido es **tamaño − 1**. `n[5]` no existe: el programa se detiene con una excepción."
    cambiar: {cod: "n[5] = 1;", msg: "IndexOutOfRangeException"}
    resaltar: [msg]
    viaje: [{de: cod, a: i4, t: "5", c: 6}]
{{< /animacion >}}

> [!WARNING]
> **Error típico:** `IndexOutOfRangeException`. Un array de 5 elementos va de la posición 0 a la 4. Si tu bucle usa `i <= datos.Length`, se sale en la última vuelta: usa `<`.

{{< practicasec "ud04-arrays-y-cadenas" "p-4-1" >}}

## 4.2. Arrays bidimensionales {#sec-4-2}

En C# existen dos formas de declarar tablas de dos dimensiones (recuerda que los corchetes van siempre en el **tipo**, no detrás del nombre de la {{< g "variable" "variable" >}}):

- **Arrays rectangulares (`int[,]`):** todas las filas tienen la misma cantidad de columnas (por ejemplo, `int[,] datosAlumnos = new int[2, 20];`). Se recorren consultando el tamaño de cada dimensión con `GetLength(0)` (filas) y `GetLength(1)` (columnas).
- **Arrays de {{< g "array" "arrays" >}} o *jagged arrays* (`int[][]`):** un array cuyos elementos son a su vez arrays que pueden tener distinto tamaño entre sí (por ejemplo, `int[][] notas = new int[3][];`). Se recorren usando `notas.Length` y `notas[i].Length`.

**Ejemplo_04_02a.cs**

```csharp
// Ejemplo_04_02a.cs
// Array bidimensional rectangular (int[,])

using System;

class Ejemplo_04_02a
{
    static void Main()
    {
        int[,] notas1 = new int[2, 2]; // 2 filas x 2 columnas
        notas1[0, 0] = 1;
        notas1[0, 1] = 2;
        notas1[1, 0] = 3;
        notas1[1, 1] = 4;

        int[,] notas2 = // 2 bloques de 10 datos prefijados
        {
            { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 },
            { 11, 12, 13, 14, 15, 16, 17, 18, 19, 20 }
        };

        Console.WriteLine("La nota1 del segundo alumno del grupo 1 es {0}", notas1[0, 1]);
        Console.WriteLine("La nota2 del tercer alumno del grupo 1 es {0}", notas2[0, 2]);
    }
}
```

**Ejemplo_04_02a2.cs**

```csharp
// Ejemplo_04_02a2.cs
// Recorrido de un array rectangular con GetLength(0) y GetLength(1)

using System;

class Ejemplo_04_02a2
{
    static void Main()
    {
        int[,] notas2 =
        {
            { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 },
            { 11, 12, 13, 14, 15, 16, 17, 18, 19, 20 }
        };

        for (int i = 0; i < notas2.GetLength(0); i++)
        {
            for (int j = 0; j < notas2.GetLength(1); j++)
            {
                Console.Write("{0} ", notas2[i, j]);
            }
            Console.WriteLine();
        }
    }
}
```

**Ejemplo_04_02b.cs**

```csharp
// Ejemplo_04_02b.cs
// Array de arrays (jagged array: int[][]) con filas de distinto tamaño

using System;

class Ejemplo_04_02b
{
    static void Main()
    {
        int[][] notas = new int[3][]; // 3 bloques de datos
        notas[0] = new int[10];       // 10 notas en el primer grupo
        notas[1] = new int[15];       // 15 notas en el segundo grupo
        notas[2] = new int[12];       // 12 notas en el tercero

        // Damos valores de ejemplo
        for (int i = 0; i < notas.Length; i++)
            for (int j = 0; j < notas[i].Length; j++)
                notas[i][j] = i + j;

        // Mostramos los valores
        for (int i = 0; i < notas.Length; i++)
        {
            for (int j = 0; j < notas[i].Length; j++)
                Console.Write(" {0}", notas[i][j]);
            Console.WriteLine();
        }
    }
}
```

0 1 2 3 4 5 6 7 8 9 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 2 3 4 5 6 7 8 9 10 11 12 13

{{< practicasec "ud04-arrays-y-cadenas" "p-4-2" >}}

## 4.3. Estructuras o registros ( struct ) {#sec-4-3}

### 4.3.1. Definición y acceso a los datos {#sec-4-3-1}

Un **registro** (`struct`) agrupa varios datos (*campos*) que pueden ser de **distintos tipos**. Se define a nivel de clase (fuera de `Main`) marcando sus campos como `public` para poder acceder a ellos con el operador punto (`variable.campo`):

**Ejemplo_04_03_01a.cs**

```csharp
// Ejemplo_04_03_01a.cs
// Registros (struct)

using System;

class Ejemplo_04_03_01a
{
    struct tipoPersona
    {
        public string nombre;
        public char inicial;
        public int edad;
        public float nota;
    }

    static void Main()
    {
        tipoPersona persona;
        persona.nombre = "Juan";
        persona.inicial = 'J';
        persona.edad = 20;
        persona.nota = 7.5f;

        Console.WriteLine("La edad de {0} es {1}", persona.nombre, persona.edad);
    }
}
```

### 4.3.2. Arrays de structs {#sec-4-3-2}

Podemos combinar `struct` con arrays para almacenar múltiples fichas homogéneas (por ejemplo, 100 personas):

**Ejemplo_04_03_02a.cs**

```csharp
// Ejemplo_04_03_02a.cs
// Array de structs

using System;

class Ejemplo_04_03_02a
{
    struct tipoPersona
    {
        public string nombre;
        public char inicial;
        public int edad;
        public float nota;
    }

    static void Main()
    {
        tipoPersona[] personas = new tipoPersona[100];

        personas[0].nombre = "Juan";
        personas[0].inicial = 'J';
        personas[0].edad = 20;
        personas[0].nota = 7.5f;
        Console.WriteLine("La edad de {0} es {1}", personas[0].nombre, personas[0].edad);

        personas[1].nombre = "Pedro";
        Console.WriteLine("La edad de {0} es {1}", personas[1].nombre, personas[1].edad);
    }
}
```

La edad de Juan es 20 La edad de Pedro es 0

> **Valores por defecto al reservar con `new`:** al crear un array de `struct` con `new`, los campos numéricos se inicializan a `0`, los `bool` a `false`, los `char` a `'\0'` y las cadenas (`string`) a **`null`** (no a cadena vacía `""`). Si intentas acceder a `personas[2].nombre.Length` antes de asignarle un texto, se producirá una `NullReferenceException`.

### 4.3.3. Structs anidados {#sec-4-3-3}

Un campo de un `struct` puede ser, a su vez, otro `struct` (por ejemplo, una fecha compuesta por día, mes y año):

**Ejemplo_04_03_03a.cs**

```csharp
// Ejemplo_04_03_03a.cs
// Structs anidados

using System;

class Ejemplo_04_03_03a
{
    struct fechaNacimiento
    {
        public byte dia;
        public byte mes;
        public short anyo;
    }

    struct tipoPersona
    {
        public string nombre;
        public char inicial;
        public fechaNacimiento diaDeNacimiento;
        public float nota;
    }

    static void Main()
    {
        tipoPersona persona;
        persona.nombre = "Juan";
        persona.inicial = 'J';
        persona.diaDeNacimiento.dia = 15;
        persona.diaDeNacimiento.mes = 9;
        persona.diaDeNacimiento.anyo = 2002;
        persona.nota = 7.5f;

        Console.WriteLine("{0} nació en el mes {1}",
            persona.nombre, persona.diaDeNacimiento.mes);
    }
}
```

{{< practicasec "ud04-arrays-y-cadenas" "p-4-3" >}}

## 4.4. Cadenas de caracteres ( string ) {#sec-4-4}

### 4.4.1. Lectura, comparación y concatenación

Las cadenas de texto (`string`) se leen con `Console.ReadLine()`, se comparan con `==` y se unen (concatenan) con `+` (o mediante interpolación `$"Hola {nombre}"` en C# 6+):

**Ejemplo_04_04_01a.cs**

```csharp
// Ejemplo_04_04_01a.cs
// Cadenas de texto: lectura, comparación y concatenación

using System;

class Ejemplo_04_04_01a
{
    static void Main()
    {
        string saludo = "Hola";
        string segundoSaludo = "¿Qué tal?";

        Console.Write("Dime tu nombre... ");
        string nombre = Console.ReadLine();

        Console.WriteLine("{0} {1}", saludo, nombre);
        Console.WriteLine(segundoSaludo);

        if (nombre == "Héctor")
            Console.WriteLine("¿Dices que eres Héctor?");
        else
            Console.WriteLine("¿Así que no eres Héctor?");

        string despedida = "¡Adiós " + nombre + "!";
        Console.WriteLine(despedida);
    }
}
```

### 4.4.2 y 4.4.3. Acceso a letras y longitud (.Length )

Podemos leer el carácter de cualquier posición con `cadena[indice]` (de `0` a `cadena.Length - 1`). Sin embargo, las cadenas en C# son **inmutables**: no se puede escribir `texto[0] = 'a';`.

**Ejemplo_04_04_02a.cs**

```csharp
// Ejemplo_04_04_02a.cs
// Acceso a caracteres individuales de una cadena

using System;

class Ejemplo_04_04_02a
{
    static void Main()
    {
        string saludo = "Hola";
        Console.WriteLine("La tercera letra de {0} es {1}", saludo, saludo[2]);
    }
}
```

**Ejemplo_04_04_03a.cs**

```csharp
// Ejemplo_04_04_03a.cs
// Longitud de una cadena (.Length) y recorrido carácter a carácter

using System;

class Ejemplo_04_04_03a
{
    static void Main()
    {
        string saludo = "Hola";
        int longitud = saludo.Length;
        Console.WriteLine("La longitud de {0} es {1}", saludo, longitud);

        for (int i = 0; i < longitud; i++)
        {
            Console.WriteLine("La letra {0} es {1}", i, saludo[i]);
        }
    }
}
```

### 4.4.4 y 4.4.5. Subcadenas ( Substring ) y búsqueda ( IndexOf , Contains )

`Substring(inicio, longitud)` extrae un fragmento de texto (si se omite `longitud`, llega hasta el final). Para buscar texto dentro de una cadena disponemos de:

- `IndexOf(texto)`: devuelve el índice de la primera aparición, o `-1` si no existe. Admite sobrecargas con posición inicial (`IndexOf("Juan", 5)`) y **cantidad de caracteres a examinar** (`IndexOf("Juan", 5, 10)` busca en los 10 caracteres siguientes a partir de la posición 5).
- `LastIndexOf(texto)`: busca la última aparición (de derecha a izquierda).
- `Contains(texto)`, `StartsWith(texto)` y `EndsWith(texto)`: devuelven un `bool` indicando si la cadena contiene, empieza por o termina con el texto buscado.

**Ejemplo_04_04_04a.cs**

```csharp
// Ejemplo_04_04_04a.cs
// Extraer subcadenas con Substring

using System;

class Ejemplo_04_04_04a
{
    static void Main()
    {
        string saludo = "Hola";
        string subcadena = saludo.Substring(1, 3); // Desde posición 1, 3 caracteres -> "ola"
        Console.WriteLine("Una subcadena de {0} es {1}", saludo, subcadena);
    }
}
```

**Ejemplo_04_04_05a.cs**

```csharp
// Ejemplo_04_04_05a.cs
// Buscar en cadenas: IndexOf, LastIndexOf, Contains, StartsWith, EndsWith

using System;

class Ejemplo_04_04_05a
{
    static void Main()
    {
        string saludo = "Hola";
        string subcadena = "ola";

        Console.WriteLine("{0} aparece dentro de {1} en la posición {2}",
            subcadena, saludo, saludo.IndexOf(subcadena));

        if (saludo.Contains(subcadena))
            Console.WriteLine("Efectivamente, aparece");
        else
            Console.WriteLine("No aparece");

        if (saludo.StartsWith("Ho"))
            Console.WriteLine("Empieza por Ho");
    }
}
```

{{< ilustra id="ud04-substring" alt="La cadena Programar con las letras numeradas del 0 al 8. Substring(3, 4) empieza en la posición 3 y toma 4 letras: gram." pie="El segundo número es cuántas letras se toman, no dónde se acaba." >}}

### 4.4.6, 4.4.7 y 4.4.8. Manipulación, Split / Join y comparación {#sec-4-4-6}

Al ser inmutables, todos los métodos de transformación de `string` devuelven una **nueva cadena** sin alterar la original:

| Método                                 | Qué hace                                      | Ejemplo                               |
|----------------------------------------|-----------------------------------------------|---------------------------------------|
| `ToUpper()` / `ToLower()`              | Convierte a mayúsculas / minúsculas           | `"Hola".ToUpper()` → `"HOLA"`         |
| `Trim()` / `TrimStart()` / `TrimEnd()` | Elimina espacios en los extremos              | `" hola ".Trim()` → `"hola"`          |
| `Insert(pos, texto)`                   | Inserta texto en una posición                 | `"Hola".Insert(4, "!")` → `"Hola!"`   |
| `Remove(pos, cant)`                    | Elimina `cant` caracteres desde `pos`         | `"abcdef".Remove(0, 2)` → `"cdef"`    |
| `Replace(viejo, nuevo)`                | Sustituye todas las apariciones               | `"Pepe".Replace("e", "a")` → `"Papa"` |
| `Split(...)` / `string.Join(sep, arr)` | Trocea en un array / une un array             | `"a,b".Split(',')` → `{"a","b"}`      |
| `string.IsNullOrWhiteSpace(s)`         | Comprueba si es `null`, vacía o solo espacios | Ideal para validar entradas           |

**Ejemplo_04_04_06a.cs**

```csharp
// Ejemplo_04_04_06a.cs
// Manipulaciones habituales de cadenas (inmutables)

using System;

class Ejemplo_04_04_06a
{
    static void Main()
    {
        string ejemplo = "Hola, que tal estas";

        Console.WriteLine("El texto es: {0}", ejemplo);
        Console.WriteLine("La primera letra es: {0}", ejemplo[0]);
        Console.WriteLine("Las tres primeras letras son: {0}", ejemplo.Substring(0, 3));
        Console.WriteLine("La longitud del texto es: {0}", ejemplo.Length);
        Console.WriteLine("La posición de \"que\" es: {0}", ejemplo.IndexOf("que"));
        Console.WriteLine("La última \"a\" está en la posición: {0}", ejemplo.LastIndexOf("a"));
        Console.WriteLine("En mayúsculas: {0}", ejemplo.ToUpper());
        Console.WriteLine("En minúsculas: {0}", ejemplo.ToLower());
        Console.WriteLine("Si insertamos \", tío\": {0}", ejemplo.Insert(4, ", tío"));
        Console.WriteLine("Si borramos las 6 primeras letras: {0}", ejemplo.Remove(0, 6));
        Console.WriteLine("Si cambiamos \"estas\" por \"estamos\": {0}",
            ejemplo.Replace("estas", "estamos"));
        Console.WriteLine("Sin espacios en extremos: \"{0}\"", "   hola   ".Trim());
    }
}
```

El texto es: Hola, que tal estas La primera letra es: H Las tres primeras letras son: Hol La longitud del texto es: 19 La posición de "que" es: 6 La última "a" está en la posición: 17 En mayúsculas: HOLA, QUE TAL ESTAS En minúsculas: hola, que tal estas Si insertamos ", tío": Hola, tío, que tal estas Si borramos las 6 primeras letras: que tal estas Si cambiamos "estas" por "estamos": Hola, que tal estamos Sin espacios en extremos: "hola"

Para trocear una cadena en palabras o campos usamos **`Split`** (con un carácter, un array de delimitadores o sin {{< g "parametro" "parámetros" >}} para separar por cualquier espacio en blanco; añadiendo `StringSplitOptions.RemoveEmptyEntries` evitamos cadenas vacías si hay varios espacios seguidos). El paso inverso se realiza con **`string.Join`**:

**Ejemplo_04_04_07a.cs**

```csharp
// Ejemplo_04_04_07a.cs
// Partir una cadena con Split y un delimitador

using System;

class Ejemplo_04_04_07a
{
    static void Main()
    {
        string ejemplo = "uno dos tres cuatro";
        char delimitador = ' ';

        string[] fragmentos = ejemplo.Split(delimitador);
        for (int i = 0; i < fragmentos.Length; i++)
            Console.WriteLine("Fragmento {0} = {1}", i, fragmentos[i]);
    }
}
```

**Ejemplo_04_04_07b.cs**

```csharp
// Ejemplo_04_04_07b.cs
// Partir una cadena con varios delimitadores

using System;

class Ejemplo_04_04_07b
{
    static void Main()
    {
        string ejemplo = "uno,dos.tres,cuatro";
        char[] delimitadores = { ',', '.' };

        string[] fragmentos = ejemplo.Split(delimitadores);
        for (int i = 0; i < fragmentos.Length; i++)
            Console.WriteLine("Fragmento {0} = {1}", i, fragmentos[i]);
    }
}
```

**Ejemplo_04_04_07c.cs**

```csharp
// Ejemplo_04_04_07c.cs
// Split sin delimitador (espacios en blanco) y opción RemoveEmptyEntries

using System;

class Ejemplo_04_04_07c
{
    static void Main()
    {
        string ejemplo = "uno   dos\ttres cuatro";
        string[] fragmentos = ejemplo.Split(
            (char[])null, StringSplitOptions.RemoveEmptyEntries);

        for (int i = 0; i < fragmentos.Length; i++)
            Console.WriteLine("Fragmento {0} = {1}", i, fragmentos[i]);
    }
}
```

**Ejemplo_04_04_07d.cs**

```csharp
// Ejemplo_04_04_07d.cs
// Paso contrario: unir un array de cadenas con String.Join

using System;

class Ejemplo_04_04_07d
{
    static void Main()
    {
        string ejemplo = "uno dos tres cuatro";
        string[] fragmentos = ejemplo.Split();
        Console.WriteLine(string.Join("-", fragmentos)); // Muestra: uno-dos-tres-cuatro
    }
}
```

Para ordenar textos alfabéticamente no podemos usar `>` ni `<` sobre `string`. Usamos **`CompareTo`** (devuelve \> 0 si es mayor, \< 0 si es menor, 0 si son iguales) o **`string.Compare`** con `StringComparison.CurrentCultureIgnoreCase` (o `OrdinalIgnoreCase`) para ignorar mayúsculas y minúsculas:

**Ejemplo_04_04_08a.cs**

```csharp
// Ejemplo_04_04_08a.cs
// Comparación alfabética de cadenas

using System;

class Ejemplo_04_04_08a
{
    static void Main()
    {
        Console.Write("Escriba una palabra: ");
        string frase = Console.ReadLine();

        // Igualdad exacta
        if (frase == "hola")
            Console.WriteLine("Ha escrito hola");

        // Orden alfabético distinguiendo mayúsculas/minúsculas
        if (frase.CompareTo("hola") > 0)
            Console.WriteLine("Es mayor que hola");
        else if (frase.CompareTo("hola") < 0)
            Console.WriteLine("Es menor que hola");

        // Comparación ignorando mayúsculas y minúsculas
        int cmp = string.Compare(frase, "hola", StringComparison.CurrentCultureIgnoreCase);
        if (cmp > 0)
            Console.WriteLine("Es mayor que hola (ignorando mayúsculas/minúsculas)");
        else if (cmp < 0)
            Console.WriteLine("Es menor que hola (ignorando mayúsculas/minúsculas)");
        else
            Console.WriteLine("Es hola (ignorando mayúsculas/minúsculas)");
    }
}
```

### 4.4.9 y 4.4.10. StringBuilder y cadenas repetitivas {#sec-4-4-9}

Cuando necesitamos modificar una cadena carácter a carácter o construir textos largos dentro de un {{< g "bucle" "bucle" >}} de forma eficiente, utilizamos **`StringBuilder`** (en `System.Text`), y al terminar la convertimos a `string` con `.ToString()`:

**Ejemplo_04_04_09a.cs**

```csharp
// Ejemplo_04_04_09a.cs
// Cadenas modificables carácter a carácter con StringBuilder

using System;
using System.Text;

class Ejemplo_04_04_09a
{
    static void Main()
    {
        StringBuilder cadenaModificable = new StringBuilder("Hola");
        cadenaModificable[0] = 'M';
        Console.WriteLine("Cadena modificada: {0}", cadenaModificable);

        string cadenaNormal = cadenaModificable.ToString();
        Console.WriteLine("Cadena normal a partir de ella: {0}", cadenaNormal);
    }
}
```

Por último, si solo queremos repetir un mismo carácter `n` veces (por ejemplo, para subrayar un título), podemos usar el constructor `new string(char, int)`:

**Cadenas repetitivas con new string({{< g "char" "char" >}}, int)**

```csharp
// Crea "**********" directamente sin bucle
string asteriscos = new string('*', 10);
```

> [!TIP]
> **Las cadenas no se modifican.** `texto.ToUpper();` por sí solo no cambia nada: guarda el resultado con `texto = texto.ToUpper();`. Lo mismo ocurre con `Replace`, `Trim` y `Substring`.

{{< practicasec "ud04-arrays-y-cadenas" "p-4-4" >}}

## 4.5. Recorriendo arrays y cadenas con foreach {#sec-4-5}

Cuando queremos leer todos los elementos de un {{< g "array" "array" >}} (de una o varias dimensiones) o de una cadena sin necesitar su índice, el {{< g "bucle" "bucle" >}} `foreach (tipo variable in coleccion)` es mucho más limpio y evita errores de límites:

**Ejemplo_04_05a.cs**

```csharp
// Ejemplo_04_05a.cs
// Recorrido con foreach sobre arrays y cadenas

using System;

class Ejemplo_04_05a
{
    static void Main()
    {
        int[] diasMes = { 31, 28, 31 };
        foreach (int dias in diasMes)
            Console.WriteLine("Días del mes: {0}", dias);

        string[] nombres = { "Alberto", "Andrés", "Antonio" };
        foreach (string nombre in nombres)
            Console.Write(" {0}", nombre);
        Console.WriteLine();

        string saludo = "Hola";
        foreach (char letra in saludo)
            Console.Write("{0}-", letra);
        Console.WriteLine();
    }
}
```

**Ejemplo_04_05b.cs**

```csharp
// Ejemplo_04_05b.cs
// Recorrido con foreach sobre un array bidimensional

using System;

class Ejemplo_04_05b
{
    static void Main()
    {
        int[,] datos =
        {
            { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 },
            { 11, 12, 13, 14, 15, 16, 17, 18, 19, 20 }
        };

        foreach (int n in datos)
            Console.Write("{0} ", n);
        Console.WriteLine();
    }
}
```

> **Dos limitaciones importantes de `foreach`:**
>
> - **Solo lectura:** la {{< g "variable" "variable" >}} de iteración no permite modificar los elementos del array (ni sirve para rellenarlo con `Console.ReadLine()`). Para modificar datos usa un bucle `for`.
> - **Arrays sobredimensionados:** `foreach` recorre siempre la *capacidad total* del array (incluidas las posiciones aún vacías con `0` o `null`). Cuando uses un contador `cantidad`, recorre los datos con `for (int i = 0; i < cantidad; i++)`.

{{< practicasec "ud04-arrays-y-cadenas" "p-4-5" >}}

## 4.6. Ejemplo completo {#sec-4-6}

Combinamos ahora arrays sobredimensionados, `struct` y manejo de cadenas en una pequeña base de datos en memoria capaz de guardar hasta 1000 ficheros (nombre y tamaño en KB, de tipo `long` para admitir hasta 8.000.000.000 KB) con un menú interactivo:

**Ejemplo_04_06a.cs**

```csharp
// Ejemplo_04_06a.cs
// Base de datos de ficheros en memoria (array sobredimensionado de structs + menú)

using System;

class Ejemplo_04_06a
{
    struct tipoFicha
    {
        public string nombreFich; // Nombre del fichero
        public long tamanyo;      // Tamaño en KB
    }

    static void Main()
    {
        const int CAPACIDAD = 1000;
        tipoFicha[] fichas = new tipoFicha[CAPACIDAD];
        int numeroFichas = 0;
        int opcion;

        do
        {
            Console.WriteLine();
            Console.WriteLine("Escoja una opción:");
            Console.WriteLine("1.- Añadir datos de un nuevo fichero");
            Console.WriteLine("2.- Mostrar los nombres de todos los ficheros");
            Console.WriteLine("3.- Mostrar ficheros por encima de un cierto tamaño");
            Console.WriteLine("4.- Ver datos de un fichero");
            Console.WriteLine("5.- Salir");

            opcion = Convert.ToInt32(Console.ReadLine());

            switch (opcion)
            {
                case 1:
                    if (numeroFichas < CAPACIDAD)
                    {
                        Console.WriteLine("Introduce el nombre del fichero: ");
                        fichas[numeroFichas].nombreFich = Console.ReadLine();
                        Console.WriteLine("Introduce el tamaño en KB: ");
                        fichas[numeroFichas].tamanyo = Convert.ToInt64(Console.ReadLine());
                        numeroFichas++;
                    }
                    else
                        Console.WriteLine("¡Máximo de fichas alcanzado ({0})!", CAPACIDAD);
                    break;

                case 2:
                    for (int i = 0; i < numeroFichas; i++)
                        Console.WriteLine("Nombre: {0}; Tamaño: {1} KB",
                            fichas[i].nombreFich, fichas[i].tamanyo);
                    break;

                case 3:
                    Console.WriteLine("¿A partir de qué tamaño quieres ver?");
                    long tamanyoBuscar = Convert.ToInt64(Console.ReadLine());
                    for (int i = 0; i < numeroFichas; i++)
                        if (fichas[i].tamanyo >= tamanyoBuscar)
                            Console.WriteLine("Nombre: {0}; Tamaño: {1} KB",
                                fichas[i].nombreFich, fichas[i].tamanyo);
                    break;

                case 4:
                    Console.WriteLine("¿De qué fichero quieres ver todos los datos?");
                    string textoBuscar = Console.ReadLine();
                    for (int i = 0; i < numeroFichas; i++)
                        if (fichas[i].nombreFich == textoBuscar)
                            Console.WriteLine("Nombre: {0}; Tamaño: {1} KB",
                                fichas[i].nombreFich, fichas[i].tamanyo);
                    break;

                case 5:
                    Console.WriteLine("Fin del programa");
                    break;

                default:
                    Console.WriteLine("¡Opción desconocida!");
                    break;
            }
        } while (opcion != 5);
    }
}
```

Este programa funcional es un excelente punto de partida que se puede mejorar añadiendo más campos a cada ficha, paginación al listar, validaciones de entrada, búsqueda parcial, borrado, modificación, ordenación y, en temas posteriores, {{< g "funcion" "funciones" >}}, POO y persistencia en ficheros.

{{< practicasec "ud04-arrays-y-cadenas" "p-4-6" >}}

## 4.7. Ordenaciones simples y búsqueda binaria (ampliación) {#sec-4-7}

Los algoritmos sencillos de ordenación (intercambio directo, burbuja, selección directa e inserción directa) son fáciles de programar, pero utilizan dos bucles anidados: su coste es del orden de **n²** comparaciones (para 1.000 datos pueden llegar al millón de comparaciones). Más adelante verás algoritmos mucho más eficientes de orden `n log n` como *Quicksort* o *Mergesort*.

**Pseudocódigo de algoritmos de ordenación simples (O(n²), índices 1..n)**

```csharp
// Intercambio directo
Para i = 1 hasta n - 1
    Para j = i + 1 hasta n
        Si A[i] > A[j]
            Intercambiar(A[i], A[j])

// Ordenación de burbuja (parejas consecutivas)
Para i = 1 hasta n - 1
    Para j = 1 hasta n - i
        Si A[j] > A[j + 1]
            Intercambiar(A[j], A[j + 1])

// Selección directa (busca el menor de cada pasada e intercambia una sola vez)
Para i = 1 hasta n - 1
    menor = i
    Para j = i + 1 hasta n
        Si A[j] < A[menor]
            menor = j
    Si menor != i
        Intercambiar(A[i], A[menor])

// Inserción directa (desplaza cada elemento hasta su posición entre los ya ordenados)
Para i = 2 hasta n
    j = i - 1
    Mientras (j >= 1) y (A[j] > A[j + 1])
        Intercambiar(A[j], A[j + 1])
        j = j - 1
```

Veamos tres de estos algoritmos implementados en C# (con índices desde 0) paso a paso sobre el mismo conjunto de datos:

**Ejemplo_04_07a.cs**

```csharp
// Ejemplo_04_07a.cs
// Comparación de los tres métodos simples de ordenación

using System;

class Ejemplo_04_07a
{
    static void Main()
    {
        int[] datos = { 5, 3, 14, 20, 8, 9, 1 };
        int n = datos.Length;
        int i, j, datoTemporal;

        // 1. INTERCAMBIO DIRECTO
        Console.WriteLine("Ordenando mediante intercambio directo...");
        for (i = 0; i < n - 1; i++)
        {
            foreach (int dato in datos) Console.Write("{0} ", dato);
            Console.WriteLine();

            for (j = i + 1; j < n; j++)
            {
                if (datos[i] > datos[j])
                {
                    datoTemporal = datos[i];
                    datos[i] = datos[j];
                    datos[j] = datoTemporal;
                }
            }
        }
        Console.Write("Ordenado: ");
        foreach (int dato in datos) Console.Write("{0} ", dato);
        Console.WriteLine("\n");

        // 2. SELECCIÓN DIRECTA
        Console.WriteLine("Ordenando mediante selección directa...");
        int[] datos2 = { 5, 3, 14, 20, 8, 9, 1 };
        for (i = 0; i < n - 1; i++)
        {
            foreach (int dato in datos2) Console.Write("{0} ", dato);
            Console.WriteLine();

            int menor = i;
            for (j = i + 1; j < n; j++)
                if (datos2[j] < datos2[menor])
                    menor = j;

            if (i != menor)
            {
                datoTemporal = datos2[i];
                datos2[i] = datos2[menor];
                datos2[menor] = datoTemporal;
            }
        }
        Console.Write("Ordenado: ");
        foreach (int dato in datos2) Console.Write("{0} ", dato);
        Console.WriteLine("\n");

        // 3. INSERCIÓN DIRECTA
        Console.WriteLine("Ordenando mediante inserción directa...");
        int[] datos3 = { 5, 3, 14, 20, 8, 9, 1 };
        for (i = 1; i < n; i++)
        {
            foreach (int dato in datos3) Console.Write("{0} ", dato);
            Console.WriteLine();

            j = i - 1;
            while (j >= 0 && datos3[j] > datos3[j + 1])
            {
                datoTemporal = datos3[j];
                datos3[j] = datos3[j + 1];
                datos3[j + 1] = datoTemporal;
                j--;
            }
        }
        Console.Write("Ordenado: ");
        foreach (int dato in datos3) Console.Write("{0} ", dato);
        Console.WriteLine();
    }
}
```

Ordenando mediante intercambio directo... 5 3 14 20 8 9 1 1 5 14 20 8 9 3 1 3 14 20 8 9 5 1 3 5 20 14 9 8 1 3 5 8 20 14 9 1 3 5 8 9 20 14 Ordenado: 1 3 5 8 9 14 20 Ordenando mediante selección directa... 5 3 14 20 8 9 1 1 3 14 20 8 9 5 1 3 14 20 8 9 5 1 3 5 20 8 9 14 1 3 5 8 20 9 14 1 3 5 8 9 20 14 Ordenado: 1 3 5 8 9 14 20 Ordenando mediante inserción directa... 5 3 14 20 8 9 1 3 5 14 20 8 9 1 3 5 14 20 8 9 1 3 5 14 20 8 9 1 3 5 8 14 20 9 1 3 5 8 9 14 20 1 Ordenado: 1 3 5 8 9 14 20

### Búsqueda binaria y métodos de la clase Array

Cuando un array está **ordenado**, podemos localizar un elemento mediante **búsqueda binaria**: comparamos con el punto central y descartamos la mitad del array en cada paso. Sobre 1.000 elementos, una búsqueda lineal realiza unas 500 comparaciones de media, mientras que la búsqueda binaria necesita como máximo **10 comparaciones**:

**Ejemplo_04_07b.cs — Búsqueda binaria**

```csharp
// Ejemplo_04_07b.cs
// Búsqueda binaria sobre un array ordenado

using System;

class Ejemplo_04_07b
{
    static void Main()
    {
        const int n = 1000;
        int[] datos = new int[n];

        // 1. Generamos datos al azar
        Random r = new Random();
        for (int i = 0; i < n; i++)
            datos[i] = r.Next(1, n * 2);

        // 2. Ordenamos el array (requisito imprescindible para búsqueda binaria)
        Array.Sort(datos);

        // 3. Búsqueda binaria
        int valorBuscado = 1001;
        Console.WriteLine("Buscando si aparece {0}...", valorBuscado);

        int limiteInferior = 0;
        int limiteSuperior = n - 1;
        bool encontrado = false;

        while (limiteInferior <= limiteSuperior && !encontrado)
        {
            int puntoMedio = limiteInferior + (limiteSuperior - limiteInferior) / 2;
            Console.WriteLine("Buscando entre pos {0} y {1}, centro {2}:{3}",
                limiteInferior, limiteSuperior, puntoMedio, datos[puntoMedio]);

            if (datos[puntoMedio] == valorBuscado)
                encontrado = true;
            else if (datos[puntoMedio] < valorBuscado)
                limiteInferior = puntoMedio + 1;
            else
                limiteSuperior = puntoMedio - 1;
        }

        Console.WriteLine(encontrado ? "¡Encontrado!" : "No encontrado");
    }
}
```

En proyectos reales, .NET ya incorpora algoritmos rápidos y probados en la clase `Array` (`Array.Sort` y `Array.BinarySearch`):

**Ejemplo_04_07c.cs — Array.Sort y Array.BinarySearch**

```csharp
// Ejemplo_04_07c.cs
// Ordenación y búsqueda incorporadas en la clase Array

using System;

class Ejemplo_04_07c
{
    static void Main()
    {
        int[] datos = { 5, 3, 14, 20, 8, 9, 1 };
        Array.Sort(datos); // Ordena el array completo en O(n log n)

        foreach (int dato in datos)
            Console.Write("{0} ", dato);
        Console.WriteLine();

        // Búsqueda binaria incorporada (devuelve el índice, o < 0 si no existe)
        int pos = Array.BinarySearch(datos, 14);
        Console.WriteLine("Posición de 14: {0}", pos);
    }
}
```

> **Ordenar un array sobredimensionado con `Array.Sort`:** si tu array tiene capacidad 100 pero solo `cantidad` posiciones ocupadas, usa la sobrecarga `Array.Sort(datos, 0, cantidad)`; si llamaras a `Array.Sort(datos)` sin indicar el rango, movería los ceros vacíos del final al principio del array.

{{< ilustra id="ud04-binaria" alt="Búsqueda binaria del 31 en un array ordenado de 11 números. Primero se compara con el del centro, 23, y se descarta la mitad izquierda. Luego con 47, y se descarta la derecha. Al tercer intento se encuentra el 31." pie="En cada paso se tira la mitad. Solo funciona si el array está ordenado." >}}

{{< practicasec "ud04-arrays-y-cadenas" "p-4-7" >}}

> [!TIP]
> **Ponte a prueba.** ¿Has terminado la unidad? Intenta ganar la medalla en el [juego de la UD04](/ud04-arrays-y-cadenas/ud04-juego/): quiz, parejas y caza de errores.
