---
title: "UD07 · Complemento: expresiones lambda y LINQ"
weight: 3
bookToc: true
---

# expresiones lambda y LINQ

## 1. Expresiones Lambda {#sec-1}

### 1.1. A modo de introducción {#sec-1-1}

Las **{{< g "lambda" "expresiones lambda" >}}** son {{< g "funcion" "funciones" >}} sin nombre ni modificadores de acceso que pueden devolver un valor o no devolver nada. Permiten escribir lógica breve y pasarla inmediatamente como argumento a otro método sin tener que declarar un método auxiliar independiente.

Un método tradicional en C# está formado por cuatro elementos:

- El tipo que devuelve el método (o `void`).
- El nombre del método.
- La lista de {{< g "parametro" "parámetros" >}}.
- El cuerpo del método con las instrucciones a ejecutar.

**Método tradicional en C#**

```csharp
public int Multiplicar(int num1, int num2)
{
    return num1 * num2;
}
```

Una expresión lambda, en cambio, prescinde del nombre y consta de tres partes:

- La lista de parámetros (sus tipos suelen inferirse del contexto).
- El operador lambda `=>` (que se lee *«va a»* o *«produce»*).
- El cuerpo (una expresión o un bloque de instrucciones), cuyo tipo de retorno se deduce del contexto donde se utiliza.

**Expresión lambda equivalente**

```csharp
(num1, num2) =>
{
    return num1 * num2;
}
```

#### 1.1.1. Sintaxis {#sec-1-1-1}

**Ejemplos de sintaxis de expresiones lambda**

```csharp
// Sin parámetros (paréntesis vacíos obligatorios)
() => Console.WriteLine("Hola mundo")

// Un parámetro (paréntesis opcionales si se omite el tipo)
x => x * x
(x) => { return x * x; }

// Varios parámetros
(x, y) => x + y

// Parámetros por referencia (exige tipo explícito y un delegate propio; Func no admite ref/out)
(ref int x, int y) =>
{
    x++;
    return x / y;
}
```

- **{{< g "lista" "Lista" >}} de parámetros:** se escribe a la izquierda de `=>`. Si no hay parámetros se ponen paréntesis vacíos `()`; con un único parámetro sin tipo explícito, los paréntesis son opcionales (`x => x * x`).
- **El operador `=>`:** indica que se trata de una expresión lambda. Tiene la misma precedencia que la asignación (`=`) y es asociativo por la derecha.
- **Cuerpo de la función:** a la derecha de `=>` escribimos una única expresión o un bloque entre llaves `{ ... }`. Dentro de un bloque podemos indentar y formatear las instrucciones como en cualquier método ordinario, terminando cada sentencia con punto y coma (`;`).
- **Inferencia de tipos y `ref`:** normalmente podemos omitir el tipo de los parámetros porque el compilador lo deduce del contexto. Sin embargo, si pasamos un parámetro {{< g "referencia" "por referencia" >}} con `ref`, `out` o `in`, C# exige declarar los tipos de forma explícita.

#### 1.1.2. Puntos importantes {#sec-1-1-2}

- Las expresiones lambda **no utilizan `return`** cuando constan de una sola expresión; solo llevan `return` cuando su cuerpo es un bloque encerrado entre llaves `{ ... }`.
- El tipo de retorno se infiere automáticamente a partir del delegado al que se asigna la lambda.

**Uso de return en expresiones lambda**

```csharp
// Con bloque de instrucciones: requiere llaves y return
Func<int, int, int> sumaBloque = (a, b) => { return a + b; };

// Con lambda de expresión: sin llaves ni return (más concisa)
Func<int, int, int> suma = (a, b) => a + b;
```

### 1.1.3. Tipos funcionales predefinidos: Action, Func y Predicate {#sec-1-1-3}

Para guardar una expresión lambda en una {{< g "variable" "variable" >}} o pasarla como parámetro a otro método, C# utiliza **delegados** (tipos que representan una función con una firma concreta). En lugar de definirlos manualmente, .NET ofrece tres **delegados genéricos predefinidos** que aparecen constantemente al usar `List<T>` y {{< g "linq" "LINQ" >}}:

