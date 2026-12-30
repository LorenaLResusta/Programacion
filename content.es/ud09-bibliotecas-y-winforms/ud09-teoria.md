---
title: "UD09 · Teoría"
weight: 1
bookToc: true
---

# UD09 · Bibliotecas adicionales y Windows Forms

## 9.1. Fecha y hora. Temporización {#sec-9-1}

Desde C# podemos manejar fechas y horas con facilidad mediante el tipo `DateTime`. Podemos obtener la fecha y hora actuales con `DateTime.Now` o crear una fecha concreta mediante su constructor:

**Creación de fechas y horas**

```csharp
DateTime ahora = DateTime.Now;
DateTime nacimiento = new DateTime(1990, 9, 18);

// Desde .NET 6 también existen DateOnly (solo fecha) y TimeOnly (solo hora)
DateOnly soloFecha = new DateOnly(1990, 9, 18);
TimeOnly soloHora = new TimeOnly(14, 30, 0);
```

Dentro de `DateTime` disponemos de propiedades para conocer el día (`Day`), el mes (`Month`) o el año (`Year`), y de métodos para calcular nuevas fechas sumando segundos (`AddSeconds`), días (`AddDays`), meses, etc.:

**Ejemplo_09_01a.cs**

```csharp
// Ejemplo_09_01a.cs
// Ejemplo básico de manejo de fechas

using System;

class Ejemplo_09_01a
{
    static void Main()
    {
        DateTime fecha = DateTime.Now;
        Console.WriteLine("Hoy es {0} del mes {1} de {2}",
            fecha.Day, fecha.Month, fecha.Year);
        DateTime manyana = fecha.AddDays(1);
        Console.WriteLine("Mañana será {0}", manyana.Day);
    }
}
```

También podemos imprimir directamente una fecha con:

**Mostrar fecha actual en formato regional**

```csharp
Console.WriteLine("Fecha actual: " + DateTime.Now);
```

En ese caso se mostrarán día, mes, año, hora, minutos y segundos según la configuración regional del sistema operativo (por ejemplo, `16/04/2026 11:01:02`).

Algunas de las propiedades más útiles de `DateTime` son:

- `Now`: fecha y hora actual del equipo (`UtcNow` en hora universal UTC).
- `Today`: fecha actual con hora `00:00:00`.
- `Day`, `Month`, `Year`: día del mes, número de mes y año.
- `Hour`, `Minute`, `Second`, `Millisecond`: componentes de la hora.
- `DayOfYear`: número de día dentro del año (1 a 366).
- `DayOfWeek`: día de la semana ({{< g "constante" "enumeración" >}} en inglés: `Sunday` = 0 hasta `Saturday` = 6 si se convierte a `int`).

Si solo deseamos mostrar fechas con formatos concretos, podemos emplear `ToString` con especificadores estándar o personalizados:

**FormatosDeFecha.cs**

```csharp
using System;

class FormatosDeFecha
{
    static void Main()
    {
        DateTime unaFecha = new DateTime(1990, 12, 31);
        Console.WriteLine(unaFecha);

        Console.WriteLine("d= " + unaFecha.ToString("d"));
        Console.WriteLine("D= " + unaFecha.ToString("D"));
        Console.WriteLine("g= " + unaFecha.ToString("g"));
        Console.WriteLine("t= " + unaFecha.ToString("t"));
        Console.WriteLine("ISO= " + unaFecha.ToString("yyyy-MM-dd"));
    }
}
```

31/12/1990 0:00:00 d= 31/12/1990 D= lunes, 31 de diciembre de 1990 g= 31/12/1990 0:00 t= 0:00 ISO= 1990-12-31

