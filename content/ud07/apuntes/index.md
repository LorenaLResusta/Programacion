+++
title = "Apuntes: gestión dinámica de memoria"
weight = 1
+++

## 7.1. ¿Por qué usar estructuras dinámicas? {#sec-7-1}

Hasta ahora teníamos una serie de {{< g "variable" "variables" >}} que declarábamos al principio del programa o de cada {{< g "funcion" "función" >}}. Estas variables, que reciben el nombre de **estáticas**, tienen un tamaño asignado desde el momento en que se crea el programa. Es el caso de los tipos de datos nativos del sistema (`byte`, `int`, `double`, etc.), así como de algunos datos compuestos: los {{< g "array" "arrays" >}} y los `struct`.

Este tipo de variables son sencillas de usar y rápidas... en caso de que sólo vayamos a manejar estructuras de datos que no cambien. A cambio, resultan poco eficientes si tenemos estructuras cuyo tamaño no sea siempre el mismo, por motivos que comentaremos a continuación.

Por ejemplo, si queremos crear una agenda, necesitaremos crear un array e ir añadiendo nuevos datos. Si reservamos espacio para un máximo de 10 fichas, no podremos llegar a añadir la número 11. Varios ejemplos de soluciones típicas a este problema, pero que no resultan óptimas podrían ser:

- Sobredimensionar: preparar una agenda contando con 1000 fichas, aunque supongamos que no vamos a pasar de 200. Esto tiene varios inconvenientes: se desperdicia memoria, obliga a conocer bien los datos con los que vamos a trabajar, sigue pudiendo verse sobrepasado, etc.
- Crear un nuevo array cada poco: comenzar por reservar un array de 10 datos y, en el momento en el que haya que añadir el dato 11, crear un nuevo array de 11 datos, volcar en él todos los datos anteriores y el nuevo dato y finalmente destruir el array original de 10 datos. Con el dato 12 y cada nuevo elemento se repetiría el mismo proceso. Esto resulta muy lento, así que esta alternativa se debería evitar, salvo que se tenga la certeza de que se van a realizar muchas lecturas pero que será muy poco frecuente añadir nuevos datos.
- Trabajar siempre con la información almacenada en el disco, leyendo cada ficha cuando sea necesario (en el Tema 8 veremos cómo), pero esta alternativa es mucho más lenta: el acceso a un fichero en disco (incluso en un SSD moderno) sigue siendo órdenes de magnitud más lento que el acceso en memoria RAM.

La alternativa real es crear estructuras **dinámicas**, que puedan ir creciendo o disminuyendo según nos interese. En los lenguajes de programación "clásicos", como C y Pascal, este tipo de estructuras se tienen que crear de forma básicamente artesanal, mientras que en lenguajes modernos como C#, Java o las últimas versiones de C++, existen esqueletos ya creados que podemos utilizar con facilidad. A lo largo de este tema, nos centraremos en usar las facilidades de los lenguajes modernos, y apenas comentaremos un poco cómo sería la forma artesanal de crear estas estructuras con un lenguaje "antiguo".

Algunos ejemplos de estructuras de este tipo son:

- Las **{{< g "pila" "pilas" >}}**. Una "pila de datos" se comportará de forma similar a una pila de libros: podemos apilar cosas en la cima, o extraer de la cima. Se supone que no se puede tomar elementos de otro sitio que no sea la cima, ni dejarlos en otro sitio distinto. De igual modo, se supone que la pila no tiene un tamaño máximo definido, sino que puede crecer arbitrariamente.
- Las **{{< g "cola" "colas" >}}**. Una "cola de datos" se comportará como las colas del cine (en teoría): la gente llega por un sitio (la cola) y sale por el opuesto (la cabeza). Al igual que antes, supondremos que un elemento no puede entrar ni salir en posiciones intermedias de la cola y que ésta puede crecer hasta un tamaño indefinido.
- Las **listas**, más versátiles pero más complejas de programar, en las que se puede añadir elementos en cualquier posición y obtenerlos o borrarlos de cualquier posición.

Y existen otras estructuras dinámicas más complejas y que nosotros no trataremos, como los **árboles**, en los que cada elemento puede tener varios sucesores (se parte de un elemento "raíz", y la estructura se va ramificando), o los **grafos**, formados por una serie de nodos unidos por aristas.

Todas estas estructuras tienen en común que, si se programan correctamente, pueden ir creciendo o decreciendo según haga falta, al contrario que un array, que tiene su tamaño (máximo) prefijado. Además, ciertas operaciones, como las inserciones en posiciones intermedias o los borrados, pueden ser más rápidas que en un array, porque no será necesario mover todos los datos que estaban almacenados a partir de esa posición.

## 7.2. Pilas en C#: Stack\<T\> {#sec-7-2}

Para crear una pila en C# moderno emplearemos la {{< g "clase" "clase" >}} genérica `Stack<T>` (del espacio de nombres `System.Collections.Generic`), indicando entre ángulos el tipo de datos que va a almacenar (por ejemplo, `Stack<string>` o `Stack<int>`). Una pila permite introducir un nuevo elemento en la cima («apilar», `Push`) y extraer el elemento que hay en la cima («desapilar», `Pop`).

Este tipo de estructuras se denota mediante las siglas **LIFO** (*Last In, First Out*: lo último en entrar es lo primero en salir).