- **`Action`:** representa funciones que **no devuelven ningún valor** (`void`). Puede recibir de 0 a 16 parámetros.

**Ejemplo de Action\<T\>**

```csharp
Action<string> saludo = s => Console.WriteLine($"Hola {s}!");
saludo("Amigo");   // Muestra: Hola Amigo!
```

- **`Func`:** representa funciones que **devuelven un valor**. El **último parámetro genérico** indica siempre el tipo de retorno.

**Ejemplo de Func\<T1, T2, TResult\>**

```csharp
Func<int, int, int> suma = (a, b) => a + b;
int resultado = suma(3, 5);   // resultado = 8
```

- **`Predicate<T>`:** recibe un único parámetro de tipo `T` y **siempre devuelve un `bool`** (equivale a `Func<T, bool>`; es muy usado en los métodos propios de `List<T>`).

**Ejemplo de Predicate\<T\>**

```csharp
Predicate<int> mayorDeEdad = e => e >= 18;
bool esMayorDeEdad = mayorDeEdad(10);   // false
```

| Delegado genérico                          | Parámetros de entrada         | Tipo de retorno            | Ejemplo de uso                                    |
|--------------------------------------------|-------------------------------|----------------------------|---------------------------------------------------|
| `Action` / `Action<T1, ...>`               | De 0 a 16 parámetros          | `void` (ninguno)           | `Action<string> log = s => Console.WriteLine(s);` |
| `Func<TResult>` / `Func<T1, ..., TResult>` | De 0 a 16 parámetros          | `TResult` (el último tipo) | `Func<int, int> doble = x => x * 2;`              |
| `Predicate<T>`                             | Exactamente 1 parámetro (`T`) | `bool`                     | `Predicate<int> esPar = n => n % 2 == 0;`         |

> **Ejercicios propuestos — expresiones lambda con func y action:**
>
> - Ejercicio 1 Utilizando `Func<int, int, int>`, define dos expresiones lambda (`sumar` y `restar`) que reciban dos enteros y devuelvan su suma y su resta. Define también una expresión lambda con `Action<string, int>` que muestre por consola el nombre de la operación y su resultado, y pruébalas desde `Main`.
> - Ejercicio 2 Crea un método `public static int AplicarOperacion(int a, int b, Func<int, int, int> operacion)` que ejecute la operación recibida sobre `a` y `b` y devuelva el resultado. Desde `Main`, invócalo pasando directamente distintas expresiones lambda en línea: suma, resta, multiplicación y el mayor de los dos números.

### 1.1.4. Lambdas de expresión y lambdas de instrucciones {#sec-1-1-4}

#### Lambdas de expresión

Una lambda con una **única expresión** en el lado derecho se denomina *lambda de expresión*. Los paréntesis son opcionales con un único parámetro sin tipo explícito, y obligatorios con cero o con dos o más parámetros. Si el compilador no puede deducir los tipos de entrada, podemos especificarlos explícitamente. El cuerpo también puede ser una llamada a otro método.

**Lambdas de expresión**

```csharp
// Dos parámetros con tipos inferidos
Func<int, int, bool> sonIguales = (x, y) => x == y;

// Tipos explícitos cuando el compilador no puede deducirlos
Func<int, string, bool> esMasLarga = (int x, string s) => s.Length > x;

// Cero parámetros llamando a otro método
Action ejecutar = () => MostrarMensaje();
```

#### Lambdas de instrucciones {#sec-1-1-5}

Una *lambda de instrucciones* encierra su cuerpo entre llaves `{ ... }`. Puede contener varias sentencias (aunque por legibilidad suele limitarse a dos o tres) y necesita `return` si devuelve un resultado:

**Lambda de instrucciones**

```csharp
Func<int, int, bool> comparar = (x, y) =>
{
    if (x == y)
        return true;
    else
        return false;
};
// Nota: este caso concreto puede simplificarse a: (x, y) => x == y;
```

### 1.2. Lambdas con tipos genéricos y ordenación {#sec-1-2}

