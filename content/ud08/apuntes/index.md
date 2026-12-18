+++
title = "Apuntes"
weight = 1
+++

## 8.1. Escritura en un fichero de texto {#sec-8-1}

Cuando queramos manipular un fichero, siempre deberemos hacerlo **en tres pasos**:

- Abrir el fichero.
- Leer datos de él o escribir datos en él.
- Cerrar el fichero.

Eso sí, no siempre será posible completar esas operaciones, por lo que además tendremos que comprobar si ha surgido algún error en el proceso. Por ejemplo, puede ocurrir que intentemos abrir un fichero que realmente no exista, o que tratemos de escribir en un dispositivo que sea sólo de lectura.

Vamos a ver un primer fuente, que cree un {{< g "fichero" "fichero de texto" >}} y escriba algo en él, todavía sin comprobación de errores:

**Ejemplo_08_01a.cs**

```csharp
// Ejemplo_08_01a.cs
// Escritura en un fichero de texto (sin comprobación de errores)

using System;
using System.IO;   // Para StreamWriter

class Ejemplo_08_01a
{
    static void Main()
    {
        StreamWriter fichero;

        fichero = File.CreateText("prueba.txt");
        fichero.WriteLine("Esto es una línea");
        fichero.Write("Esto es otra");
        fichero.WriteLine(" y esto es continuación de la anterior");
        fichero.Close();
    }
}
```

Hay varias cosas que comentar sobre este programa:

- `StreamWriter` es la {{< g "clase" "clase" >}} que representa a un fichero de texto en el que podemos escribir información.
- El fichero de texto lo creamos con el método (estático) `CreateText`, que pertenece a la clase `File`.
- Para escribir en el fichero, empleamos `Write` y `WriteLine`, al igual que hacemos en la consola.
- Finalmente, debemos cerrar el fichero con `Close`, o de lo contrario podría quedar algún dato sin guardar.

Una forma alternativa de crear el fichero es no usar `File.CreateText`, sino un constructor que reciba el nombre de fichero, así:

**Ejemplo_08_01b.cs**

```csharp
// Ejemplo_08_01b.cs
// Escritura en un fichero de texto, con constructor

using System;
using System.IO;   // Para StreamWriter

class Ejemplo_08_01b
{
    static void Main()
    {
        StreamWriter fichero = new StreamWriter("prueba.txt");
        fichero.WriteLine("Esto es una línea");
        fichero.Write("Esto es otra");
        fichero.WriteLine(" y esto es continuación de la anterior");
        fichero.Close();
    }
}
```

Existe una tercera sintaxis, más compacta, que nos permite despreocuparnos (hasta cierto punto) de cerrar el fichero, empleando una sintaxis adicional de la orden `using` para delimitar el bloque que escribe datos en el fichero, de esta forma:

**Ejemplo_08_01c.cs**

```csharp
// Ejemplo_08_01c.cs
// Escritura en un fichero de texto, con "using"

using System;
using System.IO;   // Para StreamWriter

class Ejemplo_08_01c
{
    static void Main()
    {
        using (StreamWriter fichero = new StreamWriter("prueba.txt"))
        {
            fichero.WriteLine("Esto es una línea");
            fichero.Write("Esto es otra");
            fichero.WriteLine(" y esto es continuación de la anterior");
        }
    }
}
```

Empleando esta construcción, el fichero se cierra automáticamente al salir del bloque `using`. A partir de C# 8 también existe una declaración simplificada sin llaves (`using StreamWriter fichero = new StreamWriter("prueba.txt");`), que cierra el fichero automáticamente al terminar el método o bloque actual.

> **¿Dónde se guarda `"prueba.txt"` al ejecutar desde Visual Studio?** Cuando indicas solo el nombre del fichero (ruta relativa), se crea en la *carpeta de ejecución* del programa (en Visual Studio suele ser `bin/Debug/net8.0/` dentro de tu proyecto, no junto al archivo `.cs`). Si ejecutas con `dotnet run` desde la terminal, se creará en la carpeta actual desde la que lanzaste el comando.

