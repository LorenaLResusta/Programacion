+++
title = "Prácticas"
weight = 2
+++

Ejercicios propuestos del tema, en el mismo orden que la teoría. Cada práctica indica el apartado donde se explica lo que necesitas.

## Práctica 10 · Persistencia de objetos {#p-10}

{{< teoriapro "/ud10/apuntes#sec-10" >}}

#### 10.3.1 Ejercicio: Serializar «a mano»

**Objetivo:** Implementar una jerarquía de clases y guardar/recuperar objetos en un archivo de texto.

**Clases a implementar:**

- **Persona** (clase base): atributos `nombre` y `edad`
- **Alumno** (derivada): atributo adicional `curso`
- **Profesor** (derivada): atributo adicional `asignatura`

**Requisitos:**

1.  Crear una lista genérica con objetos de los tres tipos.
2.  Guardar la lista en un archivo de texto con el formato:
    Alumno;Juan Sin Nombre;22;1DAMA Profesor;Pablo Coches;45;Programación Persona;Gran Colorado;65
3.  Al ejecutar nuevamente el programa, leer el archivo y reconstruir la lista.
4.  Mostrar por consola la información de las personas cargadas.

#### 10.4.2 Ejercicio propuesto

A partir del ejemplo anterior, añade un atributo `dni` a la clase `Persona` y haz las modificaciones necesarias para que funcione. Debes controlar también los posibles errores añadiendo `try-catch` donde sea necesario y crear un menú para **añadir**, **listar**, **eliminar** y **guardar (serializar)** personas.

#### 10.4.4 Ejercicios propuestos

Partiendo del ejemplo anterior:

1.  Añade un atributo `dni` a la clase `Persona`.
2.  Añade una clase `PersonalAdministrativo` que hereda de `Persona` e incluya una propiedad `FechaNacimiento` de tipo `DateTime`.
3.  Crea un menú para poder **añadir** (profesores, alumnos, personal administrativo y, si quitas `abstract` a `Persona`, también personas), **listar**, **borrar** y **guardar**.

#### 10.5.2 Ejercicio propuesto

Crea un programa capaz de serializar/deserializar una lista de **Animales** controlando los posibles errores con `try-catch`.

- **Clase `Animal`:**
  - Propiedades: `nombre` (`string`), `especie` (`string`), `peso` (`int`).
  - Constructores por defecto y completo.
  - Método `ToString()` que devuelve un `string` como por ejemplo:
    Animal – Tintín – perro - 10
  - Implementar `IComparable<Animal>` para ordenar por nombre y especie.
- **Opciones del menú:**
  - **Poblar:** introducir animales hasta datos vacíos.
  - **Guardar:** ordenar y guardar en `./datos/animales.json` (crear carpeta si no existe).
  - **Cargar:** leer del fichero sin duplicados (mismo nombre y especie).
  - **Listar:** mostrar todos los animales.
  - **Borrar:** eliminar el fichero.

**Al iniciar:** si existe el fichero, cargar automáticamente (sin duplicados).

#### 10.5.4 Ejercicio propuesto

Crea un programa para serializar/deserializar animales con herencia:

**Clase `Animal`** (base, clase abstracta):

- Propiedades:
  - `Nombre` (`string`)
  - `Clase` (`string`), por ejemplo: mamífero, ave, reptil, etc.
  - `Peso` (`int`)
- Implementa `IComparable<Animal>` (ordenar por clase y luego por nombre).
- Método `ToString()`.

**Clase `Perro`** (hereda de `Animal`):

- Propiedad adicional: `Raza` (`string`).
- `ToString()`.

**Clase `Gato`** (hereda de `Animal`):

- Propiedad adicional: `Color` (`string`).
- `ToString()`.

**Clase `Pato`** (hereda de `Animal`):

- Propiedad adicional: `Vuela` (`bool`).
- `ToString()`.

**Requisitos:**

1.  Coloca las anotaciones `[JsonDerivedType]` sobre la clase base `Animal` solo para las clases concretas derivadas (`Perro`, `Gato` y `Pato`), ya que `Animal` es `abstract` y no se instancia directamente.
2.  Control de errores con `try-catch`.
3.  Gestión de duplicados al cargar (mismo nombre y clase).

**Menú con opciones:**

- **Añadir:** introducir animales (perros, gatos o patos).
- **Guardar:** ordenar y guardar en `./datos/animales.json` (crear carpeta con `Directory.CreateDirectory` si no existe).
- **Cargar:** leer del fichero al iniciar el programa.
- **Listar:** mostrar todos los animales.
- **Buscar:** por nombre, peso, color (solo gatos) o raza (solo perros) — puedes apoyarte en *pattern matching* (`a is Gato g`) o {{< g "linq" "LINQ" >}} (`animales.OfType<Gato>()`).
- **Borrar:** eliminar el fichero.