Al ser tipos genéricos, `Action`, `Func` y `Predicate` permiten trabajar con cualquier tipo `T` (`int`, `double`, `string` o nuestras propias {{< g "clase" "clases" >}}) con una sintaxis muy limpia. Normalmente el compilador infiere los tipos de forma automática, aunque también pueden escribirse de manera explícita:

**Expresiones lambda con tipos genéricos**

```csharp
// Func<T, T> recibe un valor de tipo T y devuelve otro del mismo tipo
Func<int, int> cuadrado = x => x * x;

// También se puede indicar el tipo explícitamente
Func<int, int> cuadradoExplicito = (int x) => x * x;

Func<string, string> enMayusculas = texto => texto.ToUpper();

Console.WriteLine(cuadrado(5));            // Muestra: 25
Console.WriteLine(enMayusculas("hola"));   // Muestra: HOLA
```

> **Ejercicio propuesto — lambdas con tipos genéricos:**
>
> - Ejercicio 3 Utilizando `Func<T, T>`, define y prueba tres expresiones lambda: una que calcule el **cubo** de un `int` (`x * x * x`), otra que convierta un `string` a mayúsculas y otra que calcule el cuadrado de un `double`. Muestra los tres resultados por consola.

#### 1.2.1. Ejemplo práctico: ordenar una List\<T\> con Sort {#sec-1-2-1}

Un uso muy habitual de las lambdas es el método `Sort` de `List<T>`, que acepta una función comparadora (`Comparison<T>`) con dos parámetros de tipo `T` y retorno `int`: negativo si `x < y`, cero si son iguales y positivo si `x > y`. Con una expresión lambda, ordenar una lista se reduce a una sola línea:

**Ordenación de List\<T\> con Sort y lambda**

```csharp
List<string> lista = new List<string> { "Perro", "Gato", "Zorro" };

// Ordenación alfabética ascendente con expresión lambda
lista.Sort((x, y) => x.CompareTo(y));
```

> **Ejercicio propuesto — ordenación de objetos con lambda:**
>
> - Ejercicio 4 Crea una clase `Persona` (`Nombre`, `Apellidos`, `Dni`) con un constructor que inicialice sus propiedades. En `Main` declara y rellena una `List<Persona>` y crea un método:
>
>   `public static void OrdenarPersonas(List<Persona> personas)`
>
>   que ordene la lista usando `Sort` con una **expresión lambda** por `Apellidos` y, en caso de igualdad, por `Nombre`.

### 1.3. Métodos de List\<T\> con expresiones lambda {#sec-1-3}

Incluso antes de usar LINQ, la propia clase `List<T>` (en `System.Collections.Generic`) incorpora varios métodos nativos que reciben `Predicate<T>`, `Action<T>` o `Comparison<T>`:

| Método de `List<T>`       | Descripción / requisito                                                                       |
|---------------------------|-----------------------------------------------------------------------------------------------|
| `Contains(T)`             | Comprueba si el elemento está en la lista (usa `IEquatable<T>` / `Equals`).                   |
| `Exists(Predicate<T>)`    | Devuelve `true` si al menos un elemento cumple la condición del predicado.                    |
| `Find(Predicate<T>)`      | Devuelve el primer elemento que cumple el predicado (o `default(T)` si no encuentra ninguno). |
| `FindAll(Predicate<T>)`   | Devuelve una nueva `List<T>` con todos los elementos que cumplen el predicado.                |
| `ForEach(Action<T>)`      | Ejecuta la acción indicada sobre cada elemento de la lista.                                   |
| `RemoveAll(Predicate<T>)` | Elimina todos los elementos que cumplen el predicado y devuelve cuántos se eliminaron.        |
| `Sort()`                  | Ordena la lista usando el comparador predeterminado (`IComparable<T>`).                       |
| `Sort(Comparison<T>)`     | Ordena la lista *in-place* aplicando la función lambda comparadora indicada.                  |

**Métodos de List\<T\> con expresiones lambda**

```csharp
List<string> values = new List<string> { "value1", "value2", "value3" };

bool existe = values.Exists(v => v == "value1");             // true
string primero = values.Find(v => v.Contains("value"));      // "value1"
List<string> todos = values.FindAll(v => v.Contains("value")); // los tres elementos

values.Sort((a, b) => b.CompareTo(a));                       // ordena descendente
values.ForEach(v => Console.WriteLine("Element = " + v));    // imprime los tres
int borrados = values.RemoveAll(v => v.Contains("value"));   // borra los tres (devuelve 3)
```

