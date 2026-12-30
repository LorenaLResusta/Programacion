---
title: "UD05 · Teoría"
weight: 1
bookToc: true
---

# UD05 · Introducción a las funciones

## 5.1. Diseño modular de programas: Descomposición modular {#sec-5-1}

Hasta ahora hemos pensado los pasos para resolver un problema y los hemos escrito todos seguidos dentro de `Main`. Esto funciona cuando los programas son sencillos, pero se vuelve difícil de mantener a medida que crece la complejidad.

A partir de ahora descompondremos cada problema en **subproblemas más pequeños** que sean más fáciles de resolver. Esto aporta varias ventajas:

- Cada «trozo de programa» independiente resulta más sencillo de diseñar, escribir y probar al centrarse en una tarea concreta.
- El programa principal (`Main`) se vuelve mucho más legible, porque no necesita mostrar todos los detalles internos de cada operación.
- Evitamos repetir código duplicado.
- Facilita el trabajo en equipo (y en el siguiente tema veremos cómo llevar esta modularidad aún más lejos organizando el código en *clases*).

Estos bloques de programa se denominan *{{< g "funcion" "funciones" >}}*, *procedimientos*, *subrutinas* o *métodos* según el lenguaje; en C y sus derivados (incluido C#), los términos más habituales son **funciones** y **métodos**.

## 5.2. Conceptos básicos sobre funciones {#sec-5-2}

En C# todos los bloques ejecutables son funciones, incluido el propio `Main`. La forma básica de definir una función consiste en indicar modificadores y tipo de retorno (por ahora `static void`), su nombre, unos paréntesis y el cuerpo entre llaves:

**Definición de una función**

```csharp
static void Saludar()
{
    Console.Write("Bienvenido al programa ");
    Console.WriteLine("de ejemplo");
    Console.WriteLine("Espero que estés bien");
}
```

Desde `Main` podemos «llamar» (invocar) a esa función por su nombre:

**Llamada desde Main**

```csharp
static void Main()
{
    Saludar();
    // ...
}
```

Tanto `Main` como `Saludar` forman parte de la misma clase, de modo que el programa completo queda así:

**Ejemplo_05_02a.cs**

```csharp
// Ejemplo_05_02a.cs
// Función "Saludar"

using System;

class Ejemplo_05_02a
{
    static void Saludar()
    {
        Console.Write("Bienvenido al programa ");
        Console.WriteLine("de ejemplo");
        Console.WriteLine("Espero que estés bien");
    }

    static void Main()
    {
        Console.WriteLine("Empezamos...");
        Saludar();
        Console.WriteLine("Nada más por hoy...");
    }
}
```

Al introducir funciones, el flujo de ejecución ya no avanza estrictamente de arriba abajo: cada llamada «salta» a esa función, ejecuta sus instrucciones y al terminar continúa justo en la línea siguiente de la llamada. El ejemplo anterior se comporta exactamente igual que este:

**Ejemplo_05_02b.cs**

```csharp
// Ejemplo_05_02b.cs
// Comportamiento equivalente sin la función "Saludar"

using System;

class Ejemplo_05_02b
{
    static void Main()
    {
        Console.WriteLine("Empezamos...");
        Console.Write("Bienvenido al programa ");
        Console.WriteLine("de ejemplo");
        Console.WriteLine("Espero que estés bien");
        Console.WriteLine("Nada más por hoy...");
    }
}
```

En un programa más real (como una agenda o una pequeña base de datos), el cuerpo principal gana muchísima claridad:

**Estructura modular de un programa principal**

```csharp
LeerDatosDeFichero();
do
{
    MostrarMenu();
    opcion = PedirOpcion();
    switch (opcion)
    {
        case 1: BuscarDatos(); break;
        case 2: ModificarDatos(); break;
        case 3: AnyadirDatos(); break;
        // ...
    }
} while (opcion != 0);
```

> [!TIP]
> **Un nombre que se explica solo.** Si para nombrar una función necesitas una «y» (`LeerYCalcular`), seguramente son dos funciones. Una función, una tarea.

{{< practicasec "ud05-funciones" "p-5-2" >}}

## 5.3. Parámetros de una función {#sec-5-3}

Con frecuencia necesitamos pasar datos de entrada a una función para que trabaje con ellos. Esos datos son los **{{< g "parametro" "parámetros" >}}** y se declaran entre paréntesis indicando su tipo y su nombre, separados por comas:

**Función con un parámetro**

```csharp
static void EscribirNumeroReal(float n)
{
    Console.WriteLine(n.ToString("#.###"));
}
```

Para invocarla pasaríamos un valor de tipo `float`, por ejemplo `EscribirNumeroReal(2.3f);` (el sufijo `f` indica que el literal es `float` y no `double`). El programa completo sería:

**Ejemplo_05_03a.cs**

```csharp
// Ejemplo_05_03a.cs
// Función "EscribirNumeroReal"

using System;

class Ejemplo_05_03a
{
    static void EscribirNumeroReal(float n)
    {
        Console.WriteLine(n.ToString("#.###"));
    }

    static void Main()
    {
        float x = 5.1f;
        Console.WriteLine("El primer número real es: ");
        EscribirNumeroReal(x);
        Console.WriteLine(" y otro distinto es: ");
        EscribirNumeroReal(2.3f);
    }
}
```

Si la función recibe varios parámetros, se indica el tipo y el nombre de cada uno (incluso si todos son del mismo tipo), separados por comas:

**Ejemplo_05_03b.cs**

```csharp
// Ejemplo_05_03b.cs
// Función "EscribirSuma" con dos parámetros

using System;

class Ejemplo_05_03b
{
    static void EscribirSuma(int a, int b)
    {
        Console.Write(a + b);
    }

    static void Main()
    {
        Console.Write("La suma de 4 y 7 es: ");
        EscribirSuma(4, 7);
    }
}
```

Conviene seguir dos convenios habituales en C#:

- Como las funciones representan acciones, su nombre suele comenzar por un **verbo** (`Saludar`, `EscribirSuma`, `MostrarMenu`).
- Por convenio en C# (*PascalCase*), los nombres de funciones comienzan por **mayúscula** (a diferencia de Java o JavaScript, donde suelen empezar en minúscula).

{{< practicasec "ud05-funciones" "p-5-3" >}}

## 5.4. Valor devuelto por una función. El valor void {#sec-5-4}

Hasta ahora nuestras funciones solo imprimían texto y no devolvían ningún resultado, por lo que llevaban `void`. Sin embargo, es muy habitual que una función realice un cálculo y devuelva el resultado con `return` para reutilizarlo en cualquier parte del programa:

**Función que devuelve un entero**

```csharp
static int Cuadrado(int n)
{
    return n * n;
}
```

Aquí la función no es `void`, sino `int`, y su resultado puede guardarse en una variable (`resultado = Cuadrado(5);`) o pasarse directamente a otra función. En funciones matemáticas no es necesario que el nombre sea un verbo si expresa claramente qué calcula:

**Ejemplo_05_04a.cs**

```csharp
// Ejemplo_05_04a.cs
// Función "Cuadrado"

using System;

class Ejemplo_05_04a
{
    static int Cuadrado(int n)
    {
        return n * n;
    }

    static void Main()
    {
        int numero = 5;
        int resultado = Cuadrado(numero);
        Console.WriteLine("El cuadrado del número {0} es {1}",
            numero, resultado);
        Console.WriteLine(" y el de 3 es {0}", Cuadrado(3));
    }
}
```

Una función puede devolver cualquier tipo de datos (`float`, `double`, `bool`, `string`, {{< g "array" "arrays" >}}, objetos...). Por ejemplo, para obtener el mayor de dos reales:

**Función con varios return**

```csharp
static float Mayor(float n1, float n2)
{
    if (n1 > n2)
        return n1;
    else
        return n2;
}
```

Aunque es válido tener varios `return`, en funciones más extensas suele resultar más claro mantener un único punto de salida:

**Alternativa con un único return**

```csharp
static float Mayor(float n1, float n2)
{
    float mayor = n1;
    if (n2 > n1)
        mayor = n2;
    return mayor;
}
```

En cuanto se ejecuta un `return`, se abandona la función inmediatamente. Cualquier instrucción escrita después del `return` en el mismo camino provocará un aviso de *código inalcanzable*:

**Código inalcanzable tras return**

```csharp
static string Inalcanzable()
{
    return "Aquí sí llegamos";

    string ejemplo = "Aquí no llegamos"; // Aviso del compilador: código inaccesible
    return ejemplo;
}
```

{{< ilustra id="ud05-funcion" alt="Una función dibujada como una máquina: entra el 5 como parámetro, dentro se calcula n por n y con return sale el 25." pie="Por un lado entran los parámetros y por el otro sale un único resultado." >}}

{{< practicasec "ud05-funciones" "p-5-4" >}}

## 5.5. Variables locales y variables globales {#sec-5-5}

Según dónde declaremos una variable, su visibilidad (**ámbito**) cambia:

- **Variables locales:** se declaran dentro de una función (o bloque) y solo existen dentro de ella.
- **Variables globales (campos estáticos):** se declaran al nivel de la clase, fuera de todas las funciones (precedidas de `static`), y son accesibles desde cualquier función de esa clase.

Como norma general, debemos procurar que la mayor parte de nuestras variables sean **locales** y comunicar datos entre funciones mediante parámetros y valores de retorno. Así evitamos que un cambio accidental en una función rompa otra parte del programa. Veamos un ejemplo con variables únicamente locales que calcula la potencia de un entero (por ejemplo, `3`^(`5`)` = 3 · 3 · 3 · 3 · 3`):

**Ejemplo_05_05a.cs**

```csharp
// Ejemplo_05_05a.cs
// Ejemplo de función con variables locales

using System;

class Ejemplo_05_05a
{
    static int Potencia(int nBase, int nExponente)
    {
        int temporal = 1; // Valor inicial que voy incrementando

        for (int i = 1; i <= nExponente; i++) // Multiplico "n" veces
            temporal *= nBase;

        return temporal; // Al final obtengo el resultado
    }

    static void Main()
    {
        Console.Write("Introduzca la base: ");
        int num1 = Convert.ToInt32(Console.ReadLine());

        Console.Write("Introduzca el exponente: ");
        int num2 = Convert.ToInt32(Console.ReadLine());

        Console.WriteLine("{0} elevado a {1} vale {2}",
            num1, num2, Potencia(num1, num2));
    }
}
```

En este ejemplo, `temporal` e `i` son locales a `Potencia` (no existen en `Main`), mientras que `num1` y `num2` son locales a `Main` (no existen en `Potencia`). Observa que el parámetro se llama `nBase` porque `base` es una palabra reservada de C#.

{{< ilustra id="ud05-ambito" alt="Dentro de la clase hay una variable global, total, que ven Main y Sumar. Main tiene su variable local a y Sumar tiene la suya, b. Desde Main no se ve b y desde Sumar no se ve a." pie="Cada función es una habitación: desde dentro se ve el pasillo, pero no la habitación de al lado." >}}

### Descomposición de un programa completo: con y sin variables globales

Si adaptamos la base de datos de ficheros (`Ejemplo_04_06a`) usando variables compartidas a nivel de clase, queda así:

**Ejemplo_05_05b.cs**

```csharp
// Ejemplo_05_05b.cs
// Versión del Ejemplo_04_06a.cs descompuesta en funciones (con variables globales)

using System;

class Ejemplo_05_05b
{
    struct tipoFicha
    {
        public string nombreFich; // Nombre del fichero
        public long tamanyo;      // Tamaño en KB
    }

    // Variables "globales" (compartidas por los métodos de la clase)
    static tipoFicha[] fichas;
    static int numeroFichas;

    static void MostrarMenu()
    {
        Console.WriteLine();
        Console.WriteLine("Escoja una opción:");
        Console.WriteLine("1.- Añadir datos de un nuevo fichero");
        Console.WriteLine("2.- Mostrar los nombres de todos los ficheros");
        Console.WriteLine("3.- Mostrar ficheros por encima de un cierto tamaño");
        Console.WriteLine("4.- Ver datos de un fichero");
        Console.WriteLine("5.- Salir");
    }

    static int PedirOpcion()
    {
        return Convert.ToInt32(Console.ReadLine());
    }

    static void Anyadir()
    {
        if (numeroFichas < 1000)
        {
            Console.WriteLine("Introduce el nombre del fichero: ");
            fichas[numeroFichas].nombreFich = Console.ReadLine();
            Console.WriteLine("Introduce el tamaño en KB: ");
            fichas[numeroFichas].tamanyo = Convert.ToInt64(Console.ReadLine());
            numeroFichas++;
        }
        else
            Console.WriteLine("¡Máximo de fichas alcanzado (1000)!");
    }

    static void MostrarTodos()
    {
        for (int i = 0; i < numeroFichas; i++)
            Console.WriteLine("Nombre: {0}; Tamaño: {1} KB",
                fichas[i].nombreFich, fichas[i].tamanyo);
    }

    static void MostrarPorTamanyo()
    {
        Console.WriteLine("¿A partir de qué tamaño quieres ver?");
        long tamanyoBuscar = Convert.ToInt64(Console.ReadLine());
        for (int i = 0; i < numeroFichas; i++)
            if (fichas[i].tamanyo >= tamanyoBuscar)
                Console.WriteLine("Nombre: {0}; Tamaño: {1} KB",
                    fichas[i].nombreFich, fichas[i].tamanyo);
    }

    static void MostrarUnDato()
    {
        Console.WriteLine("¿De qué fichero quieres ver todos los datos?");
        string textoBuscar = Console.ReadLine();
        for (int i = 0; i < numeroFichas; i++)
            if (fichas[i].nombreFich == textoBuscar)
                Console.WriteLine("Nombre: {0}; Tamaño: {1} KB",
                    fichas[i].nombreFich, fichas[i].tamanyo);
    }

    static void AvisarFin()
    {
        Console.WriteLine("Fin del programa");
    }

    static void AvisarError()
    {
        Console.WriteLine("¡Opción desconocida!");
    }

    static void Main()
    {
        int opcion;
        fichas = new tipoFicha[1000];
        numeroFichas = 0;

        do
        {
            MostrarMenu();
            opcion = PedirOpcion();
            switch (opcion)
            {
                case 1: Anyadir(); break;
                case 2: MostrarTodos(); break;
                case 3: MostrarPorTamanyo(); break;
                case 4: MostrarUnDato(); break;
                case 5: AvisarFin(); break;
                default: AvisarError(); break;
            }
        } while (opcion != 5);
    }
}
```

*Nota sobre visibilidad:* si declaramos nuestras funciones como `public` y reciben o devuelven un tipo propio (como `struct tipoFicha`), deberemos marcar también el `struct` como `public` para evitar un error de compilación por incoherencia de accesibilidad.

Aun así, es mejor práctica evitar las {{< g "local" "variables globales" >}} y pasar los datos como parámetros, devolviendo los valores actualizados cuando sea necesario:

**Ejemplo_05_05c.cs**

```csharp
// Ejemplo_05_05c.cs
// Versión del Ejemplo_05_05b.cs sin variables globales

using System;

class Ejemplo_05_05c
{
    struct tipoFicha
    {
        public string nombreFich;
        public long tamanyo;
    }

    static void MostrarMenu()
    {
        Console.WriteLine();
        Console.WriteLine("Escoja una opción:");
        Console.WriteLine("1.- Añadir datos de un nuevo fichero");
        Console.WriteLine("2.- Mostrar los nombres de todos los ficheros");
        Console.WriteLine("3.- Mostrar ficheros por encima de un cierto tamaño");
        Console.WriteLine("4.- Ver datos de un fichero");
        Console.WriteLine("5.- Salir");
    }

    static int PedirOpcion()
    {
        return Convert.ToInt32(Console.ReadLine());
    }

    static int Anyadir(tipoFicha[] fichas, int numeroFichas)
    {
        if (numeroFichas < 1000)
        {
            Console.WriteLine("Introduce el nombre del fichero: ");
            fichas[numeroFichas].nombreFich = Console.ReadLine();
            Console.WriteLine("Introduce el tamaño en KB: ");
            fichas[numeroFichas].tamanyo = Convert.ToInt64(Console.ReadLine());
            numeroFichas++;
        }
        else
            Console.WriteLine("¡Máximo de fichas alcanzado (1000)!");

        return numeroFichas;
    }

    static void MostrarTodos(tipoFicha[] fichas, int numeroFichas)
    {
        for (int i = 0; i < numeroFichas; i++)
            Console.WriteLine("Nombre: {0}; Tamaño: {1} KB",
                fichas[i].nombreFich, fichas[i].tamanyo);
    }

    static void MostrarPorTamanyo(tipoFicha[] fichas, int numeroFichas)
    {
        Console.WriteLine("¿A partir de qué tamaño quieres ver?");
        long tamanyoBuscar = Convert.ToInt64(Console.ReadLine());
        for (int i = 0; i < numeroFichas; i++)
            if (fichas[i].tamanyo >= tamanyoBuscar)
                Console.WriteLine("Nombre: {0}; Tamaño: {1} KB",
                    fichas[i].nombreFich, fichas[i].tamanyo);
    }

    static void MostrarUnDato(tipoFicha[] fichas, int numeroFichas)
    {
        Console.WriteLine("¿De qué fichero quieres ver todos los datos?");
        string textoBuscar = Console.ReadLine();
        for (int i = 0; i < numeroFichas; i++)
            if (fichas[i].nombreFich == textoBuscar)
                Console.WriteLine("Nombre: {0}; Tamaño: {1} KB",
                    fichas[i].nombreFich, fichas[i].tamanyo);
    }

    static void AvisarFin()
    {
        Console.WriteLine("Fin del programa");
    }

    static void AvisarError()
    {
        Console.WriteLine("¡Opción desconocida!");
    }

    static void Main()
    {
        tipoFicha[] fichas = new tipoFicha[1000];
        int numeroFichas = 0;
        int opcion;

        do
        {
            MostrarMenu();
            opcion = PedirOpcion();
            switch (opcion)
            {
                case 1:
                    numeroFichas = Anyadir(fichas, numeroFichas);
                    break;
                case 2: MostrarTodos(fichas, numeroFichas); break;
                case 3: MostrarPorTamanyo(fichas, numeroFichas); break;
                case 4: MostrarUnDato(fichas, numeroFichas); break;
                case 5: AvisarFin(); break;
                default: AvisarError(); break;
            }
        } while (opcion != 5);
    }
}
```

> **¿Por qué los cambios en `fichas` se mantienen sin usar `ref`?** En C#, un `int` (como `numeroFichas`) es un *tipo por valor*: si lo modificamos dentro de `Anyadir`, el cambio no afecta al de `Main` (por eso debemos devolverlo con `return`). Un **array** (`tipoFicha[]`), en cambio, es un *tipo {{< g "referencia" "por referencia" >}}*: al pasarlo como parámetro, ambos apuntan al mismo array en memoria, así que modificar `fichas[i]` dentro de `Anyadir` sí modifica el array de `Main`.

Un concepto muy relacionado es la **transparencia referencial**: es deseable que una función devuelva siempre el mismo resultado cuando se la llama con los mismos argumentos, sin depender de variables globales ni de estados externos ocultos.

{{< practicasec "ud05-funciones" "p-5-5" >}}

## 5.6. Los conflictos de nombres en las variables {#sec-5-6}

¿Qué sucede si dos {{< g "variable" "variables" >}} locales en {{< g "funcion" "funciones" >}} distintas tienen el mismo nombre? Veámoslo con un ejemplo:

**Ejemplo_05_06a.cs**

```csharp
// Ejemplo_05_06a.cs
// Dos variables locales con el mismo nombre

using System;

class Ejemplo_05_06a
{
    static void CambiaN()
    {
        int n = 7;
        n++;
    }

    static void Main()
    {
        int n = 5;
        Console.WriteLine("n vale {0}", n);
        CambiaN();
        Console.WriteLine("Ahora n vale {0}", n);
    }
}
```

n vale 5 Ahora n vale 5

No existe conflicto: cada función tiene su propio **ámbito**, de modo que la variable `n` de `CambiaN` es completamente independiente de la variable `n` de `Main`.

En cambio, si `n` se declara como variable global (estática de la clase), ambas funciones acceden a la misma variable y el cambio sí se propaga (mostrará `7` y luego `8`):

**Ejemplo_05_06b.cs**

```csharp
// Ejemplo_05_06b.cs
// Una variable global

using System;

class Ejemplo_05_06b
{
    static int n = 7;

    static void CambiaN()
    {
        n++;
    }

    static void Main()
    {
        Console.WriteLine("n vale {0}", n);
        CambiaN();
        Console.WriteLine("Ahora n vale {0}", n);
    }
}
```

## 5.7. Modificación de parámetros {#sec-5-7}

### 5.7.1. Paso de parámetros por valor {#sec-5-7-1}

Por defecto, los {{< g "parametro" "parámetros" >}} en C# se pasan **por valor**: la función recibe una copia del dato original. Si modificamos el parámetro dentro de la función, el cambio se pierde al regresar a `Main`:

**Ejemplo_05_07_01a.cs**

```csharp
// Ejemplo_05_07_01a.cs
// Modificar una variable recibida por valor (no persiste fuera)

using System;

class Ejemplo_05_07_01a
{
    static void Duplicar(int x)
    {
        Console.WriteLine("  El valor recibido vale {0}", x);
        x = x * 2;
        Console.WriteLine("  y ahora vale {0}", x);
    }

    static void Main()
    {
        int n = 5;
        Console.WriteLine("n vale {0}", n);
        Duplicar(n);
        Console.WriteLine("Ahora n vale {0}", n);
    }
}
```

n vale 5 El valor recibido vale 5 y ahora vale 10 Ahora n vale 5

> **Recuerda el caso de los {{< g "array" "arrays" >}} (apartado 5.5):** al pasar un array por valor se copia su *referencia*, por lo que modificar sus elementos internos (`datos[i] = ...`) sí persiste fuera de la función. Sin embargo, reasignar el parámetro a un array nuevo (`datos = new int[...]`) **no** afecta al original salvo que se pase con `ref`.

### 5.7.2. Paso de parámetros por referencia ( ref ) {#sec-5-7-2}

Si deseamos que los cambios sobre el parámetro persistan fuera de la función, lo pasamos **{{< g "referencia" "por referencia" >}}** añadiendo la palabra clave `ref` tanto en la declaración de la función como en la llamada:

**Ejemplo_05_07_02a.cs**

```csharp
// Ejemplo_05_07_02a.cs
// Modificar una variable recibida por referencia (ref)

using System;

class Ejemplo_05_07_02a
{
    static void Duplicar(ref int x)
    {
        Console.WriteLine("  El valor recibido vale {0}", x);
        x = x * 2;
        Console.WriteLine("  y ahora vale {0}", x);
    }

    static void Main()
    {
        int n = 5;
        Console.WriteLine("n vale {0}", n);
        Duplicar(ref n);
        Console.WriteLine("Ahora n vale {0}", n);
    }
}
```

n vale 5 El valor recibido vale 5 y ahora vale 10 Ahora n vale 10

Esto permite además devolver **más de un resultado** desde una función (ya que `return` solo devuelve un valor), como en una función de intercambio:

**Cabecera de una función de intercambio**

```csharp
static void Intercambiar(ref int x, ref int y)
```

> **Ejercicios propuestos — parámetros por referencia:**
>
> - (5.7.2.1) Crea una función `Intercambiar` que intercambie el valor de dos enteros pasados como parámetros `ref`. Incluye un `Main` para probarla.
> - (5.7.2.2) Crea una función `Iniciales` que reciba una cadena como `"Nacho Cabanes"` y devuelva las letras `'N'` y `'C'` (primera letra y letra situada tras el primer espacio) usando parámetros `ref`. Pruébala desde `Main`.
> - (5.7.2.3) Crea una función `MaxMinArray` que reciba un array de `double` y devuelva el mayor y el menor valor del array mediante parámetros `ref`.

{{< ilustra id="ud05-valor-referencia" alt="Paso por valor: la función recibe una copia del 5 y la duplica a 10, pero la variable original sigue valiendo 5. Paso por referencia: la función trabaja con la misma caja y la variable original pasa a valer 10." pie="Por valor se entrega una fotocopia. Con ref se entrega el original." >}}

### 5.7.3. Parámetros de salida ( out ) {#sec-5-7-3}

Con `ref`, las variables pasadas deben estar inicializadas antes de la llamada. Cuando un parámetro solo se utiliza para **devolver un valor** (no para leer un valor previo), C# ofrece los **parámetros de salida (`out`)**: no exigen inicialización previa, pero la función está obligada a asignarles un valor antes de terminar:

**Ejemplo_05_07_03a.cs**

```csharp
// Ejemplo_05_07_03a.cs
// Parámetros de salida (out)

using System;

class Ejemplo_05_07_03a
{
    static void ObtenerDosPrimerasLetras(string cadena,
        out char l1, out char l2)
    {
        l1 = cadena[0];
        l2 = cadena[1];
    }

    static void Main()
    {
        char letra1, letra2;
        ObtenerDosPrimerasLetras("Nacho", out letra1, out letra2);
        Console.WriteLine("Las dos primeras letras son {0} y {1}",
            letra1, letra2);
    }
}
```

En C# moderno (**C# 7+**) es aún más cómodo declarar las variables `out` directamente en la propia llamada (si usas Geany con un compilador clásico de C# 5, utiliza la forma anterior de `Ejemplo_05_07_03a.cs` declarando antes las variables):

**Ejemplo_05_07_03b.cs**

```csharp
// Ejemplo_05_07_03b.cs
// Parámetros "out" declarados directamente en la llamada

using System;

class Ejemplo_05_07_03b
{
    static void ObtenerDosPrimerasLetras(string cadena,
        out char l1, out char l2)
    {
        l1 = cadena[0];
        l2 = cadena[1];
    }

    static void Main()
    {
        ObtenerDosPrimerasLetras("Nacho", out char letra1, out char letra2);
        Console.WriteLine("Las dos primeras letras son {0} y {1}",
            letra1, letra2);
    }
}
```

| Modo                        | ¿Requiere valor inicial antes de llamar? | ¿Los cambios persisten fuera?                   | ¿Debe asignarse dentro de la función? | Uso típico                                           |
|-----------------------------|------------------------------------------|-------------------------------------------------|---------------------------------------|------------------------------------------------------|
| **Por valor** (por defecto) | Sí                                       | No (salvo elementos internos de objetos/arrays) | No                                    | Datos de entrada                                     |
| **`ref`**                   | Sí                                       | Sí                                              | Opcional                              | Leer y modificar una variable existente              |
| **`out`**                   | No (se puede declarar en la llamada)     | Sí                                              | **Sí, obligatorio**                   | Devolver resultados adicionales (p. ej., `TryParse`) |

*Buena práctica:* si una función necesita devolver varios resultados, suele ser `void` con parámetros `out`/`ref` (o devolver un `bool` indicando si la operación tuvo éxito junto a parámetros `out`, exactamente como hace `TryParse`).

> **Ejercicios propuestos — parámetros de salida ( out ):**
>
> - (5.7.3.1) Crea una función `Iniciales`, similar a la del ejercicio 5.7.2.2, que devuelva la primera letra y la letra tras el primer espacio utilizando parámetros `out`.
> - (5.7.3.2) Crea una función `MaxMinArray`, similar a la del ejercicio 5.7.2.3, que devuelva el máximo y el mínimo de un array de `double` utilizando parámetros `out`.

### 5.7.4. Una aplicación de los parámetros de salida: TryParse {#sec-5-7-4}

La biblioteca estándar de C# usa parámetros `out` en métodos muy prácticos como `int.TryParse` (o `double.TryParse`), que intentan convertir una cadena a número devolviendo `true` si tuvieron éxito y `false` si el formato es inválido, evitando tener que usar un bloque `try-catch` para validaciones rutinarias:

**Ejemplo_05_07_04a.cs**

```csharp
// Ejemplo_05_07_04a.cs
// Comparación entre try-catch e int.TryParse

using System;

class ParseNums
{
    static void Main()
    {
        // Planteamiento con try-catch
        Console.Write("Introduce un entero: ");
        try
        {
            int a = Convert.ToInt32(Console.ReadLine());
            Console.WriteLine("Su valor es {0}", a);
        }
        catch (Exception)
        {
            Console.WriteLine("No es un número válido");
        }

        // Alternativa más limpia con TryParse (declarando "b" en la llamada)
        Console.Write("Introduce otro entero: ");
        if (int.TryParse(Console.ReadLine(), out int b))
            Console.WriteLine("Su valor es {0}", b);
        else
            Console.WriteLine("No es un número válido");
    }
}
```

El formato con `TryParse` es más compacto, más rápido y encaja de forma muy natural dentro de {{< g "bucle" "bucles" >}} `while` o `do-while` para validar entradas de usuario.

> **Compatibilidad con Geany (1ª Evaluación):** declarar `out int b` dentro de la llamada requiere **C# 7+**. Si compilas con `csc.exe` clásico (C# 5), declara la variable en la línea anterior (`int b;`) y llama con `if (int.TryParse(Console.ReadLine(), out b))`.

{{< animacion titulo="Por valor o por referencia" alto="250" >}}
nodos:
  - {id: t1, x: 160, y: 28, t: "Main", forma: texto, w: 100, h: 20}
  - {id: t2, x: 480, y: 28, t: "Duplicar(...)", forma: texto, w: 140, h: 20}
  - {id: x, x: 160, y: 90, t: "x", sub: "5", w: 120, h: 56, c: 1}
  - {id: p, x: 480, y: 90, t: "n", sub: "", w: 120, h: 56, c: 2}
  - {id: cod, x: 320, y: 165, t: "", forma: etiqueta, w: 480, h: 28, c: 1}
  - {id: res, x: 320, y: 220, t: "", forma: etiqueta, w: 520, h: 30, c: 3}
flechas:
  - {id: f1, de: x, a: p}
pasos:
  - texto: "`Main` tiene una variable `x = 5` y llama a `Duplicar(x)`, una función que hace `n = n * 2`."
    mostrar: [t1, t2, x, cod]
    cambiar: {cod: "int x = 5;  Duplicar(x);"}
  - texto: "**Por valor** (lo normal): al llamar, la función recibe una **copia** del valor. Son dos cajas distintas."
    mostrar: [p, f1]
    cambiar: {p: {sub: "5 (copia)"}}
    viaje: [{de: x, a: p, t: "5", c: 1}]
  - texto: "La función duplica su copia…"
    cambiar: {p: {sub: "10"}}
    resaltar: [p]
  - texto: "…pero al terminar, la copia desaparece y **`x` sigue valiendo 5**. La función no pudo cambiar la variable original."
    ocultar: [p, f1]
    mostrar: [res]
    cambiar: {res: "Por valor: x sigue valiendo 5"}
    resaltar: [x]
  - texto: "Con **`ref`** (`Duplicar(ref x)`) la función no recibe una copia, sino **la propia caja**: `n` y `x` son el mismo sitio de memoria."
    mostrar: [p, f1]
    cambiar: {cod: "int x = 5;  Duplicar(ref x);", p: {t: "n  (= x)", sub: "5"}, res: ""}
    resaltar: [p, x]
  - texto: "Al duplicar `n` se modifica `x`: ahora vale **10**. Usa `ref` o `out` cuando una función deba cambiar o devolver varios valores."
    cambiar: {p: {sub: "10"}, x: {sub: "10"}, res: "Por referencia: x vale 10"}
    resaltar: [x, p, res]
{{< /animacion >}}

{{< practicasec "ud05-funciones" "p-5-7" >}}

## 5.8. El orden no importa {#sec-5-8}

En algunos lenguajes (como C o Pascal), una función debe declararse antes de la primera línea que la invoca. En C# el orden dentro de la clase no importa: podemos escribir `Main` primero y las funciones auxiliares después (como en esta variante del ejemplo `05_07_02a`):

**Ejemplo_05_08a.cs**

```csharp
// Ejemplo_05_08a.cs
// Función declarada después de Main

using System;

class Ejemplo_05_08a
{
    static void Main()
    {
        int n = 5;
        Console.WriteLine("n vale {0}", n);
        Duplicar(ref n);
        Console.WriteLine("Ahora n vale {0}", n);
    }

    static void Duplicar(ref int x)
    {
        Console.WriteLine("  El valor recibido vale {0}", x);
        x = x * 2;
        Console.WriteLine("  y ahora vale {0}", x);
    }
}
```

{{< practicasec "ud05-funciones" "p-5-8" >}}

## 5.9. Recursividad {#sec-5-9}

La **{{< g "recursividad" "recursividad" >}}** consiste en resolver un problema reduciéndolo a casos más simples del mismo problema. Una función recursiva se llama a sí misma acercándose paso a paso a un **caso base** trivial que detiene las llamadas.

El ejemplo clásico en matemáticas es el **factorial** de un número natural:

0! = 1   \|   1! = 1   \|   n! = n · (n − 1)!   (por ejemplo, 4! = 4 · 3 · 2 · 1 = 24)

Traducido directamente a una función recursiva en C#:

**Ejemplo_05_09a.cs**

```csharp
// Ejemplo_05_09a.cs
// Funciones recursivas: factorial

using System;

class Ejemplo_05_09a
{
    static long Factorial(int n)
    {
        if (n <= 1)                 // Caso base: asegura que la recursión termine (0! = 1! = 1)
            return 1;
        return n * Factorial(n - 1); // Llamada recursiva reduciendo el problema
    }

    static void Main()
    {
        Console.Write("Introduzca un número entero (0 a 20): ");
        int num = Convert.ToInt32(Console.ReadLine());
        Console.WriteLine("Su factorial es: {0}", Factorial(num));
    }
}
```

> **Dos precauciones clave con la recursividad:**
>
> - **Caso base obligatorio:** toda función recursiva debe tener una condición de salida alcanzable (`if (n <= 1) return 1;`) y avanzar hacia ella en cada llamada. Si nunca se alcanza el caso base, la pila de llamadas se agota y el programa aborta con una `StackOverflowException`.
> - **Crecimiento rápido / {{< g "desbordamiento" "desbordamiento" >}}:** el factorial crece muy deprisa. Con `int` (32 bits) desborda a partir de **13!** (`12! = 479.001.600`); con `long` (64 bits, como en el ejemplo) funciona correctamente hasta **20!** (`2.432.902.008.176.640.000`) y desborda a partir de **21!**.

La recursividad resulta muy natural para recorrer estructuras jerárquicas (árboles, carpetas y subcarpetas), {{< g "algoritmo" "algoritmos" >}} de «divide y vencerás» (como Quicksort) o búsqueda de jugadas en juegos por turnos.

> [!WARNING]
> **Error típico:** olvidar el caso base o no acercarse a él. El programa acaba con `StackOverflowException`. Antes de escribir la llamada recursiva, responde: ¿cuándo para?, ¿cada llamada está más cerca de parar?

{{< ilustra id="ud05-recursividad" alt="Cálculo recursivo del factorial de 4. Las llamadas bajan: F(4), F(3), F(2) y F(1), que es el caso base y devuelve 1. Los resultados suben: 2 por 1 es 2, 3 por 2 es 6 y 4 por 6 es 24." pie="Primero se baja hasta el caso base y después se sube multiplicando." >}}

{{< practicasec "ud05-funciones" "p-5-9" >}}

## 5.10. Parámetros y valor de retorno de Main {#sec-5-10}

Las herramientas de línea de comandos suelen recibir argumentos al invocarse (por ejemplo, `ls -l *.cs` en Linux/macOS o `dir *.cs` en Windows). En C# podemos leer esos argumentos declarando `Main` con un parámetro `string[] args`.

Además, podemos devolver un **código de salida** al sistema operativo (por convenio, `0` indica ejecución correcta y cualquier valor distinto de cero indica error), bien declarando `static int Main(string[] args)` y usando `return`, o bien terminando inmediatamente con `Environment.Exit(codigo)`:

**Ejecución con argumentos y comprobación del código de salida**

```text
# Pasar argumentos al ejecutable compilado (Geany / Mono en Linux/LliureX):
mono Ejemplo_05_10a.exe hola 123

# Pasar argumentos al ejecutable compilado (Windows CMD):
Ejemplo_05_10a.exe hola 123

# Pasar argumentos si ejecutas un proyecto con .NET CLI:
dotnet run -- hola 123

# Comprobar el código de salida en Linux / macOS:
echo $?

# Comprobar el código de salida en Windows (CMD / .bat):
IF ERRORLEVEL 1 ECHO Ha habido un error en el programa
```

**Nota para Geany:** puedes probar argumentos directamente desde el editor añadiéndolos al final del comando *Ejecutar* en *Construir → Establecer comandos de construcción*, o bien abriendo una terminal en la carpeta del `.exe`.

**Ejemplo_05_10a.cs**

```csharp
// Ejemplo_05_10a.cs
// Parámetros y valor de retorno de "Main" (con Environment.Exit)

using System;

class Ejemplo_05_10a
{
    static int Main(string[] args)
    {
        Console.WriteLine("Parámetros: {0}", args.Length);

        for (int i = 0; i < args.Length; i++)
        {
            Console.WriteLine("El parámetro {0} es: {1}", i, args[i]);
        }

        if (args.Length == 0)
        {
            Console.WriteLine("¡No ha indicado ningún parámetro!");
            Environment.Exit(1);
        }

        return 0;
    }
}
```

De forma alternativa y más estructurada, usando únicamente `return`:

**Ejemplo_05_10b.cs**

```csharp
// Ejemplo_05_10b.cs
// Parámetros y valor de retorno de "Main" (con return)

using System;

class Ejemplo_05_10b
{
    static int Main(string[] args)
    {
        Console.WriteLine("Parámetros: {0}", args.Length);

        for (int i = 0; i < args.Length; i++)
        {
            Console.WriteLine("El parámetro {0} es: {1}", i, args[i]);
        }

        if (args.Length == 0)
        {
            Console.WriteLine("¡No ha indicado ningún parámetro!");
            return 1;
        }
        else
            return 0;
    }
}
```

{{< practicasec "ud05-funciones" "p-5-10" >}}

## 5.11. Parámetros con valores por defecto y con nombre {#sec-5-11}

En C# podemos asignar un **valor por defecto** a uno o varios {{< g "parametro" "parámetros" >}} de una {{< g "funcion" "función" >}}, haciéndolos opcionales en la llamada. Los parámetros opcionales deben situarse siempre al final de la lista de parámetros:

**Ejemplo_05_11a.cs**

```csharp
// Ejemplo_05_11a.cs
// Parámetros con valor por defecto

using System;

class Ejemplo_05_11a
{
    static string Linea(int veces, char letra = '*')
    {
        return new string(letra, veces);
    }

    static void Main()
    {
        Console.WriteLine(Linea(10, '-'));
        Console.WriteLine(Linea(12));
    }
}
```

También podemos pasar **argumentos con nombre** indicando `nombreParametro: valor`, lo que mejora la legibilidad y permite escribirlos en cualquier orden:

**Ejemplo_05_11b.cs**

```csharp
// Ejemplo_05_11b.cs
// Parámetros con nombre

using System;

class Ejemplo_05_11b
{
    static string Linea(int veces, char letra = '*')
    {
        return new string(letra, veces);
    }

    static void Main()
    {
        Console.WriteLine(Linea(letra: '=', veces: 8));
    }
}
```

{{< practicasec "ud05-funciones" "p-5-11" >}}

## 5.12. Contacto con las expresiones lambda (ampliación) {#sec-5-12}

En C# también existe una sintaxis abreviada para definir funciones breves sin nombre: las **{{< g "lambda" "expresiones lambda" >}}** (`parámetros => expresión`). Resultan especialmente útiles cuando necesitamos pasar una pequeña operación como argumento a otro método.

Por ejemplo, una función sencilla como `Doble(int n)` puede expresarse también mediante una {{< g "variable" "variable" >}} de tipo `Func<int, int>` y una expresión lambda:

**Ejemplo_05_12a.cs**

```csharp
// Ejemplo_05_12a.cs
// Contacto con las expresiones lambda

using System;

class Ejemplo_05_12a
{
    static int Doble(int n)
    {
        return n * 2;
    }

    static Func<int, int> Doble2 = n => n * 2;

    static void Main()
    {
        Console.WriteLine(Doble(5));
        Console.WriteLine(Doble2(5));
    }
}
```

Un caso más práctico consiste en transformar todos los elementos de un {{< g "array" "array" >}} con `Array.ConvertAll`:

**Ejemplo_05_12b.cs**

```csharp
// Ejemplo_05_12b.cs
// Aplicación de lambdas a un array con Array.ConvertAll

using System;

class Ejemplo_05_12b
{
    static void Main()
    {
        int[] datos = { 10, 20, 30, 40, 50 };
        int[] datosDuplicados = Array.ConvertAll(datos, n => n * 2);

        foreach (int n in datosDuplicados)
            Console.Write(n + " ");
    }
}
```

De forma similar, `Array.ForEach` aplica una acción a cada elemento de un array. Por ejemplo, para sumar una serie de números introducidos separados por espacios:

**Ejemplo_05_12c.cs**

```csharp
// Ejemplo_05_12c.cs
// Sumar números separados por espacios usando Array.ConvertAll y Array.ForEach

using System;

class Ejemplo_05_12c
{
    static void Main()
    {
        Console.Write("Introduce números separados por espacios: ");
        string[] datos = Console.ReadLine().Split();
        int[] valores = Array.ConvertAll(datos, t => Convert.ToInt32(t));

        int suma = 0;
        Array.ForEach(valores, n => suma += n);
        Console.WriteLine(suma);
    }
}
```

Incluso podemos simplificarlo realizando la conversión directamente dentro de `Array.ForEach`:

**Ejemplo_05_12d.cs**

```csharp
// Ejemplo_05_12d.cs
// Versión simplificada haciendo la conversión dentro de Array.ForEach

using System;

class Ejemplo_05_12d
{
    static void Main()
    {
        Console.Write("Introduce números separados por espacios: ");
        string[] datos = Console.ReadLine().Split();

        int suma = 0;
        Array.ForEach(datos, n => suma += Convert.ToInt32(n));
        Console.WriteLine(suma);
    }
}
```

> **Para profundizar:** las expresiones lambda, los tipos `Action` / `Func` / `Predicate` y las consultas {{< g "linq" "LINQ" >}} se estudian en detalle en el complemento del Tema 7: [Programación funcional en C# (Expresiones Lambda y LINQ)](/ud07-memoria-y-funcional/ud07-complemento/).

{{< practicasec "ud05-funciones" "p-5-12" >}}

> [!TIP]
> **Ponte a prueba.** ¿Has terminado la unidad? Intenta ganar la medalla en el [juego de la UD05](/ud05-funciones/ud05-juego/): quiz, parejas y caza de errores.