> **Colecciones genéricas (`System.Collections.Generic`):** en C# actual se utilizan siempre colecciones genéricas tipadas (`Stack<T>`, `Queue<T>`, `List<T>`, `Dictionary<TKey, TValue>`, `HashSet<T>`) porque garantizan seguridad de tipos en tiempo de compilación, evitan conversiones manuales (*typecasts*) y ofrecen mejor rendimiento que las colecciones antiguas no genéricas (`ArrayList`, `Hashtable`, etc.).

Un primer ejemplo básico que crea una pila de textos, introduce tres palabras y las extrae sería:

**Ejemplo_7_02a.cs**

```csharp
// Ejemplo_7_02a.cs
// Ejemplo de clase Stack<T> (Pila)

using System;
using System.Collections.Generic;

class Ejemplo_7_02a
{
    static void Main()
    {
        string palabra;

        Stack<string> miPila = new Stack<string>();
        miPila.Push("Hola,");
        miPila.Push("soy");
        miPila.Push("yo");

        for (byte i = 0; i < 3; i++)
        {
            palabra = miPila.Pop();
            Console.WriteLine(palabra);
        }
    }
}
```

cuyo resultado sería:

yo soy Hola,

En las colecciones de .NET podemos saber cuántos elementos hay almacenados usando la propiedad **`.Count`** (en vez del `.Length` de los arrays). Así, una versión mejorada que permite introducir cualquier cantidad de textos en una pila sería:

**Ejemplo_7_02b.cs**

```csharp
// Ejemplo_7_02b.cs
// Segundo ejemplo de clase "Stack" (Pila)

using System;
using System.Collections.Generic;

class Ejemplo_7_02b
{
    static void Main()
    {
        string palabra;

        Stack<string> miPila = new Stack<string>();
        do
        {
            Console.Write( "Dime una palabra (Intro para terminar): ");
            palabra = Console.ReadLine();
            if (palabra != "")
                miPila.Push(palabra);
        }
        while (palabra != "");

        int cantidad = miPila.Count;
        for (int i=0; i<cantidad; i++)
        {
            palabra = miPila.Pop();
            Console.WriteLine( "{0} ", palabra );
        }
    }
}
```

Como se ve en el ejemplo anterior, hemos mirado el ".Count" antes de entrar al {{< g "bucle" "bucle" >}} "for", porque se trata de un valor que va cambiando a medida que se extraen datos de la pila. Por eso, será peligroso que .Count sea el límite de un bucle "for", o, de lo contrario, es probable que recorramos menos posiciones que el total existente en la pila. Como alternativa, se puede usar un "while", como muestra el siguiente ejemplo:

**Ejemplo_7_02c.cs**

```csharp
// Ejemplo_7_02c.cs
// Tercer ejemplo de clase "Stack" (Pila)

using System;
using System.Collections.Generic;

class Ejemplo_7_02c
{
    static void Main()
    {
        string palabra;

        Stack<string> miPila = new Stack<string>();
        do
        {
            Console.Write( "Dime una palabra (Intro para terminar): ");
            palabra = Console.ReadLine();
            if (palabra != "")
                miPila.Push(palabra);
        }
        while (palabra != "");

        while (miPila.Count > 0)
        {
            palabra = miPila.Pop();
            Console.WriteLine( "{0} ", palabra );
        }
    }
}
```

La implementación de una pila en C# incorpora también métodos adicionales muy útiles:

- `Peek()`: mira el valor que hay en la cima sin extraerlo.
- `TryPop(out T resultado)` y `TryPeek(out T resultado)`: intentan extraer o consultar la cima devolviendo `false` si la pila está vacía, en lugar de lanzar una {{< g "excepcion" "excepción" >}}.
- `Clear()`: borra todo el contenido de la pila.
- `Contains(valor)`: indica si un cierto elemento está en la pila.
- `ToArray()`: devuelve toda la pila convertida a un array.

> **Cuidado con pilas vacías:** llamar a `Pop()` o `Peek()` sobre una pila vacía lanza `InvalidOperationException`. Comprueba siempre `miPila.Count > 0` o utiliza `TryPop` / `TryPeek`.

> **Ejercicios propuestos:**
>
> - (7.2.1) Crea un programa que pida al usuario 5 números enteros y luego los muestre en orden contrario, utilizando una pila.
> - (7.2.2) Crea una clase que imite el comportamiento de una pila, pero usando internamente un array (si no lo consigues, no te preocupes; en un apartado posterior veremos una forma de hacerlo).
> - (7.2.3) La "notación polaca inversa" es una forma de expresar operaciones que consiste en indicar los operandos antes del correspondiente operador. Por ejemplo, en vez de "3+4" se escribiría "3 4 +". Es una notación que no necesita paréntesis y que se puede resolver usando una pila: si se recibe un dato numérico, éste se guarda en la pila; si se recibe un operador, se obtienen los dos operandos que hay en la cima de la pila, se realiza la operación y se apila su resultado. El proceso termina cuando sólo hay un dato en la pila. Por ejemplo, "3 4 +" se convierte en: apilar 3, apilar 4, sacar dos datos y sumarlos, guardar 7, terminado. Impleméntalo y comprueba si el resultado de "3 4 6 5 - + \* 6 +" es 21.