## 2. LINQ en C# {#sec-2}

### 2.1. ¿Qué es LINQ? {#sec-2-1}

Hacia 2007, al desarrollar aplicaciones en C#/.NET existía un problema recurrente: consultar datos exigía aprender lenguajes y APIs completamente distintos según el origen de la información:

- **Colecciones en memoria:** recorridos manuales, {{< g "bucle" "bucles" >}} y métodos propios de colecciones genéricas.
- **Bases de datos relacionales:** conectores de ADO.NET y cadenas SQL escritas como texto sin comprobación en compilación.
- **Ficheros XML:** clases como `XmlDocument` y consultas en `XPath`.

![Acceso tradicional a distintas fuentes de datos antes de LINQ: Generics, ADO.NET/SQL y XmlDocument/XPath](/img/ud07/programacion_funcional_img/linq_antes.jpg)

*Antes de LINQ: cada fuente de datos requería su propia API y sintaxis de consulta.*

Para unificar este acceso, Microsoft introdujo **LINQ** (*Language Integrated Query*), un conjunto de operadores y sintaxis integrados directamente en C# dentro del espacio de nombres `System.Linq`.

![LINQ como capa unificada para consultar colecciones de datos, bases de datos y XML](/img/ud07/programacion_funcional_img/linq_despues.jpg)

*Con LINQ: una única sintaxis integrada en C# permite consultar distintas fuentes de datos.*

LINQ ofrece **comprobación de tipos en tiempo de compilación** (si te equivocas en el nombre de una propiedad o en un tipo, el compilador avisa antes de ejecutar) y puede aplicarse sobre colecciones en memoria (*LINQ to Objects*), bases de datos (Entity Framework), XML, sistema de archivos, CSV y más.

#### 2.1.1. Ejemplos de expresiones lambda en LINQ {#sec-2-1-1}

El uso más habitual de las expresiones lambda en C# está ligado a los operadores de consulta de LINQ. Veamos un primer ejemplo sobre un {{< g "array" "array" >}} de enteros:

**Consultas LINQ sencillas sobre un array**

```csharp
using System;
using System.Linq;

int[] nums = { 3, 4, 5, 6, 4, 5, 7 };

int[] numMayores = nums.Where(n => n > 5).ToArray();
int[] numPares   = nums.Where(n => n % 2 == 0).ToArray();
int[] numImpares = nums.Where(n => n % 2 != 0).ToArray();
```

En el código anterior realizamos tres consultas LINQ:

- `numMayores` filtra los números mayores que 5 con la lambda `n => n > 5` → `{ 6, 7 }`.
- `numPares` obtiene los números pares con `n => n % 2 == 0` → `{ 4, 6, 4 }`.
- `numImpares` obtiene los impares con `n => n % 2 != 0` → `{ 3, 5, 5, 7 }`.

#### 2.1.2. Ejemplos de LINQ con colecciones de objetos {#sec-2-1-2}

Veamos ahora un ejemplo completo consultando una lista de objetos `Alumno`:

**LINQ sobre una colección List\<Alumno\>**

```csharp
using System;
using System.Collections.Generic;
using System.Linq;

public class Alumno
{
    public int Codigo { get; set; }
    public string Nombre { get; set; }
    public int Edad { get; set; }

    public Alumno(int codigo, string nombre, int edad)
    {
        Codigo = codigo;
        Nombre = nombre;
        Edad = edad;
    }
}

class Program
{
    static void Main(string[] args)
    {
        Console.WriteLine("*** APRENDIENDO LINQ ***");
        List<Alumno> alumnos = new List<Alumno>
        {
            new Alumno(1, "Gerson", 20),
            new Alumno(2, "Luis", 25),
            new Alumno(3, "Yesica", 17),
            new Alumno(4, "Ana", 28),
            new Alumno(5, "Estefany", 27)
        };

        // 1. Obtener el código de la alumna llamada "Ana"
        Alumno alu = (from a in alumnos
                      where a.Nombre == "Ana"
                      select a).FirstOrDefault();

        if (alu != null)
        {
            Console.WriteLine($"Código de Ana: {alu.Codigo}");  // Muestra: 4
        }

        // 2. Obtener los alumnos que tengan 20 años o más
        List<Alumno> mayoresDe20 = (from a in alumnos
                                    where a.Edad >= 20
                                    select a).ToList();

        foreach (Alumno item in mayoresDe20)
        {
            Console.WriteLine(item.Nombre);
        }
    }
}
```

