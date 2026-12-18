+++
title = "Apuntes"
weight = 1
+++

## 1.1. Conceptos básicos sobre programación {#sec-1-1}

### 1.1.1. Programa y lenguaje {#sec-1-1-1}

Un **programa** es un conjunto de órdenes para un ordenador. Estas órdenes se le deben dar en un cierto **lenguaje** que el ordenador sea capaz de comprender.

El problema es que los lenguajes que realmente entienden los ordenadores resultan difíciles para nosotros, porque son muy distintos de los que empleamos habitualmente para hablar. Escribir programas en el lenguaje que utiliza internamente el ordenador (llamado «lenguaje máquina» o «código máquina») es un trabajo duro, tanto a la hora de crear el programa como, especialmente, al corregir algún fallo o mejorarlo.

Por ejemplo, un programa que simplemente guardara un valor `2` en la posición de memoria `1` de un ordenador sencillo, con una arquitectura propia de los años 80 basada en el procesador Z80 de 8 bits, sería así en código máquina:

``` sample-output
0011 1110 0000 0010 0011 1010 0001 0000
```

Prácticamente ilegible. Por eso, en la práctica se emplean lenguajes más parecidos al lenguaje humano, llamados **lenguajes de alto nivel**. Normalmente son muy parecidos al idioma inglés, aunque siguen unas reglas mucho más estrictas.

> **Ejercicios propuestos:**
>
> - (1.1.1.1) Hay fragmentos del anterior programa en código máquina que sí se podrían llegar a entender si los analizas con atención. Con la ayuda de alguna calculadora que sea capaz de convertir números en el sistema binario a números en el sistema decimal (la propia calculadora de Windows puede ser suficiente), mira cuál de los bloques de 4 cifras anteriores equivale al número `2` (el valor que se deseaba guardar) y cuál equivale al número `1` (la posición de memoria en la que se deseaba guardar ese valor).

### 1.1.2. Lenguajes de alto nivel y de bajo nivel {#sec-1-1-2}

Vamos a ver en primer lugar algún ejemplo de **lenguaje de alto nivel**, para después comparar con lenguajes de bajo nivel, que son los más cercanos al ordenador.

Uno de los lenguajes de alto nivel más sencillos es **BASIC**. En este lenguaje, escribir el texto `Hola` en pantalla sería tan sencillo como usar la orden:

**BASIC**

```csharp
PRINT "Hola"
```

Otros lenguajes, como **Pascal**, nos obligan a ser algo más estrictos y detallar ciertas cosas como el nombre del programa o dónde empieza y termina éste, pero a cambio hacen más fácil descubrir errores:

**Pascal**

```csharp
program Saludo;

begin
    write('Hola');
end.
```

El equivalente en lenguaje **C** resulta algo más difícil de leer, porque los programas en C suelen necesitar incluir bibliotecas externas y devolver códigos de error al sistema operativo (incluso cuando todo ha ido bien):

**C**

```csharp
#include <stdio.h>

int main()
{
    printf("Hola");
    return 0;
}
```

En **C#** hay que dar todavía más pasos para conseguir lo mismo porque, como veremos, cada programa será lo que llamaremos «una clase»:

**C#**

```csharp
class Saludo
{
    static void Main()
    {
        System.Console.WriteLine("Hola");
    }
}
```

Como se puede observar, a medida que los lenguajes evolucionan, los programas sencillos tienden a volverse más complicados, aunque a cambio los nuevos lenguajes son capaces de ayudar al programador en más tareas y de mayor complejidad. Por ejemplo, cuando se creó BASIC en 1964 sus diseñadores no se plantearon que un programa pudiera necesitar conectar a Internet, igual que no se consideraba relevante la facilidad para crear interfaces gráficas de usuario cuando se diseñó C en 1972.

Afortunadamente, no todos los lenguajes siguen esta tendencia hacia una mayor complejidad, y algunos se han diseñado de forma que las tareas simples sean (de nuevo) sencillas de programar. Por ejemplo, para escribir algo en pantalla usando **Python** haríamos:

**Python**

```csharp
print("Hola")
```

Y lo mismo ocurre en versiones recientes de C#, que permitirían simplificar nuestro programa (mediante instrucciones de nivel superior) hasta llegar a:

**C# moderno (instrucciones de nivel superior)**

```csharp
Console.WriteLine("Hola");
```

Por el contrario, los lenguajes de **bajo nivel** son más cercanos al ordenador que a los lenguajes humanos. Eso hace que sean más difíciles de aprender y que los fallos sean más difíciles de descubrir y corregir, a cambio de poder optimizar al máximo la velocidad e incluso alcanzar un nivel de control del ordenador que a veces no se logra con otros lenguajes. Por ejemplo, escribir `Hola` en **lenguaje ensamblador** de un ordenador equipado con MS-DOS y un procesador Intel x86 sería algo como:

**Ensamblador x86 (MS-DOS)**

```csharp
dosseg
.model small
.stack 100h

.data
saludo db 'Hola',0dh,0ah,'$'

.code
main proc
    mov  ax,@data
    mov  ds,ax

    mov  ah,9
    mov  dx,offset saludo
    int  21h

    mov  ax,4C00h
    int  21h
main endp
end main
```

Resulta bastante más difícil de seguir, y aun así todavía no es lo que el ordenador entiende directamente, aunque existe una equivalencia casi directa. Lo que el ordenador realmente comprende son secuencias de ceros y unos. Por ejemplo, las órdenes `mov ds, ax` y `mov ah, 9` se convertirían en:

``` sample-output
1000 0011 1101 1000 1011 0100 0000 1001
```

> **Nota:** los colores de los ejemplos anteriores (resaltado de sintaxis) son una ayuda que proporcionan los entornos de programación para que nos resulte más fácil leer el código y detectar errores. Los colores concretos dependen del entorno de desarrollo utilizado y suelen ser personalizables por el usuario.

> **Ejercicios propuestos:**
>
> - (1.1.2.1) Analiza el programa que está escrito en lenguaje C#. ¿Qué cambio esperas que se deba realizar para escribir `"Hasta luego"` en vez de `"Hola"`?

### 1.1.3. Ensambladores, compiladores e intérpretes {#sec-1-1-3}

Las órdenes que nosotros hemos escrito (lo que se conoce como **programa fuente**) deben convertirse a lo que el ordenador comprende (obteniendo un **programa ejecutable**).

Si elegimos un lenguaje de bajo nivel, como el ensamblador (en inglés *Assembly*, abreviado *Asm*), la traducción es sencilla, y de realizarla se encargan herramientas llamadas **ensambladores** (*Assembler*).

Cuando el lenguaje empleado es de alto nivel, la traducción es más compleja y a veces implica varios pasos: generar un «código objeto» que todavía no es utilizable, recopilar varios fuentes distintos e incluir funcionalidades adicionales procedentes de otras bibliotecas. Las herramientas encargadas de todo este proceso son los **{{< g "compilador" "compiladores" >}}** (junto con el enlazador).

![Diagrama del proceso de compilación y enlazado: Código fuente pasa por el Compilador a Código objeto, y junto con Bibliotecas adicionales pasa por el Enlazador para generar el Programa ejecutable](01_toma_de_contacto_img/01_compilacion_enlazado.png)