{{< animacion titulo="Una pila: el último en entrar es el primero en salir" alto="260" >}}
nodos:
  - {id: cod, x: 320, y: 28, t: "Stack<string> pila = new Stack<string>();", forma: etiqueta, w: 440, h: 28, c: 1}
  - {id: base, x: 320, y: 232, t: "fondo de la pila", forma: texto, w: 200, h: 18}
  - {id: a, x: 320, y: 195, t: "A", w: 160, h: 34, c: 1}
  - {id: b, x: 320, y: 155, t: "B", w: 160, h: 34, c: 2}
  - {id: c, x: 320, y: 115, t: "C", w: 160, h: 34, c: 5}
  - {id: sal, x: 530, y: 115, t: "", forma: etiqueta, w: 150, h: 30, c: 3}
  - {id: cima, x: 140, y: 115, t: "cima →", forma: texto, w: 100, h: 20}
pasos:
  - texto: "Una **pila** es una colección con un solo extremo abierto: la **cima**. Empieza vacía."
    mostrar: [cod, base]
  - texto: "`pila.Push(\"A\")` **apila** A. Ahora A está en la cima."
    mostrar: [a]
    cambiar: {cod: "pila.Push(\"A\");"}
    resaltar: [a]
  - texto: "`Push(\"B\")` y `Push(\"C\")`: cada elemento nuevo se coloca **encima** del anterior."
    mostrar: [b, c, cima]
    cambiar: {cod: "pila.Push(\"B\"); pila.Push(\"C\");"}
    resaltar: [c]
  - texto: "`pila.Pop()` **desapila** y devuelve el de la cima: sale **C**, el último que entró (LIFO)."
    ocultar: [c]
    mostrar: [sal]
    cambiar: {cod: "string x = pila.Pop();", sal: "x = \"C\"", cima: "cima →"}
    viaje: [{de: c, a: sal, t: "C", c: 3}]
  - texto: "`pila.Peek()` solo **mira** la cima (ahora B) sin sacarla. Una pila es útil para deshacer acciones o recorrer en orden inverso."
    cambiar: {cod: "pila.Peek();  // B", sal: "B (sigue dentro)"}
    resaltar: [b]
{{< /animacion >}}

## 7.3. Colas en C#: Queue\<T\> {#sec-7-3}

Podemos crear colas con la clase genérica `Queue<T>`. En una cola introducimos elementos por el final o cola (`Enqueue`, encolar) y los extraemos por el extremo opuesto, el frente o cabeza (`Dequeue`, desencolar). Este tipo de estructuras se denota mediante las siglas **FIFO** (*First In, First Out*: lo primero en entrar es lo primero en salir).

Un ejemplo básico que crea una cola de textos, introduce tres palabras y luego las muestra sería:

**Ejemplo_7_03a.cs**

```csharp
// Ejemplo_7_03a.cs
// Ejemplo de clase Queue<T> (Cola)

using System;
using System.Collections.Generic;

class Ejemplo_7_03a
{
    static void Main()
    {
        string palabra;

        Queue<string> miCola = new Queue<string>();
        miCola.Enqueue("Hola,");
        miCola.Enqueue("soy");
        miCola.Enqueue("yo");

        while (miCola.Count > 0)
        {
            palabra = miCola.Dequeue();
            Console.WriteLine(palabra);
        }
    }
}
```

que mostraría:

Hola, soy yo

Al igual que en las pilas, podemos crear una cola para cualquier tipo de dato (por ejemplo `Queue<int>`) y usar `.Count` para pedir al usuario una cantidad indeterminada de datos numéricos:

**Ejemplo_7_03b.cs**

```csharp
// Ejemplo_7_03b.cs
// Segundo ejemplo de clase Queue<T> (Cola)

using System;
using System.Collections.Generic;

class Ejemplo_7_03b
{
    static void Main()
    {
        int n;

        Queue<int> miCola = new Queue<int>();
        do
        {
            Console.Write("Dime un entero (0 para terminar): ");
            n = Convert.ToInt32(Console.ReadLine());
            if (n != 0)
                miCola.Enqueue(n);
        }
        while (n != 0);

        Console.Write("Los datos eran: ");
        while (miCola.Count > 0)
            Console.Write("{0} ", miCola.Dequeue());
    }
}
```

Como también ocurría con la pila, `Queue<T>` ofrece métodos adicionales:

- `Peek()`: mira el valor que hay en la cabeza de la cola sin extraerlo.
- `TryDequeue(out T resultado)` y `TryPeek(out T resultado)`: extraen o consultan de forma segura devolviendo `false` si la cola está vacía (evitando `InvalidOperationException`).
- `Clear()`: borra todo el contenido de la cola.
- `Contains(valor)`: indica si un cierto elemento está en la cola.
- `ToArray()`: devuelve toda la cola convertida a un array.

> **Ejercicios propuestos:**
>
> - (7.3.1) Crea un programa que pida al usuario 5 {{< g "real" "números reales" >}} de doble precisión, los guarde en una cola y luego los muestre en pantalla.
> - (7.3.2) Crea un programa que pida frases al usuario, hasta que introduzca una frase vacía. En ese momento, mostrará todas las frases que se habían introducido.

## 7.4. Listas en C#: List\<T\> {#sec-7-4}

Una lista es una estructura dinámica en la que se pueden añadir, consultar o eliminar elementos sin tantas restricciones. En C#, la colección más utilizada en el día a día es `List<T>` (por ejemplo, `List<string>`, `List<int>` o `List<Persona>`), que combina tamaño dinámico con acceso directo por índice mediante corchetes.

En un `List<T>` podemos:

- Añadir datos al final con `Add(dato)`.
- Insertar en cualquier posición con `Insert(posición, dato)`.
- Recuperar o modificar un elemento de cualquier posición usando corchetes (`miLista[i]`), igual que en los arrays.
- Recorrer toda la lista con `foreach` o `for` (usando `Count`).
- Buscar con `Contains(dato)`, `IndexOf(dato)` o mediante búsqueda binaria con `BinarySearch(dato)` si los datos están ordenados.
- Eliminar elementos con `Remove(dato)` o `RemoveAt(posición)`, invertirla con `Reverse()` y ordenarla con `Sort()` (para tipos compuestos propios como clases o `struct` deberemos implementar `IComparable<T>` o pasar una {{< g "lambda" "expresión lambda" >}} de comparación).

Vamos a ver un ejemplo de la mayoría de sus posibilidades con `List<string>`:

**Ejemplo_7_04a.cs**

```csharp
// Ejemplo_7_04a.cs
// Ejemplo de List<string>

using System;
using System.Collections.Generic;

class Ejemplo_7_04a
{
    static void Main()
    {
        List<string> miLista = new List<string>();
        // Añadimos en orden
        miLista.Add("Hola,");
        miLista.Add("soy");
        miLista.Add("yo");

        // Mostramos lo que contiene
        Console.WriteLine("Contenido actual:");
        foreach (string frase in miLista)
            Console.WriteLine(frase);

        // Accedemos a una posición
        Console.WriteLine("La segunda palabra es: {0}", miLista[1]);

        // Insertamos en la segunda posición
        miLista.Insert(1, "Como estas?");

        // Mostramos con "for" lo que contiene
        Console.WriteLine("Contenido tras insertar:");
        for (int i = 0; i < miLista.Count; i++)
            Console.WriteLine(miLista[i]);

        // Buscamos un elemento
        Console.WriteLine("La palabra \"yo\" está en la posición {0}",
            miLista.IndexOf("yo"));

        // Ordenamos
        miLista.Sort();

        // Mostramos lo que contiene tras ordenar
        Console.WriteLine("Contenido tras ordenar:");
        foreach (string frase in miLista)
            Console.WriteLine(frase);

        // Buscamos con búsqueda binaria
        Console.WriteLine("Ahora \"yo\" está en la posición {0}",
            miLista.BinarySearch("yo"));

        // Invertimos la lista
        miLista.Reverse();

        // Borramos el segundo dato y la palabra "yo"
        miLista.RemoveAt(1);
        miLista.Remove("yo");

        // Mostramos nuevamente lo que contiene
        Console.WriteLine("Contenido tras dar la vuelta y eliminar dos:");
        foreach (string frase in miLista)
            Console.WriteLine(frase);

        // Ordenamos y vemos si existe un nuevo dato
        miLista.Sort();
        Console.WriteLine("La frase \"Hasta Luego\"...");
        int posicion = miLista.BinarySearch("Hasta Luego");
        if (posicion >= 0)
            Console.WriteLine("Está en la posición {0}", posicion);
        else
            Console.WriteLine("No está");
    }
}
```

El resultado de este programa es:

Contenido actual: Hola, soy yo La segunda palabra es: soy Contenido tras insertar: Hola, Como estas? soy yo La palabra "yo" está en la posición 3 Contenido tras ordenar: Como estas? Hola, soy yo Ahora "yo" está en la posición 3 Contenido tras dar la vuelta y eliminar dos: Hola, Como estas? La frase "Hasta Luego"... No está

El único detalle importante a recordar es que `BinarySearch` devuelve un número negativo en caso de que el dato no exista (y exige que la lista esté previamente ordenada).

> **Cuidado al eliminar elementos durante un recorrido:** no puedes llamar a `Remove` o `RemoveAt` dentro de un bucle `foreach`, porque C# lanzará `InvalidOperationException` (*Collection was modified*). Para borrar varios elementos según una condición, recorre con un `for` hacia atrás (desde `Count - 1` hasta `0`) o usa directamente `miLista.RemoveAll(x => condición)`.

La verdadera potencia de `List<T>` aparece cuando almacenamos tipos compuestos, como `struct` o, sobre todo, objetos de nuestras propias clases. Por ejemplo, el siguiente programa muestra una lista de `struct` (junto con la sintaxis de inicialización de propiedades/campos entre llaves):

**Ejemplo_7_04b.cs**

```csharp
// Ejemplo_7_04b.cs
// Ejemplo de Lista de structs

using System;
using System.Collections.Generic;

struct Persona
{
    public string Nombre;
    public string Apellidos;
}

class Ejemplo_7_04b
{

    static void Main()
    {
        List<Persona> miLista = new List<Persona>();

        miLista.Add(new Persona { Nombre = "Uno", Apellidos = "Dos" } );
        miLista.Add(new Persona { Nombre = "Lope", Apellidos = "López" });
        miLista.Add(new Persona { Nombre = "Juan", Apellidos = "Juanes" });

        foreach (Persona p in miLista)
            Console.WriteLine(p.Nombre + " " + p.Apellidos);
    }
}
```

Y una variante aún más avanzada, que emplee clases e implemente la interfaz `IComparable<Persona>` para permitir ordenar los datos, podría ser:

**Ejemplo_7_04c.cs**