\*\*\* APRENDIENDO LINQ \*\*\* Código de Ana: 4 Gerson Luis Ana Estefany

### 2.2. Cómo utilizar y escribir consultas LINQ {#sec-2-2}

Para ilustrar las distintas formas de escribir LINQ trabajaremos con un array de objetos `Libro` en memoria. Tanto un array (`Libro[]`) como una lista genérica (`List<Libro>`, perteneciente a `System.Collections.Generic`) implementan la interfaz `IEnumerable<T>`, por lo que los *métodos de extensión* del espacio de nombres `System.Linq` funcionan exactamente igual sobre ambos.

**Clase Libro y datos de ejemplo**

```csharp
public class Libro
{
    public int Id { get; set; }
    public string Titulo { get; set; }
    public string Autor { get; set; }

    public Libro(int id, string titulo, string autor)
    {
        Id = id;
        Titulo = titulo;
        Autor = autor;
    }
}

Libro[] arrayLibros =
{
    new Libro(1, "Poeta en NY", "Federico García Lorca"),
    new Libro(2, "Los asesinos del emperador", "S. Posteguillo"),
    new Libro(3, "Circo Máximo", "S. Posteguillo"),
    new Libro(4, "Yo, Julia", "S. Posteguillo"),
    new Libro(5, "El origen perdido", "Matilde Asensi")
};
```

LINQ está construido sobre dos piezas clave de C#: los **métodos de extensión** (*extension methods*) y las **expresiones lambda**. Para escribir consultas disponemos de **dos sintaxis equivalentes**, ambas con comprobación de tipos en compilación:

#### Forma 1: sintaxis de consulta ( Query Syntax )

Tiene un aspecto muy parecido a SQL y resulta muy legible cuando las consultas combinan varias cláusulas:

**Sintaxis de consulta (Query Syntax)**

```csharp
public static IEnumerable<Libro> BuscarPorAutorConsulta(Libro[] arrayLibros, string autor)
{
    var libros = from libro in arrayLibros
                 where libro.Autor == autor
                 select libro;
    return libros;
}
```

La cláusula `select libro` devuelve un `IEnumerable<Libro>`. Si escribiéramos `select libro.Titulo`, el tipo devuelto pasaría a ser `IEnumerable<string>`.

#### Forma 2: sintaxis de métodos ( Method Syntax )

Consiste en llamar a los métodos de extensión de `System.Linq` encadenados uno tras otro mediante expresiones lambda. Es la forma más extendida en proyectos reales porque soporta el 100 % de los operadores LINQ:

**Sintaxis de métodos (Method Syntax)**

```csharp
public static IEnumerable<Libro> BuscarPorAutorMetodos(Libro[] arrayLibros, string autor)
{
    return arrayLibros.Where(l => l.Autor == autor);
}
```

Como el resultado sigue siendo `Libro`, no es necesario añadir `.Select(...)`. Además podemos encadenar tantos operadores como necesitemos, por ejemplo filtrar por autor y ordenar por título:

**Encadenamiento de operadores LINQ**

```csharp
public static IEnumerable<Libro> BuscarYOrdenar(Libro[] arrayLibros, string autor)
{
    return arrayLibros
        .Where(l => l.Autor == autor)
        .OrderBy(l => l.Titulo);
}
```

### 2.3. La interfaz IEnumerable\<T\> y la ejecución diferida {#sec-2-3}

Casi todas las consultas LINQ reciben y devuelven un `IEnumerable<T>`. Esta interfaz genérica representa cualquier secuencia de elementos de tipo `T` que pueda recorrerse uno a uno (un array, una `List<T>`, un `HashSet<T>` o el resultado de otra consulta LINQ), haciendo que el código consumidor sea independiente de la estructura concreta que haya debajo.

