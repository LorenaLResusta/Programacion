---
title: "Entorno de trabajo"
weight: 1
bookToc: true
---

# Entorno de trabajo

Los ejemplos del módulo están escritos en **C#** y se ejecutan sobre **.NET**. Para seguirlos necesitas:

| Herramienta | Para qué |
|---|---|
| **SDK de .NET** | Compilar y ejecutar los programas (`dotnet new console`, `dotnet run`) |
| **Visual Studio Code** (con la extensión C# Dev Kit) o **Visual Studio** | Escribir el código, depurar y ver los errores subrayados |
| **MySQL o MariaDB** | Solo en el tema 11 (acceso a bases de datos); se puede lanzar con Docker |

## Tu primer programa

```bash
dotnet new console -o Hola
cd Hola
dotnet run
```

La {{< g "compilador" "compilación" >}} y la ejecución se explican en el [tema 1](/ud01-toma-de-contacto/ud01-teoria/).

> [!TIP]
> Guarda cada ejercicio en su propia carpeta y usa un repositorio de Git para no perder nada: lo verás con más detalle en el módulo de Entornos de desarrollo.