```csharp
// Ejemplo_7_04c.cs
// Ejemplo de Lista de "objetos"

using System;
using System.Collections.Generic;

class Persona : IComparable<Persona>
{
    public string Nombre {get; set;}
    public string Apellidos { get; set; }

    public override string ToString()
    {
        return Nombre + " " + Apellidos;
    }

    public int CompareTo(Persona otro)
    {
        return Apellidos.CompareTo(otro.Apellidos);
    }
}

class Ejemplo_7_04c
{

    static void Main()
    {
        List<Persona> miLista = new List<Persona>();

        miLista.Add(new Persona { Nombre = "Uno", Apellidos = "Dos" } );
        miLista.Add(new Persona { Nombre = "Lope", Apellidos = "López" });
        miLista.Add(new Persona { Nombre = "Juan", Apellidos = "Juanes" });

        miLista.Sort();

        foreach (Persona p in miLista)
            Console.WriteLine(p);
    }
}
```

Como alternativa, también se puede optar por no implementar la interfaz `IComparable<T>` y, en vez de eso, detallar el criterio de ordenación en formato de expresión *lambda* en la llamada a `.Sort()`, así:

**Ejemplo_7_04d.cs**

```csharp
// Ejemplo_7_04d.cs
// Ejemplo de Lista de "objetos" y dos ordenaciones

using System;
using System.Collections.Generic;

class Persona
{
    public string Nombre {get; set;}
    public string Apellidos { get; set; }

    public override string ToString()
    {
        return Nombre + " " + Apellidos;
    }
}

class Ejemplo_7_04d
{

    static void Main()
    {
        List<Persona> miLista = new List<Persona>();

        miLista.Add(new Persona { Nombre = "Uno", Apellidos = "Dos" } );
        miLista.Add(new Persona { Nombre = "Lope", Apellidos = "López" });
        miLista.Add(new Persona { Nombre = "Juan", Apellidos = "Juanes" });

        Console.WriteLine("Si ordenamos por apellidos...");
        miLista.Sort( (p1, p2) => p1.Apellidos.CompareTo(p2.Apellidos));
        foreach (Persona p in miLista)
            Console.WriteLine(p);

        Console.WriteLine("Si ordenamos por nombres...");
        miLista.Sort( (p1, p2) => p1.Nombre.CompareTo(p2.Nombre));
        foreach (Persona p in miLista)
            Console.WriteLine(p);
    }
}
```

