+++
title = "Apuntes"
weight = 1
+++

## 3.1. Tipo de datos entero {#sec-3-1}

Hasta ahora hemos trabajado con números enteros usando siempre el tipo `int`. Sin embargo, en los lenguajes derivados de C (como C#, C++ y Java) es importante conocer el **tamaño** en memoria y el **signo** (positivo o negativo) de los números que almacenamos.

Un dato de tipo `int` ocupa **4 bytes** y puede almacenar números de hasta unas nueve cifras, tanto positivos como negativos. Por ello, no siempre es la opción óptima: si guardamos la edad de una persona (siempre positiva y de como mucho 3 cifras), podemos usar un tipo que consuma menos memoria; y, en el caso contrario, si un banco necesita manejar cifras mayores de 9 dígitos, un `int` se queda corto (además de necesitar decimales para valores monetarios, como veremos en el apartado 3.2).

### 3.1.1. Tipos de datos para números enteros {#sec-3-1-1}

Los tipos de datos enteros disponibles en C#, junto con el espacio que ocupan en memoria y el rango de valores que admiten, son:

| Nombre   | Tamaño (bytes) | Rango de valores                                       |
|----------|----------------|--------------------------------------------------------|
| `sbyte`  | 1              | −128 a 127                                             |
| `byte`   | 1              | 0 a 255                                                |
| `short`  | 2              | −32.768 a 32.767                                       |
| `ushort` | 2              | 0 a 65.535                                             |
| `int`    | 4              | −2.147.483.648 a 2.147.483.647                         |
| `uint`   | 4              | 0 a 4.294.967.295                                      |
| `long`   | 8              | −9.223.372.036.854.775.808 a 9.223.372.036.854.775.807 |
| `ulong`  | 8              | 0 a 18.446.744.073.709.551.615                         |

> **Detalle sobre signo y prefijos:** la `u` que precede a algunos tipos indica *unsigned* (entero sin signo, solo valores positivos o cero, como `uint`); por el contrario, la `s` de `sbyte` indica *signed byte* (byte con signo). En los tipos con signo, el primer bit se reserva para el signo, por lo que el valor máximo positivo es la mitad que en su equivalente sin signo.

Según la tabla anterior, el tipo más razonable para guardar edades sería `byte` (valores entre 0 y 255, ocupando la cuarta parte que un `int`):

**Ejemplo_03_01_01a.cs**

```csharp
// Ejemplo_03_01_01a.cs
// Tipos de números enteros

using System;

class Ejemplo_03_01_01a
{
    static void Main()
    {
        byte edad = 74;
        ushort anyo = 2001;
        long resultado = 10000000000;
        Console.WriteLine("Los datos son {0}, {1} y {2}",
            edad, anyo, resultado);
    }
}
```

> **Ejercicio propuesto:**
>
> - (3.1.1.1) Calcula el producto de 1.000.000 por 1.000.000 usando una {{< g "variable" "variable" >}} llamada `producto` de tipo `long`. Prueba también a calcularlo usando una variable de tipo `int`.

### 3.1.2. Conversiones de cadena a entero {#sec-3-1-2}

Si queremos leer del usuario datos de estos otros tipos enteros, ya no nos servirá siempre `Convert.ToInt32` (entero con signo de 32 bits / 4 bytes). Cada tipo dispone de su propio método de conversión:

| Tamaño            | Con signo                   | Sin signo                     |
|-------------------|-----------------------------|-------------------------------|
| 1 byte (8 bits)   | `sbyte` → `Convert.ToSByte` | `byte` → `Convert.ToByte`     |
| 2 bytes (16 bits) | `short` → `Convert.ToInt16` | `ushort` → `Convert.ToUInt16` |
| 4 bytes (32 bits) | `int` → `Convert.ToInt32`   | `uint` → `Convert.ToUInt32`   |
| 8 bytes (64 bits) | `long` → `Convert.ToInt64`  | `ulong` → `Convert.ToUInt64`  |

**Ejemplo_03_01_02a.cs**

```csharp
// Ejemplo_03_01_02a.cs
// Conversiones para otros tipos de números enteros

using System;

class Ejemplo_03_01_02a
{
    static void Main()
    {
        string ejemplo1 = "74";
        string ejemplo2 = "2001";
        string ejemplo3 = "10000000000";

        byte edad = Convert.ToByte(ejemplo1);
        ushort anyo = Convert.ToUInt16(ejemplo2);
        long resultado = Convert.ToInt64(ejemplo3);
        Console.WriteLine("Los datos son {0}, {1} y {2}",
            edad, anyo, resultado);
    }
}
```

> **Ejercicios propuestos:**
>
> - (3.1.2.1) Pregunta al usuario su edad, que se guardará en un `byte`. A continuación, le deberás decir que no aparenta tantos años (por ejemplo, `"No aparentas 20 años"`).
> - (3.1.2.2) Pide al usuario dos números de dos cifras (`byte`), calcula su multiplicación, que se deberá guardar en un `int`, y muestra el resultado en pantalla.
> - (3.1.2.3) Pide al usuario dos números enteros largos (`long`) y muestra su suma, su resta y su producto.

### 3.1.3. Incremento y decremento {#sec-3-1-3}

Una operación muy frecuente (especialmente en {{< g "bucle" "bucles" >}}) es incrementar o decrementar una variable en una unidad (`a = a + 1;`). En C# y demás lenguajes derivados de C existe una notación más compacta:

a++; es lo mismo que a = a + 1; a--; es lo mismo que a = a - 1;

**Ejemplo_03_01_03a.cs**

```csharp
// Ejemplo_03_01_03a.cs
// Incremento y decremento

using System;

class Ejemplo_03_01_03a
{
    static void Main()
    {
        int n = 10;
        Console.WriteLine("n vale {0}", n);
        n++;
        Console.WriteLine("Tras incrementar vale {0}", n);
        n--;
        n--;
        Console.WriteLine("Tras decrementar dos veces, vale {0}", n);
    }
}
```

En general, es preferible usar `x++` en lugar de `x = x + 1` porque resulta más claro y ayuda al compilador a generar código máquina más eficiente.

Cuando se combina con una asignación (por ejemplo `b = a++;` frente a `b = ++a;`), hay que distinguir entre **postincremento** y **preincremento**:

- **Postincremento (`b = a++;`):** primero asigna a `b` el valor actual de `a` y después incrementa `a`. Si `a` valía 2, acabamos con `b = 2` y `a = 3`.
- **Preincremento (`b = ++a;`):** primero incrementa `a` y luego asigna ese nuevo valor a `b`. Si `a` valía 2, acabamos con `a = 3` y `b = 3`.

De forma análoga distinguimos **postdecremento** (`a--`) y **predecremento** (`--a`):

**Ejemplo_03_01_03b.cs**

```csharp
// Ejemplo_03_01_03b.cs
// Preincremento y postincremento

using System;

class Ejemplo_03_01_03b
{
    static void Main()
    {
        int m = 10;
        int n = 10;

        int a = m++;
        Console.WriteLine("a vale {0}", a);
        Console.WriteLine("m vale {0}", m);

        int b = ++n;
        Console.WriteLine("b vale {0}", b);
        Console.WriteLine("n vale {0}", n);
    }
}
```

> **Ejercicios propuestos:**
>
> - (3.1.3.1) Crea un programa que use tres variables enteras `x`, `y`, `z`. Sus valores iniciales serán `15`, `-10`, `2147483647`. Se deberá incrementar el valor de estas variables. ¿Qué valores esperas que se obtengan? Contrástalo con el resultado obtenido por el programa.
> - (3.1.3.2) ¿Cuál sería el resultado de las siguientes operaciones? `a=5; b=++a; c=a++; b=b*5; a=a*2;` Calcúlalo a mano y luego crea un programa que lo resuelva para comprobar si habías hallado la solución correcta.

### 3.1.4. Operaciones abreviadas: += {#sec-3-1-4}

También disponemos de formas abreviadas para modificar una variable aplicando una operación aritmética sobre su propio valor:

a += b; es lo mismo que a = a + b; a -= b; es lo mismo que a = a - b; a \*= b; es lo mismo que a = a \* b; a /= b; es lo mismo que a = a / b; a %= b; es lo mismo que a = a % b;

**Ejemplo_03_01_04a.cs**

```csharp
// Ejemplo_03_01_04a.cs
// Operaciones abreviadas

using System;

class Ejemplo_03_01_04a
{
    static void Main()
    {
        int n = 10;
        Console.WriteLine("n vale {0}", n);
        n *= 2;
        Console.WriteLine("Tras duplicarlo, vale {0}", n);
        n /= 3;
        Console.WriteLine("Tras dividirlo entre tres, vale {0}", n);
    }
}
```

Al igual que con `++` y `--`, estas operaciones abreviadas permiten al compilador generar código máquina más eficiente.

> **Ejercicios propuestos:**
>
> - (3.1.4.1) Crea un programa que use tres variables `x`, `y`, `z` con valores iniciales `15`, `-10`, `214`. Deberás incrementar el valor de estas variables en 12 usando el formato abreviado. ¿Qué valores esperas que se obtengan? Contrástalo con el resultado obtenido por el programa.
> - (3.1.4.2) ¿Cuál sería el resultado de las siguientes operaciones? `a=5; b=a+2; b-=3; c=-3; c*=2; ++c; a*=b;` Crea un programa que te lo muestre.

### 3.1.5. Asignaciones múltiples {#sec-3-1-5}

En C# es posible encadenar varias asignaciones en una misma sentencia para dar un mismo valor a varias variables a la vez: `a = b = c = 1;`

**Ejemplo_03_01_05a.cs**

```csharp
// Ejemplo_03_01_05a.cs
// Asignaciones múltiples

using System;

class Ejemplo_03_01_05a
{
    static void Main()
    {
        int a = 5, b = 2, c = -3;
        Console.WriteLine("a={0}, b={1}, c={2}", a, b, c);
        a = b = c = 4;
        Console.WriteLine("Ahora a={0}, b={1}, c={2}", a, b, c);
        a++; b--; c *= 2;
        Console.WriteLine("Y finalmente a={0}, b={1}, c={2}", a, b, c);
    }
}
```

## 3.2. Tipo de datos real {#sec-3-2}

Cuando necesitamos almacenar números con cifras decimales no nos sirve `int`; debemos utilizar tipos de datos preparados para números **reales**. Al igual que ocurre con los enteros, C# ofrece varios tipos según la precisión que necesitemos.

### 3.2.1. Coma fija y coma flotante {#sec-3-2-1}

Existen dos formas habituales de representar {{< g "real" "números reales" >}} en un sistema informático:

- **Coma fija:** tanto el número máximo de cifras enteras como el de cifras decimales están fijados de antemano. Por ejemplo, con 3 cifras enteras y 4 decimales, `3,75` se guardaría como `003,7500` y `970,4361` cabría sin problemas, pero `5,678642` se truncaría a `5,6786` y `1020` no podría representarse. Apenas se emplea en sistemas modernos.
- **Coma flotante:** el número de cifras enteras y decimales es variable; lo que está acotado es la cantidad de **cifras significativas**. Por ejemplo, con 5 cifras significativas se pueden almacenar `13405000000` o `0,0000007349`, pero `12,0000034` se redondearía a un valor cercano.

En C#, los números en coma flotante básicos corresponden al tipo `float`:

**Ejemplo_03_02_01a.cs**

```csharp
// Ejemplo_03_02_01a.cs
// Números reales (1: float)

using System;

class Ejemplo_03_02_01a
{
    static void Main()
    {
        int i1 = 2, i2 = 3;
        float divisionI;

        Console.WriteLine("Vamos a dividir 2 entre 3 usando enteros");
        divisionI = i1 / i2;
        Console.WriteLine("El resultado es {0}", divisionI);

        float f1 = 2, f2 = 3;
        float divisionF;

        Console.WriteLine("Vamos a dividir 2 entre 3 usando reales");
        divisionF = f1 / f2;
        Console.WriteLine("El resultado es {0}", divisionF);
    }
}
```

Vamos a dividir 2 entre 3 usando enteros El resultado es 0 Vamos a dividir 2 entre 3 usando reales El resultado es 0,6666667

Si un literal real contiene decimales y queremos almacenarlo en una variable `float`, debemos añadirle el sufijo `f`:

**Sufijo f en literales float**

```csharp
float f1 = 2.5f, f2 = 3.06f;
```

> **Dos detalles muy importantes con números reales:**
>
> - **División entre enteros asignada a un `float`:** en `divisionI = i1 / i2;`, aunque `divisionI` sea `float`, la división se efectúa entre dos `int` y produce el entero `0` antes de guardarse. Para obtener decimales, al menos uno de los operandos debe ser real.
> - **Precisión limitada y comparaciones:** debido a los errores de redondeo, un cálculo cuyo resultado esperado es `1` puede valer `0.999999` o `1.000001`. Por eso es peligroso comparar con `if (x == 1)`; es preferible comprobar que el valor esté dentro de un margen de tolerancia, por ejemplo `if ((x > 0.9999) && (x < 1.0001))`.

> **Ejercicios propuestos:**
>
> - (3.2.1.1) Crea un programa que muestre el resultado de dividir 3 entre 4, primero usando números enteros y luego usando números de coma flotante.
> - (3.2.1.2) ¿Cuál sería el resultado de las siguientes operaciones usando números reales? `a=5; a/=2; a+=1; a*=3; --a;`

### 3.2.2. Simple y doble precisión {#sec-3-2-2}

Según las cifras significativas que necesitemos, C# ofrece `float` (**simple precisión**, hasta 7 cifras), `double` (**doble precisión**, 15-16 cifras) y `decimal` (alta precisión, 28-29 cifras, muy útil en cálculos financieros aunque menos común en otros lenguajes):

| Propiedad                       | `float`     | `double`     | `decimal`   |
|---------------------------------|-------------|--------------|-------------|
| Tamaño en bits                  | 32          | 64           | 128         |
| Valor más pequeño (en magnitud) | 1,5 · 10⁻⁴⁵ | 5,0 · 10⁻³²⁴ | 1,0 · 10⁻²⁸ |
| Valor más grande                | 3,4 · 10³⁸  | 1,7 · 10³⁰⁸  | 7,9 · 10²⁸  |
| Cifras significativas           | 7           | 15–16        | 28–29       |

Repitiendo la división con `double` obtenemos el doble de precisión, y además los literales decimales son `double` por defecto (no requieren sufijo). En cambio, para literales de tipo `float` se añade el sufijo `f` (`2.5f`) y para literales de tipo `decimal` el sufijo `m` (por ejemplo, `decimal precio = 19.99m;`):

**Ejemplo_03_02_02a.cs**

```csharp
// Ejemplo_03_02_02a.cs
// Números reales (2: double)

using System;

class Ejemplo_03_02_02a
{
    static void Main()
    {
        double n1 = 2, n2 = 3;
        double division;

        Console.WriteLine("Vamos a dividir 2 entre 3");
        division = n1 / n2;
        Console.WriteLine("El resultado es {0}", division);
    }
}
```

Vamos a dividir 2 entre 3 El resultado es 0,666666666666667

En el siguiente ejemplo comparamos la precisión de `float` y `double` al calcular la longitud de una circunferencia (`2 * PI * radio`):

**Ejemplo_03_02_02b.cs**

```csharp
// Ejemplo_03_02_02b.cs
// Números reales: valor inicial de un float y de un double

using System;

class Ejemplo_03_02_02b
{
    static void Main()
    {
        int radio;
        float piFloat = 3.141592653589793238f;  // Atención a la "f" del final
        double piDouble = 3.141592653589793238; // Sin "f"

        Console.WriteLine("Introduce el radio");
        radio = Convert.ToInt32(Console.ReadLine());
        Console.WriteLine("La longitud de la circunferencia (float) es");
        Console.WriteLine(2 * piFloat * radio);
        Console.WriteLine("La longitud de la circunferencia (double) es");
        Console.WriteLine(2 * piDouble * radio);
    }
}
```

Introduce el radio 5 La longitud de la circunferencia (float) es 31,41593 La longitud de la circunferencia (double) es 31,4159265358979

> **Ejercicios propuestos:**
>
> - (3.2.2.1) Crea un programa que muestre el resultado de dividir 13 entre 6 usando números enteros, luego usando números de coma flotante de simple precisión y luego con números de doble precisión.
> - (3.2.2.2) Calcula el área de un círculo dado su radio, que será un número entero (`área = pi * radio al cuadrado`). Usa datos de doble precisión.

### 3.2.3. Pedir números reales al usuario {#sec-3-2-3}

Para convertir el texto leído con `Console.ReadLine()` a un tipo real utilizamos `Convert.ToSingle` (para `float`), `Convert.ToDouble` (para `double`) o `Convert.ToDecimal` (para `decimal`):

**Ejemplo_03_02_03a.cs**

```csharp
// Ejemplo_03_02_03a.cs
// Números reales: pedir al usuario

using System;

class Ejemplo_03_02_03a
{
    static void Main()
    {
        float primerNumero;
        float segundoNumero;
        float suma;

        Console.WriteLine("Introduce el primer número");
        primerNumero = Convert.ToSingle(Console.ReadLine());
        Console.WriteLine("Introduce el segundo número");
        segundoNumero = Convert.ToSingle(Console.ReadLine());
        suma = primerNumero + segundoNumero;

        Console.WriteLine("La suma de {0} y {1} es {2}",
            primerNumero, segundoNumero, suma);
    }
}
```

> **Cuidado con el separador decimal:** en el código fuente C# los decimales se escriben siempre con **punto** (`123.456`). Sin embargo, al ejecutar el programa y pedir datos al usuario, `Convert` usa la configuración regional del sistema operativo: en un sistema en español, el separador decimal es la **coma** y el punto se interpreta como separador de millares (o se ignora):

Introduce el primer número 23,6 Introduce el segundo número 34.2 La suma de 23,6 y 342 es 365,6

> **Ejercicios propuestos:**
>
> - (3.2.3.1) Calcula el volumen de una esfera dado su radio, que será un número de doble precisión (`volumen = pi * radio al cubo * 4/3`).
>
> - (3.2.3.2) Crea un programa que pida al usuario una distancia (en metros) y el tiempo necesario para recorrerla (como tres números: horas, minutos, segundos), y muestre la velocidad en metros por segundo, en kilómetros por hora y en millas por hora (pista: 1 milla = 1.609 metros).
>
> - (3.2.3.3) Halla las soluciones de una ecuación de segundo grado del tipo `y = Ax² + Bx + C`. *(Pista: la raíz cuadrada de un número `x` se calcula con `Math.Sqrt(x)`.)*
>
> - (3.2.3.4) Si se ingresan `E` euros en el banco a un cierto interés `I` durante `N` años, el dinero obtenido viene dado por la fórmula del interés compuesto: `Resultado = e · (1 + i)`^(`n`). Aplícalo para calcular en cuánto se convierten 1.000 euros al cabo de 10 años al 3% de interés anual.
>
> - (3.2.3.5) Crea un programa que muestre los primeros 20 valores de la {{< g "funcion" "función" >}} `y = x² − 1`.
>
> - (3.2.3.6) Crea un programa que «dibuje» la gráfica de `y = (x − 5)²` para valores de `x` entre 1 y 10. Deberá hacerlo dibujando varios espacios en pantalla y luego un asterisco, dependiendo la cantidad de espacios del valor obtenido para `y` (gráfica «girada» con `y` creciendo hacia la derecha):
>
>   ``` sample-output
>                   *
>            *
>       *
>    *
>   *
>    *
>       *
>            *
>                   *
>                            *
>   ```
>
> - (3.2.3.7) Escribe un programa que calcule una aproximación de PI mediante la expresión: `pi/4 = 1/1 − 1/3 + 1/5 − 1/7 + 1/9 − 1/11 + 1/13 ...` El usuario deberá indicar la cantidad de términos a utilizar y el programa mostrará todos los resultados hasta esa cantidad de términos. Haz todas las operaciones con `double`.

### 3.2.4. Conversión de tipos (typecast) {#sec-3-2-4}

Cuando queremos convertir un valor numérico de un tipo a otro (por ejemplo, quedarnos con la parte entera de un número real), tenemos dos alternativas:

- Usar `Convert`, como en `x = Convert.ToInt32(y);` — **redondea** al entero más próximo (por ejemplo, `Convert.ToInt32(3.9)` devuelve `4`).
- Hacer un **forzado de tipos (typecast)**, más rápido pero válido únicamente entre tipos compatibles (por ejemplo, entre distintos tipos numéricos). Se indica anteponiendo entre paréntesis el tipo destino: `x = (int) y;` — al convertir de real a entero **trunca** la parte decimal sin redondear (`(int) 3.9` devuelve `3`).

**Ejemplo_03_02_04a.cs**

```csharp
// Ejemplo_03_02_04a.cs
// Números reales: typecast

using System;

class Ejemplo_03_02_04a
{
    static void Main()
    {
        double radio;
        float pi = (float) 3.141592654;
        double longitud;
        float longitudSimplePrec;
        int longitudEntera;

        Console.WriteLine("Introduce el radio");
        radio = Convert.ToDouble(Console.ReadLine());

        longitud = 2 * pi * radio;
        Console.WriteLine("La longitud de la circunferencia es");
        Console.WriteLine(longitud);

        longitudSimplePrec = (float) longitud;
        Console.WriteLine("Y con simple precisión");
        Console.WriteLine(longitudSimplePrec);

        longitudEntera = (int) longitud;
        Console.WriteLine("Y como número entero");
        Console.WriteLine(longitudEntera);
    }
}
```

Introduce el radio 2,3456789 La longitud de la circunferencia es 14,7383356099727 Y con simple precisión 14,73834 Y como número entero 14

> **Ejercicios propuestos:**
>
> - (3.2.4.1) Crea un programa que calcule la raíz cuadrada del número que introduzca el usuario. La raíz se deberá calcular como `double`, pero el resultado se mostrará como `float`. *(Recuerda: `Math.Sqrt(x)`.)*
> - (3.2.4.2) Crea una nueva versión del programa que calcula una aproximación de PI mediante la expresión `pi/4 = 1/1 − 1/3 + 1/5 − 1/7 + 1/9 − 1/11 + 1/13 (...)` con tantos términos como indique el usuario. Haz todas las operaciones con `double`, pero muestra el resultado como `float`.

### 3.2.5. Formatear números {#sec-3-2-5}

A menudo queremos controlar cuántos decimales se muestran en pantalla (por ejemplo, dos decimales para importes monetarios o un decimal para notas). Podemos hacerlo convirtiendo el número a cadena con `.ToString(...)` e indicando una cadena de formato, como `suma.ToString("0.00")`:

- `0`: posición obligatoria de dígito; muestra un `0` si no hay cifra en esa posición.
- `#`: posición opcional de dígito; no muestra nada si no hay cifra significativa en esa posición.
- `.`: indica dónde irá el separador decimal (que se mostrará como coma o punto según el sistema).
- `N2`, `N5`, etc.: formato numérico abreviado con separador de millares y *n* decimales (`1234.5` con `N2` → `1.234,50`).
- `F2`, `F5`, etc.: formato de punto fijo con *n* decimales **sin** separador de millares (`1234.5` con `F2` → `1234,50`).

**Ejemplo_03_02_05a.cs**

```csharp
// Ejemplo_03_02_05a.cs
// Formato de números reales

using System;

class Ejemplo_03_02_05a
{
    static void Main()
    {
        double numero = 12.34;

        Console.WriteLine(numero.ToString("N1"));
        Console.WriteLine(numero.ToString("N3"));
        Console.WriteLine(numero.ToString("0.0"));
        Console.WriteLine(numero.ToString("0.000"));
        Console.WriteLine(numero.ToString("#.#"));
        Console.WriteLine(numero.ToString("#.###"));
    }
}
```

12,3 12,340 12,3 12,340 12,3 12,34

- Si indicamos menos decimales de los que tiene el número, **se redondea**.
- Si indicamos más decimales de los que tiene el número, se rellena con ceros usando `Nx` o `0.000`, pero no se añade nada con `#.###`.
- Si indicamos menos cifras antes de la coma decimal de las que tiene el número, igualmente se muestran todas sus cifras enteras.

> **Ejercicios propuestos:**
>
> - (3.2.5.1) El usuario podrá teclear dos números de hasta 12 cifras significativas. El programa deberá mostrar el resultado de dividir el primer número entre el segundo utilizando tres cifras decimales.
> - (3.2.5.2) Crea un programa que use tres variables reales `x`, `y`, `z` de simple precisión. Pide sus valores al usuario y muestra el valor de `x² + y − z` con exactamente dos cifras decimales.
> - (3.2.5.3) Calcula el perímetro, área y diagonal de un rectángulo a partir de su ancho y alto (perímetro = suma de los cuatro lados; área = base × altura; diagonal = hipotenusa usando el teorema de Pitágoras). Muestra todos ellos con una cifra decimal.
> - (3.2.5.4) Calcula la superficie y el volumen de una esfera a partir de su radio (`superficie = 4 * pi * radio²`; `volumen = 4/3 * pi * radio³`). Usa datos `double` y muestra los resultados con 5 cifras decimales. *(Cuidado: escribe `4.0 / 3` para evitar la división entera.)*

### 3.2.6. Cambios de base {#sec-3-2-6}

En informática son muy habituales la **base 2** (binario) y la **base 16** (hexadecimal), además de la base 8 (octal). Podemos convertir un número decimal a otra base usando `Convert.ToString(numero, base)`:

**Ejemplo_03_02_06a.cs**

```csharp
// Ejemplo_03_02_06a.cs
// De decimal a hexadecimal y binario

using System;

class Ejemplo_03_02_06a
{
    static void Main()
    {
        int numero = 247;

        Console.WriteLine(Convert.ToString(numero, 16));
        Console.WriteLine(Convert.ToString(numero, 2));
    }
}
```

f7 11110111

Para hexadecimal también existe la forma abreviada `numero.ToString("x")` (en minúsculas) o `numero.ToString("X")` (en mayúsculas). No hay una abreviatura equivalente para binario.

> **Ejercicios propuestos:**
>
> - (3.2.6.1) Crea un programa que pida números (en base 10) al usuario y muestre su equivalente en sistema binario y en hexadecimal. Debe repetirse hasta que el usuario introduzca el número 0.
> - (3.2.6.2) Crea un programa que pida al usuario la cantidad de rojo (por ejemplo, 255), verde (por ejemplo, 160) y azul (por ejemplo, 0) de un color, y muestre ese color RGB en notación hexadecimal (por ejemplo, `FFA000`).
> - (3.2.6.3) Crea un programa para mostrar los números del 0 al 255 en hexadecimal, en 16 filas de 16 columnas cada una (la primera fila contendrá del 0 al 15 decimal, la segunda del 16 al 31, y así sucesivamente).

Para convertir en sentido contrario (de hexadecimal, octal o binario a decimal) usamos `Convert.ToInt32(cadena, base)`. Además, un literal hexadecimal puede escribirse en el código precedido de `0x` (como `0x23` = 16×2 + 3 = 35). A diferencia de C y C++, un número que empiece por `0` (sin `x`) en C# **no es octal**, sino decimal:

**Ejemplo_03_02_06b.cs**

```csharp
// Ejemplo_03_02_06b.cs
// De hexadecimal y binario a decimal

using System;

class Ejemplo_03_02_06b
{
    static void Main()
    {
        int n1 = 0x13;
        int n2 = Convert.ToInt32("1a", 16);

        int n3 = 013; // No es octal, al contrario que en C y C++
        int n4 = Convert.ToInt32("14", 8);

        int n5 = Convert.ToInt32("11001001", 2);

        Console.WriteLine("{0} {1} {2} {3} {4}",
            n1, n2, n3, n4, n5);
    }
}
```

19 26 13 12 201

A partir de **C# 7** también es posible escribir literales binarios con el prefijo `0b` y utilizar el guion bajo (`_`) como separador visual de dígitos (por ejemplo, para millares o grupos de 4 bits). *(Nota 1ª Evaluación: requiere C# 7+ / Visual Studio; no compila con el compilador clásico `csc.exe` de Geany en Windows.)*

**Literales binarios y separadores de dígitos (C# 7+)**

```csharp
int n6 = 0b10011101;
int cincoMillones = 5_000_000;
int combinado = 0b1001_1101;
```

> **Ejercicio propuesto:**
>
> - (3.2.6.4) Crea un programa que pida números binarios al usuario y muestre su equivalente en sistema hexadecimal y en decimal. Debe repetirse hasta que el usuario introduzca la palabra `"fin"`.

### 3.2.7. Funciones matemáticas {#sec-3-2-7}

C# proporciona numerosas funciones matemáticas predefinidas dentro de la clase `Math` (precedidas siempre por `Math.`). Casi todas trabajan con datos de tipo `double`:

| Función            | Descripción                                        | Función                 | Descripción                              |
|--------------------|----------------------------------------------------|-------------------------|------------------------------------------|
| `Math.Abs(x)`      | Valor absoluto                                     | `Math.Log(x)`           | Logaritmo natural (base *e*)             |
| `Math.Acos(x)`     | Arco coseno                                        | `Math.Log10(x)`         | Logaritmo en base 10                     |
| `Math.Asin(x)`     | Arco seno                                          | `Math.Pow(x, y)`        | Potencia: *x* elevado a *y*              |
| `Math.Atan(x)`     | Arco tangente                                      | `Math.Round(x, cifras)` | Redondea un número                       |
| `Math.Atan2(y, x)` | Arco tangente de *y/x* (segura si *x* o *y* son 0) | `Math.Sin(x)`           | Seno                                     |
| `Math.Ceiling(x)`  | Entero superior más cercano a *x*                  | `Math.Sinh(x)`          | Seno hiperbólico                         |
| `Math.Cos(x)`      | Coseno                                             | `Math.Sqrt(x)`          | Raíz cuadrada                            |
| `Math.Cosh(x)`     | Coseno hiperbólico                                 | `Math.Tan(x)`           | Tangente                                 |
| `Math.Exp(x)`      | Exponencial (*e^(x)*)                              | `Math.Tanh(x)`          | Tangente hiperbólica                     |
| `Math.Floor(x)`    | Mayor entero menor o igual que *x*                 | `Math.E` / `Math.PI`    | Constantes *e* (2,71828…) y π (3,14159…) |

Entre las más habituales en cualquier programa destacan `Math.Sqrt(4)` (raíz cuadrada), `Math.Pow(2, 3)` (2 elevado al cubo) y `Math.Abs(x)` (valor absoluto). En las funciones trigonométricas, el ángulo debe indicarse en **radianes** (equivalencia: `180 grados = PI radianes`):

**Ejemplo_03_02_07a.cs**

```csharp
// Ejemplo_03_02_07a.cs
// Ejemplo de funciones trigonométricas

using System;

class Ejemplo_03_02_07a
{
    static void Main()
    {
        double anguloGrados = 45;
        double anguloRadianes = anguloGrados * Math.PI / 180.0;

        Console.WriteLine("El coseno de 45 grados es: {0}",
            Math.Cos(anguloRadianes));
    }
}
```

> **Ejercicios propuestos:**
>
> - (3.2.7.1) Crea un programa que halle y muestre la raíz cuadrada del número que introduzca el usuario. Se repetirá hasta que introduzca 0.
> - (3.2.7.2) Diseña un programa que calcule cualquier raíz (de cualquier orden) de un número. El usuario indicará el número (por ejemplo, 2) y el índice de la raíz (por ejemplo, 3 para la raíz cúbica). *(Pista: hallar la raíz cúbica de 2 es lo mismo que elevar 2 a 1/3.)*
> - (3.2.7.3) Crea un programa que calcule la distancia entre dos puntos `(x1, y1)` y `(x2, y2)` usando la expresión `d = raíz[ (x1 − x2)² + (y1 − y2)² ]`.
> - (3.2.7.4) Crea un programa que pida al usuario un ángulo (en grados) y muestre su seno, coseno y tangente. Recuerda que las funciones trigonométricas esperan el ángulo en radianes (180 grados = PI radianes).

## 3.3. Tipo de datos carácter {#sec-3-3}

### 3.3.1. Leer y mostrar caracteres {#sec-3-3-1}

En C# disponemos del tipo `char` para almacenar un único carácter. Los valores literales se indican entre **comillas simples** (`letra = 'a';`), y para leer un carácter desde teclado convertimos la línea introducida mediante `Convert.ToChar(Console.ReadLine())`:

**Ejemplo_03_03_01a.cs**

```csharp
// Ejemplo_03_03_01a.cs
// Tipo de datos "char"

using System;

class Ejemplo_03_03_01a
{
    static void Main()
    {
        char letra;

        letra = 'a';
        Console.WriteLine("La letra es {0}", letra);

        Console.WriteLine("Introduce una nueva letra");
        letra = Convert.ToChar(Console.ReadLine());
        Console.WriteLine("Ahora la letra es {0}", letra);
    }
}
```

> **Ejercicios propuestos:**
>
> - (3.3.1.1) Crea un programa que pida una letra al usuario y diga si se trata de una vocal.
>
> - (3.3.1.2) Crea un programa que muestre letras alternas (una sí y una no) entre la que teclee el usuario y la `'z'`. Por ejemplo, si el usuario introduce una `'a'`, se escribirá `"aceg..."`.
>
> - (3.3.1.3) Crea un programa que pida al usuario el ancho (por ejemplo, 4), el alto (por ejemplo, 3) y una letra (por ejemplo, `X`), y escriba un rectángulo formado por esa cantidad de letras:
>
>   ``` sample-output
>   XXXX
>   XXXX
>   XXXX
>   ```

### 3.3.2. Secuencias de escape: \n y otras {#sec-3-3-2}

Para incluir caracteres especiales dentro de una cadena o carácter (como comillas dobles, comillas simples, la propia barra invertida o un salto de línea) se emplean **secuencias de escape**, precedidas por una barra invertida (`\`). *(Para saltos de línea suele ser preferible usar `WriteLine` en vez de `\n` para evitar diferencias entre sistemas operativos.)*

| Secuencia | Significado                                      |
|-----------|--------------------------------------------------|
| `\a`      | Emite un pitido (alerta)                         |
| `\b`      | Retroceso (permite borrar el último carácter)    |
| `\f`      | Avance de página (expulsa una hoja en impresora) |
| `\n`      | Avanza de línea (salta a la línea siguiente)     |
| `\r`      | Retorno de carro (va al principio de la línea)   |
| `\t`      | Salto de tabulación horizontal                   |
| `\v`      | Salto de tabulación vertical                     |
| `\'`      | Muestra una comilla simple                       |
| `\"`      | Muestra una comilla doble                        |
| `\\`      | Muestra una barra invertida                      |
| `\0`      | Carácter nulo (NULL)                             |

**Ejemplo_03_03_02a.cs**

```csharp
// Ejemplo_03_03_02a.cs
// Secuencias de escape

using System;

class Ejemplo_03_03_02a
{
    static void Main()
    {
        Console.WriteLine("Esta es una frase");
        Console.WriteLine();
        Console.WriteLine();
        Console.WriteLine("y esta es otra, separada dos lineas");

        Console.WriteLine("\n\nJuguemos mas:\n\notro salto");
        Console.WriteLine("Comillas dobles: \", simples \', y barra \\");
    }
}
```

Esta es una frase y esta es otra, separada dos lineas Juguemos mas: otro salto Comillas dobles: ", simples ', y barra \\

Cuando trabajamos con rutas de Windows (`c:\\datos\\ejemplos\\curso\\ejemplo1`) puede resultar incómodo duplicar todas las barras invertidas. Como alternativa podemos anteponer una **arroba (`@`)** antes de las comillas (*cadena textual o verbatim*); en ese formato, si queremos incluir comillas dobles dentro del texto, simplemente las duplicamos:

**Cadenas literales con @**

```csharp
ruta = @"c:\datos\ejemplos\curso\ejemplo1";
orden = @"copy ""documento de ejemplo"" f:";
```

> **Ejercicio propuesto:**
>
> - (3.3.2.1) Crea un programa que pida al usuario que teclee cuatro letras y las muestre en pantalla juntas, pero en orden inverso y entre comillas dobles. Por ejemplo, si las letras que se teclean son `a`, `l`, `o`, `h`, escribiría `"hola"`.

## 3.4. Toma de contacto con las cadenas de texto {#sec-3-4}

Al contrario que en lenguajes más antiguos como C, las {{< g "string" "cadenas de texto" >}} en C# son muy sencillas de manejar. En un primer acercamiento conviene recordar cuatro reglas:

- Se declaran con `string`.
- Su valor literal se indica entre **comillas dobles**.
- Al leer con `Console.ReadLine()` no hace falta realizar ninguna conversión.
- Podemos comparar su contenido directamente usando `==` (igualdad) o `!=` (desigualdad).

**Ejemplo_03_04a.cs**

```csharp
// Ejemplo_03_04a.cs
// Uso básico de "string"

using System;

class Ejemplo_03_04a
{
    static void Main()
    {
        string frase;

        frase = "Hola, como estas?";
        Console.WriteLine("La frase es \"{0}\"", frase);

        Console.WriteLine("Introduce una nueva frase");
        frase = Console.ReadLine();
        Console.WriteLine("Ahora la frase es \"{0}\"", frase);

        if (frase == "Hola!")
            Console.WriteLine("Hola a ti también! ");
    }
}
```

Sobre las cadenas se pueden realizar muchas más operaciones (cambiar a mayúsculas/minúsculas, eliminar espacios, buscar o reemplazar subcadenas, dividir en trozos, etc.), que veremos en profundidad en el [Tema 4 (Cadenas de caracteres)](https://lorenalresusta.github.io/Programacion/ud04/apuntes/#sec-4-4).

> **Ejercicios propuestos:**
>
> - (3.4.1) Crea un programa que pida al usuario su nombre y le diga `"Hola"` si se llama `"Juan"`, o bien le diga `"No te conozco"` si teclea otro nombre.
> - (3.4.2) Crea un programa que pida al usuario un nombre y una contraseña. La contraseña se debe introducir dos veces; si no coinciden, se avisará al usuario y se volverán a pedir ambas contraseñas tantas veces como sea necesario hasta que coincidan.

## 3.5. Los valores «booleanos» {#sec-3-5}

En C# disponemos del tipo de datos **{{< g "booleano" "booleano" >}}** (`bool`), que solo puede tomar dos valores: verdadero (`true`) o falso (`false`). Permite expresar de forma clara y legible condiciones complejas: en lugar de repetir `if ((vidas == 0) || (tiempo == 0) || ((enemigos == 0) && (nivel == ultimoNivel)))` podemos escribir simplemente `if (partidaTerminada)`.

Además, a una {{< g "variable" "variable" >}} `bool` se le puede asignar directamente el resultado de una comparación, sin necesidad de un `if`:

**Asignación directa de comparaciones a variables bool**

```csharp
bool encontrado = true;

// Con if:
bool partidaTerminada = false;
if (vidas == 0) partidaTerminada = true;
// Notación alternativa, sin usar "if":
partidaTerminada = vidas == 0;

// Ejemplo más desarrollado:
if ((enemigos == 0) && (nivel == ultimoNivel))
    partidaTerminada = true;
else
    partidaTerminada = false;
// Notación alternativa, sin usar "if":
partidaTerminada = (enemigos == 0) && (nivel == ultimoNivel);
```

Las variables booleanas son también la alternativa más limpia y natural al uso de `break` para controlar la salida de {{< g "bucle" "bucles" >}}. Veamos un ejemplo completo:

**Ejemplo_03_05a.cs**

```csharp
// Ejemplo_03_05a.cs
// Variables bool

using System;

class Ejemplo_03_05a
{
    static void Main()
    {
        char letra;
        bool esVocal, esCifra;

        Console.WriteLine("Introduce una letra");
        letra = Convert.ToChar(Console.ReadLine());

        esCifra = (letra >= '0') && (letra <= '9');
        esVocal = (letra == 'a') || (letra == 'e') || (letra == 'i') ||
                  (letra == 'o') || (letra == 'u');

        if (esCifra)
            Console.WriteLine("Es una cifra numérica.");
        else if (esVocal)
            Console.WriteLine("Es una vocal.");
        else
            Console.WriteLine("Es una consonante u otro símbolo.");
    }
}
```

> **Ejercicios propuestos:**
>
> - (3.5.1) Crea un programa que use el operador condicional (`? :`) para dar a una variable booleana llamada `iguales` el valor `true` si los dos números tecleados por el usuario son iguales, o `false` si son distintos.
> - (3.5.2) Crea una versión alternativa del ejercicio 3.5.1 que use `if` en vez del operador condicional.
> - (3.5.3) Crea una versión alternativa del ejercicio 3.5.1 que asigne directamente el valor al booleano a partir de una comparación.
> - (3.5.4) Crea un programa que use el operador condicional para dar a una variable booleana llamada `ambosPares` el valor `true` si dos números introducidos por el usuario son pares, o `false` si alguno es impar.
> - (3.5.5) Crea una versión alternativa del ejercicio 3.5.4 que use `if` en vez del operador condicional.
> - (3.5.6) Crea una versión alternativa del ejercicio 3.5.5 que asigne directamente el valor al booleano a partir de una comparación.

## 3.6. Constantes y enumeraciones {#sec-3-6}

Cuando manejamos valores que no deben cambiar durante la ejecución (como el número π o un factor de conversión), por legibilidad y mantenimiento conviene darles un nombre y declararlos con la palabra clave `const`, de forma que el compilador impida modificarlos por error. Por convenio, sus nombres se escriben completamente en **MAYÚSCULAS**:

**Ejemplo_03_06a.cs**

```csharp
// Ejemplo_03_06a.cs
// Constantes: longitud de una circunferencia

using System;

class Ejemplo_03_06a
{
    static void Main()
    {
        const double PI = 3.1415926535;
        double radio;

        Console.Write("Introduce el radio de la circunferencia: ");
        radio = Convert.ToDouble(Console.ReadLine());
        Console.WriteLine("La longitud es {0}", 2 * PI * radio);
    }
}
```

*(Recuerda que el valor de π ya viene predefinido en C# como `Math.PI`.)*

> **Ejercicio propuesto:**
>
> - (3.6.1) Crea un programa que permita convertir de millas a metros. El valor necesario para la conversión debe estar almacenado en una {{< g "constante" "constante" >}}.

Cuando necesitamos agrupar varias constantes enteras (especialmente consecutivas), en lugar de declararlas una a una con `const int` podemos usar una **enumeración** (`enum`). Por defecto la primera constante vale `0` y las siguientes se incrementan de uno en uno, aunque podemos asignar manualmente el valor a cualquiera de ellas:

**Declaración de enumeraciones**

```csharp
// Valores automáticos: LUNES=0, MARTES=1, MIERCOLES=2, ..., DOMINGO=6
enum diasSemana { LUNES, MARTES, MIERCOLES, JUEVES, VIERNES, SABADO, DOMINGO };

// Valores personalizados: LUNES=1, MARTES=2, MIERCOLES=3, JUEVES=6, VIERNES=7, SABADO=10, DOMINGO=11
enum diasSemanaPersonalizados { LUNES = 1, MARTES, MIERCOLES, JUEVES = 6, VIERNES, SABADO = 10, DOMINGO };
```

**Ejemplo_03_06b.cs**

```csharp
// Ejemplo_03_06b.cs
// Ejemplo de enumeraciones

using System;

class Enumeraciones
{
    enum diasSemana { LUNES, MARTES, MIERCOLES, JUEVES, VIERNES,
        SABADO, DOMINGO };

    static void Main()
    {
        diasSemana hoy = diasSemana.MIERCOLES;

        Console.Write("En la enumeracion, el miércoles tiene el valor: {0} ",
            hoy);
        Console.WriteLine("que equivale a: {0}", (int) hoy);

        const int LUNES = 0, MARTES = 1, MIERCOLES = 2, JUEVES = 3,
            VIERNES = 4, SABADO = 5, DOMINGO = 6;

        Console.WriteLine("En las constantes, tiene el valor: {0}",
            MIERCOLES);
    }
}
```

En la enumeracion, el miércoles tiene el valor: MIERCOLES que equivale a: 2 En las constantes, tiene el valor: 2

> - **Nota 1:** a diferencia de C y C++ (donde basta escribir `MIERCOLES`), en C# siempre hay que anteponer el nombre de la enumeración: `diasSemana.MIERCOLES`.
> - **Nota 2:** las enumeraciones deben declararse **fuera de `Main`** (a nivel de clase o de espacio de nombres).

> **Ejercicio propuesto:**
>
> - (3.6.2) Crea una enumeración para los meses del año, desde `ENERO` (con valor 1) hasta `DICIEMBRE` (con valor 12). Muestra el valor numérico correspondiente a `OCTUBRE`.

## 3.7. Variables con tipo implícito {#sec-3-7}

A partir de C# 3.0 existe la posibilidad de no indicar explícitamente el tipo de una variable local, dejando que sea el compilador quien lo deduzca a partir de su valor inicial mediante la palabra clave `var`:

**Ejemplo_03_07a.cs**

```csharp
// Ejemplo_03_07a.cs
// Ejemplo de uso de "var"

using System;

class UsoVar
{
    static void Main()
    {
        var n = 5;
        Console.WriteLine("n vale {0} y es de tipo {1}",
            n, n.GetType());

        var condicion = 5 == 7;
        Console.WriteLine("condicion vale {0} y es de tipo {1}",
            condicion, condicion.GetType());

        var letra = 'a';
        Console.WriteLine("letra vale {0} y es de tipo {1}",
            letra, letra.GetType());

        var pi = 3.1416;
        Console.WriteLine("pi vale {0} y es de tipo {1}",
            pi, pi.GetType());

        var texto = "Hola";
        Console.WriteLine("texto vale {0} y es de tipo {1}",
            texto, texto.GetType());
    }
}
```

Como se aprecia en el ejemplo, si en algún momento necesitamos conocer el tipo exacto inferido para una variable, podemos consultarlo mediante `GetType()`.

> **Nota importante:** aunque es útil conocer `var`, su uso no estará permitido en la mayoría de ejercicios de clase, ya que saber elegir el tipo exacto de cada variable forma parte del aprendizaje. Solo debe emplearse cuando se indique de forma explícita.

> **Ejercicio propuesto:**
>
> - (3.7.1) Crea un programa que pida al usuario una cantidad de kilómetros y muestre su equivalencia en millas. El valor de conversión debe estar en una variable definida con `var`.