#### 2.3.1. Qué hace por detrás {#sec-2-3-1}

El motivo por el que podemos usar `foreach` sobre un array, una lista o una consulta LINQ es que todos implementan `IEnumerable<T>`. Esta interfaz declara un único método, `GetEnumerator()`, que **devuelve un objeto que implementa una segunda interfaz distinta: `IEnumerator<T>`** (es decir, `IEnumerable<T>` no hereda de `IEnumerator<T>`, sino que fabrica un enumerador).

El enumerador (`IEnumerator<T>`) permite avanzar elemento a elemento con `MoveNext()` y leer el elemento actual con la propiedad `Current`:

**Iteración manual con IEnumerator\<T\>**

```csharp
IEnumerable<Libro> libros = arrayLibros;

// Esto es, en esencia, lo que ejecuta un bucle foreach internamente:
using IEnumerator<Libro> enumerador = libros.GetEnumerator();
while (enumerador.MoveNext())
{
    Console.WriteLine(enumerador.Current.Titulo);
}
```

> **Ejecución diferida (*Lazy Evaluation*):** una consulta LINQ que devuelve `IEnumerable<T>` **no se ejecuta en el momento en que se define**, sino cuando realmente se recorre (por ejemplo en un `foreach`) o cuando se fuerza su materialización con un método de ejecución inmediata como `.ToList()`, `.ToArray()`, `.Count()` o `.FirstOrDefault()`. Si recorres el mismo `IEnumerable<T>` dos veces sin haberlo materializado, la consulta se volverá a evaluar desde cero.

### 2.4. Operadores principales de LINQ {#sec-2-4}

`System.Linq` ofrece una gran variedad de métodos de extensión que cubren la inmensa mayoría de operaciones de filtrado, transformación, ordenación, agrupación y cálculo sobre colecciones. A continuación se resumen los más importantes.

#### 2.4.1. Filtrar elementos: Where {#sec-2-4-1}

`Where` recibe un predicado `Func<T, bool>` y devuelve un `IEnumerable<T>` (con 0, 1 o más elementos) que contiene únicamente los elementos para los que la lambda devuelve `true`:

**Filtrado con Where**

```csharp
IEnumerable<Libro> librosPosteguillo = arrayLibros.Where(l => l.Autor == "S. Posteguillo");
```

#### 2.4.2. Proyectar y transformar: Select {#sec-2-4-2}

`Select` transforma cada elemento de la secuencia en otro valor (por ejemplo, extrayendo una sola propiedad de cada objeto o aplicando un cálculo). Recibe un `Func<T, TResult>` y devuelve `IEnumerable<TResult>`:

**Proyección y transformación con Select**

```csharp
// Obtener solo los títulos (IEnumerable<string>)
IEnumerable<string> titulos = arrayLibros.Select(l => l.Titulo);

// Combinado con Where: títulos de libros de S. Posteguillo
IEnumerable<string> titulosPosteguillo = arrayLibros
    .Where(l => l.Autor == "S. Posteguillo")
    .Select(l => l.Titulo);

// Transformar valores numéricos
int[] numeros = { 1, 2, 3, 4 };
IEnumerable<int> cuadrados = numeros.Select(n => n * n); // 1, 4, 9, 16
```

#### 2.4.3. Obtener un único elemento: First , Single y Last {#sec-2-4-3}

Cuando necesitamos extraer un solo elemento de tipo `T` (no una secuencia), disponemos de tres familias de métodos. Todos tienen dos sobrecargas: **sin parámetros** (actúan sobre toda la secuencia) o recibiendo un predicado opcional `Func<T, bool>`:

| Método              | Si hay 0 coincidencias               | Si hay 1 coincidencia | Si hay \> 1 coincidencias         |
|---------------------|--------------------------------------|-----------------------|-----------------------------------|
| `First()`           | Lanza `InvalidOperationException`    | Devuelve el elemento  | Devuelve el primero               |
| `FirstOrDefault()`  | Devuelve `default(T)` (`null` / `0`) | Devuelve el elemento  | Devuelve el primero               |
| `Single()`          | Lanza `InvalidOperationException`    | Devuelve el elemento  | Lanza `InvalidOperationException` |
| `SingleOrDefault()` | Devuelve `default(T)` (`null` / `0`) | Devuelve el elemento  | Lanza `InvalidOperationException` |
| `Last()`            | Lanza `InvalidOperationException`    | Devuelve el elemento  | Devuelve el último                |
| `LastOrDefault()`   | Devuelve `default(T)` (`null` / `0`) | Devuelve el elemento  | Devuelve el último                |

**Obtención de un único elemento**

```csharp
// Primer libro de S. Posteguillo (o null si no existe ninguno)
Libro primero = arrayLibros.FirstOrDefault(l => l.Autor == "S. Posteguillo");

// Buscar por clave única (Id): lanza excepción si hubiera duplicados
Libro libroPorId = arrayLibros.SingleOrDefault(l => l.Id == 3);

// Último libro de la secuencia (o del filtro)
Libro ultimo = arrayLibros.LastOrDefault(l => l.Autor == "S. Posteguillo");

// Sin predicado: primer y último elemento de toda la colección
Libro primerElemento = arrayLibros.First();
Libro ultimoElemento = arrayLibros.Last();
```

> **¿Cuándo usar `FirstOrDefault` y cuándo `SingleOrDefault`?**
>
> - Usa **`FirstOrDefault`** cuando puedan existir varios elementos que cumplan la condición y solo te interese obtener el primero (se detiene en cuanto encuentra una coincidencia).
> - Usa **`SingleOrDefault`** cuando el criterio debería identificar **como máximo a un único elemento** (por ejemplo, buscar por `Id` o `Dni`) y quieras que el programa detecte como error si hubiera duplicados. Además, `SingleOrDefault` se detiene en cuanto detecta un segundo elemento (es más eficiente que llamar a `Count() == 1` y después a `First()`, lo cual recorrería la secuencia entera dos veces).

#### 2.4.4. Ordenar elementos: OrderBy , OrderByDescending y ThenBy {#sec-2-4-4}

Para ordenar una secuencia sin modificar la colección original (a diferencia de `List<T>.Sort`), usamos `OrderBy` (ascendente) y `OrderByDescending` (descendente). Si queremos desempatar por criterios secundarios, encadenamos `ThenBy` o `ThenByDescending`. También admiten un `IComparer<T>` personalizado.

**Ordenación con OrderBy, OrderByDescending y ThenBy**

```csharp
// Orden ascendente por título
var librosOrdenados = arrayLibros
    .Where(l => l.Autor == "S. Posteguillo")
    .OrderBy(l => l.Titulo);

// Orden descendente por Id
var descendente = arrayLibros.OrderByDescending(l => l.Id);

// Ordenación por varios criterios: primero por Autor y luego por Título
var porAutorYTitulo = arrayLibros
    .OrderBy(l => l.Autor)
    .ThenBy(l => l.Titulo);
```

#### 2.4.5. Agrupar elementos: GroupBy {#sec-2-4-5}

`GroupBy` agrupa los elementos que comparten una misma clave y devuelve un `IEnumerable<IGrouping<TKey, TElement>>`. Cada grupo dispone de la propiedad `Key` (el valor de agrupación) y es a su vez iterable para recorrer los elementos que pertenecen a ese grupo:

**Agrupación con GroupBy**

```csharp
IEnumerable<IGrouping<string, Libro>> agrupacion = arrayLibros.GroupBy(l => l.Autor);

foreach (IGrouping<string, Libro> grupo in agrupacion)
{
    Console.WriteLine($"Autor: {grupo.Key} ({grupo.Count()} libros)");
    foreach (Libro libro in grupo)
    {
        Console.WriteLine($"  - {libro.Titulo}");
    }
}
```

#### 2.4.6. Comprobación, agregación y materialización {#sec-2-4-6}

Además de filtrar, proyectar, ordenar y agrupar, existen operadores muy frecuentes que devuelven directamente un valor o materializan la consulta en una colección concreta:

**Comprobación, agregación y materialización en LINQ**

```csharp
// Comprobación booleana (se detienen en cuanto saben el resultado)
bool hayDeLorca = arrayLibros.Any(l => l.Autor == "Federico García Lorca"); // true
bool todosConTitulo = arrayLibros.All(l => !string.IsNullOrEmpty(l.Titulo)); // true

// Conteo y agregaciones numéricas
int totalPosteguillo = arrayLibros.Count(l => l.Autor == "S. Posteguillo"); // 3

int[] notas = { 7, 9, 5, 8, 10 };
int suma = notas.Sum();          // 39
double media = notas.Average();  // 7.8
int maxima = notas.Max();        // 10
int minima = notas.Min();        // 5

// Tomar o saltar elementos (paginación / Top N)
List<Libro> dosPrimeros = arrayLibros.Take(2).ToList();

// Eliminar duplicados y materializar la consulta en memoria
List<string> autoresUnicos = arrayLibros
    .Select(l => l.Autor)
    .Distinct()
    .ToList();
```

### 2.4.7. Tabla resumen de operadores LINQ {#sec-2-4-7}

| Operador                                       | Finalidad                                        | Devuelve                       | Ejecución |
|------------------------------------------------|--------------------------------------------------|--------------------------------|-----------|
| `Where(pred)`                                  | Filtra elementos según una condición             | `IEnumerable<T>`               | Diferida  |
| `Select(func)`                                 | Proyecta o transforma cada elemento              | `IEnumerable<TResult>`         | Diferida  |
| `OrderBy` / `OrderByDescending` / `ThenBy`     | Ordena por uno o varios criterios                | `IOrderedEnumerable<T>`        | Diferida  |
| `GroupBy(clave)`                               | Agrupa elementos por una clave común             | `IEnumerable<IGrouping<K, T>>` | Diferida  |
| `Distinct()`                                   | Elimina elementos duplicados                     | `IEnumerable<T>`               | Diferida  |
| `Take(n)` / `Skip(n)`                          | Toma o salta los primeros `n` elementos          | `IEnumerable<T>`               | Diferida  |
| `First` / `FirstOrDefault` / `Single` / `Last` | Obtiene un único elemento                        | `T`                            | Inmediata |
| `Any` / `All`                                  | Comprueba si alguno o todos cumplen un predicado | `bool`                         | Inmediata |
| `Count` / `Sum` / `Average` / `Max` / `Min`    | Cálculos de agregación                           | `int` / `double` / `T`         | Inmediata |
| `ToList()` / `ToArray()`                       | Materializa la consulta en memoria               | `List<T>` / `T[]`              | Inmediata |

> **Ejercicios propuestos — linq:**
>
> - Ejercicio 5 Partiendo de la lista `List<Alumno>` del apartado 2.1.2, utiliza sintaxis de métodos LINQ para obtener:
>   - Los nombres (solo `string`) de los alumnos mayores de edad, ordenados alfabéticamente.
>   - La edad media de toda la clase (`Average`) y el alumno de mayor edad (usando `OrderByDescending(a => a.Edad).First()` o `MaxBy(a => a.Edad)` en .NET 6+).
>   - Un {{< g "booleano" "booleano" >}} indicando si existe algún alumno menor de 18 años (`Any`).
> - Ejercicio 6 Partiendo del array `arrayLibros` del apartado 2.2, escribe consultas LINQ para:
>   - Buscar un libro por su `Id` usando `SingleOrDefault` y mostrar su título o un mensaje si no existe.
>   - Mostrar todos los libros ordenados primero por `Autor` y después por `Titulo`.
>   - Agrupar los libros por `Autor` con `GroupBy` e imprimir cuántos libros tiene cada autor junto con sus títulos.
> - Ejercicio 7 Crea una clase `Producto` (`Nombre`, `Categoria`, `Precio`, `Stock`) y una lista con al menos 8 productos de 3 categorías distintas. Usando LINQ, obtén: los productos con `Stock == 0`, el importe total del inventario (`Sum(p => p.Precio * p.Stock)`), los 3 productos más caros ordenados de mayor a menor precio, y el precio medio por categoría usando `GroupBy`.
