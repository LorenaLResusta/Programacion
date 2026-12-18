+++
title = "Apuntes"
weight = 1
+++

## 10 Persistencia de objetos {#sec-10}

### 10.1 ¿Por qué la persistencia? {#sec-10-1}

Para que la información utilizada por un programa esté disponible para una ejecución posterior, utilizamos la **persistencia**.

En programación, la persistencia es la acción de preservar la información de un {{< g "clase" "objeto" >}} de forma permanente (guardado), pero a su vez también se refiere a poder recuperar la información del mismo (leerlo) para que pueda ser nuevamente utilizado.

### 10.2 Serialización / Deserialización {#sec-10-2}

La **{{< g "serializacion" "serialización" >}}** consiste en un proceso de codificación de un objeto en un medio de almacenamiento como puede ser un archivo, ya sea en un formato de texto humanamente legible (como XML o JSON) o en formato binario.

La **deserialización** consiste en el proceso contrario: a partir de un archivo se puede crear un nuevo objeto que es idéntico en todo al original.

La serialización es un mecanismo ampliamente usado para:

- Transportar objetos a través de una red.
- Hacer persistente un objeto en un archivo o base de datos.
- Distribuir objetos idénticos a varias aplicaciones o localizaciones.

### 10.3 Serializar a un fichero de texto de forma «manual» {#sec-10-3}

La serialización manual implica convertir los datos de un objeto en una representación de texto que pueda ser almacenada o transmitida y posteriormente reconstruida en su estado original.

En este método, se usa un formato de texto para escribir y leer objetos desde un archivo. Cada objeto se convierte en una cadena con valores separados por punto y coma, permitiendo que el programa almacene y recupere la información sin necesidad de bibliotecas externas.

> **Ejercicios propuestos:**
>
> #### 10.3.1 Ejercicio: Serializar «a mano»
>
> **Objetivo:** Implementar una jerarquía de clases y guardar/recuperar objetos en un archivo de texto.
>
> **Clases a implementar:**
>
> - **Persona** (clase base): atributos `nombre` y `edad`
> - **Alumno** (derivada): atributo adicional `curso`
> - **Profesor** (derivada): atributo adicional `asignatura`
>
> **Requisitos:**
>
> 1.  Crear una lista genérica con objetos de los tres tipos.
> 2.  Guardar la lista en un archivo de texto con el formato:
>     Alumno;Juan Sin Nombre;22;1DAMA Profesor;Pablo Coches;45;Programación Persona;Gran Colorado;65
> 3.  Al ejecutar nuevamente el programa, leer el archivo y reconstruir la lista.
> 4.  Mostrar por consola la información de las personas cargadas.

### 10.4 Serializar a un fichero XML utilizando System.Xml.Serialization

#### 10.4.1 Serializar sin clases derivadas {#sec-10-4-1}

A diferencia de la antigua serialización binaria (`BinaryFormatter`, hoy obsoleta y retirada en .NET por motivos de seguridad), no necesitamos marcar la clase con `[Serializable]` y podemos serializar {{< g "array" "arrays" >}} de objetos o listas con genéricos.

Para crear un objeto serializador y serializar utilizamos:

**Serialización XML (C#)**

```csharp
XmlSerializer serializer = new XmlSerializer(typeof(List<Persona>));

serializer.Serialize(stream, ListaDeObjetos);
```

Para deserializar utilizamos el método `serializer.Deserialize()` pasándole el fichero a leer y devuelve, en este caso, una `List<Persona>`:

**Deserialización XML (C#)**

```csharp
List<Persona> personas = (List<Persona>)serializer.Deserialize(stream);
```

> **IMPORTANTE:** Todas las clases deben ser públicas (`public`) y tener un constructor vacío. Además, al usar rutas relativas como `"personas.xml"`, el fichero se creará en el directorio de ejecución (`bin/Debug/net8.0/` en Visual Studio, o la carpeta actual si ejecutas con `dotnet run`).

**Ejemplo completo — XML sin clases derivadas (C#)**

```csharp
using System;
using System.Xml.Serialization;
using System.IO;
using System.Collections.Generic;

namespace Ejercicio_10_xmlSerializer
{
    class Program
    {
        private static List<Persona> personas = new List<Persona>();
        private static string fichero = "personas.xml";

        static void Main(string[] args)
        {
            Poblar();
            Guardar(fichero, personas);
            Cargar(fichero).ForEach(p => Console.WriteLine(p));
        }

        private static void Poblar()
        {
            personas.Add(new Persona("Juan", "Pérez"));
            personas.Add(new Persona("Pedro", "Domeq"));
        }

        public static void Guardar(string fichero, List<Persona> objetos)
        {
            using (StreamWriter stream = new StreamWriter(fichero))
            {
                XmlSerializer serializer = new XmlSerializer(typeof(List<Persona>));
                serializer.Serialize(stream, objetos);
            }
        }

        public static List<Persona> Cargar(string fichero)
        {
            using (Stream stream = new FileStream(fichero, FileMode.Open))
            {
                XmlSerializer serializer = new XmlSerializer(typeof(List<Persona>));
                List<Persona> personas = (List<Persona>)serializer.Deserialize(stream);
                return personas;
            }
        }
    }

    public class Persona
    {
        public string Nombre { get; set; }
        public string Apellidos { get; set; }

        public Persona() { }

        public Persona(string nombre, string apellidos)
        {
            Nombre = nombre;
            Apellidos = apellidos;
        }

        public override string ToString()
        {
            return (this.Nombre + ", " + this.Apellidos);
        }
    }
}
```

> **Ejercicios propuestos:**
>
> #### 10.4.2 Ejercicio propuesto
>
> A partir del ejemplo anterior, añade un atributo `dni` a la clase `Persona` y haz las modificaciones necesarias para que funcione. Debes controlar también los posibles errores añadiendo `try-catch` donde sea necesario y crear un menú para **añadir**, **listar**, **eliminar** y **guardar (serializar)** personas.

#### 10.4.3 Serializar con clases derivadas {#sec-10-4-3}

Ahora veremos un ejemplo algo más complejo con una clase abstracta `Persona` y dos clases derivadas que heredan de esta: `Profesor` y `Alumno`, que añaden atributos propios.

Hay que tener en cuenta lo siguiente:

1.  Todas las clases deben ser `public`.
2.  Añadir constructor vacío para todas las clases (lo exige la librería `System.Xml.Serialization`).
3.  Cuando llamamos al constructor para crear un objeto `XmlSerializer` le pasamos dos {{< g "parametro" "parámetros" >}}: el tipo base y un array con los tipos derivados.

**Constructor XmlSerializer con tipos derivados (C#)**

```csharp
Serializer = new XmlSerializer(typeof(List<Persona>), new Type[] { typeof(Alumno), typeof(Profesor) });
```

**Ejemplo completo — XML con clases derivadas (C#)**

```csharp
using System;
using System.Xml.Serialization;
using System.IO;
using System.Collections.Generic;

namespace xml_serializar_clases_derivadas
{
    class Program
    {
        static List<Persona> personas = new List<Persona>();
        static string fichero = "personas.xml";

        static void Main(string[] args)
        {
            Poblar();
            Guardar(fichero, personas);
            Cargar(fichero).ForEach(x => Console.WriteLine(x));
        }

        public static void Poblar()
        {
            personas.Add(new Profesor("Juan", "Pérez", "Matemáticas"));
            personas.Add(new Alumno("Pedro", "Domeq", "1º DAM"));
        }

        public static void Guardar(string fichero, List<Persona> objetos)
        {
            using (StreamWriter stream = new StreamWriter(fichero))
            {
                // añadimos un array al constructor con las clases derivadas
                XmlSerializer serializer = new XmlSerializer(
                    typeof(List<Persona>),
                    new Type[] { typeof(Alumno), typeof(Profesor) }
                );

                serializer.Serialize(stream, objetos);
            }
        }

        public static List<Persona> Cargar(string fichero)
        {
            // añadimos un array al constructor con las clases derivadas
            XmlSerializer serializer = new XmlSerializer(
                typeof(List<Persona>),
                new Type[] { typeof(Alumno), typeof(Profesor) }
            );

            using (Stream stream = new FileStream(fichero, FileMode.Open))
            {
                List<Persona> personas = (List<Persona>)serializer.Deserialize(stream);
                return personas;
            }
        }
    }

    public abstract class Persona
    {
        public string Nombre { get; set; }
        public string Apellidos { get; set; }

        public Persona() { }

        public Persona(string nombre, string apellidos)
        {
            Nombre = nombre;
            Apellidos = apellidos;
        }

        public override string ToString()
        {
            return (this.GetType().Name + ";" + this.Nombre + ";" + this.Apellidos);
        }
    }

    public class Alumno : Persona
    {
        public string Curso { get; set; }

        public Alumno() { }

        public Alumno(string nombre, string apellidos, string curso)
            : base(nombre, apellidos)
        {
            this.Curso = curso;
        }

        public override string ToString()
        {
            return (base.ToString() + ";" + this.Curso);
        }
    }

    public class Profesor : Persona
    {
        public string Departamento { get; set; }

        public Profesor() { }

        public Profesor(string nombre, string apellidos, string departamento)
            : base(nombre, apellidos)
        {
            this.Departamento = departamento;
        }

        public override string ToString()
        {
            return (base.ToString() + ";" + this.Departamento);
        }
    }
}
```

> **Ejercicios propuestos:**
>
> #### 10.4.4 Ejercicios propuestos
>
> Partiendo del ejemplo anterior:
>
> 1.  Añade un atributo `dni` a la clase `Persona`.
> 2.  Añade una clase `PersonalAdministrativo` que hereda de `Persona` e incluya una propiedad `FechaNacimiento` de tipo `DateTime`.
> 3.  Crea un menú para poder **añadir** (profesores, alumnos, personal administrativo y, si quitas `abstract` a `Persona`, también personas), **listar**, **borrar** y **guardar**.

### 10.5 Serializar a un fichero JSON

En la actualidad, el formato XML está siendo en muchos casos desplazado como formato de intercambio de datos por el formato **JSON** (*JavaScript Object Notation*).

Al igual que en XML, podemos serializar arrays de objetos o listas con `<generics>` directamente sin necesidad de atributos especiales en clases simples.

En ese caso, deberíamos añadir un `using` distinto: `using System.Text.Json;` y nos ayudaríamos de la clase `JsonSerializer`.

Como detalle adicional para poder emplear este formateador, necesitarás que los datos sean **propiedades**, en vez de atributos accesibles a través de *getters* y *setters* convencionales.

#### 10.5.1 Serialización sin clases derivadas {#sec-10-5-1}

**Ejemplo completo — JSON sin clases derivadas (C#)**

```csharp
using System;
using System.Collections.Generic;
using System.IO;
using System.Text.Json;

class Program
{
    static List<Persona> personas = new List<Persona>();
    static string fichero = "personas.json";

    static void Main(string[] args)
    {
        Poblar();
        Guardar(fichero, personas);
        personas = Cargar(fichero);
        personas.ForEach(p => Console.WriteLine(p));
    }

    private static void Poblar()
    {
        personas.Add(new Persona("Juan", "Pérez"));
        personas.Add(new Persona("Pedro", "Domeq"));
    }

    public static void Guardar(string fichero, List<Persona> objetos)
    {
        JsonSerializerOptions options = new JsonSerializerOptions { WriteIndented = true };
        string jsonString = JsonSerializer.Serialize(objetos, options);
        File.WriteAllText(fichero, jsonString);
    }

    public static List<Persona> Cargar(string fichero)
    {
        string jsonString = File.ReadAllText(fichero);
        List<Persona> personas = JsonSerializer.Deserialize<List<Persona>>(jsonString);
        return (personas);
    }
}

public class Persona
{
    public string Nombre { get; set; }
    public string Apellidos { get; set; }

    public Persona() { }

    public Persona(string nombre, string apellidos)
    {
        Nombre = nombre;
        Apellidos = apellidos;
    }

    public override string ToString()
    {
        return (this.Nombre + ", " + this.Apellidos);
    }
}
```

> **Ejercicios propuestos:**
>
> #### 10.5.2 Ejercicio propuesto
>
> Crea un programa capaz de serializar/deserializar una lista de **Animales** controlando los posibles errores con `try-catch`.
>
> - **Clase `Animal`:**
>   - Propiedades: `nombre` (`string`), `especie` (`string`), `peso` (`int`).
>   - Constructores por defecto y completo.
>   - Método `ToString()` que devuelve un `string` como por ejemplo:
>     Animal – Tintín – perro - 10
>   - Implementar `IComparable<Animal>` para ordenar por nombre y especie.
> - **Opciones del menú:**
>   - **Poblar:** introducir animales hasta datos vacíos.
>   - **Guardar:** ordenar y guardar en `./datos/animales.json` (crear carpeta si no existe).
>   - **Cargar:** leer del fichero sin duplicados (mismo nombre y especie).
>   - **Listar:** mostrar todos los animales.
>   - **Borrar:** eliminar el fichero.
>
> **Al iniciar:** si existe el fichero, cargar automáticamente (sin duplicados).

#### 10.5.3 Serialización con clases derivadas {#sec-10-5-3}

Para trabajar con polimorfismo en JSON (.NET 7 o superior), debemos añadir `using System.Text.Json.Serialization;` y usar el atributo `[JsonDerivedType]` en la **clase base** (incluyendo la propia clase base si no es `abstract` y se van a instanciar objetos suyos):

**Anotación polimórfica en la clase base (C#)**

```csharp
[JsonDerivedType(typeof(Persona), typeDiscriminator: nameof(Persona))]
[JsonDerivedType(typeof(Alumno), typeDiscriminator: nameof(Alumno))]
[JsonDerivedType(typeof(Profesor), typeDiscriminator: nameof(Profesor))]

public class Persona
{
    ...
}
```

En la práctica, esto consiste en la inserción de propiedades adicionales en el JSON que ayuden a identificar el tipo específico que fue serializado.

![Ejemplo de archivo JSON con discriminador \$type para Persona, Profesor y Alumno](tema10_serializacion_img/json_polimorfismo.png)

*JSON generado con el discriminador de tipo `$type` para cada clase derivada.*

Veamos un ejemplo con `Persona` (clase base), `Alumno` y `Profesor`:

**Clases Persona, Alumno y Profesor (C#)**

```csharp
using System.Text.Json.Serialization;

[JsonDerivedType(typeof(Persona), typeDiscriminator: nameof(Persona))]
[JsonDerivedType(typeof(Alumno), typeDiscriminator: nameof(Alumno))]
[JsonDerivedType(typeof(Profesor), typeDiscriminator: nameof(Profesor))]

public class Persona
{
    public string Nombre { get; set; }
    public string Apellidos { get; set; }

    public Persona() { }

    public Persona(string nombre, string apellidos)
    {
        Nombre = nombre;
        Apellidos = apellidos;
    }

    public override string ToString()
    {
        return (this.GetType().Name + ";" + this.Nombre + ";" + this.Apellidos);
    }
}

public class Alumno : Persona
{
    public string Curso { get; set; }

    public Alumno() : base() { }

    public Alumno(string nombre, string apellidos, string curso)
        : base(nombre, apellidos)
    {
        this.Curso = curso;
    }

    public override string ToString()
    {
        return (base.ToString() + ";" + this.Curso);
    }
}

public class Profesor : Persona
{
    public string Departamento { get; set; }

    public Profesor() : base() { }

    public Profesor(string nombre, string apellidos, string departamento)
        : base(nombre, apellidos)
    {
        this.Departamento = departamento;
    }

    public override string ToString()
    {
        return (base.ToString() + ";" + this.Departamento);
    }
}
```

**Clase Program — Guardar y Cargar JSON polimórfico (C#)**

```csharp
using System;
using System.Collections.Generic;
using System.IO;
using System.Text.Json;
using System.Text.Json.Serialization;

class Program
{
    static void Main(string[] args)
    {
        List<Persona> personas = new List<Persona>();

        personas.Add(new Persona("Pedro", "Domeq"));
        personas.Add(new Profesor("Juan", "Pérez", "Matemáticas"));
        personas.Add(new Alumno("Pedro", "Domeq", "1º DAM"));

        Guardar("personas.json", personas);

        personas = Cargar("personas.json");

        if (personas != null)
            personas.ForEach(x => Console.WriteLine(x));
    }

    public static void Guardar(string fichero, List<Persona> objetos)
    {
        try
        {
            JsonSerializerOptions options = new JsonSerializerOptions
            {
                WriteIndented = true
            };

            string jsonString = JsonSerializer.Serialize<List<Persona>>(objetos, options);
            File.WriteAllText(fichero, jsonString);
        }
        catch (Exception e)
        {
            Console.WriteLine(" Error al Guardar() " + e.Message);
        }
    }

    public static List<Persona> Cargar(string fichero)
    {
        try
        {
            string jsonString = File.ReadAllText(fichero);
            List<Persona> personas = JsonSerializer.Deserialize<List<Persona>>(jsonString);
            return personas;
        }
        catch (Exception e)
        {
            Console.WriteLine(" Error al Cargar() " + e.Message);
            return null;
        }
    }
}
```

> **Ejercicios propuestos:**
>
> #### 10.5.4 Ejercicio propuesto
>
> Crea un programa para serializar/deserializar animales con herencia:
>
> **Clase `Animal`** (base, clase abstracta):
>
> - Propiedades:
>   - `Nombre` (`string`)
>   - `Clase` (`string`), por ejemplo: mamífero, ave, reptil, etc.
>   - `Peso` (`int`)
> - Implementa `IComparable<Animal>` (ordenar por clase y luego por nombre).
> - Método `ToString()`.
>
> **Clase `Perro`** (hereda de `Animal`):
>
> - Propiedad adicional: `Raza` (`string`).
> - `ToString()`.
>
> **Clase `Gato`** (hereda de `Animal`):
>
> - Propiedad adicional: `Color` (`string`).
> - `ToString()`.
>
> **Clase `Pato`** (hereda de `Animal`):
>
> - Propiedad adicional: `Vuela` (`bool`).
> - `ToString()`.
>
> **Requisitos:**
>
> 1.  Coloca las anotaciones `[JsonDerivedType]` sobre la clase base `Animal` solo para las clases concretas derivadas (`Perro`, `Gato` y `Pato`), ya que `Animal` es `abstract` y no se instancia directamente.
> 2.  Control de errores con `try-catch`.
> 3.  Gestión de duplicados al cargar (mismo nombre y clase).
>
> **Menú con opciones:**
>
> - **Añadir:** introducir animales (perros, gatos o patos).
> - **Guardar:** ordenar y guardar en `./datos/animales.json` (crear carpeta con `Directory.CreateDirectory` si no existe).
> - **Cargar:** leer del fichero al iniciar el programa.
> - **Listar:** mostrar todos los animales.
> - **Buscar:** por nombre, peso, color (solo gatos) o raza (solo perros) — puedes apoyarte en *pattern matching* (`a is Gato g`) o {{< g "linq" "LINQ" >}} (`animales.OfType<Gato>()`).
> - **Borrar:** eliminar el fichero.

> **Nota sobre tildes en JSON:** por defecto, `System.Text.Json` escapa caracteres no ASCII como `"Pérez"` a `"P\u00E9rez"` (es JSON 100 % válido y al deserializar se recupera la tilde exacta). Si prefieres ver las tildes literales en el fichero, añade `Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping` (en `System.Text.Encodings.Web`) dentro de `JsonSerializerOptions`.

#### Resumen comparativo: Texto manual vs. XML vs. JSON

| Característica          | Texto plano «manual» (CSV / `;`)                                | XML (`XmlSerializer`)                                                | JSON (`System.Text.Json`)                                                       |
|-------------------------|-----------------------------------------------------------------|----------------------------------------------------------------------|---------------------------------------------------------------------------------|
| Requisitos de la clase  | Ninguno (tú escribes el parseo)                                 | Clase `public`, propiedades públicas y constructor vacío obligatorio | Propiedades públicas (constructor vacío o constructor con nombres coincidentes) |
| Herencia / polimorfismo | Manual (prefijo con tipo de clase + `switch`)                   | Pasando `new Type[] { ... }` al constructor de `XmlSerializer`       | Atributos `[JsonDerivedType]` en la clase base (.NET 7+)                        |
| Legibilidad y tamaño    | Muy compacto, frágil si el texto contiene el separador (`;`)    | Legible pero verboso (etiquetas de apertura/cierre)                  | Muy legible, compacto y estándar en APIs web y configuración                    |
| Cuándo usarlo           | Ejercicios didácticos o exportación sencilla a hojas de cálculo | Integración con sistemas empresariales, facturas o estándares XML    | Opción recomendada por defecto en .NET moderno y servicios REST                 |