*Proceso habitual de traducción mediante compilador y enlazador.*

El programa ejecutable obtenido con un compilador o un ensamblador puede funcionar **en otro ordenador similar** al utilizado para crearlo, sin necesidad de que ese otro equipo tenga instalado el compilador o el ensamblador.

Por ejemplo, en Windows con el programa de saludo en Pascal, tendríamos un fichero fuente llamado `SALUDO.PAS`. Inicialmente no serviría de nada en un ordenador sin compilador de Pascal; pero tras compilarlo obtendríamos `SALUDO.EXE`, capaz de ejecutarse en cualquier otro equipo con el mismo sistema operativo (Windows), aunque no funcionaría directamente en un sistema distinto (como Linux o macOS).

Un **intérprete** es otro tipo de traductor parecido a un compilador, con la diferencia de que no crea ningún programa ejecutable capaz de funcionar por sí solo: para distribuir nuestro programa debemos entregar el fuente y que el destinatario disponga del intérprete. Cuando ejecutamos el programa, el intérprete traduce cada orden del lenguaje de alto nivel a código máquina justo en el momento en que hay que procesarla.

En principio un intérprete es más sencillo que un compilador, por lo que eran muy frecuentes en los años 70 y 80, cuando la capacidad de proceso y la memoria eran muy limitadas. Hoy siguen siendo muy habituales en entornos donde conviene responder cuanto antes sin compilar todo el programa previamente (por ejemplo, en desarrollo web y scripting con JavaScript, PHP o Python).

Actualmente existe una alternativa intermedia entre compilador e intérprete: lenguajes que no se compilan a un ejecutable ligado a un ordenador concreto, sino a un ejecutable «genérico» capaz de funcionar en distintos sistemas siempre que exista una **máquina virtual** capaz de entenderlo. Es la idea que aplica Java (ficheros fuente `.java` compilados a `.class` ejecutados sobre la máquina virtual Java). A cambio, esa capa intermedia suele hacer que el programa sea algo más lento que su equivalente compilado de forma nativa.

Esta misma idea se sigue en **C#**, que se apoya en el entorno de ejecución de la plataforma **.NET** (multiplataforma y de código abierto en sus versiones modernas para Windows, Linux y macOS). Además, en la primera evaluación también podremos compilar programas sencillos de consola mediante el compilador clásico incluido en **.NET Framework** (Windows) o el **proyecto Mono** (Linux) integrados con el editor Geany.

> **Ejercicios propuestos:**
>
> - (1.1.3.1) Localiza en Internet el intérprete de BASIC llamado Bywater Basic para tu sistema operativo y prueba el primer programa de ejemplo del apartado anterior (también puedes usar un ordenador clásico o un BASIC moderno como Basic256). *(Nota: ejercicio opcional; puedes omitirlo si no encuentras ningún intérprete de BASIC.)*
> - (1.1.3.2) Localiza en Internet el compilador de Pascal llamado Free Pascal, instálalo y prueba el segundo programa de ejemplo. *(Nota: ejercicio opcional; puedes omitirlo si no deseas instalar software que no volverás a utilizar.)*
> - (1.1.3.3) Localiza un compilador de C para tu sistema operativo (en Linux o Unix suele estar ya instalado) y prueba el tercer programa de ejemplo. *(Nota: ejercicio opcional.)*
> - (1.1.3.4) Descarga un intérprete de Python (ya viene preinstalado en Linux) o busca en Internet `"try Python web"` para probarlo desde el navegador, y prueba el quinto programa de ejemplo. *(Nota: ejercicio opcional.)*

### 1.1.4. Pseudocódigo y algoritmo {#sec-1-1-4}

A pesar de que los lenguajes de alto nivel se acercan al lenguaje natural (inglés), es habitual no usar inicialmente ningún lenguaje de programación concreto al plantear los pasos de un problema, sino emplear un lenguaje ficticio menos estricto, muchas veces en español. Este lenguaje recibe el nombre de **{{< g "algoritmo" "pseudocódigo" >}}**.

La secuencia de pasos para resolver un problema es lo que se conoce como **algoritmo**. De forma más estricta, un algoritmo debe estar formado por un número finito de pasos y poderse resolver en un tiempo finito. Por tanto, un **programa** de ordenador es un algoritmo expresado usando un lenguaje de programación.

Por ejemplo, un algoritmo que controlase los pagos con tarjeta de crédito en una tienda, escrito en pseudocódigo, podría ser:

**Algoritmo en pseudocódigo**

```csharp
Leer chip / contactless de la tarjeta
Conectar con central de cobros
Si hay conexión y la tarjeta es correcta:
    Pedir código PIN
    Si el PIN es correcto
        Comprobar saldo_existente
        Si saldo_existente >= importe_compra
            Aceptar la venta
            Descontar importe del saldo
        En caso contrario
            Avisar de saldo insuficiente
        Fin Si
    En caso contrario
        Avisar de PIN incorrecto
    Fin Si
En caso contrario
    Avisar de fallo de conexión
Fin Si
```

Como se aprecia en el ejemplo, el pseudocódigo es menos detallado que un lenguaje real y busca concretar las ideas antes que la sintaxis exacta: ese «Conectar con central de cobros» correspondería a muchas instrucciones individuales en cualquier lenguaje de programación.

> **Ejercicios propuestos:**
>
> - (1.1.4.1) ¿Qué esperas que escriba en pantalla el siguiente pseudocódigo? Localiza en Internet el intérprete de pseudocódigo llamado **PSeInt** y prueba a escribirlo y lanzarlo. *(Nota: ejercicio opcional.)*
>
>   ``` sample-output
>   Proceso EjemploDeSuma
>       Escribir 2+3
>   FinProceso
>   ```

## 1.2. ¿Qué es C#? ¿Qué entorno usaremos? {#sec-1-2}

**C#** es un lenguaje de programación moderno, evolucionado a partir de C y C++, y con una sintaxis muy similar a la de Java. Los programas creados con C# no suelen ser tan rápidos como los creados con C, pero a cambio la productividad del programador es mucho mayor y es más difícil cometer errores.

Fue creado por Microsoft cerca del año 2000 para realizar programas sobre su plataforma **.NET**, y posteriormente fue estandarizado por ECMA y por ISO. Hoy .NET es una plataforma moderna, gratuita y multiplataforma (Windows, Linux y macOS), y en Linux también disponemos de la implementación clásica **Mono** para compilar ficheros sueltos rápidamente.

Durante la **1ª Evaluación** (Temas 1 al 5) utilizaremos **Geany** junto con el compilador de línea de órdenes. Al ser un editor ligero sin autocompletado agresivo ni estructura compleja de proyectos, te ayudará a afianzar la sintaxis real de C# desde cero. A partir de la **2ª Evaluación** pasaremos a emplear **Visual Studio Community** (gratuito para educación y desarrolladores individuales) con **.NET 8 LTS** (o superior), que ofrece {{< g "depuracion" "depuración" >}} avanzada y herramientas profesionales para proyectos con múltiples clases y formularios.

Los **pasos** que seguiremos para crear un programa en C# serán:

1.  Escribir el programa en lenguaje C# (**fichero fuente**), con cualquier editor de textos.
2.  Compilarlo con nuestro compilador, lo que creará un **fichero ejecutable**.
3.  Lanzar el fichero ejecutable.