> **Ejercicios propuestos:**
>
> - (8.1.1) Crea un programa que vaya leyendo las frases que el usuario teclea y las guarde en un fichero de texto llamado `"registroDeUsuario.txt"`. Terminará cuando la frase introducida sea `"fin"` (esa frase no deberá guardarse en el fichero).
> - (8.1.2) Crea una versión de una pequeña base de datos de ficheros (nombre, tamaño en KB, etc.), de modo que todos los datos se vuelquen a un fichero de texto al terminar la ejecución del programa. Deberás decidir qué formato usar, por ejemplo:
>   - Cada campo en una línea, con una línea en blanco adicional tras cada registro.
>   - Cada campo en una línea, pero sin línea en blanco que actúe de separador.
>   - Todos los campos de cada registro en una misma línea, empleando un carácter poco habitual que actúe de separador de campos.
>   - Cada registro en una línea, además de una primera línea adicional que contenga la cantidad de registros que se van a volcar, para facilitar la lectura.
>   - Cualquier otra alternativa que te parezca razonable.
> - (8.1.3) Amplía un proyecto de gestión de libros (clase `Libro` con título, autor, ubicación, etc.), de modo que todos los datos se vuelquen a un fichero de texto al terminar la ejecución del programa. Nuevamente, tú decides el formato que emplearás.

## 8.2. Lectura de una línea de un fichero de texto {#sec-8-2}

La estructura mínima de un programa que leyera desde un fichero de texto (nuevamente, sin comprobación de errores) sería parecida a ésta:

**Ejemplo_08_02a.cs**

```csharp
// Ejemplo_08_02a.cs
// Lectura parcial de un fichero de texto, sin comprobación de errores

using System;
using System.IO;   // Para StreamReader

class Ejemplo_08_02a
{
    static void Main()
    {
        StreamReader fichero;
        string linea;

        fichero = File.OpenText("prueba.txt");
        linea = fichero.ReadLine();
        Console.WriteLine( linea );
        Console.WriteLine( fichero.ReadLine() );
        fichero.Close();
    }
}
```

Las diferencias son:

- Para leer de un fichero no usaremos `StreamWriter`, sino `StreamReader`.
- Como querremos abrir un fichero que ya existe, utilizaremos `OpenText`, en lugar de `CreateText`.
- Para leer una línea de texto del fichero, usaríamos `ReadLine`, de forma parecida a como hacíamos en la consola.
- Nuevamente, deberemos cerrar el fichero al terminar de usarlo.

Al igual que ocurría con la escritura en fichero, podemos emplear un constructor en vez de `OpenText`:

**Ejemplo_08_02b.cs**

```csharp
// Ejemplo_08_02b.cs
// Lectura de un fichero de texto, con constructor

using System;
using System.IO;   // Para StreamReader

class Ejemplo_08_02b
{
    static void Main()
    {
        StreamReader fichero = new StreamReader("prueba.txt");
        string linea = fichero.ReadLine();
        Console.WriteLine( linea );
        Console.WriteLine( fichero.ReadLine() );
        fichero.Close();
    }
}
```

o bien utilizar la sintaxis alternativa, con la palabra `using`:

**Ejemplo_08_02c.cs**

```csharp
// Ejemplo_08_02c.cs
// Lectura de un fichero de texto, con "using"

using System;
using System.IO;   // Para StreamReader

class Ejemplo_08_02c
{
    static void Main()
    {
        using (StreamReader fichero = new StreamReader("prueba.txt"))
        {
            string linea = fichero.ReadLine();
            Console.WriteLine( linea );
            Console.WriteLine( fichero.ReadLine() );
        }
    }
}
```

> **Ejercicio propuesto:**
>
> - (8.2.1) Crea un programa que lea las tres primeras líneas del fichero creado en el ejercicio 8.1.1 (`"registroDeUsuario.txt"`) y las muestre en pantalla, usando `StreamReader` dentro de un bloque `using`.

## 8.3. Lectura hasta el final del fichero {#sec-8-3}

Normalmente no querremos leer sólo una línea del fichero, sino procesar todo su contenido, de principio a fin.