Puedes consultar todos los especificadores de formato en la [documentación oficial de Microsoft Learn](https://learn.microsoft.com/es-es/dotnet/standard/base-types/standard-date-and-time-format-strings).

Cuando pedimos una fecha al usuario por consola, lo más seguro es convertir la cadena usando `DateTime.TryParse` (o `DateTime.TryParseExact`) para evitar {{< g "excepcion" "excepciones" >}} si el texto no tiene un formato válido:

**Lectura segura de fechas con DateTime.TryParse**

```csharp
Console.Write("Introduce una fecha (dd/MM/yyyy): ");
string entrada = Console.ReadLine();

if (DateTime.TryParse(entrada, out DateTime fechaUsuario))
{
    Console.WriteLine("Fecha válida: " + fechaUsuario.ToString("D"));
}
else
{
    Console.WriteLine("Formato de fecha no válido.");
}
```

### Operaciones con fechas e intervalos ( TimeSpan )

Para calcular nuevas fechas a partir de una dada, `DateTime` ofrece métodos inmutables (devuelven un nuevo `DateTime` sin modificar el original):

- `AddDays`, `AddMonths`, `AddYears`, `AddHours`, `AddMinutes`, `AddSeconds`, `AddMilliseconds`.
- `Add(TimeSpan)` y `Subtract(DateTime)` (o el operador `-` directamente).

Al restar dos fechas obtenemos un **intervalo de tiempo** (`TimeSpan`), del que podemos consultar la cantidad de días enteros (`Days`), días con decimales (`TotalDays`), horas (`TotalHours`), segundos (`TotalSeconds`), etc.:

**Ejemplo_09_01b.cs**

```csharp
// Ejemplo_09_01b.cs
// Diferencia entre dos fechas

using System;

class Ejemplo_09_01b
{
    static void Main()
    {
        DateTime fechaActual = DateTime.Now;
        DateTime fechaNacimiento = new DateTime(1990, 9, 18);

        // También se puede escribir directamente: fechaActual - fechaNacimiento
        TimeSpan diferencia = fechaActual.Subtract(fechaNacimiento);

        Console.WriteLine("Han pasado {0} días", diferencia.Days);
        Console.WriteLine("Si lo quieres con decimales: {0} días",
            diferencia.TotalDays);
        Console.WriteLine("Y si quieres más detalles: {0}", diferencia);
    }
}
```

Han pasado 8886 días Si lo quieres con decimales: 8886,41919806277 días Y si quieres más detalles: 8886.10:03:38.7126236

### Pausas y medición de tiempos

Si necesitamos pausar la ejecución durante un tiempo determinado, no debemos usar un {{< g "bucle" "bucle" >}} `while` comprobando la hora (consumiría el 100 % de la CPU), sino suspender el hilo actual con `Thread.Sleep(milisegundos)`, perteneciente al espacio de nombres `System.Threading`:

**Ejemplo_09_01c.cs**

```csharp
// Ejemplo_09_01c.cs
// Pausas con Thread.Sleep

using System;
using System.Threading;

class Ejemplo_09_01c
{
    static void Main()
    {
        DateTime fecha = DateTime.Now;
        Console.WriteLine("Son las {0}:{1}:{2}",
            fecha.Hour, fecha.Minute, fecha.Second);
        Console.WriteLine("Vamos a esperar 3 segundos...");
        Thread.Sleep(3000);
        fecha = DateTime.Now;
        Console.WriteLine("Ahora son las {0}:{1}:{2}",
            fecha.Hour, fecha.Minute, fecha.Second);
    }
}
```

> **Medir tiempos con precisión:** si quieres cronometrar cuánto tarda un proceso o {{< g "algoritmo" "algoritmo" >}} (como en el ejercicio 9.5.2), la herramienta más precisa en .NET es `Stopwatch` (en `System.Diagnostics`): `Stopwatch sw = Stopwatch.StartNew(); ... sw.Stop();` y leer `sw.ElapsedMilliseconds` o `sw.Elapsed`.

{{< practicasec "ud09-bibliotecas-y-winforms" "p-9-1" >}}

## 9.2. Más posibilidades de la consola {#sec-9-2}

En la {{< g "clase" "clase" >}} `Console` hay muchas más utilidades aparte de `ReadLine` y `WriteLine`:

- `Clear()`: borra la pantalla.
- `ForegroundColor`: cambia el color del texto (usando constantes de `ConsoleColor`, como `ConsoleColor.Yellow`).
- `BackgroundColor`: cambia el color de fondo del texto que se escriba a partir de ese momento (para rellenar toda la pantalla de un color, cambia primero `BackgroundColor` y después llama a `Clear()`).
- `ResetColor()`: restaura los colores por defecto de la terminal al terminar el programa.
- `SetCursorPosition(x, y)`: sitúa el cursor en la columna `x` (desde 0 a la izquierda) y la fila `y` (desde 0 arriba).
- `ReadKey(bool intercept)`: lee una sola tecla sin esperar a pulsar Intro. Si `intercept` es `true` la tecla no se muestra en pantalla; si es `false` (o se omite), sí se muestra.
- `KeyAvailable`: devuelve un `bool` indicando si hay alguna tecla pendiente de lectura, permitiendo no bloquear el programa con `ReadKey`.
- `Title`: establece el título de la ventana de consola (en Windows y terminales compatibles).
- `WindowHeight` y `WindowWidth`: permiten consultar el alto y ancho actuales de la ventana de consola.

> **Compatibilidad multiplataforma:** los métodos `Console.SetWindowSize(w, h)`, `Console.SetBufferSize(w, h)` y las propiedades `BufferWidth`/`BufferHeight` (en escritura) **solo están soportados en Windows**; en Linux y macOS lanzan `PlatformNotSupportedException`. Por eso conviene protegerlos con `if (OperatingSystem.IsWindows())` y adaptarse dinámicamente a `Console.WindowWidth` y `Console.WindowHeight`.

**Ejemplo_09_02a.cs**

```csharp
// Ejemplo_09_02a.cs
// Más posibilidades de "System.Console"

using System;

class Ejemplo_09_02a
{
    static void Main()
    {
        int posX, posY;

        Console.Title = "Ejemplo de consola";
        if (OperatingSystem.IsWindows())
            Console.SetWindowSize(80, 25);

        Console.BackgroundColor = ConsoleColor.Green;
        Console.ForegroundColor = ConsoleColor.Black;
        Console.Clear();

        posY = 10; // En la fila 10
        posX = Random.Shared.Next(20, 40); // Columna al azar entre 20 y 39
        Console.SetCursorPosition(posX, posY);
        Console.WriteLine("Bienvenido");

        Console.ForegroundColor = ConsoleColor.Blue;
        Console.SetCursorPosition(10, 15);
        Console.Write("Pulsa 1 o 2: ");
        ConsoleKeyInfo tecla;
        do
        {
            tecla = Console.ReadKey(false);
        }
        while ((tecla.KeyChar != '1') && (tecla.KeyChar != '2'));

        int maxY = Console.WindowHeight;
        int maxX = Console.WindowWidth;
        Console.SetCursorPosition(Math.Max(0, maxX - 50), maxY - 1);
        Console.ForegroundColor = ConsoleColor.Red;
        Console.Write("Pulsa una tecla para terminar... ");
        Console.ReadKey(true);
        Console.ResetColor();
    }
}
```

Para inspeccionar la tecla pulsada, `Console.ReadKey` devuelve un `ConsoleKeyInfo` con tres propiedades principales:

- `KeyChar`: carácter Unicode asociado a la tecla (p. ej., `if (tecla.KeyChar == '1')`).
- `Key`: código de la tecla en la enumeración `ConsoleKey` (útil para teclas sin carácter visible, como `ConsoleKey.Escape`):
  - **Edición y control:** `Backspace`, `Tab`, `Enter`, `Pause`, `Escape`, `Spacebar`, `PrintScreen`, `Insert`, `Delete`.
  - **Movimiento del cursor:** `PageUp`, `PageDown`, `End`, `Home`, `LeftArrow`, `UpArrow`, `RightArrow`, `DownArrow`.
  - **Alfabéticas y numéricas:** `A`–`Z`, `D0`–`D9`, teclado numérico `NumPad0`–`NumPad9`, `Multiply`, `Add`, `Subtract`, `Decimal`, `Divide`.
  - **Teclas de {{< g "funcion" "función" >}} y especiales:** `F1`–`F24`, `LeftWindows`, `RightWindows` y teclas multimedia (`VolumeMute`, `VolumeDown`, `VolumeUp`, `MediaNext`...).
- `Modifiers`: comprueba si se mantuvieron pulsadas `Alt`, `Shift` o `Control` mediante el operador de bits `&`:

**Comprobación de teclas modificadoras**

```csharp
if ((tecla.Modifiers & ConsoleModifiers.Alt) != 0)
    Console.Write("Has pulsado Alt");
```

Como `Console.ReadKey` detiene el programa hasta que se pulse una tecla, si queremos realizar una animación o actualizar la pantalla mientras tanto debemos comprobar primero `Console.KeyAvailable`:

**Ejemplo_09_02b.cs**

```csharp
// Ejemplo_09_02b.cs
// No bloquear el programa con Console.ReadKey

using System;
using System.Threading;

class Ejemplo_09_02b
{
    static void Main()
    {
        int posX = 40, posY = 10;
        string simbolos = "^>v<";
        byte simboloActual = 0;
        bool terminado = false;

        do
        {
            Console.Clear();
            Console.SetCursorPosition(posX, posY);
            Console.Write(simbolos[simboloActual]);
            Thread.Sleep(500);
            if (Console.KeyAvailable)
            {
                ConsoleKeyInfo tecla = Console.ReadKey(true);
                if (tecla.Key == ConsoleKey.RightArrow && posX < Console.WindowWidth - 1) posX++;
                if (tecla.Key == ConsoleKey.LeftArrow && posX > 0) posX--;
                if (tecla.Key == ConsoleKey.Escape) terminado = true;
            }
            simboloActual++;
            if (simboloActual > 3) simboloActual = 0;
        }
        while (!terminado);
    }
}
```

Conviene incluir siempre una pequeña pausa con `Thread.Sleep` dentro del bucle para regular la velocidad de la animación y evitar un consumo innecesario de CPU.

Los 16 colores disponibles en `ConsoleColor` son: `Black`, `DarkBlue`, `DarkGreen`, `DarkCyan`, `DarkRed`, `DarkMagenta`, `DarkYellow`, `Gray`, `DarkGray`, `Blue`, `Green`, `Cyan`, `Red`, `Magenta`, `Yellow` y `White`.

> **De la consola a las ventanas gráficas:** cuando quieras dar el salto a aplicaciones de escritorio con botones, formularios y eventos en Visual Studio, continúa con el complemento de este tema: [Windows Forms — Tutorial introductorio](/ud09-bibliotecas-y-winforms/ud09-complemento/).

{{< ilustra id="ud09-consola" alt="La consola como una rejilla de 80 columnas por 25 filas. El origen, 0, 0, está arriba a la izquierda. SetCursorPosition(20, 5) va a la columna 20 y a la fila 5." pie="La Y crece hacia abajo, al revés que en matemáticas." >}}

{{< practicasec "ud09-bibliotecas-y-winforms" "p-9-2" >}}

## 9.3. Números aleatorios {#sec-9-3}

En juegos, simulaciones o generación de datos de prueba es muy frecuente necesitar valores al azar. En C# se utiliza la clase `Random`: se crea una única instancia (o se usa directamente `Random.Shared`, disponible desde .NET 6) y se llama a `Next` cada vez que se necesita un número:

**Generación de números aleatorios con Random**

```csharp
// Forma tradicional: crear un único objeto Random y reutilizarlo
Random generador = new Random();
int aleatorio = generador.Next(1, 101); // Entre 1 y 100 (101 no incluido)

// Forma moderna (.NET 6+): instancia compartida segura
int otroAleatorio = Random.Shared.Next(1, 101);
```

> **Evita crear `new Random()` dentro de un bucle:** en versiones antiguas de .NET dos instancias creadas en el mismo instante recibían la misma semilla y generaban números idénticos. Crea un único `Random` fuera del bucle o utiliza directamente `Random.Shared`, que además es seguro en entornos multihilo.

También disponemos de `NextDouble()` para generar un número real `double` entre `0.0` (incluido) y `1.0` (no incluido):

**Ejemplo_09_03a.cs**

```csharp
// Ejemplo_09_03a.cs
// Números al azar

using System;

class Ejemplo_09_03a
{
    static void Main()
    {
        Random r = new Random();
        int aleatorio = r.Next(1, 11);
        Console.WriteLine("Un número entre 1 y 10: {0}", aleatorio);
        int aleatorio2 = r.Next(10, 21);
        Console.WriteLine("Otro entre 10 y 20: {0}", aleatorio2);

        double decimalAleatorio = r.NextDouble(); // Entre 0.0 (incluido) y 1.0 (no incluido)
        Console.WriteLine("Un real entre 0 y 1: {0:F4}", decimalAleatorio);
    }
}
```

> [!TIP]
> **Crea un solo `Random`** y reutilízalo en todo el programa. En versiones antiguas de .NET, crear uno en cada vuelta del bucle repite los mismos números. En .NET moderno puedes usar `Random.Shared`.

{{< practicasec "ud09-bibliotecas-y-winforms" "p-9-3" >}}

## 9.4. Lectura de directorios {#sec-9-4}

Para gestionar y explorar el contenido de carpetas disponemos de las clases `Directory` (métodos estáticos) y `DirectoryInfo` (instancia con metadatos), junto con `FileInfo` y `Path`, todas en `System.IO`.

`Directory` ofrece métodos como `CreateDirectory`, `Delete`, `Move`, `Exists`, `GetFiles` y `GetDirectories`. Para construir rutas compatibles tanto con Windows (`\`) como con Linux/macOS (`/`), es recomendable usar `Path.Combine`:

**Ejemplo_09_04a.cs**

```csharp
// Ejemplo_09_04a.cs
// Crear un directorio de forma multiplataforma

using System.IO;

class Ejemplo_09_04a
{
    static void Main()
    {
        string miDirectorio = Path.Combine(Directory.GetCurrentDirectory(), "datos");
        if (!Directory.Exists(miDirectorio))
            Directory.CreateDirectory(miDirectorio);
    }
}
```

Con `Directory.GetDirectories` y `Directory.GetFiles` podemos listar las subcarpetas y ficheros de cualquier directorio:

**Ejemplo_09_04b.cs**

```csharp
// Ejemplo_09_04b.cs
// Lista de ficheros y subcarpetas en un directorio

using System;
using System.IO;

class Ejemplo_09_04b
{
    static void Main()
    {
        string miDirectorio = Directory.GetCurrentDirectory();

        Console.WriteLine("--- Subdirectorios ---");
        foreach (string carpeta in Directory.GetDirectories(miDirectorio))
            Console.WriteLine(carpeta);

        Console.WriteLine("--- Ficheros ---");
        foreach (string fichero in Directory.GetFiles(miDirectorio))
            Console.WriteLine(fichero);
    }
}
```

También podemos pasar un segundo parámetro con un patrón de búsqueda (por ejemplo, `"*.cs"` o `"*.txt"`) para filtrar los nombres:

**Ejemplo_09_04c.cs**

```csharp
// Ejemplo_09_04c.cs
// Filtrar ficheros por patrón en la carpeta actual

using System;
using System.IO;

class Ejemplo_09_04c
{
    static void Main()
    {
        string[] listaFicheros = Directory.GetFiles(".", "*.cs");
        foreach (string fichero in listaFicheros)
            Console.WriteLine(fichero);
    }
}
```

Si necesitamos detalles adicionales de cada archivo (tamaño en bytes, fecha de creación o última modificación, extensión, atributos...), usamos `DirectoryInfo` y `FileInfo`:

**Ejemplo_09_04d.cs**

```csharp
// Ejemplo_09_04d.cs
// Lista detallada de ficheros en un directorio

using System;
using System.IO;

class Ejemplo_09_04d
{
    static void Main()
    {
        string miDirectorio = Directory.GetCurrentDirectory();
        DirectoryInfo dir = new DirectoryInfo(miDirectorio);
        FileInfo[] infoFicheros = dir.GetFiles();

        foreach (FileInfo infoUnFich in infoFicheros)
        {
            Console.WriteLine("{0}, de tamaño {1} bytes, creado {2}",
                infoUnFich.Name,
                infoUnFich.Length,
                infoUnFich.CreationTime);
        }
    }
}
```

Program.cs, de tamaño 1420 bytes, creado 15/04/2026 10:15:30

Para comprobar los **atributos** de un fichero (oculto, solo lectura, etc.) podemos consultar la propiedad `Attributes` frente a la enumeración `FileAttributes` usando `HasFlag` o el operador de bits `&`:

**Comprobación de atributos de un fichero**

```csharp
// Forma recomendada (más legible)
bool oculto = infoUnFich.Attributes.HasFlag(FileAttributes.Hidden);

// Equivalente usando el operador de bits "&"
bool ocultoBits =
    (infoUnFich.Attributes & FileAttributes.Hidden) == FileAttributes.Hidden;
```

> **Permisos:** al recorrer carpetas del sistema (como `C:\` o `/root`), es habitual encontrarse con directorios sin permisos de lectura que lanzan `UnauthorizedAccessException`. Conviene envolver estas operaciones en bloques `try / catch`.

{{< practicasec "ud09-bibliotecas-y-winforms" "p-9-4" >}}

## 9.5. Llamadas al sistema {#sec-9-5}

Cuando necesitamos invocar un programa externo o una utilidad del sistema operativo desde C#, creamos un nuevo proceso mediante `Process.Start` (en `System.Diagnostics`). Por defecto, el programa externo se ejecuta en paralelo y nuestro programa continúa; si deseamos esperar a que termine (por ejemplo, para consultar su código de salida `ExitCode`), llamamos a `WaitForExit()`:

**Ejemplo_09_05a.cs**

```csharp
// Ejemplo_09_05a.cs
// Lanzar otro proceso y esperar a que termine

using System;
using System.Diagnostics;

class Ejemplo_09_05a
{
    static void Main()
    {
        string editor = OperatingSystem.IsWindows() ? "notepad.exe" : "gedit";
        Console.WriteLine("Lanzando el editor ({0})...", editor);

        using Process proc = Process.Start(editor);
        if (proc != null)
        {
            Console.WriteLine("Esperando a que se cierre...");
            proc.WaitForExit();
            Console.WriteLine("¡Terminado! Código de salida: {0}", proc.ExitCode);
        }
    }
}
```

Podemos pasar argumentos al ejecutable usando una sobrecarga de `Process.Start` y establecer un tiempo máximo de espera (en milisegundos) en `WaitForExit`:

**Pasar argumentos y limitar el tiempo de espera**

```csharp
using Process proc = Process.Start("notepad.exe", "fichero.txt");
proc?.WaitForExit(5000); // Espera como máximo 5 segundos (5000 ms)
```

Si queremos afinar el lanzamiento (argumentos, carpeta de trabajo, ventana minimizada u oculta, o abrir documentos con su aplicación asociada), utilizamos la {{< g "clase" "clase" >}} `ProcessStartInfo`:

**Ejemplo_09_05b.cs**

```csharp
// Ejemplo_09_05b.cs
// Configurar el lanzamiento con ProcessStartInfo

using System;
using System.Diagnostics;

class Ejemplo_09_05b
{
    static void Main()
    {
        ProcessStartInfo psi = new ProcessStartInfo
        {
            FileName = OperatingSystem.IsWindows() ? "notepad.exe" : "gedit",
            Arguments = "fichero.txt",
            UseShellExecute = true,
            WindowStyle = ProcessWindowStyle.Minimized
        };

        Console.WriteLine("Lanzando el editor...");
        using Process proc = Process.Start(psi);
        Console.WriteLine("Esperando 5 segundos...");
        proc?.WaitForExit(5000);
        Console.WriteLine("¡Terminado!");
    }
}
```

> [!IMPORTANT]
> **Importante en .NET moderno:** en .NET Core / .NET 6+, `ProcessStartInfo.UseShellExecute` vale `false` por defecto (al contrario que en .NET Framework). Si quieres abrir un documento/URL con la aplicación por defecto del sistema o aplicar `WindowStyle`, debes establecer `UseShellExecute = true`. Además, `Process` implementa `IDisposable`, por lo que conviene liberarlo con `using`.

{{< practicasec "ud09-bibliotecas-y-winforms" "p-9-5" >}}

## 9.6. Datos sobre el entorno {#sec-9-6}

La clase `Environment` (en `System`) permite consultar información sobre el sistema y la ejecución actual: directorio de trabajo, nombre de máquina y usuario, versión del sistema operativo y de .NET, unidades lógicas, carpetas especiales o el salto de línea propio de la plataforma (`Environment.NewLine`). Desde .NET 5, la clase `OperatingSystem` facilita además detectar el sistema operativo (`IsWindows()`, `IsLinux()`, `IsMacOS()`).

**Ejemplo_09_06a.cs**

```csharp
// Ejemplo_09_06a.cs
// Información sobre el sistema y el entorno

using System;

class Ejemplo_09_06a
{
    static void Main()
    {
        Console.WriteLine("Directorio actual: {0}", Environment.CurrentDirectory);
        Console.WriteLine("Nombre de la máquina: {0}", Environment.MachineName);
        Console.WriteLine("Nombre de usuario: {0}", Environment.UserName);
        Console.WriteLine("Dominio: {0}", Environment.UserDomainName);
        Console.WriteLine("Código de salida del proceso actual: {0}",
            Environment.ExitCode);
        Console.WriteLine("Línea de comandos: {0}", Environment.CommandLine);
        Console.WriteLine("Versión del S.O.: {0}", Environment.OSVersion);
        Console.WriteLine("¿Es Linux?: {0} | ¿Es Windows?: {1}",
            OperatingSystem.IsLinux(), OperatingSystem.IsWindows());
        Console.WriteLine("Versión de .NET: {0}", Environment.Version);

        string[] discos = Environment.GetLogicalDrives();
        Console.WriteLine("Unidades lógicas: {0}", string.Join(", ", discos));
        Console.WriteLine("Carpeta personal: {0}",
            Environment.GetFolderPath(Environment.SpecialFolder.UserProfile));
    }
}
```

> [!NOTE]
> **Nota sobre `Environment.ExitCode`:** esta propiedad representa el código de salida que devolverá **nuestro propio proceso** al sistema operativo cuando finalice (por defecto `0`, indicando éxito; cualquier otro valor suele indicar error). También ten en cuenta que `SpecialFolder.System` está pensado para Windows (en Linux devuelve una cadena vacía), mientras que `SpecialFolder.UserProfile` o `SpecialFolder.MyDocuments` funcionan en todos los sistemas.

{{< practicasec "ud09-bibliotecas-y-winforms" "p-9-6" >}}

## 9.7. Introducción a las expresiones regulares {#sec-9-7}

Las **expresiones regulares** (clase `Regex`, en el espacio de nombres `System.Text.RegularExpressions`) permiten validar, buscar o sustituir patrones de texto mucho más flexibles que un simple `Contains`: comprobar si una cadena contiene únicamente cifras, si sigue el formato de un DNI, un código postal o un correo electrónico.

Los bloques fundamentales para empezar a construir patrones son:

| Patrón                     | Significado                                                               | Ejemplo                                           |
|----------------------------|---------------------------------------------------------------------------|---------------------------------------------------|
| `^` y `$` (o `\A` y `\z`)  | Inicio y fin de cadena (evitan coincidencias parciales)                   | `^[0-9]+$` exige que *toda* la cadena sean cifras |
| `[a-z]`, `[0-9]`, `[^0-9]` | Conjunto de caracteres permitido (con `^` inicial: negado)                | `[a-zA-Z]`: una letra inglesa                     |
| `\d`, `\w`, `\s`, `.`      | Dígito (`[0-9]`), alfanumérico/`_`, espacio en blanco, cualquier carácter | `\d+`: una o más cifras                           |
| `*`, `+`, `?`              | Cuantificadores: 0 o más (`*`), 1 o más (`+`), 0 o 1 (`?`)                | `-?\d+`: signo menos opcional seguido de cifras   |
| `{n}`, `{n,m}`             | Repetición exacta (`n`) o rango (entre `n` y `m`)                         | `^\d{5}$`: exactamente 5 dígitos                  |

> [!WARNING]
> **Cuidado con la cadena vacía y las coincidencias parciales:** un patrón sin anclas como `[0-9]+` acepta `"abc123xyz"` porque encuentra cifras dentro. Y un patrón con `*` (como `^[0-9]*$`) o negado (`!Regex.IsMatch(s, "[^0-9]")`) acepta la cadena vacía `""`. Usa siempre anclas `^...$` junto con `+` o `{n}` cuando quieras validar una cadena completa no vacía.

Veamos un ejemplo completo usando los métodos estáticos `Regex.IsMatch` y `Regex.Replace` (es buena práctica prefijar el patrón con `@` para evitar tener que duplicar las barras invertidas `\`):

**Ejemplo_09_07a.cs**

```csharp
// Ejemplo_09_07a.cs
// Validación de cadenas con expresiones regulares (Regex)

using System;
using System.Text.RegularExpressions;

class PruebaExprRegulares
{
    public static bool EsNumeroEntero(string cadena)
    {
        // ^ inicio, [0-9]+ una o más cifras, $ fin de cadena
        return Regex.IsMatch(cadena, @"^[0-9]+$");
    }

    public static bool EsNumeroConDecimales(string cadena)
    {
        // Opcionalmente signo -, cifras enteras, y parte decimal opcional con coma
        return Regex.IsMatch(cadena, @"^-?[0-9]+(,[0-9]+)?$");
    }

    public static bool EsAlfabetico(string cadena)
    {
        return Regex.IsMatch(cadena, @"^[a-zA-ZáéíóúÁÉÍÓÚñÑ]+$");
    }

    public static bool EsAlfanumerico(string cadena)
    {
        return Regex.IsMatch(cadena, @"^[a-zA-Z0-9]+$");
    }

    static void Main()
    {
        Console.WriteLine("hola -> entero: " + EsNumeroEntero("hola"));
        Console.WriteLine("1942 -> entero: " + EsNumeroEntero("1942"));
        Console.WriteLine("vacía -> entero: " + EsNumeroEntero(""));
        Console.WriteLine("23,45 -> entero: " + EsNumeroEntero("23,45"));
        Console.WriteLine("23,45 -> decimal: " + EsNumeroConDecimales("23,45"));
        Console.WriteLine("23,45,67 -> decimal: " + EsNumeroConDecimales("23,45,67"));
        Console.WriteLine("hola -> alfabético: " + EsAlfabetico("hola"));
        Console.WriteLine("hola1 -> alfanumérico: " + EsAlfanumerico("hola1"));

        // También podemos sustituir coincidencias con Regex.Replace
        string texto = "Teléfono: 600-123-456";
        string oculto = Regex.Replace(texto, @"\d", "*");
        Console.WriteLine(oculto); // Teléfono: ***-***-***
    }
}
```

hola -\> entero: False 1942 -\> entero: True vacía -\> entero: False 23,45 -\> entero: False 23,45 -\> decimal: True 23,45,67 -\> decimal: False hola -\> alfabético: True hola1 -\> alfanumérico: True Teléfono: \*\*\*-\*\*\*-\*\*\*

Las expresiones regulares son una herramienta muy potente con muchas más posibilidades (grupos de captura, `Regex.Matches`, `Regex.Split`...). Puedes ampliar información en la [referencia rápida de expresiones regulares en Microsoft Learn](https://learn.microsoft.com/es-es/dotnet/standard/base-types/regular-expression-language-quick-reference).

> [!TIP]
> **Prueba la expresión antes de programarla.** Escríbela en un probador como [regex101](https://regex101.com/), con el modo .NET, y añade textos que sí y que no deban cumplirla.

{{< practicasec "ud09-bibliotecas-y-winforms" "p-9-7" >}}

## 9.8. Algunos servicios de red (ampliación) {#sec-9-8}

Muchos servicios accesibles por Internet o en una red local pueden manejarse en C# de forma muy parecida a leer o escribir en un fichero. En este apartado se asumen conceptos básicos de redes (dirección IP, `localhost` / `127.0.0.1`, puerto y diferencia entre TCP y UDP).

### Descargar contenido web con HttpClient

En .NET moderno la clase recomendada para realizar peticiones HTTP/HTTPS es **`HttpClient`** (en `System.Net.Http`), que sustituye al antiguo `WebClient` (marcado como obsoleto desde .NET 6). Podemos leer el HTML de una web línea a línea apoyándonos en un `StreamReader`:

**Ejemplo_09_08a.cs — HttpClient**

```csharp
// Ejemplo_09_08a.cs
// Descarga y análisis de una página web con HttpClient (.NET moderno)

using System;
using System.IO;
using System.Net.Http;

class DescargarWeb
{
    static void Main()
    {
        using HttpClient cliente = new HttpClient();
        try
        {
            // GetStreamAsync devuelve el flujo de respuesta HTTP
            using Stream conexion = cliente.GetStreamAsync("https://www.nachocabanes.com")
                .GetAwaiter().GetResult();
            using StreamReader lector = new StreamReader(conexion);

            string linea;
            int contador = 0;
            while ((linea = lector.ReadLine()) != null)
            {
                contador++;
                if (linea.Contains("Pascal"))
                    Console.WriteLine("{0}: {1}", contador, linea);
            }
        }
        catch (HttpRequestException ex)
        {
            Console.WriteLine("Error de conexión: " + ex.Message);
        }
    }
}
```

28: \<li\>\<a href="pascal/index.php"\>Pascal/Delphi\</a\>\</li\> 54: \| \<a href="pascal/index.php"\>Pascal / Delphi\</a\> 204: \<li\>\<a href="pascal/index.php"\>Pascal/Delphi\</a\>\</li\>

### Comunicación directa por TCP ( TcpClient y TcpListener )

También podemos comunicar dos programas a través de la red mediante el protocolo TCP: emplearemos `TcpClient` para enviar y `TcpListener` para esperar conexiones entrantes, intercambiando los datos como un flujo binario (`NetworkStream`) codificado en `UTF-8`:

**Ejemplo_09_08b.cs — TcpClient / TcpListener**

```csharp
// Ejemplo_09_08b.cs
// Envío y recepción de frases por red mediante TCP (UTF-8 e IPv4 loopback)

using System;
using System.IO;
using System.Text;
using System.Net;
using System.Net.Sockets;

class ComunicacionRed
{
    static readonly string direccionPrueba = "127.0.0.1";
    static readonly int puertoPrueba = 2112;

    private static void Enviar(string direccion, int puerto, string frase)
    {
        using TcpClient cliente = new TcpClient(direccion, puerto);
        using NetworkStream conexion = cliente.GetStream();

        byte[] bytes = Encoding.UTF8.GetBytes(frase);
        conexion.Write(bytes, 0, bytes.Length);
    }

    private static string Esperar(int puerto)
    {
        // IPAddress.Loopback corresponde a 127.0.0.1 (evita conflictos IPv4/IPv6)
        TcpListener listener = new TcpListener(IPAddress.Loopback, puerto);
        listener.Start();
        try
        {
            using TcpClient cliente = listener.AcceptTcpClient();
            using NetworkStream conexion = cliente.GetStream();
            using StreamReader lector = new StreamReader(conexion, Encoding.UTF8);

            return lector.ReadToEnd();
        }
        finally
        {
            listener.Stop();
        }
    }

    static void Main()
    {
        Console.WriteLine("Pulse 1 para recibir o 2 para enviar");
        string respuesta = Console.ReadLine();

        if (respuesta == "2")
        {
            Console.Write("Enviando... ");
            Enviar(direccionPrueba, puertoPrueba, "Prueba de texto con ñ y tildes");
            Console.WriteLine("Enviado");
        }
        else
        {
            Console.WriteLine("Esperando...");
            Console.WriteLine(Esperar(puertoPrueba));
            Console.WriteLine("Recibido");
        }
    }
}
```

Para probar el programa en un mismo equipo, lanzamos primero una instancia eligiendo la opción `1` (recibir) y después una segunda instancia eligiendo la opción `2` (enviar):

\# Sesión 1 (servidor) Pulse 1 para recibir o 2 para enviar 1 Esperando... Prueba de texto con ñ y tildes Recibido \# Sesión 2 (cliente) Pulse 1 para recibir o 2 para enviar 2 Enviando... Enviado

Esta misma base sirve para comunicar dos ordenadores distintos (sustituyendo `127.0.0.1` por la IP del equipo destino), por ejemplo en un chat o en un juego multijugador sencillo. A un nivel más bajo también existen las clases `Socket` y `UdpClient` (para comunicaciones sin conexión mediante UDP).

{{< practicasec "ud09-bibliotecas-y-winforms" "p-9-8" >}}

> [!TIP]
> **Ponte a prueba.** ¿Has terminado la unidad? Intenta ganar la medalla en el [juego de la UD09](/ud09-bibliotecas-y-winforms/ud09-juego/): quiz, parejas y caza de errores.
