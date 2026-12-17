# Programación

Apuntes del módulo 0485 de 1.º de DAM y DAW, en C#.

**Web de la asignatura:** https://lorenalresusta.github.io/Programacion/

## Contenido

| Tema | Carpeta |
|------|---------|
| Tema 1. Toma de contacto con C# | `content/ud01` |
| Tema 2. Estructuras de control | `content/ud02` |
| Tema 3. Tipos de datos básicos | `content/ud03` |
| Tema 4. Arrays, estructuras y cadenas de texto | `content/ud04` |
| Tema 5. Introducción a las funciones | `content/ud05` |
| Tema 6. Programación orientada a objetos | `content/ud06` |
| Tema 7. Gestión dinámica de memoria y programación funcional | `content/ud07` |
| Tema 8. Manejo de ficheros | `content/ud08` |
| Tema 9. Bibliotecas adicionales y Windows Forms | `content/ud09` |
| Tema 10. Serialización y persistencia de objetos | `content/ud10` |
| Tema 11. Acceso a bases de datos (MySQL y MariaDB) | `content/ud11` |
| Tema 12. Consumir una API REST | `content/ud12` |
| Tema 13. Aplicaciones web MVC con ASP.NET Core | `content/ud13` |

## Original

La web original completa (apuntes en HTML, diapositivas, PDF y proyectos de código, sin binarios) está en `static/original/` y se publica en <https://lorenalresusta.github.io/Programacion/original/>. Los apuntes de `content/` se generaron a partir de ella con `tools/construir.py` (que usa `tools/convertir_fxblascob.py`, con pandoc y bs4).

## Bibliografía

- Cabanes, N., Iborra, N. y Blasco, J. *Programación en C#: temario completo (1.º DAM / DAW)*. I.E.S. San Vicente. <https://fxblascob.github.io/programacion/>

## Cómo editar

- La portada está en `content/_index.md`.
- Cada tema es una carpeta (`content/ud01`, `content/ud02`…) con su ficha en `_index.md` y los apuntes en `apuntes/index.md` (con sus imágenes al lado).
- El orden de los temas lo marca `weight` en la cabecera de cada archivo.
- Al subir cambios a `main`, GitHub Actions genera la web con [Hugo](https://gohugo.io/) y el tema [Relearn](https://mcshelby.github.io/hugo-theme-relearn/) y la publica en unos minutos.