En un fichero de texto, la forma de saber si hemos llegado al final es intentar leer una línea, y comprobar si el resultado ha sido `null`, lo que nos indicaría que no se ha podido leer y que, por tanto, estamos en el final del fichero.

Habitualmente, si queremos procesar todo un fichero, esta lectura y comprobación debería ser repetitiva, así:

**Ejemplo_08_03a.cs**

```csharp
// Ejemplo_08_03a.cs
// Lectura de un fichero de texto completo

using System;
using System.IO;

class Ejemplo_08_03a
{
    static void Main()
    {
        StreamReader fichero;
        string linea;

        fichero = File.OpenText("prueba.txt");
        do
        {
            linea = fichero.ReadLine();
            if (linea != null)
                Console.WriteLine( linea );
        }
        while (linea != null);

        fichero.Close();
    }
}
```

En principio, la estructura más natural para repetir una estructura como ésta, en la que intentamos leer y después comprobamos si se ha podido conseguir, es un {{< g "bucle" "bucle" >}} `do-while`, como en el ejemplo anterior. También se puede plantear como un `while` si la primera lectura se hace antes de la zona repetitiva del programa, así:

**Ejemplo_08_03b.cs**

```csharp
// Ejemplo_08_03b.cs
// Lectura de un fichero de texto completo (con "while")

using System;
using System.IO;

class Ejemplo_08_03b
{
    static void Main()
    {
        StreamReader fichero;
        string linea;

        fichero = File.OpenText("prueba.txt");
        linea = fichero.ReadLine();

        while (linea != null)
        {
            Console.WriteLine( linea );
            linea = fichero.ReadLine();
        }

        fichero.Close();
    }
}
```

Por supuesto, en la práctica es recomendable envolver el `StreamReader` en un bloque `using` para asegurar que el fichero se cierre automáticamente al terminar.

> **Ejercicios propuestos:**
>
> - (8.3.1) Prepara un programa que pregunte un nombre de fichero y muestre en pantalla el contenido de ese fichero, haciendo una pausa después de cada 24 líneas, para que dé tiempo a leerlo. Cuando el usuario pulse la tecla Intro, se mostrarán las siguientes 24 líneas, y así sucesivamente hasta que termine el fichero. Pista: puedes usar `Console.ReadLine()` para hacer esa pausa.
> - (8.3.2) Amplía la base de datos de ficheros (ejercicio 8.1.2), de modo que los datos se lean desde fichero (si existe) en el momento de lanzar el programa (puedes usar `try-catch` para que el programa no falle en el momento inicial, en el que quizá todavía no existan datos en fichero; dentro de poco veremos formas alternativas de saber si existe; si no recuerdas el manejo de `try-catch`, puedes repasar el tema de control de flujo o adelantar un momento al apartado 8.9).
> - (8.3.3) Amplía el proyecto Libro (ejercicio 8.1.3), de modo que los datos se lean desde fichero (si existe) en el momento de poner el programa en marcha.
> - (8.3.4) Crea un programa que pida al usuario el nombre de un fichero de texto y una frase a buscar, y que muestre en pantalla todas las líneas de ese fichero que contengan esa frase. Cada frase se debe preceder del número de línea (la primera línea del fichero será la 1, la segunda será la 2, y así sucesivamente). Al final de la lectura se debe avisar, en caso de que no se haya encontrado el texto buscado.
> - (8.3.5) Crea un programa que pida al usuario el nombre de un fichero de texto y muestre en orden inverso las líneas que lo forman, empleando una pila.
> - (8.3.6) Crea un programa que lea el contenido de un fichero de texto, lo almacene línea por línea en una cola, luego muestre este contenido en pantalla y finalmente lo vuelque a otro fichero de texto.
> - (8.3.7) Crea un programa que lea el contenido de un fichero de texto, lo almacene línea por línea en un `List<string>`, y luego pregunte de forma repetitiva al usuario qué línea desea ver y la muestre en pantalla. Terminará cuando el usuario introduzca el número de línea `"-1"`.
> - (8.3.8) Crea un programa que lea el contenido de un fichero de texto, lo almacene línea por línea en un `List<string>`, y luego pregunte de forma repetitiva al usuario qué texto desea buscar y muestre las líneas que contienen ese texto. Terminará cuando el usuario introduzca una cadena vacía.
> - (8.3.9) Crea un programa que lea el contenido de un fichero de texto, lo almacene línea por línea en un `List<string>`, lo ordene y lo muestre ordenado en pantalla.
> - (8.3.10) Crea un programa que lea el contenido de un fichero de texto, lo almacene línea por línea en un `List<string>`, lo ordene y vuelque a un nuevo fichero las líneas que no estén duplicadas.
> - (8.3.11) Crea un programa que lea el contenido de un fichero de texto, lo almacene línea por línea en un `List<string>`, luego muestre en pantalla las líneas impares (primera, tercera, etc.) y finalmente vuelque a otro fichero de texto las líneas pares (segunda, cuarta, etc.).