> **Para profundizar con lambdas y {{< g "linq" "LINQ" >}}:** métodos como `Find`, `FindAll`, `RemoveAll`, `Sort` con lambdas y todas las consultas **LINQ** (`Where`, `Select`, `OrderBy`, `GroupBy`…) se desarrollan en el complemento de este tema: [Programación funcional en C# (Expresiones Lambda y LINQ)](https://lorenalresusta.github.io/Programacion/ud07/programacion-funcional/).

> **Ejercicios propuestos:**
>
> - (7.4.1) Crea un programa que pida frases al usuario (hasta que introduzca una línea vacía), las almacene en un `List<string>` y luego pregunte de forma repetitiva al usuario qué número de línea desea ver. Terminará cuando el usuario introduzca `"-1"`.
> - (7.4.2) Crea un programa que pida frases al usuario (hasta que introduzca una línea vacía), las almacene en un `List<string>` y luego pregunte de forma repetitiva al usuario qué texto desea buscar y muestre las líneas que contienen ese texto. Terminará cuando el usuario introduzca una cadena vacía.
> - (7.4.3) Crea un programa que pida frases al usuario (hasta que introduzca una línea vacía), las almacene en un `List<string>`, lo ordene y lo muestre ordenado en pantalla.
> - (7.4.4) Crea un programa que pida frases al usuario (hasta que introduzca una línea vacía), las almacene en un `List<string>`, luego muestre en pantalla las líneas impares (primera, tercera, etc.) y finalmente muestre las líneas pares (segunda, cuarta, etc.).
> - (7.4.5) Crea una nueva versión de la base de datos de ficheros (nombre, tamaño, etc.) usando una lista genérica (`List<Fichero>`) en vez de un array convencional.

## 7.5. Diccionarios (1: SortedList\<TKey, TValue\> ) {#sec-7-5}

En un **{{< g "diccionario" "diccionario" >}}**, cada elemento está formado por una pareja de datos: una **clave** (única) y un **valor** (como en un diccionario tradicional: la palabra y su definición). Se pueden añadir elementos con `Add(clave, valor)` y acceder mediante corchetes:

**Ejemplo C#**

```csharp
miDiccionario.Add("hola", "hello");
Console.WriteLine(miDiccionario["hola"]);
```

En C# disponemos de dos implementaciones principales de diccionario genérico:

- `SortedList<TKey, TValue>`: ocupa menos memoria y mantiene los elementos **siempre ordenados por clave**.
- `Dictionary<TKey, TValue>` (basado en tabla hash): busca la máxima velocidad de acceso (O(1)), pero ocupa más memoria y no mantiene los datos ordenados.

Veamos un ejemplo completo de uso de `SortedList<string, string>`:

**Ejemplo_7_05a.cs**

```csharp
// Ejemplo_7_05a.cs
// Ejemplo de SortedList<TKey, TValue>: Diccionario esp-ing

using System;
using System.Collections.Generic;

class Ejemplo_7_05a
{
    static void Main()
    {
        // Creamos e insertamos datos
        SortedList<string, string> miDiccio = new SortedList<string, string>();
        miDiccio.Add("hola", "hello");
        miDiccio.Add("adiós", "good bye");
        miDiccio.Add("hasta luego", "see you later");

        // Mostramos los datos (aparecen ordenados alfabéticamente por clave)
        Console.WriteLine("Cantidad de palabras en el diccionario: {0}",
            miDiccio.Count);
        Console.WriteLine("Lista de palabras y su significado:");
        for (int i = 0; i < miDiccio.Count; i++)
        {
            Console.WriteLine("{0} = {1}",
                miDiccio.Keys[i], miDiccio.Values[i]);
        }
        Console.WriteLine("Traducción de \"hola\": {0}",
            miDiccio["hola"]);
    }
}
```

Su resultado sería:

Cantidad de palabras en el diccionario: 3 {{< g "lista" "Lista" >}} de palabras y su significado: adiós = good bye hasta luego = see you later hola = hello Traducción de "hola": hello

Otras posibilidades habituales de `SortedList<TKey, TValue>` son:

- `ContainsKey(clave)` y `ContainsValue(valor)`: comprueban si existe una clave o un valor.
- `TryGetValue(clave, out valor)`: obtiene el valor asociado a una clave sin lanzar {{< g "excepcion" "excepción" >}} si no existe.
- `Keys[i]` y `Values[i]`: acceden a la clave o valor por su posición ordenada.
- `IndexOfKey(clave)` e `IndexOfValue(valor)`: devuelven la posición de una clave o valor.
- `Remove(clave)`, `RemoveAt(posición)` y `Clear()`: eliminan un elemento concreto o vacían toda la colección.
- `miDiccio[clave] = nuevoValor;`: actualiza el valor de una clave existente o la añade si no existía.

> **Ejercicios propuestos:**
>
> - (7.5.1) Crea un programa que, cuando el usuario introduzca el nombre de un número del 1 al 10 en inglés (por ejemplo, "two"), diga su traducción en español (por ejemplo, "dos").
> - (7.5.2) Crea un programa que, cuando el usuario introduzca el nombre de un mes en español (por ejemplo, "abril"), muestre su traducción en inglés (por ejemplo, "april").
> - (7.5.3) Crea un traductor básico de C# a Pascal, que tenga las traducciones almacenadas en una `SortedList<string, string>` (por ejemplo, `"{"` se convertirá a `"begin"`, `"}"` se convertirá a `"end"`, `"WriteLine"` se convertirá a `"WriteLn"`, `"ReadLine"` se convertirá a `"ReadLn"`, `"void"` se convertirá a `"procedure"` y `"Console."` se convertirá a una cadena vacía). Úsalo para que el usuario teclee (o copie y pegue) un fuente en C# y mostrar su equivalente (que no será perfecto) en Pascal.

## 7.6. Diccionarios (2: Dictionary\<TKey, TValue\> ) {#sec-7-6}

`Dictionary<TKey, TValue>` almacena parejas clave-valor igual que `SortedList<TKey, TValue>`, pero internamente utiliza una **tabla hash** ({{< g "funcion" "función" >}} de dispersión). Eso significa que los datos no se guardan ordenados y ocupa algo más de memoria, pero a cambio el acceso a partir de la clave es **muy rápido** (tiempo {{< g "constante" "constante" >}} O(1)), mucho más rápido que una búsqueda secuencial o binaria en una lista.

Si accedemos mediante corchetes a una clave que no existe (`miDiccio["inexistente"]`), `Dictionary<TKey, TValue>` lanza una excepción `KeyNotFoundException` (y llamar a `Add` con una clave duplicada lanza `ArgumentException`). Para evitarlo podemos comprobar primero con `ContainsKey` o, mejor aún, utilizar **`TryGetValue(clave, out valor)`**, que realiza una sola búsqueda:

**Ejemplo_7_06a.cs**

```csharp
// Ejemplo_7_06a.cs
// Ejemplo de Dictionary<TKey, TValue>: Diccionario de informática

using System;
using System.Collections.Generic;

class Ejemplo_7_06a
{
    static void Main()
    {
        // Creamos e insertamos datos
        Dictionary<string, string> miDiccio = new Dictionary<string, string>();
        miDiccio.Add("byte", "8 bits");
        miDiccio.Add("pc", "personal computer");
        miDiccio.Add("kilobyte", "1024 bytes");

        Console.WriteLine("Cantidad de palabras en el diccionario: {0}",
            miDiccio.Count);

        // Forma recomendada: TryGetValue (una sola búsqueda, sin excepciones)
        if (miDiccio.TryGetValue("pc", out string significado))
            Console.WriteLine("El significado de PC es: {0}", significado);
        else
            Console.WriteLine("No existe la palabra PC");

        // Alternativa con ContainsKey
        if (miDiccio.ContainsKey("ram"))
            Console.WriteLine(miDiccio["ram"]);
    }
}
```

que escribiría en pantalla:

Cantidad de palabras en el diccionario: 3 El significado de PC es: personal computer

Otras posibilidades son: borrar un elemento (`Remove(clave)`), vaciar el diccionario (`Clear()`), añadir sin error si ya existe (`TryAdd(clave, valor)`), o comprobar si contiene un valor (`ContainsValue(valor)`, mucho más lento que buscar por clave).

Si conocemos de antemano el tamaño aproximado del diccionario, podemos indicar una capacidad inicial en el constructor para evitar redimensionados internos:

**Capacidad inicial en Dictionary**

```csharp
Dictionary<string, string> miDiccio = new Dictionary<string, string>(500);
```

> **Ejercicios propuestos:**
>
> - (7.6.1) Crea una versión alternativa del ejercicio 7.5.1, pero almacenando las traducciones en un `Dictionary<string, string>` y usando `TryGetValue`.
> - (7.6.2) Crea una versión alternativa del ejercicio 7.5.2, pero almacenando las traducciones en un `Dictionary<string, string>` y usando `TryGetValue`.

## 7.7. Recorrido y enumeradores (ampliación) {#sec-7-7}

En C# moderno, la forma habitual y recomendada de recorrer cualquier colección ({{< g "pila" "pilas" >}}, {{< g "cola" "colas" >}}, listas, diccionarios o conjuntos) es el {{< g "bucle" "bucle" >}} **`foreach`**. Además, al recorrer con `foreach` una pila o una cola, los datos **no se extraen** de la estructura:

**Ejemplo_7_07a.cs — {{< g "foreach" "foreach" >}} en Stack\<T\>**

```csharp
// Ejemplo_7_07a.cs
// Recorrido con foreach en una pila (sin extraer elementos)

using System;
using System.Collections.Generic;

class Ejemplo_7_07a
{
    static void Main()
    {
        Stack<string> miPila = new Stack<string>();
        miPila.Push("Hola,");
        miPila.Push("soy");
        miPila.Push("yo");

        Console.WriteLine("Contenido:");
        foreach (string s in miPila)
            Console.WriteLine(s);

        // Comprobamos que el elemento de la cima sigue ahí
        Console.WriteLine("Cima: " + miPila.Pop());
    }
}
```

Para recorrer un `Dictionary<TKey, TValue>` (o un `SortedList<TKey, TValue>`), cada elemento es un `KeyValuePair<TKey, TValue>`, que también podemos desestructurar directamente con `var (clave, valor)`:

**Ejemplo_7_07b.cs — foreach en Dictionary\<TKey, TValue\>**

```csharp
// Ejemplo_7_07b.cs
// Recorrido con foreach en un Dictionary<string, string>

using System;
using System.Collections.Generic;

class Ejemplo_7_07b
{
    static void Main()
    {
        Dictionary<string, string> miDiccio = new Dictionary<string, string>();
        miDiccio.Add("byte", "8 bits");
        miDiccio.Add("pc", "personal computer");
        miDiccio.Add("kilobyte", "1024 bytes");

        Console.WriteLine("Contenido (con KeyValuePair):");
        foreach (KeyValuePair<string, string> dato in miDiccio)
            Console.WriteLine("{0} = {1}", dato.Key, dato.Value);

        Console.WriteLine("\nContenido (con deconstrucción):");
        foreach (var (clave, valor) in miDiccio)
            Console.WriteLine($"{clave} = {valor}");
    }
}
```

**Cómo funciona `foreach` internamente (enumeradores):** por debajo, el compilador traduce cada `foreach` usando un **enumerador** (`IEnumerator<T>`, equivalente a los *iteradores* en Java) obtenido con `GetEnumerator()`, con su propiedad `Current` y su método `MoveNext()`:

**Uso manual de IEnumerator\<T\> (referencia interna)**

```csharp
using (IEnumerator<string> miEnumerador = miPila.GetEnumerator())
{
    while (miEnumerador.MoveNext())
        Console.WriteLine(miEnumerador.Current);
}
```

## 7.8. Los conjuntos: HashSet\<T\> y SortedSet\<T\> {#sec-7-8}

En ocasiones interesa guardar una colección de datos **sin duplicados**. Las estructuras adecuadas en ese caso, optimizadas para comprobar pertenencia e insertar sin repetir elementos, son los **conjuntos**. En C# podemos elegir entre `SortedSet<T>` y `HashSet<T>`, con diferencias similares a las existentes entre `SortedList` y `Dictionary`: `SortedSet<T>` mantiene los datos ordenados, mientras que `HashSet<T>` es más rápido en búsquedas e inserciones (O(1)) sin garantizar orden.

**Ejemplo_7_08a.cs**

```csharp
// Ejemplo_7_08a.cs
// Ejemplo de HashSet<T>

using System;
using System.Collections.Generic;

class Ejemplo_7_08a
{
    static void Main()
    {
        HashSet<string> conjunto = new HashSet<string>();
        conjunto.Add("hola");
        conjunto.Add("hasta luego");
        conjunto.Add("hola"); // Se ignora porque ya existe (devuelve false)

        if (conjunto.Contains("adiós"))
            Console.WriteLine("adiós sí está");
        if (conjunto.Contains("hola"))
            Console.WriteLine("hola sí está");
    }
}
```

Además, los conjuntos incorporan operaciones matemáticas directas entre dos conjuntos: `UnionWith(otro)` (unión), `IntersectWith(otro)` (intersección) y `ExceptWith(otro)` (diferencia).

> **Nota con {{< g "clase" "clases" >}} propias:** con tipos básicos y `string`, `HashSet<T>` detecta duplicados por valor automáticamente. Si almacenas objetos de una clase propia (por ejemplo `HashSet<Alumno>`), por defecto comparará por *referencia en memoria* (dos `new Alumno(...)` con los mismos datos se considerarían distintos) salvo que sobrescribas `Equals` y `GetHashCode` (o uses un `record` en C# 9+).

> **Ejercicios propuestos:**
>
> - (7.8.1) Crea un programa que pida al usuario 10 palabras. Después preguntarás una nueva palabra y dirás si está entre las 10 iniciales, empleando para ello un conjunto. La petición de palabras a buscar debe repetirse hasta que se introduzca una cadena vacía.
> - (7.8.2) Crea dos `HashSet<string>` con los nombres de los alumnos matriculados en *Programación* y en *Bases de Datos*. Utilizando `UnionWith`, `IntersectWith` y `ExceptWith` (sobre copias para no perder los conjuntos originales), muestra: todos los alumnos distintos entre ambos módulos, los matriculados en ambos y los que solo cursan Programación.

### Resumen comparativo de colecciones genéricas ( System.Collections.Generic )

| Colección          | ¿Duplicados?  | ¿Orden?                                    | Operaciones principales                         | Cuándo usarla                                                                |
|--------------------|---------------|--------------------------------------------|-------------------------------------------------|------------------------------------------------------------------------------|
| `List<T>`          | Sí            | Orden de inserción (ordenable con `Sort`)  | `Add`, `Insert`, `[i]`, `Remove`, `Sort`        | Uso general; la más frecuente cuando necesitas acceso por índice.            |
| `Stack<T>`         | Sí            | LIFO (último en entrar, primero en salir)  | `Push`, `Pop`, `Peek`, `TryPop`                 | Historial de deshacer, evaluación de expresiones, recorridos en profundidad. |
| `Queue<T>`         | Sí            | FIFO (primero en entrar, primero en salir) | `Enqueue`, `Dequeue`, `Peek`, `TryDequeue`      | Colas de tareas, peticiones o turnos por orden de llegada.                   |
| `Dictionary<K, V>` | Claves únicas | Sin orden garantizado                      | `Add`, `[clave]`, `TryGetValue`, `ContainsKey`  | Búsquedas muy rápidas (O(1)) por clave (DNI, código, palabra).               |
| `SortedList<K, V>` | Claves únicas | Ordenado por clave                         | `Add`, `[clave]`, `Keys[i]`, `Values[i]`        | Diccionario que además necesitas recorrer ordenado por clave.                |
| `HashSet<T>`       | No            | Sin orden garantizado                      | `Add`, `Contains`, `UnionWith`, `IntersectWith` | Eliminar duplicados y comprobar pertenencia muy rápido (O(1)).               |
| `SortedSet<T>`     | No            | Ordenado                                   | `Add`, `Contains`, `Min`, `Max`                 | Conjunto sin duplicados que además debe mantenerse ordenado.                 |

## 7.9. Ejemplo: Cómo "imitar" una pila usando arrays (ampliación) {#sec-7-9}

Las estructuras dinámicas se pueden imitar usando estructuras estáticas sobredimensionadas, y esto puede ser un ejercicio de programación interesante. Por ejemplo, podríamos imitar una pila dando los siguientes pasos:

- Utilizamos internamente un {{< g "array" "array" >}} más grande que la cantidad de datos que esperemos que vaya a almacenar la pila.
- Creamos una función "Apilar", que añade en la primera posición libre del array (inicialmente la 0) y después incrementa esa posición, para que el siguiente dato se introduzca a continuación.
- Creamos también una función "Desapilar", que devuelve el dato que hay en la última posición, y que disminuye el contador que indica la posición, de modo que el siguiente dato que se obtuviera sería el que se introdujo con anterioridad a éste.

El fuente podría ser así:

**Ejemplo_7_09a.cs**

```csharp
// Ejemplo_7_09a.cs
// Ejemplo de clase "Pila" basada en un array

using System;

class PilaString
{
    string[] datosPila;
    int posicionPila;
    const int MAXPILA = 200;

    // Constructor
    public PilaString()
    {
        posicionPila = 0;
        datosPila = new string[MAXPILA];
    }

    // Añadir a la pila: Apilar
    public void Apilar(string nuevoDato)
    {
        if (posicionPila == MAXPILA)
            Console.WriteLine("Pila llena!");
        else
        {
            datosPila[posicionPila] = nuevoDato;
            posicionPila ++;
        }
    }

    // Extraer de la pila: Desapilar
    public string Desapilar()
    {
        if (posicionPila <= 0)
            Console.WriteLine("Pila vacía!");
        else
        {
            posicionPila--;
            return datosPila[posicionPila];
        }
        return null;
    }

    public static void Main()
    {
        string palabra;

        PilaString miPila = new PilaString();
        miPila.Apilar("Hola,");
        miPila.Apilar("soy");
        miPila.Apilar("yo");

        for (byte i = 0; i < 3; i++)
        {
            palabra = miPila.Desapilar();
            Console.WriteLine(palabra);
        }
    }  // Fin del Main de prueba

}  // Fin de la clase
```

> **Ejercicios propuestos:**
>
> - (7.9.1) Usando esta misma estructura de programa, crea una clase "Cola", que permita introducir datos (números enteros) y obtenerlos en modo FIFO (el primer dato que se introduzca debe ser el primero que se obtenga). Debe tener un método "Encolar" y otro "Desencolar".
> - (7.9.2) Crea una clase "ListaOrdenada" de "strings", que almacene un único dato (no un par clave-valor como los `SortedList`). Debe utilizar internamente un array, contener un método "Insertar", que añadirá un nuevo dato en orden en el array, un "Obtener(n)", que obtenga un elemento de la lista (el número "n") sin borrarlo de la lista, y un "Borrar(n)", que elimine el n-ésimo elemento. Deberá almacenar "strings".
> - (7.9.3) Crea una pila de `double`, usando internamente un `List<double>` en vez de un array.
> - (7.9.4) Crea una cola que almacene un bloque de datos (clase o `struct`, con los campos que tú elijas) usando un `List<T>`.
> - (7.9.5) Crea una lista ordenada de `string`, similar a la del ejercicio 7.9.2, pero usando internamente un `List<string>`.
