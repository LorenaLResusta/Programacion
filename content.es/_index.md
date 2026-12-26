---
title: "Programación"
weight: 1
bookToc: true
---

# Programación

Apuntes y prácticas del módulo **0485 · Programación**, de **1.º de los ciclos de grado superior de Desarrollo de Aplicaciones Multiplataforma (DAM) y Desarrollo de Aplicaciones Web (DAW)**. Curso **2026/27**. Los apuntes siguen el temario de Cabanes, Iborra y Blasco (I.E.S. San Vicente) y los ejemplos están en **C# (.NET)**.

El módulo enseña a escribir programas desde cero: estructuras de control, tipos de datos, {{< g "array" "arrays" >}} y cadenas, funciones y programación {{< g "poo" "orientada a objetos" >}}. Después trabaja las colecciones dinámicas, la programación funcional con lambdas y {{< g "linq" "LINQ" >}}, los ficheros, la {{< g "serializacion" "serialización" >}}, el acceso a bases de datos y, al final, el consumo de API REST y las aplicaciones web MVC. Es la base de casi todos los módulos de segundo curso, como Acceso a datos, Desarrollo de interfaces o Desarrollo web en entorno servidor.

| Característica | Valor |
|---|---|
| **Módulo** | 0485 · Programación |
| **Curso** | 1.º DAM y DAW |
| **Unidades** | 13 temas con teoría y prácticas separadas |
| **Lenguaje y herramientas** | C# (.NET) · Visual Studio Code o Visual Studio · MySQL/MariaDB en el tema 11 |
| **Material original** | [Diapositivas y proyectos](https://lorenalresusta.github.io/Programacion/original/) |

> [!NOTE]
> Este módulo es la base de **Acceso a datos** (2.º DAM). Los apuntes de [Bases de datos](https://lorenalresusta.github.io/BBDD/) y de [Lenguajes de marcas](https://lorenalresusta.github.io/LM/) se cursan en paralelo. El [portal de FP](https://lorenalresusta.github.io/FP/) reúne todas las asignaturas.

## Unidades didácticas

<div class="sad-cards">
  <div class="sad-card"><span class="sad-card-ra">Tema 1</span><h3>UD01 · Toma de contacto con C#</h3><p>Conceptos básicos, compiladores y entornos, salida por consola, operaciones aritméticas, variables int, identificadores, comentarios y ReadLine.</p><div class="sad-card-links"><a href="ud01-toma-de-contacto/ud01-teoria/">Teoría</a> · <a href="ud01-toma-de-contacto/ud01-practicas/">Prácticas</a> · <a href="ud01-toma-de-contacto/ud01-juego/">Juego</a></div></div>
  <div class="sad-card"><span class="sad-card-ra">Tema 2</span><h3>UD02 · Estructuras de control</h3><p>Condiciones (if, else, switch, operador ternario), bucles (while, do...while, for, foreach), excepciones y depuración.</p><div class="sad-card-links"><a href="ud02-estructuras-de-control/ud02-teoria/">Teoría</a> · <a href="ud02-estructuras-de-control/ud02-practicas/">Prácticas</a> · <a href="ud02-estructuras-de-control/ud02-juego/">Juego</a></div></div>
  <div class="sad-card"><span class="sad-card-ra">Tema 3</span><h3>UD03 · Tipos de datos básicos</h3><p>Enteros, reales, formato, cambios de base, Math, caracteres, secuencias de escape, cadenas, booleanos, constantes, enumeraciones y tipo implícito (var).</p><div class="sad-card-links"><a href="ud03-tipos-de-datos/ud03-teoria/">Teoría</a> · <a href="ud03-tipos-de-datos/ud03-practicas/">Prácticas</a> · <a href="ud03-tipos-de-datos/ud03-juego/">Juego</a></div></div>
  <div class="sad-card"><span class="sad-card-ra">Tema 4</span><h3>UD04 · Arrays, estructuras y cadenas de texto</h3><p>Arrays unidimensionales y bidimensionales, registros (struct), manipulación de cadenas, StringBuilder, foreach y ordenación.</p><div class="sad-card-links"><a href="ud04-arrays-y-cadenas/ud04-teoria/">Teoría</a> · <a href="ud04-arrays-y-cadenas/ud04-practicas/">Prácticas</a> · <a href="ud04-arrays-y-cadenas/ud04-juego/">Juego</a></div></div>
  <div class="sad-card"><span class="sad-card-ra">Tema 5</span><h3>UD05 · Introducción a las funciones</h3><p>Diseño modular, parámetros, retorno, ámbito de variables, ref/out, TryParse, recursividad, argumentos de Main y lambdas.</p><div class="sad-card-links"><a href="ud05-funciones/ud05-teoria/">Teoría</a> · <a href="ud05-funciones/ud05-practicas/">Prácticas</a> · <a href="ud05-funciones/ud05-juego/">Juego</a></div></div>
  <div class="sad-card"><span class="sad-card-ra">Tema 6</span><h3>UD06 · Programación orientada a objetos</h3><p>Clases, herencia, polimorfismo, propiedades, asociación, clases abstractas e interfaces.</p><div class="sad-card-links"><a href="ud06-poo/ud06-teoria/">Teoría</a> · <a href="ud06-poo/ud06-practicas/">Prácticas</a> · <a href="ud06-poo/ud06-juego/">Juego</a></div></div>
  <div class="sad-card"><span class="sad-card-ra">Tema 7</span><h3>UD07 · Gestión dinámica de memoria y programación funcional</h3><p>Pilas, colas, listas, diccionarios, conjuntos y colecciones genéricas en C#.</p><div class="sad-card-links"><a href="ud07-memoria-y-funcional/ud07-teoria/">Teoría</a> · <a href="ud07-memoria-y-funcional/ud07-practicas/">Prácticas</a> · <a href="ud07-memoria-y-funcional/ud07-complemento/">Complemento</a> · <a href="ud07-memoria-y-funcional/ud07-juego/">Juego</a></div></div>
  <div class="sad-card"><span class="sad-card-ra">Tema 8</span><h3>UD08 · Manejo de ficheros</h3><p>Ficheros de texto y control de errores en C#.</p><div class="sad-card-links"><a href="ud08-ficheros/ud08-teoria/">Teoría</a> · <a href="ud08-ficheros/ud08-practicas/">Prácticas</a> · <a href="ud08-ficheros/ud08-juego/">Juego</a></div></div>
  <div class="sad-card"><span class="sad-card-ra">Tema 9</span><h3>UD09 · Bibliotecas adicionales y Windows Forms</h3><p>Fechas y temporización, consola avanzada, números aleatorios, directorios, procesos, entorno, expresiones regulares y red.</p><div class="sad-card-links"><a href="ud09-bibliotecas-y-winforms/ud09-teoria/">Teoría</a> · <a href="ud09-bibliotecas-y-winforms/ud09-practicas/">Prácticas</a> · <a href="ud09-bibliotecas-y-winforms/ud09-complemento/">Complemento</a> · <a href="ud09-bibliotecas-y-winforms/ud09-juego/">Juego</a></div></div>
  <div class="sad-card"><span class="sad-card-ra">Tema 10</span><h3>UD10 · Serialización y persistencia de objetos</h3><p>Persistencia de objetos en texto plano, XML y JSON.</p><div class="sad-card-links"><a href="ud10-serializacion/ud10-teoria/">Teoría</a> · <a href="ud10-serializacion/ud10-practicas/">Prácticas</a> · <a href="ud10-serializacion/ud10-juego/">Juego</a></div></div>
  <div class="sad-card"><span class="sad-card-ra">Tema 11</span><h3>UD11 · Acceso a bases de datos (MySQL y MariaDB)</h3><p>Acceso a Bases de Datos (MySQL).</p><div class="sad-card-links"><a href="ud11-bases-de-datos/ud11-teoria/">Teoría</a> · <a href="ud11-bases-de-datos/ud11-juego/">Juego</a></div></div>
  <div class="sad-card"><span class="sad-card-ra">Tema 12</span><h3>UD12 · Consumir una API REST</h3><p>Peticiones HTTP a un servicio REST desde C#. Lectura de respuestas en JSON y conversión a objetos. Tres proyectos de ejemplo, uno de ellos de consola y otro con la API de Star Wars.</p><div class="sad-card-links"><a href="ud12-api-rest/ud12-teoria/">Teoría</a></div></div>
  <div class="sad-card"><span class="sad-card-ra">Tema 13</span><h3>UD13 · Aplicaciones web MVC con ASP.NET Core</h3><p>El patrón modelo, vista y controlador en ASP.NET Core. Acceso a la base de datos con Entity Framework Core. Acceso a la base de datos con ODBC.</p><div class="sad-card-links"><a href="ud13-web-mvc/ud13-teoria/">Teoría</a></div></div>
</div>

## Tu progreso

Cada unidad tiene un **juego** con tres retos. Complétalos para ganar su medalla y subir de nivel. Las marcas se guardan solo en este navegador.

{{< progreso >}}

## Cómo usar estos apuntes

- Cada unidad tiene una página de **Teoría** y otra de **Prácticas**. Al final de cada apartado de teoría hay un enlace a sus ejercicios y, al principio de cada práctica, un enlace al apartado donde se explica lo que necesitas.
- Las palabras con subrayado punteado tienen una **burbuja** con su definición; el [glosario](/guia/glosario/) las reúne todas.
- Las **animaciones** explican paso a paso los conceptos más difíciles: variables, bucles, arrays, herencia y la pila.
- El **juego** de cada unidad sirve para comprobar lo que has aprendido: quiz, parejas y caza de errores, con explicación de cada fallo.
- La [guía del módulo](/guia/) explica el entorno, la evaluación y cómo trabajar las prácticas.