## 8.4. Añadir a un fichero existente {#sec-8-4}

La forma de conseguir añadir a un fichero que ya existe es sencilla: en vez de abrirlo con `CreateText` («crear texto»), usaremos `AppendText` («añadir texto»). Por ejemplo, podríamos crear un fichero, guardar información, cerrarlo, y luego volverlo a abrir para añadir datos, de la siguiente forma:

**Ejemplo_08_04a.cs**

```csharp
// Ejemplo_08_04a.cs
// Añadir a un fichero de texto

using System;
using System.IO;

class Ejemplo_08_04a
{
    static void Main()
    {
        StreamWriter fichero;

        fichero = File.CreateText("prueba2.txt");
        fichero.WriteLine("Primera línea");
        fichero.Close();

        fichero = File.AppendText("prueba2.txt");
        fichero.WriteLine("Segunda línea");
        fichero.Close();
    }
}
```

También podemos usar un constructor para añadir datos a un fichero existente, pero entonces tendremos que emplear un segundo {{< g "parametro" "parámetro" >}} {{< g "booleano" "booleano" >}}, que será `true` para añadir (o `false` para sobreescribir el fichero, si ya existiera):

**Ejemplo_08_04b.cs**

```csharp
// Ejemplo_08_04b.cs
// Añadir a un fichero de texto, con constructor y "using"

using System;
using System.IO;

class Ejemplo_08_04b
{
    static void Main()
    {
        using (StreamWriter fichero = new StreamWriter("prueba2.txt", false))
        {
            fichero.WriteLine("Primera línea");
        }

        using (StreamWriter fichero = new StreamWriter("prueba2.txt", true))
        {
            fichero.WriteLine("Segunda línea");
        }
    }
}
```

> **Ejercicios propuestos:**
>
> - (8.4.1) Un programa que pida al usuario que teclee frases, y las almacene en el fichero `"log.txt"`, que puede existir anteriormente (y que no deberá borrarse, sino añadir al final de su contenido). Cada sesión acabará cuando el usuario pulse Intro sin teclear nada.

## 8.5. Leer a un array y guardar desde un array {#sec-8-5}

En la clase `File` existen dos métodos estáticos que permiten guardar todo un {{< g "array" "array" >}} de strings a fichero con una única orden (`WriteAllLines`) y cargar todo el contenido de un fichero en un array de strings con una única orden (`ReadAllLines`):

**Ejemplo_08_05a.cs**

```csharp
// Ejemplo_08_05a.cs
// Leer todo un array y cargar todo un array

using System;
using System.IO;

class Ejemplo_08_05a
{
    static void Main()
    {
        // Primero guardamos datos en el fichero
        string[] frases = { "Esto", "es un", "ejemplo" };
        File.WriteAllLines("ejemplo.txt", frases);

        // Finalmente los cargamos y los mostramos
        string[] contenido = File.ReadAllLines("ejemplo.txt");
        foreach (string s in contenido)
            Console.WriteLine(s);
    }
}
```

Además, `File.WriteAllLines` (y `File.AppendAllLines` para añadir líneas al final) acepta cualquier `IEnumerable<string>`, por lo que funciona exactamente igual pasándole un `List<string>` o el resultado de una consulta {{< g "linq" "LINQ" >}}. Si el fichero es muy grande y no quieres cargarlo entero en RAM, utiliza `File.ReadLines(ruta)`, que lee las líneas de forma perezosa una a una.