La mayoría de los entornos actuales permiten realizar los tres pasos desde una única aplicación, donde escribimos, compilamos y depuramos el código en caso de error.

> **Ejercicios propuestos:**
>
> - (1.2.1) Investiga en qué año se crearon los lenguajes C, C++, Java y C#.

## 1.3. Escribir un texto en C# {#sec-1-3}

Vamos con un primer ejemplo de programa en C#, posiblemente el más sencillo de los que «hacen algo útil»: escribir un texto en pantalla. Vamos a analizarlo ahora con más detalle:

**Ejemplo_01_03a.cs**

```csharp
class Ejemplo_01_03a
{
    static void Main()
    {
        System.Console.WriteLine("Hola");
    }
}
```

Esto escribe `Hola` en la pantalla. Vamos a comentar cada elemento desde dentro hacia fuera, dejando algunos detalles más avanzados para temas posteriores:

- `WriteLine("Hola");`: `"Hola"` es el texto que queremos escribir, y `WriteLine` es la orden encargada de escribir (*Write*) una línea (*Line*) de texto en pantalla.
- `Console.WriteLine("Hola");`: `WriteLine` va precedido de `Console.` porque es una orden de manejo de la «consola» (la ventana en modo texto del sistema operativo).
- `System.Console.WriteLine("Hola");`: las órdenes relacionadas con la consola pertenecen a la categoría de órdenes del sistema (`System`).
- Las llaves `{` y `}` delimitan un bloque de programa. En nuestro caso delimitan el cuerpo de `Main` y el de la clase.
- `static void Main()`: `Main` indica cuál es el «cuerpo del programa», la parte principal por la que comienza la ejecución. Todos los programas deben tener un bloque `Main`. Más adelante veremos qué significan exactamente `static`, `void` y los paréntesis vacíos.
- `class Ejemplo_01_03a`: por ahora pensaremos que `Ejemplo_01_03a` es el nombre de nuestro programa y que la palabra `class` es obligatoria.

> **Nota sobre `public`:** en ocasiones verás programas con la palabra `public` delante de `class` y/o de `static void Main`. En programas sencillos no es necesaria (e incluso Microsoft recomienda omitirla en `Main`), aunque también resulta aceptable:

**Ejemplo_01_03a2.cs**

```csharp
public class Ejemplo_01_03a2
{
    public static void Main()
    {
        System.Console.WriteLine("Hola");
    }
}
```

Al principio gran parte de este esqueleto es casi un «acto de fe»; poco a poco iremos detallando el porqué de `static`, `void` y `class`. De momento nos limitaremos a reutilizar esta estructura y rellenar el cuerpo de `Main`.

> **Ejercicio propuesto:**
>
> - (1.3.1) Crea un programa en C# que te salude por tu nombre (por ejemplo, `"Hola, Nacho"`).

Sólo un par de detalles sintácticos importantes antes de seguir adelante:

- Cada orden de C# debe terminar con un **punto y coma (`;`)**.
- C# es un lenguaje de **formato libre**: puede haber varias órdenes en una misma línea o separadas por saltos de línea y espacios, porque lo que marca los límites son los puntos y coma y las llaves. Así, el programa anterior también compilaría así (aunque es poco legible y no es aconsejable):

**Ejemplo_01_03b.cs (formato libre, poco legible)**

```csharp
class Ejemplo_01_03b {
static
void Main() { System.Console.WriteLine("Hola"); } }
```

Existen dos estilos muy extendidos para colocar la llave de apertura: el **«estilo C»** (la llave de apertura en una línea sola, alineada justo encima de su llave de cierre, que será el más usado en este curso por su legibilidad) y el **«estilo Java»** (la llave al final de la cabecera del bloque, útil para ahorrar espacio en fuentes largos):

**Ejemplo_01_03c.cs (estilo Java)**

```csharp
class Ejemplo_01_03c {
    static void Main() {
        System.Console.WriteLine("Hola");
    }
}
```

Finalmente, hay que recordar que C# **distingue entre mayúsculas y minúsculas**: `WriteLine` es una orden válida, pero `writeLine`, `WRITELINE` o `Writeline` provocarán un error de compilación.

## 1.4. Cómo probar este programa {#sec-1-4}

Para probar nuestros programas necesitaremos un editor de texto y un compilador de C#, o bien un entorno de desarrollo integrado (IDE). En la **1ª Evaluación** trabajaremos con **Geany** (tanto en Linux/LliureX como en Windows) y más adelante pasaremos a **Visual Studio**. Despliega la guía correspondiente a tu sistema operativo:

### 

Para quien empieza a programar, Linux (como **LliureX** o **Linux Mint**) resulta muy cómodo porque muchos compiladores y editores se instalan en pocos clics. Si trabajas habitualmente en otro sistema operativo, también puedes probarlo en una máquina virtual con **VirtualBox**.

![Escritorio de Linux Mint Cinnamon](01_toma_de_contacto_img/03_linux_mint_escritorio.png)

*Escritorio de Linux Mint.*

En primer lugar, abriremos el instalador de software del sistema, como el **Gestor de paquetes Synaptic** (o directamente desde el terminal con `sudo apt install mono-mcs geany`):

![Menú de aplicaciones de Linux Mint mostrando Gestor de paquetes Synaptic en Administración](01_toma_de_contacto_img/04_linux_mint_synaptic_menu.png)

*Acceso al Gestor de paquetes Synaptic desde el menú de Linux Mint.*