> **Ejercicios propuestos:**
>
> - (8.5.1) Crea una nueva versión del ejercicio 8.3.4: un programa que pida al usuario el nombre de un fichero de texto y una frase a buscar, y que muestre en pantalla todas las líneas de ese fichero que contengan esa frase. Cada frase se debe preceder del número de línea (la primera línea del fichero será la 1, la segunda será la 2, y así sucesivamente). Al final de la lectura se debe avisar, en caso de que no se haya encontrado el texto buscado. Debes leer todos los datos a un array.
> - (8.5.2) Crea una nueva versión del ejercicio 8.3.5: un programa que pida al usuario el nombre de un fichero de texto y muestre en orden inverso las líneas que lo forman, tras leer todo su contenido a un array.
> - (8.5.3) Crea un programa que lea el contenido de un fichero de texto, lo almacene en un array, lo ordene y lo vuelque a un nuevo fichero.

## 8.6. Leer y escribir con una única cadena de texto {#sec-8-6}

De forma alternativa, también se puede leer todo un fichero **a una única {{< g "string" "cadena de texto" >}}**, que contendrá saltos de línea intermedios (`\n`, `\r` o ambos, según el sistema operativo), usando dos construcciones alternativas: o bien con el método `ReadToEnd` de la clase `StreamReader`:

**Lectura con StreamReader.ReadToEnd**

```csharp
using (StreamReader fichero = new StreamReader("prueba.txt"))
{
    string texto = fichero.ReadToEnd( );
}
```

O bien simplemente con `File.ReadAllText`. De forma equivalente, para escribir o añadir una cadena completa en una sola orden disponemos de `File.WriteAllText` (crea o sobrescribe el fichero) y `File.AppendAllText` (añade al final):

**Lectura y escritura con File.ReadAllText / WriteAllText / AppendAllText**

```csharp
string texto = File.ReadAllText("prueba.txt");

File.WriteAllText("salida.txt", texto);
File.AppendAllText("salida.txt", Environment.NewLine + "Línea añadida");
```

**Nota:** usar `Environment.NewLine` en lugar de `"\n"` inserta automáticamente el salto de línea propio de cada sistema operativo (`\r\n` en Windows, `\n` en Linux/macOS).

> **Ejercicios propuestos:**
>
> - (8.6.1) Crea un programa que pida al usuario el nombre de un fichero de texto, lea todas sus líneas en una única cadena de texto (con `ReadToEnd` o `ReadAllText`), y diga cuántas veces contiene la letra `"a"` (independientemente de si está en mayúsculas o minúsculas).

## 8.7. Ficheros en otras carpetas {#sec-8-7}

Si un fichero al que queremos acceder se encuentra en otra carpeta, basta con que el nombre de fichero incluya también la ruta.

Debemos recordar que la barra invertida que se usa en sistemas Windows para separar los nombres de los directorios coincide con el carácter de control que se usa en las cadenas de C# (las «secuencias de escape» vistas al trabajar con cadenas). Por ello, en las rutas deberemos escribir dichas barras invertidas repetidas, así:

**Rutas con barras escapadas**

```csharp
string nombreFichero = "d:\\ejemplos\\ejemplo1.txt";      // Ruta absoluta
string nombreFichero2 = "..\\datos\\configuracion.txt";  // Ruta relativa
```

Esta sintaxis puede llegar a resultar incómoda, por lo que en C# existe una alternativa: incluir una arroba (`@`) justo antes de abrir las comillas, y entonces no será necesario «escapar» los caracteres especiales:

**Ruta literal con @**

```csharp
string nombreFichero = @"d:\ejemplos\ejemplo1.txt";
```