Tras introducir la contraseña de usuario, en la casilla *Filtro rápido* de Synaptic podemos escribir `mcs` para localizar el paquete `mono-mcs` (*Mono C# Compiler*):

![Ventana de Synaptic filtrando por mcs y seleccionando el paquete mono-mcs](01_toma_de_contacto_img/05_synaptic_buscar_mcs.png)

*Búsqueda del compilador `mono-mcs` en Synaptic.*

Al hacer doble clic se marcarán también las dependencias necesarias y podremos pulsar el botón **Aplicar**:

![Botón Aplicar en la barra superior de Synaptic](01_toma_de_contacto_img/06_synaptic_aplicar.png)

*Confirmación de la instalación con el botón Aplicar.*

Una vez descargados e instalados los paquetes, Synaptic confirmará que los cambios se han aplicado correctamente:

![Diálogo Cambios aplicados correctamente en Synaptic](01_toma_de_contacto_img/07_synaptic_cambios_aplicados.png)

*Finalización de la instalación del compilador Mono.*

Para escribir los ficheros fuente podemos utilizar un editor de textos sencillo como **gedit** y compilar desde el terminal, o directamente trabajar con **Geany** (recomendado en clase). Con un editor básico:

![Menú Accesorios de Linux Mint seleccionando Editor de textos](01_toma_de_contacto_img/08_linux_mint_gedit_menu.png)

*Apertura del editor de textos gedit.*

Al teclear el programa inicialmente aparecerá en texto plano (negro sobre blanco):

![Código C# en gedit antes de guardar el archivo, sin coloreado de sintaxis](01_toma_de_contacto_img/09_gedit_sin_guardar.png)

*Programa tecleado en gedit antes de guardarlo.*

En cuanto lo guardemos con extensión `.cs` (por ejemplo `ejemplo01.cs`), el editor reconocerá el lenguaje C# y coloreará la sintaxis automáticamente:

![Código C# guardado como ejemplo01.cs en gedit con resaltado de sintaxis](01_toma_de_contacto_img/10_gedit_resaltado_csharp.png)

*El mismo fichero guardado como `ejemplo01.cs` con resaltado de sintaxis C#.*

Para compilar y lanzar el programa abriremos un **Terminal** desde el panel inferior:

![Icono del Terminal en la barra inferior de Linux Mint](01_toma_de_contacto_img/11_linux_mint_barra_terminal.png)

*Acceso directo al Terminal en la barra de tareas.*

En el terminal ejecutaremos tres pasos:

- Entrar a la carpeta donde guardamos el fuente, por ejemplo `cd Documentos`.
- Compilar el fichero fuente con `mcs ejemplo01.cs` (en Linux se distinguen mayúsculas y minúsculas en los nombres de archivo).
- Si no hubo errores, ejecutar el fichero generado con `mono ejemplo01.exe`:

![Terminal de Linux ejecutando cd Documentos, mcs ejemplo01.cs y mono ejemplo01.exe mostrando Hola](01_toma_de_contacto_img/12_terminal_mcs_mono.png)

*Compilación con `mcs` y ejecución con `mono` desde el terminal.*

> **Ejercicio propuesto:**
>
> - (1.4.1.1) Si vas a utilizar Linux, instala el software de desarrollo y después crea y prueba un programa en C# que escriba en pantalla `"Bienvenido a Linux"`.

La forma más cómoda de trabajar durante la 1ª Evaluación es usar **Geany**, un editor ligero que permite compilar y ejecutar desde el propio entorno (instalable desde Synaptic o con `sudo apt install geany`):

![Editor Geany en Linux con el archivo saludo.cs abierto](01_toma_de_contacto_img/13_geany_linux_editor.png)

*Edición de `saludo.cs` en Geany.*

Geany incluye un botón **Compilar** que invoca al compilador por nosotros y subraya en rojo las líneas donde haya algún error:

![Geany en Linux señalando en rojo un error de escritura WriteLne en lugar de WriteLine](01_toma_de_contacto_img/14_geany_linux_error_compilacion.png)

*Detección de errores de compilación directamente en Geany.*

También dispone de un botón **Ejecutar** que lanza el programa en una ventana de terminal y espera a que pulsemos Intro antes de cerrarla:

![Ventana de terminal abierta por Geany mostrando Hola y Press return to continue](01_toma_de_contacto_img/15_geany_linux_ejecucion.png)

*Ejecución de un programa desde Geany en Linux.*

> **Ejercicio propuesto:**
>
> - (1.4.1.2) Si vas a utilizar Linux, instala también Geany y crea y prueba un programa en C# que escriba en pantalla `"Bienvenido a Linux y a Geany"`.

### 

Para trabajar en Windows durante la 1ª Evaluación (Temas 1 al 5) con el mismo entorno ligero que en clase, instalaremos **Geany** y utilizaremos el compilador de C# que viene incluido en Windows con .NET Framework.

Para localizarlo, abre el Explorador de archivos y entra en `C:\Windows\Microsoft.NET\Framework` (o `Framework64` en sistemas de 64 bits). Allí verás una subcarpeta por cada versión instalada (por ejemplo, `v2.0.50727` o `v4.0.30319`):

![Explorador de Windows en C:\Windows\Microsoft.NET\Framework mostrando subcarpetas de versiones](01_toma_de_contacto_img/29_windows_carpeta_framework.png)

*Carpetas de versiones de .NET Framework en Windows.*

Dentro de la carpeta de la versión más reciente (por ejemplo `v4.0.30319`) encontrarás un ejecutable llamado `csc` (`csc.exe`), que es el compilador de C#:

![Explorador de Windows dentro de v4.0.30319 con el archivo csc seleccionado](01_toma_de_contacto_img/30_windows_compilador_csc.png)

*Localización del compilador `csc.exe`.*

Haz clic en la barra de direcciones del Explorador y pulsa `Ctrl+C` para copiar la ruta completa de esa carpeta:

![Barra de direcciones del Explorador con la ruta C:\Windows\Microsoft.NET\Framework\v4.0.30319 seleccionada](01_toma_de_contacto_img/31_windows_copiar_ruta_csc.png)

*Copia de la ruta del compilador desde la barra de direcciones.*

Con el compilador localizado, configuraremos **Geany para Windows** en cuatro pasos:

1.  Descargar Geany desde [www.geany.org](https://www.geany.org) e instalarlo.
2.  Teclear un programa en C# y guardarlo con extensión `.cs` para activar el coloreado de sintaxis:

![Editor Geany en Windows con el programa saludo.cs abierto](01_toma_de_contacto_img/32_geany_windows_editor.png)

*Edición de `saludo.cs` en Geany para Windows.*

3.  Entrar en *Construir → Establecer comandos de construcción*. En la casilla **Compilar** pegaremos la ruta seguida de `\csc.exe "%f"` (`%f` representa el nombre del fichero fuente actual):

**Comando de compilación en Geany (Windows)**

```csharp
C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe "%f"
```

De igual modo, en la casilla **Ejecutar** debe figurar `"%e.exe"` (con comillas, para que funcione incluso si la carpeta contiene espacios):

![Ventana Establecer los comandos de construcción de Geany configurada para csc y %e.exe](01_toma_de_contacto_img/33_geany_windows_comandos_construccion.png)

*Configuración de los comandos de compilación y ejecución en Geany.*

4.  A partir de ese momento ya podremos usar los botones **Compilar** y **Ejecutar** para generar el ejecutable y probarlo con pausa automática al terminar:

![Consola cmd.exe lanzada desde Geany en Windows mostrando Hola](01_toma_de_contacto_img/34_geany_windows_ejecucion.png)

*Ejecución desde Geany en Windows.*

> **Ejercicio propuesto:**
>
> - (1.4.2.1) Si vas a utilizar Geany en Windows, descárgalo y configúralo. Después crea y prueba un programa en C# que escriba en pantalla `"Bienvenido a C#"`.

### 

A partir de la **2ª Evaluación** (y para proyectos con varias clases, depuración paso a paso o interfaces {{< g "windowsforms" "Windows Forms" >}}) utilizaremos **Visual Studio Community** (gratuito para educación y desarrolladores individuales, recomendado 8 GB de RAM o más):

[https://visualstudio.microsoft.com/es/vs/community/](https://visualstudio.microsoft.com/es/vs/community/)

Al ejecutar **Visual Studio Installer**, para este módulo basta con marcar la carga de trabajo **Desarrollo de escritorio de .NET**:

![Visual Studio Installer con la carga de trabajo Desarrollo de escritorio de .NET marcada](01_toma_de_contacto_img/16_vs_installer_escritorio_net.png)

*Selección de «Desarrollo de escritorio de .NET» en Visual Studio Installer.*

**Cuidado:** tras el mes inicial, Visual Studio Community sigue siendo gratuito, pero puede pedirte iniciar sesión con una cuenta Microsoft para mantener activa la licencia:

![Aviso de fin de periodo de prueba de 30 días en Visual Studio Community pidiendo iniciar sesión](01_toma_de_contacto_img/19_vs_licencia_prueba.png)

*Aviso de activación gratuita mediante cuenta online tras los primeros 30 días.*

Para crear un programa deberemos crear un proyecto (desde la pantalla inicial o mediante *Archivo → Nuevo → Proyecto*) y elegir la plantilla **Aplicación de consola** en C#:

![Diálogo Crear un proyecto en Visual Studio con Aplicación de consola seleccionada](01_toma_de_contacto_img/20_vs_crear_proyecto_consola.png)

*Selección de la plantilla «Aplicación de consola» en C#.*

Conviene cambiar el nombre predeterminado `ConsoleApp1` por otro descriptivo (por ejemplo, `Saludo`) y fijarse bien en la casilla **Ubicación** para saber en qué carpeta se guarda el proyecto:

![Diálogo Configure su nuevo proyecto en Visual Studio](01_toma_de_contacto_img/21_vs2022_configurar_proyecto.png)

*Configuración del nombre y la carpeta del proyecto en Visual Studio.*

En el siguiente paso se elige la plataforma de destino (*Framework*): selecciona la versión vigente de soporte prolongado —por ejemplo **.NET 8.0 (LTS)** o superior— y marca la casilla **«No usar instrucciones de nivel superior»** para generar el esqueleto completo con clase y `Main`:

![Diálogo Información adicional en Visual Studio para elegir el framework de destino](01_toma_de_contacto_img/22_vs2022_framework_net5.png)

*Elección del framework de destino al crear el proyecto (usa .NET 8 LTS o superior y desactiva las instrucciones de nivel superior).*

Si dejas sin marcar esa casilla, el programa aparece reducido a una sola línea (instrucciones de nivel superior), lo que oculta la estructura de clase y `Main` que conviene conocer desde el principio:

![Plantilla simplificada con instrucciones de nivel superior con solo Console.WriteLine](01_toma_de_contacto_img/23_vs2022_net6_simplificado.png)

*Plantilla simplificada con instrucciones de nivel superior.*

Con la estructura clásica aparecerá un esqueleto inicial con `using` y `namespace` que en ejercicios cortos podemos simplificar:

![Esqueleto inicial de Program.cs en Visual Studio con using y namespace](01_toma_de_contacto_img/24_vs_esqueleto_net5.png)

*Esqueleto inicial generado por Visual Studio.*

Tras limpiarlo (y ajustar la sangría hacia la izquierda con `Mayús+Tab` si hiciera falta), nuestro programa finalizado quedará así:

![Program.cs simplificado con public class Saludo y System.Console.WriteLine](01_toma_de_contacto_img/25_vs_codigo_limpio.png)

*Código limpio listo para compilar y ejecutar.*

Para lanzar el programa se puede usar el botón **Iniciar** (`F5`) o bien **`Ctrl+F5`** (*Depurar → Iniciar sin depurar*), que hace una pausa automática al finalizar para que puedas leer el resultado:

![Botón Iniciar destacado en la barra de herramientas de Visual Studio](01_toma_de_contacto_img/26_vs_boton_iniciar.png)

*Botón Iniciar (depuración con F5) en la barra de herramientas.*

![Menú Depurar de Visual Studio con la opción Iniciar sin depurar (Ctrl+F5)](01_toma_de_contacto_img/27_vs_menu_iniciar_sin_depurar.png)

*Opción «Iniciar sin depurar» (`Ctrl+F5`) en el menú Depurar.*

![Ventana de consola de Windows mostrando Hola y Presione una tecla para continuar](01_toma_de_contacto_img/28_vs_consola_resultado.png)

*Resultado de ejecutar el programa con `Ctrl+F5`.*

Otra alternativa (poco elegante y que conviene evitar salvo si un entorno antiguo no pausa con `Ctrl+F5`) consiste en añadir un `ReadLine()` al final para esperar a que el usuario pulse Intro:

**SaludoPausa.cs**

```csharp
class SaludoPausa
{
    static void Main()
    {
        System.Console.WriteLine("Hola");
        System.Console.ReadLine();
    }
}
```

En cualquier caso, esa línea `ReadLine()` artificial no debe formar parte de un programa definitivo y **deberías borrarla** antes de entregar cualquier ejercicio.

Visual Studio es muy cómodo para proyectos grandes (autocompletado, depuración avanzada), pero presenta dos **inconvenientes** al empezar:

- Requiere bastantes recursos de disco, memoria RAM y procesador.
- Obliga a crear un proyecto independiente para cada ejercicio, lo que puede generar decenas de carpetas mientras practicas los primeros temas.

> **Ejercicio propuesto:**
>
> - (1.4.3.1) Si vas a emplear Visual Studio, instálalo y después crea y prueba un programa en C# que escriba en pantalla `"Bienvenido a Visual Studio"` (recuerda pulsar `Ctrl+F5` para que haga una pausa al final sin necesidad de emplear `ReadLine`).

## 1.5. Mostrar números enteros en pantalla {#sec-1-5}

Cuando queremos escribir un texto «tal cual», lo encerramos entre comillas. Pero en muchos casos no querremos mostrar textos prefijados, sino resultados que el ordenador deba calcular.

El ejemplo más sencillo es una operación matemática: basta con **no usar comillas** dentro de `WriteLine`, de modo que C# evalúe el contenido antes de escribirlo. Por ejemplo, para sumar `3` y `4`:

**Ejemplo_01_05a.cs**

```csharp
class Ejemplo_01_05a
{
    static void Main()
    {
        System.Console.WriteLine(3+4);
    }
}
```

> **Recomendación:** no «copies y pegues» aunque dos ejercicios se parezcan. Volver a teclear cada nuevo ejercicio te ayudará a memorizar las estructuras básicas del lenguaje ahora que estás empezando.

> **Ejercicios propuestos:**
>
> - (1.5.1) Crea un programa que diga el resultado de sumar `118` y `56`.
> - (1.5.2) Crea un programa que diga el resultado de sumar `12345` y `67890`.

## 1.6. Operaciones aritméticas básicas {#sec-1-6}

### 1.6.1. Operadores {#sec-1-6-1}

Los operadores aritméticos más importantes en C# son los siguientes:

| Operador | Operación                       |
|----------|---------------------------------|
| `+`      | Suma                            |
| `-`      | Resta, negación                 |
| `*`      | Multiplicación                  |
| `/`      | División                        |
| `%`      | Resto de la división («módulo») |

Así podemos calcular el resto de la división entre dos números:

**Ejemplo_01_06_01a.cs**

```csharp
class Ejemplo_01_06_01a
{
    static void Main()
    {
        System.Console.WriteLine("El resto de dividir 19 entre 5 es");
        System.Console.WriteLine(19 % 5);
    }
}
```

> **Nota:** lo habitual es que un programa conste de varias órdenes, que se ejecutan secuencialmente de arriba abajo, una tras otra.

Por ahora nos centraremos en los números enteros. Ten en cuenta que la división de dos números enteros produce otro número entero sin decimales: por ejemplo, `15 / 2` da como resultado `7`. Si necesitaras una división con decimales, al menos uno de los dos operandos debería llevar parte decimal, como en `15.0 / 2` o `15 / 2.0`.

> **Ejercicios propuestos:**
>
> - (1.6.1.1) Haz un programa que calcule el producto de los números `12` y `13`.
> - (1.6.1.2) Un programa que calcule la diferencia (resta) entre `321` y `213`.
> - (1.6.1.3) Un programa que calcule el resultado de dividir `301` entre `3`.
> - (1.6.1.4) Un programa que calcule el resto de la división de `301` entre `3`.

### 1.6.2. Orden de prioridad de los operadores {#sec-1-6-2}

La precedencia coincide con la prioridad habitual en matemáticas:

1.  En primer lugar, las operaciones entre **paréntesis**.
2.  Luego la **negación** (signo negativo unario).
3.  Después las **multiplicaciones**, **divisiones** y el **resto** de la división.
4.  Finalmente, las **sumas** y las **restas**.
5.  En caso de igual prioridad, se evalúan de **izquierda a derecha**.

Así, el siguiente ejemplo produce `23` (primero calcula `4*5` y después suma `3`) en vez de `35`:

**Ejemplo_01_06_02a.cs**

```csharp
class Ejemplo_01_06_02a
{
    static void Main()
    {
        System.Console.WriteLine("Ejemplo de precedencia de operadores");
        System.Console.WriteLine("3+4*5=");
        System.Console.WriteLine(3+4*5);
    }
}
```

> **Ejercicios propuestos — calcula a mano y comprueba desde c#:**
>
> - (1.6.2.1) Calcula el resultado de `-2 + 3 * 5`.
> - (1.6.2.2) Calcula el resultado de `(20+5) % 6`.
> - (1.6.2.3) Calcula el resultado de `15 + -5*6 / 10`.
> - (1.6.2.4) Calcula el resultado de `2 + 10 / 5 * 2 - 7 % 1`.

### 1.6.3. Introducción a los problemas de desbordamiento {#sec-1-6-3}

El espacio disponible para almacenar números es limitado. Si el resultado de una operación es «demasiado grande» para el tipo de dato empleado, obtendremos un error o un resultado incorrecto. Por eso en los primeros ejemplos usaremos valores moderados; más adelante veremos los límites exactos y cómo evitar el {{< g "desbordamiento" "desbordamiento" >}}. Como anticipo, el siguiente programa ni siquiera compila porque el compilador detecta que el producto excede el rango permitido:

**Ejemplo_01_06_03a.cs (error de desbordamiento)**

```csharp
class Ejemplo_01_06_03a
{
    static void Main()
    {
        System.Console.WriteLine(10000000*10000000);
    }
}
```

## 1.7. Introducción a las variables: int {#sec-1-7}

En programas reales rara vez trabajamos únicamente con números prefijados: los datos suelen depender de lo que teclee el usuario o de cálculos anteriores. Por eso necesitamos reservar zonas de memoria con nombre donde guardar datos y resultados temporales. A esas zonas de memoria con nombre les llamamos **{{< g "variable" "variables" >}}**.

### 1.7.1. Definición de variables: números enteros {#sec-1-7-1}

Antes de utilizar una variable hay que **declararla**: indicar qué tipo de datos almacenará y cuál será su nombre. El primer tipo que usaremos es `int` (abreviatura de *integer*, número entero sin decimales):

**Declaración de una variable entera**

```csharp
int primerNumero;
```

Esta orden reserva espacio para un número entero al que nos referiremos como `primerNumero`.

> **Ejercicio propuesto:**
>
> - (1.7.1.1) Amplía el `Ejemplo_01_06_02a` para declarar tres variables llamadas `n1`, `n2` y `n3`.

### 1.7.2. Asignación de valores {#sec-1-7-2}

Podemos darle un valor a una variable durante el programa mediante el operador `=`:

**Asignación de valores**

```csharp
int primerNumero;
// ...
primerNumero = 234;
```

No se trata de una igualdad matemática, sino de una **asignación de valor**: el elemento de la izquierda recibe el valor indicado a la derecha. Por eso **no se puede escribir** `234 = primerNumero`, y en cambio sí podemos reasignar una variable tantas veces como necesitemos:

**Cambio de valor de una variable**

```csharp
primerNumero = 234;
primerNumero = 237;
```

También podemos dar un valor inicial a las variables (*inicializarlas*) en el mismo momento de declararlas, declarar varias del mismo tipo a la vez, o declararlas e inicializarlas juntas:

**Inicialización y declaraciones múltiples**

```csharp
int primerNumero = 234;

int primerNumero, segundoNumero;

int primerNumero = 234, segundoNumero = 567;
```

Después ya podemos operar con las variables igual que con los números:

**Operación con variables**

```csharp
suma = primerNumero + segundoNumero;
```

> **Ejercicios propuestos:**
>
> - (1.7.2.1) Amplía el ejercicio 1.7.1.1 para que las tres variables `n1`, `n2` y `n3` estén declaradas en la misma línea y tengan valores iniciales.
> - (1.7.2.2) Amplía el ejercicio 1.7.2.1 declarando también una variable `suma` y guardando en ella el resultado de sumar `n1`, `n2` y `n3`.

### 1.7.3. Mostrar el valor de una variable en pantalla {#sec-1-7-3}

Para mostrar el valor de una variable por consola basta pasarla a `WriteLine` sin comillas:

**Mostrar una variable**

```csharp
System.Console.WriteLine(suma);
```

Si además queremos mostrar **texto prefijado junto al valor de una o varias variables**, indicamos en el texto entre comillas los marcadores `{0}`, `{1}`, `{2}`... y, a continuación, enumeramos las variables separadas por comas:

**Texto combinado con marcadores de formato**

```csharp
System.Console.WriteLine("La suma es {0}.", suma);

System.Console.WriteLine("La suma de {0} y {1} es {2}",
    primerNumero, segundoNumero, suma);
```

Ya sabemos todo lo necesario para crear un programa completo que sume dos números usando variables:

**Ejemplo_01_07_03a.cs**

```csharp
class Ejemplo_01_07_03a
{
    static void Main()
    {
        int primerNumero;
        int segundoNumero;
        int suma;

        primerNumero = 234;
        segundoNumero = 567;
        suma = primerNumero + segundoNumero;

        System.Console.WriteLine("La suma de {0} y {1} es {2}",
            primerNumero, segundoNumero, suma);
    }
}
```

Repasemos paso a paso qué hace:

- `Main()` marca el inicio del cuerpo del programa, delimitado entre `{` y `}`.
- `int primerNumero;`, `int segundoNumero;` e `int suma;` reservan espacio en memoria para tres enteros.
- `primerNumero = 234;` y `segundoNumero = 567;` asignan los dos sumandos.
- `suma = primerNumero + segundoNumero;` calcula la suma y la guarda en la variable `suma`.
- `System.Console.WriteLine(...)` muestra en pantalla el texto y los valores de las tres variables.

La salida producida por este programa será:

``` sample-output
La suma de 234 y 567 es 801
```

> **Ejercicios propuestos:**
>
> - (1.7.3.1) Crea un programa que calcule el producto de los números `121` y `132`, usando variables.
> - (1.7.3.2) Crea un programa que calcule la suma de `285` y `1396`, usando variables.
> - (1.7.3.3) Crea un programa que calcule el resto de dividir `3784` entre `16`, usando variables.
> - (1.7.3.4) Amplía el ejercicio 1.7.2.1 para que se muestre el resultado de la operación `n1 + n2 * n3`.
> - (1.7.3.5) Amplía el ejercicio 1.7.2.2 para que se muestre la suma de los tres números.

{{< animacion titulo="Una variable es una caja con nombre" alto="230" >}}
nodos:
  - {id: cod, x: 320, y: 28, t: "int edad;", forma: etiqueta, w: 300, h: 28, c: 1}
  - {id: mem, x: 150, y: 120, t: "Memoria del programa", forma: texto, w: 220, h: 20}
  - {id: var, x: 150, y: 168, t: "edad", sub: "?", w: 150, h: 60, c: 1}
  - {id: calc, x: 320, y: 168, t: "18 + 1", forma: etiqueta, w: 110, h: 28, c: 5}
  - {id: pan, x: 510, y: 120, t: "Pantalla", forma: texto, w: 120, h: 20}
  - {id: sal, x: 510, y: 168, t: "", forma: etiqueta, w: 150, h: 36, c: 3}
flechas:
  - {id: f1, de: calc, a: var}
  - {id: f2, de: var, a: sal}
pasos:
  - texto: "`int edad;` **declara** la variable: el programa reserva un trozo de memoria, lo llama `edad` y dice que guardará enteros. Todavía no tiene ningún valor."
    mostrar: [cod, mem, var]
    resaltar: [var]
  - texto: "`edad = 18;` **asigna** un valor: se guarda el 18 dentro de la caja."
    cambiar: {cod: "edad = 18;", var: {sub: "18"}}
    resaltar: [var]
  - texto: "En `edad = edad + 1;` primero se **calcula** la parte derecha con el valor actual (18 + 1)…"
    cambiar: {cod: "edad = edad + 1;"}
    mostrar: [calc]
    resaltar: [calc]
  - texto: "…y el resultado **sustituye** al valor anterior. La caja solo guarda un valor: el 18 se ha perdido."
    mostrar: [f1]
    cambiar: {var: {sub: "19"}}
    viaje: [{de: calc, a: var, t: "19", c: 6}]
    resaltar: [var]
  - texto: "`Console.WriteLine(edad);` **lee** el valor de la caja (sin borrarlo) y lo muestra en pantalla."
    cambiar: {cod: "Console.WriteLine(edad);", sal: "19"}
    mostrar: [pan, sal, f2]
    ocultar: [calc, f1]
    viaje: [{de: var, a: sal, t: "19", c: 3}]
{{< /animacion >}}

## 1.8. Identificadores {#sec-1-8}

Los nombres de variables (llamados **{{< g "identificador" "identificadores" >}}**) pueden estar formados por letras, números o el símbolo de subrayado (`_`) y deben comenzar siempre por una letra o por un subrayado. No pueden contener espacios intermedios. Además, las vocales acentuadas y la letra `ñ` no son estándar en todos los lenguajes, por lo que debemos evitarlas en los identificadores.

Por eso, no son nombres de variable válidos (o recomendables):

``` sample-output
1numero     (empieza por número)
un numero   (contiene un espacio)
Año1        (tiene una eñe)
MásDatos    (tiene una vocal acentuada)
```

> **Nota:** aunque algunos {{< g "compilador" "compiladores" >}} modernos de C# (como Visual Studio) sí aceptan tildes o eñes en los nombres de variable, durante este curso no consideraremos válido un identificador como `año`, ya que no es portable a la mayoría de lenguajes y herramientas.

Tampoco podemos utilizar como identificadores las **palabras reservadas** de C# (por ejemplo, `int`, `class`, `static`, `void`...), porque tienen un significado fijo en el lenguaje.

Recuerda asimismo que en C# **mayúsculas y minúsculas se consideran diferentes**. Si declaramos `int primerNumero;` y luego escribimos:

**Error por diferencia entre mayúsculas y minúsculas**

```csharp
PrimerNumero = 234; // Error: variable no declarada
primernumero = 234; // Error: variable no declarada
```

el compilador protestará diciendo que no conoce esas variables, porque la declarada se llamaba exactamente `primerNumero`.

> **Ejercicios propuestos:**
>
> - (1.8.1) Crea un programa que calcule el producto de los números `87` y `94`, usando variables llamadas `numero1` y `numero2`.
> - (1.8.2) Intenta crear una nueva versión del programa anterior usando esta vez variables llamadas `1numero` y `2numero`, y comprueba qué ocurre al compilar.
> - (1.8.3) Intenta crear una nueva versión usando variables llamadas `numero 1` y `numero 2`.
> - (1.8.4) Crea una nueva versión usando esta vez variables llamadas `número1` y `número2` y observa cómo se comporta tu compilador.

## 1.9. Comentarios {#sec-1-9}

Podemos escribir **comentarios** que el compilador ignorará, pero que resultan muy útiles para documentar qué hace cada parte del programa y facilitar futuras ampliaciones o correcciones.

Existen dos formas de escribir comentarios en C#. La primera —**comentarios de bloque o al estilo de C**— va encerrada entre `/*` y `*/`:

**Comentario entre /\* y \*/**

```csharp
int suma; /* Guardaré el valor para usarlo más tarde */
```

Conviene encabezar cada fichero con un comentario que resuma su cometido y aclarar las partes menos evidentes. Un ejemplo ilustrativo sería:

**Ejemplo_01_09a.cs**

```csharp
/* ---- Ejemplo en C#: sumar dos números prefijados ---- */

class Ejemplo_01_09a
{
    static void Main()
    {
        int primerNumero = 234;
        int segundoNumero = 567;
        int suma; /* Guardaré el valor para usarlo más tarde */

        /* Primero calculo la suma */
        suma = primerNumero + segundoNumero;

        /* Y después muestro su valor */
        System.Console.WriteLine("La suma de {0} y {1} es {2}",
            primerNumero, segundoNumero, suma);
    }
}
```

Un comentario de bloque puede abarcar varias líneas:

**Comentario multilínea**

```csharp
/* Esto
   es un comentario que
   ocupa más de una línea
*/
```

La segunda forma son los **comentarios de una sola línea** (o «al estilo de C++»), que comienzan con doble barra `//` y terminan al final de la línea:

**Ejemplo_01_09b.cs**

```csharp
// ---- Ejemplo en C#: sumar dos números prefijados ----

class Ejemplo_01_09b
{
    static void Main()
    {
        int primerNumero = 234;
        int segundoNumero = 567;
        int suma; // Guardaré el valor para usarlo más tarde

        // Primero calculo la suma
        suma = primerNumero + segundoNumero;

        // Y después muestro su valor
        System.Console.WriteLine("La suma de {0} y {1} es {2}",
            primerNumero, segundoNumero, suma);
    }
}
```

A partir de ahora nuestros programas comenzarán con un comentario que resuma su objetivo y podrán incluir comentarios intermedios donde ayuden a la lectura.

> **Ejercicio propuesto:**
>
> - (1.9.1) Crea un programa que convierta una cantidad prefijada de metros (por ejemplo, `3000`) a millas. La equivalencia es `1 milla = 1609 metros`. Usa comentarios donde te parezca adecuado.

## 1.10. Datos por el usuario: ReadLine {#sec-1-10}

En el mundo real lo habitual es que los datos los introduzca el usuario, o que se lean desde un fichero, una base de datos o Internet. Para leer lo que teclee el usuario desde el teclado disponemos de `System.Console.ReadLine()` («leer línea»).

Para leer texto directamente haríamos `texto = System.Console.ReadLine();`, pero como de momento trabajamos con números enteros, debemos convertir el texto introducido a entero mediante `System.Convert.ToInt32(...)`:

**Lectura y conversión de un número entero**

```csharp
primerNumero = System.Convert.ToInt32( System.Console.ReadLine() );
```

Así queda el programa que suma dos números introducidos por el usuario:

**Ejemplo_01_10a.cs**

```csharp
// Ejemplo en C#: sumar dos números introducidos por el usuario
class Ejemplo_01_10a
{
    static void Main()
    {
        int primerNumero;
        int segundoNumero;
        int suma;

        System.Console.WriteLine("Introduce el primer número");
        primerNumero = System.Convert.ToInt32(
            System.Console.ReadLine());
        System.Console.WriteLine("Introduce el segundo número");
        segundoNumero = System.Convert.ToInt32(
            System.Console.ReadLine());
        suma = primerNumero + segundoNumero;

        System.Console.WriteLine("La suma de {0} y {1} es {2}",
            primerNumero, segundoNumero, suma);
    }
}
```

> **Ejercicios propuestos:**
>
> - (1.10.1) Crea un programa que calcule el producto de dos números introducidos por el usuario.
> - (1.10.2) Crea un programa que calcule la división de dos números introducidos por el usuario, así como el resto de esa división.
> - (1.10.3) Suma tres números tecleados por el usuario.
> - (1.10.4) Pide al usuario una cantidad de «millas náuticas» y muestra la equivalencia en metros, usando: `1 milla náutica = 1852 metros`.

## 1.11. using System {#sec-1-11}

No es necesario repetir el prefijo `System.` delante de cada orden del sistema (como `Console` o `Convert`) si añadimos al principio del fichero la directiva `using System;`:

**Ejemplo_01_11a.cs**

```csharp
// Ejemplo en C#: "using System" en vez de "System.Console"
using System;

class Ejemplo_01_11a
{
    static void Main()
    {
        int primerNumero;
        int segundoNumero;
        int suma;

        Console.WriteLine("Introduce el primer número");
        primerNumero = Convert.ToInt32(Console.ReadLine());
        Console.WriteLine("Introduce el segundo número");
        segundoNumero = Convert.ToInt32(Console.ReadLine());
        suma = primerNumero + segundoNumero;

        Console.WriteLine("La suma de {0} y {1} es {2}",
            primerNumero, segundoNumero, suma);
    }
}
```

Si además declaramos varias {{< g "variable" "variables" >}} del mismo tipo en una única línea, el programa queda aún más compacto:

**Ejemplo_01_11b.cs**

```csharp
// Ejemplo en C#: "using System" y declaraciones múltiples de variables
using System;

class Ejemplo_01_11b
{
    static void Main()
    {
        int primerNumero, segundoNumero, suma;

        Console.WriteLine("Introduce el primer número");
        primerNumero = Convert.ToInt32(Console.ReadLine());
        Console.WriteLine("Introduce el segundo número");
        segundoNumero = Convert.ToInt32(Console.ReadLine());
        suma = primerNumero + segundoNumero;

        Console.WriteLine("La suma de {0} y {1} es {2}",
            primerNumero, segundoNumero, suma);
    }
}
```

> **Ejercicios propuestos:**
>
> - (1.11.1) Crea una nueva versión del programa que calcula el producto de dos números introducidos por el usuario (1.10.1), empleando `using System`. El programa deberá contener un comentario al principio que recuerde cuál es su objetivo.
> - (1.11.2) Crea una nueva versión del programa que calcula la división de dos números introducidos por el usuario, así como el resto de esa división (1.10.2), empleando `using System`. Deberás incluir un comentario con tu nombre y la fecha en que has realizado el programa.

## 1.12. Escribir sin avanzar de línea {#sec-1-12}

En el apartado 1.7.3 vimos cómo usar `{0}` para combinar textos y variables en una misma línea. Existe otra alternativa, muy útil también cuando queremos mostrar un mensaje y pedir el dato justo a continuación en la misma línea: emplear `Console.Write` en lugar de `Console.WriteLine`:

**Ejemplo_01_12a.cs**

```csharp
// Ejemplo en C#: escribir sin avanzar de línea
using System;

class Ejemplo_01_12a
{
    static void Main()
    {
        int primerNumero, segundoNumero, suma;

        Console.Write("Introduce el primer número: ");
        primerNumero = Convert.ToInt32(Console.ReadLine());
        Console.Write("Introduce el segundo número: ");
        segundoNumero = Convert.ToInt32(Console.ReadLine());
        suma = primerNumero + segundoNumero;

        Console.WriteLine("La suma de {0} y {1} es {2}",
            primerNumero, segundoNumero, suma);
    }
}
```

Incluso el último `WriteLine` con varios datos podría dividirse en varias llamadas a `Write` terminadas con un `WriteLine` (aunque suele hacer el programa más largo y no necesariamente más legible):

**Ejemplo_01_12b.cs**

```csharp
// Ejemplo en C#: escribir sin avanzar de línea (2)
using System;

class Ejemplo_01_12b
{
    static void Main()
    {
        int primerNumero, segundoNumero, suma;

        Console.Write("Introduce el primer número: ");
        primerNumero = Convert.ToInt32(Console.ReadLine());
        Console.Write("Introduce el segundo número: ");
        segundoNumero = Convert.ToInt32(Console.ReadLine());
        suma = primerNumero + segundoNumero;

        Console.Write("La suma de ");
        Console.Write(primerNumero);
        Console.Write(" y ");
        Console.Write(segundoNumero);
        Console.Write(" es ");
        Console.WriteLine(suma);
    }
}
```

> **Ejercicios propuestos:**
>
> - (1.12.1) El usuario tecleará dos números (`a` y `b`), y el programa mostrará el resultado de la operación `(a+b)*(a-b)` y el resultado de la operación `a² - b²`. Ambos resultados se deben mostrar en la misma línea.
>
> - (1.12.2) Pide al usuario un número y muestra su tabla de multiplicar usando `{0}`, `{1}` y `{2}`. Por ejemplo, si el número es el `3`, debería escribirse algo como:
>
>   ``` sample-output
>   3 x 0 = 0
>   3 x 1 = 3
>   3 x 2 = 6
>   ...
>   3 x 10 = 30
>   ```
>
> - (1.12.3) Crea una variante del programa anterior que pida al usuario un número y muestre su tabla de multiplicar, pero esta vez sin utilizar `{0}`, `{1}` y `{2}`, sino `Write`.
>
> - (1.12.4) Crea un programa que convierta de grados Celsius (centígrados) a Kelvin y a Fahrenheit: pedirá al usuario la cantidad de grados centígrados y usará las siguientes fórmulas de conversión: `kelvin = celsius + 273` y `fahrenheit = celsius * 18 / 10 + 32`. Emplea `Write` en vez de `"{0}"` cuando debas mostrar varios datos en la misma línea.