> **Rutas multiplataforma y creación de carpetas:** la barra invertida (`\`) solo es separador de carpetas en Windows; en Linux (como LliureX) o macOS se usa `/`. Para que el código funcione en cualquier sistema operativo se recomienda usar `Path.Combine("resultados", "sumas.txt")` (o la barra `/`). Además, antes de escribir en una subcarpeta que podría no existir conviene crearla con `Directory.CreateDirectory("resultados");` para evitar una `DirectoryNotFoundException`.

> **Ejercicios propuestos:**
>
> - (8.7.1) Crea un programa que pida al usuario pares de números enteros y escriba su suma (con el formato `"20 + 3 = 23"`) en pantalla y en un fichero llamado `"sumas.txt"`, que se encontrará en un subdirectorio llamado `"resultados"` (créalo con `Directory.CreateDirectory` si no existe). Cada vez que se ejecute el programa, deberá añadir los nuevos resultados a continuación de los resultados de las ejecuciones anteriores.

## 8.8. Saber si un fichero existe {#sec-8-8}

Hasta ahora, estamos intentando abrir ficheros para lectura, pero sin comprobar realmente si el fichero existe o no, lo que puede suponer que nuestro programa falle en caso de que el fichero no se encuentre donde nosotros esperamos o de que introduzcamos un nombre incorrecto.

Una primera solución es comprobar si está, antes de intentar abrirlo, usando `File.Exists(nombre)`, que devuelve un valor {{< g "booleano" "booleano" >}}:

**Ejemplo_08_08a.cs**

```csharp
// Ejemplo_08_08a.cs
// Saber si un fichero existe

using System;
using System.IO;

class Ejemplo_08_08a
{
    static void Main()
    {
        string nombre;

        do
        {
            Console.Write("Nombre del fichero (\"fin\" para terminar)? ");
            nombre = Console.ReadLine();
            if (nombre != "fin")
            {
                if (File.Exists(nombre))
                {
                    using (StreamReader fichero = File.OpenText(nombre))
                    {
                        Console.WriteLine("Su primera línea es: {0}",
                            fichero.ReadLine());
                    }
                }
                else
                    Console.WriteLine("¡No existe!");
            }
        }
        while (nombre != "fin");
    }
}
```

> **Ejercicio propuesto:**
>
> - (8.8.1) Mejora el ejercicio 8.5.1 (buscar texto en un fichero) para que compruebe antes si el fichero existe, y muestre un mensaje de aviso en caso de que no sea así.

Otra forma de comprobar si un fichero existe o no, es usar **{{< g "excepcion" "excepciones" >}}**, con las que ya nos habíamos encontrado en el tema 2 y que veremos con más detalle en el próximo apartado.

## 8.9. Más comprobaciones de errores: excepciones {#sec-8-9}

`File.Exists` nos permite saber si un fichero existe, pero ese no es el único problema que podemos encontrar al acceder a un fichero. Puede ocurrir que exista pero no tengamos permiso para acceder a él, o que intentemos escribir en una carpeta del sistema sin permisos de escritura o en un archivo marcado como solo lectura.

Por ello, una forma más eficaz de comprobar si ha existido algún tipo de error es revisar las posibles «excepciones», con las que ya tuvimos un contacto en el tema de control de flujo.

Típicamente, los pasos que puedan ser problemáticos irán dentro del bloque `try` (combinado con `using` para asegurar que el fichero se cierre incluso si se produce un error) y las acciones correctoras y/o mensajes de error estarán en el bloque `catch`. Así, un primer ejemplo, que mostrara todo el contenido de un {{< g "fichero" "fichero de texto" >}} y que en caso de error se limitase a mostrar un mensaje y a abandonar el programa, podría ser:

**Ejemplo_08_09a.cs**

```csharp
// Ejemplo_08_09a.cs
// Excepciones y ficheros (1)

using System;
using System.IO;

class Ejemplo_08_09a
{
    static void Main()
    {
        string nombre;
        string linea;

        Console.WriteLine("Introduzca el nombre del fichero");
        nombre = Console.ReadLine();

        try
        {
            using (StreamReader fichero = File.OpenText(nombre))
            {
                do
                {
                    linea = fichero.ReadLine();
                    if (linea != null)
                        Console.WriteLine( linea );
                }
                while (linea != null);
            }
        }
        catch (Exception exp)
        {
            Console.WriteLine("Ha habido un error: {0}", exp.Message);
            return;
        }
    }
}
```

El resultado, si ese fichero no existe, sería algo como:

Introduzca el nombre del fichero prueba Ha habido un error: No se pudo encontrar el archivo 'C:\Fuentes\nacho\prueba'.

Pero, como ya vimos, generalmente lo razonable no es interceptar «todas las excepciones a la vez», sino crear un análisis para cada caso, que permita recuperarse del error y seguir adelante, para lo que se suelen crear varios bloques `catch`. Por ejemplo, al trabajar con ficheros podemos encontrarnos con excepciones habituales como éstas:

- El fichero es de solo lectura o no tenemos permisos de acceso (`UnauthorizedAccessException`, que no hereda de `IOException`).
- El fichero o la carpeta no existen (`FileNotFoundException` o `DirectoryNotFoundException`, ambas derivadas de `IOException`).
- La ruta del fichero es demasiado larga (`PathTooLongException`, derivada de `IOException`).
- El disco está lleno, el archivo está bloqueado por otro programa u otro error de entrada/salida (`IOException`).

Así, dentro de cada bloque `catch` podríamos indicar una excepción más concreta que una simple `Exception`, de forma que el mensaje de aviso sea más preciso o podamos dar pasos adecuados para solucionar el problema:

**Ejemplo_08_09b.cs**

```csharp
// Ejemplo_08_09b.cs
// Excepciones y ficheros (2)

using System;
using System.IO;

class Ejemplo_08_09b
{
    static void Main()
    {
        string nombre;
        string linea;

        Console.Write("Introduzca el nombre del fichero: ");
        nombre = Console.ReadLine();
        Console.Write("Introduzca la frase a guardar: ");
        linea = Console.ReadLine();

        try
        {
            using (StreamWriter fichero = File.CreateText(nombre))
            {
                fichero.WriteLine( linea );
            }
        }
        catch (PathTooLongException)
        {
            Console.WriteLine("¡Nombre demasiado largo!");
        }
        catch (UnauthorizedAccessException)
        {
            Console.WriteLine("¡Sin permisos o fichero de solo lectura!");
        }
        catch (IOException e)
        {
            Console.WriteLine("¡No se ha podido escribir!");
            Console.WriteLine("El error exacto es: {0}", e.Message);
        }
    }
}
```

> Las excepciones **más generales** (`IOException` y, sobre todo, `Exception`) deberán ser las **últimas** que analicemos, y las más específicas deberán ser las primeras.

Hay que recordar que, como ya vimos, se puede usar `try...catch` para comprobar también otros errores relacionados con la entrada de datos, como los problemas de conversión de datos (por ejemplo, si esperamos que el usuario introduzca un número, pero, en lugar de ello, ha tecleado un texto).

> **Ejercicios propuestos:**
>
> - (8.9.1) Un programa que pida al usuario el nombre de un fichero de origen y el de un fichero de destino, y que vuelque al segundo fichero el contenido del primero, convertido a mayúsculas. Se debe controlar los posibles errores, como que el fichero de origen no exista, o que el fichero de destino no se pueda crear.
> - (8.9.2) Un programa que pida al usuario repetidamente pares de números y la operación a realizar con ellos (`+`, `-`, `*`, `/`) y guarde en un fichero `"calculadora.txt"` el resultado de dichos cálculos (con la forma `"15 * 6 = 90"`). Debe controlar los posibles errores, como que los datos no sean numéricos, la división entre cero, o que el fichero no se haya podido crear.

> **Siguiente paso — guardar {{< g "clase" "objetos" >}} sin formatos manuales:** en los ejercicios `8.1.2` y `8.1.3` habrás comprobado que diseñar y leer a mano ficheros de texto para guardar objetos (libros, fichas…) es laborioso y propenso a errores. En el [Tema 10: Serialización en C#](https://lorenalresusta.github.io/Programacion/ud10/apuntes/) verás cómo guardar y recuperar listas completas de objetos en formato estándar **JSON** o **XML** con muy pocas líneas de código.
