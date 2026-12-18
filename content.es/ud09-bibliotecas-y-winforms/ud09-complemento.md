---
title: "UD09 · Complemento: Windows Forms"
weight: 3
bookToc: true
---

# Windows Forms

## 1. Introducción {#sec-1}

Una vez dominados los fundamentos del lenguaje C# (estructuras de control, {{< g "array" "arrays" >}}, colecciones, entrada/salida y programación {{< g "poo" "orientada a objetos" >}}), damos un paso más: dejar atrás la consola para crear aplicaciones gráficas basadas en ventanas.

La programación gráfica consiste en desarrollar **interfaces gráficas de usuario** (*GUI*). En C# estas aplicaciones se construyen a partir de **formularios** (*forms*), es decir, ventanas que contienen distintos controles (menús, botones, cuadros de texto, listas...). Para desarrollarlas en Visual Studio utilizaremos **{{< g "windowsforms" "Windows Forms" >}}**, una biblioteca integrada en el propio entorno con diseñador visual.

### 1.1. Creación del proyecto {#sec-1-1}

Para crear una aplicación de escritorio en Visual Studio, vamos al menú **Archivo → Nuevo → Proyecto** (*File \> New \> Project*) y elegimos la plantilla **Aplicación de Windows Forms** (*Windows Forms App*) en C#.

> **Plantilla en Visual Studio moderno:** al buscar *Windows Forms* verás dos plantillas parecidas. Elige siempre **Aplicación de Windows Forms** (basada en **.NET 8 / .NET moderno**) y no la versión clásica *(.NET Framework)*, salvo que un proyecto antiguo lo requiera explícitamente.

![Diálogo de creación de un proyecto Windows Forms Application en Visual Studio](/img/ud09/windows_forms_img/p03_new_project.png)

*Selección de la plantilla Windows Forms Application al crear el proyecto en Visual Studio.*

Al crear el proyecto se generan automáticamente un punto de entrada (`Program.cs`) y un formulario principal gestionado por la {{< g "clase" "clase" >}} `Form1.cs` (puedes renombrar cualquier archivo o clase haciendo clic derecho sobre él en el Explorador de soluciones y eligiendo *Cambiar nombre*).

En el área principal del entorno (centro-izquierda) aparece la vista de diseño visual del formulario, que editaremos arrastrando controles y ajustando propiedades:

![Entorno de trabajo de Visual Studio con Form1 en vista de diseño, Solution Explorer y Properties](/img/ud09/windows_forms_img/p04_ide_layout.png)

*Área de trabajo en Visual Studio: diseñador visual (`Form1.cs [Design]`), Explorador de soluciones y panel de Propiedades.*

## 2. Controles y propiedades {#sec-2}

Una vez creado el formulario principal, podemos personalizarlo añadiendo controles (botones, etiquetas, cajas de texto, desplegables...) y modificando sus propiedades (colores, tipografía, tamaños, comportamiento).

### 2.1. Propiedades del formulario {#sec-2-1}

Si hacemos clic sobre el formulario principal en la vista de diseño, veremos todas sus propiedades en el panel **Propiedades** (esquina inferior derecha):

![Panel de propiedades del formulario principal mostrando Size, StartPosition y Text](/img/ud09/windows_forms_img/p05_form_props.png)

*Propiedades del formulario principal (`System.Windows.Forms.Form`) en el panel inferior derecho.*

Algunas de las propiedades más interesantes de un formulario son:

- **`Text`:** título que aparece en la barra superior de la ventana.
- **`BackColor`:** color de fondo del formulario.
- **`BackgroundImage`:** imagen de fondo (opcional).
- **`ForeColor`:** color de primer plano (texto) por defecto.
- **`MinimumSize` y `MaximumSize`:** tamaño mínimo y máximo permitido al redimensionar la ventana.
- **`Size`:** tamaño inicial de la ventana (debe estar comprendido entre `MinimumSize` y `MaximumSize`).
- **`StartPosition`:** posición inicial en la pantalla (por ejemplo, `CenterScreen` para centrarla).
- **`WindowState`:** estado inicial de la ventana (`Normal`, `Minimized` o `Maximized`).

### 2.2. Controles más habituales {#sec-2-2}

Para ver los controles disponibles debemos abrir el **Cuadro de herramientas** (*Toolbox*), situado normalmente en la pestaña lateral izquierda:

![Pestaña Toolbox en el lateral izquierdo de Visual Studio](/img/ud09/windows_forms_img/p06_toolbox_1.png)

*Acceso a la pestaña *Toolbox* (Cuadro de herramientas).*

![Lista de controles de Windows Forms en el Cuadro de herramientas](/img/ud09/windows_forms_img/p06_toolbox_2.png)

*Controles disponibles dentro de *All Windows Forms*.*

Entre los controles más utilizados en Windows Forms destacan:

- **`Button`:** botones de acción (*Aceptar*, *Cancelar*, *Guardar*...).
- **`CheckBox`:** casillas de verificación para activar o desactivar opciones independientes.
- **`ComboBox`:** listas desplegables para elegir una opción entre varias.
- **`Label`:** etiquetas de texto fijo o explicativo junto a otros controles.
- **`ListBox`:** cuadro de lista visible que muestra una colección de elementos.
- **`PictureBox`:** contenedor para mostrar imágenes en el formulario.
- **`RadioButton`:** botones de opción excluyentes (solo puede estar marcado uno dentro de un mismo contenedor).
- **`TextBox`:** cuadros de entrada de texto de una sola línea o multilínea.

Para añadir cualquiera de estos controles basta con seleccionarlo en el Cuadro de herramientas y arrastrarlo al formulario. Cuando ya hay otros controles colocados, Visual Studio muestra guías visuales de alineación para distribuirlos con precisión.

#### 2.2.1. Propiedades comunes de los controles

Cada control comparte muchas propiedades con el formulario (`BackColor`, `ForeColor`, `Font`, `Text`, `Size`...) e incorpora otras específicas muy útiles, como `Visible` (muestra u oculta el control) o `Enabled` (habilita o deshabilita la interacción del usuario).

#### 2.2.2. La propiedad (Name) y convenciones de nomenclatura

Entre todas las propiedades hay una fundamental: **`(Name)`** (aparece al principio del panel de propiedades). Define el **identificador de {{< g "variable" "variable" >}}** con el que nos referiremos a ese control desde nuestro código C#.

![Propiedad (Name) de un botón en el panel de propiedades](/img/ud09/windows_forms_img/p07_name_prop.png)

*Propiedad `(Name)` seleccionada para asignar un identificador descriptivo al control.*

Aunque podemos usar cualquier identificador válido en C#, conviene seguir una convención con prefijos cortos según el tipo de control para localizarlos fácilmente en IntelliSense:

| Prefijo | Tipo de control | Ejemplo de `(Name)`          |
|---------|-----------------|------------------------------|
| `btn`   | `Button`        | `btnAceptar`, `btnGo`        |
| `txt`   | `TextBox`       | `txtNombre`, `txtNumber1`    |
| `lbl`   | `Label`         | `lblResultado`, `lblResult`  |
| `chk`   | `CheckBox`      | `chkRecordar`                |
| `rdo`   | `RadioButton`   | `rdoTarjeta`                 |
| `cmb`   | `ComboBox`      | `cmbOperador`, `cmbOperator` |
| `lst`   | `ListBox`       | `lstContactos`               |
| `pic`   | `PictureBox`    | `picLogo`                    |

### 2.3. Contenedores de diseño {#sec-2-3}

Los **contenedores** (*containers*) son controles especiales que permiten agrupar otros controles y tratarlos como una unidad (moverlos juntos, mostrar un borde común o distribuirlos automáticamente):

- **`FlowLayoutPanel`:** organiza los controles internos automáticamente de izquierda a derecha y de arriba abajo, saltando de línea si falta espacio.
- **`GroupBox`:** agrupa controles visualmente bajo un borde y un título común (muy útil también para aislar grupos de `RadioButton`).
- **`Panel`:** panel sencillo (sin título) para agrupar controles, desplazarlos como bloque o añadir barras de desplazamiento.
- **`SplitContainer`:** divide un área en dos paneles separados por una barra redimensionable.
- **`TabControl`:** crea interfaces organizadas en pestañas.
- **`TableLayoutPanel`:** distribuye los controles en una rejilla de filas y columnas con anchos/altos fijos, porcentuales o automáticos. *(Si necesitas mostrar tablas de datos con encabezados de columna editables, el control adecuado es `DataGridView` o `ListView`.)*

### 2.4. Dock y Anchor {#sec-2-4}

Si simplemente colocamos controles en posiciones fijas dentro del formulario, al redimensionar la ventana quedarán descolocados o dejarán huecos vacíos. Para que la interfaz se adapte correctamente al tamaño de la ventana, todos los controles y contenedores disponen de dos propiedades clave:

- **`Dock` (acoplar):** pega el control a uno de los bordes de su contenedor (`Top`, `Bottom`, `Left`, `Right`) o hace que ocupe todo el espacio disponible (`Fill`). Al cambiar el tamaño de la ventana, el control se estira automáticamente con esa zona.
- **`Anchor` (anclar):** fija a qué bordes del contenedor mantiene una distancia {{< g "constante" "constante" >}} el control. Si se ancla simultáneamente a bordes opuestos (por ejemplo `Left` y `Right`), el control crecerá o encogerá horizontalmente al redimensionar la ventana.

![Selector gráfico de la propiedad Dock en Visual Studio](/img/ud09/windows_forms_img/p08_dock.png)

*Selector visual de la propiedad `Dock`.*

![Selector gráfico de la propiedad Anchor en Visual Studio](/img/ud09/windows_forms_img/p08_anchor.png)

*Selector visual de la propiedad `Anchor`.*

### 2.5. Proyecto guiado: Calculadora (diseño) {#sec-2-5}

Vamos a crear una pequeña aplicación Windows Forms llamada **Calculator**. Añade al formulario dos `TextBox`, un `ComboBox`, un `Button` y una `Label` distribuidos de forma similar a esta imagen:

![Diseño visual del formulario de la Calculadora con dos TextBox, ComboBox, botón Go y etiqueta Result](/img/ud09/windows_forms_img/p09_calc_design.png)

*Aspecto inicial del formulario *Calculator* en la vista de diseño.*

**1. Configura las propiedades visuales:**

- Establece el título (`Text`) del formulario a `Calculator` y su color de fondo (`BackColor`) a un gris oscuro suave.
- Cambia el texto (`Text`) del botón a `Go`.
- Cambia el texto de la etiqueta a `Result` y ajusta su fuente (`Font`) para que el resultado se lea con claridad.
- Abre la propiedad `Items` del `ComboBox` e introduce los cuatro operadores, uno por línea: `+`, `-`, `*` y `/` (opcionalmente fija `DropDownStyle = DropDownList` para impedir que el usuario escriba texto libre).

![Editor de colección de cadenas del ComboBox con +, -, \*, /](/img/ud09/windows_forms_img/p09_combo_items.png)

*Edición de la propiedad `Items` del `ComboBox` con los cuatro operadores aritméticos.*

**2. Asigna un `(Name)` descriptivo a cada control:**

- Cuadro de texto izquierdo: `txtNumber1`
- Cuadro de texto derecho: `txtNumber2`
- Desplegable de operador: `cmbOperator`
- Botón de cálculo: `btnGo`
- Etiqueta de resultado: `lblResult`

**3. Configura el anclaje (`Anchor`) y límites de tamaño:**

- `txtNumber1`: anclado a `Top, Left`.
- `txtNumber2`: anclado a `Top, Right`.
- `cmbOperator` y `btnGo`: anclados a `Top, Left, Right`.
- `lblResult`: anclada a `Bottom, Left, Right`.
- En el formulario, establece `Size = 400; 300`, `MinimumSize = 300; 200` y `MaximumSize = 500; 500`.

Ejecuta ya la aplicación (**F5**) y comprueba cómo se recolocan los controles al redimensionar la ventana. Todavía no calculará nada hasta que programemos los eventos en el siguiente apartado.

## 3. Eventos {#sec-3}

Los **eventos** son lo que da vida a una aplicación gráfica: bloques de código (métodos manejadores) que se ejecutan automáticamente cuando ocurre una acción del usuario o del sistema (hacer clic en un botón, pulsar una tecla, modificar un texto, cerrar una ventana...).

Para ver los eventos disponibles de cualquier control o formulario, pulsa el icono del **rayo** en la barra superior del panel de Propiedades:

![Icono del rayo seleccionado en la pestaña de Eventos del panel de propiedades](/img/ud09/windows_forms_img/p11_events_tab.png)

*Pestaña de Eventos (icono del rayo) en el panel de propiedades de `btnGo`.*

Entre los eventos más utilizados se encuentran `Click` (al hacer clic en el control), `KeyPress` / `KeyDown` (al pulsar una tecla), `TextChanged` (cuando cambia el texto de un `TextBox`), `SelectedIndexChanged` (al cambiar la selección de un `ComboBox` o `ListBox`) y `Load` (al cargar el formulario).

### 3.1. Elegir un evento: vista de diseño y vista de código {#sec-3-1}

Al hacer doble clic sobre cualquier evento de la lista (por ejemplo, `Click` en `btnGo`), Visual Studio abre la vista de código del formulario (`Form1.cs`, sin el sufijo `[Design]`) y genera automáticamente el método manejador vacío:

![Vista de código Form1.cs con el constructor y el método btnGo_Click generado automáticamente](/img/ud09/windows_forms_img/p11_code_view.png)

*Vista de código con el método `btnGo_Click(object sender, EventArgs e)` listo para programar.*

Dentro de ese método podemos acceder a todos los controles del formulario mediante su propiedad `(Name)`. Toda la configuración visual (controles, propiedades y enlaces a eventos) la mantiene automáticamente Visual Studio dentro del archivo parcial `Form1.Designer.cs` (en el método `InitializeComponent`). Por ejemplo, al crear el evento `Click` de `btnGo`, Visual Studio añade automáticamente esta línea en `Form1.Designer.cs`:

**Form1.Designer.cs (generado automáticamente)**

```csharp
this.btnGo.Click += new System.EventHandler(this.btnGo_Click);
```

#### 3.1.1. Evento por defecto

Cada control tiene un **evento predeterminado** (en un `Button` es `Click`; en un `TextBox` es `TextChanged`; en un `Form` es `Load`). Si haces doble clic directamente sobre el control en la vista de diseño, Visual Studio crea o abre automáticamente ese evento por defecto.

#### 3.1.2. Cómo eliminar un evento correctamente

> **No borres solo el método en `Form1.cs`:** si lo haces, `Form1.Designer.cs` seguirá referenciándolo y el diseñador dará error de compilación. La forma más segura es:
>
> 1.  En la vista de diseño, selecciona el control, abre la pestaña de **Eventos** (icono del rayo), borra el nombre del método en el evento correspondiente y pulsa **Intro** (o clic derecho → *Restablecer*).
> 2.  Si el método quedó vacío en `Form1.cs`, Visual Studio suele eliminarlo automáticamente; si contenía código, ya podrás borrarlo de `Form1.cs` sin romper el diseñador.

### 3.2. Eventos en nuestra Calculadora {#sec-3-2}

Volviendo al proyecto *Calculator*, crea el evento `Click` sobre `btnGo`. En su interior validaremos las entradas (usando `double.TryParse` para admitir decimales y evitar {{< g "excepcion" "excepciones" >}} por texto vacío o no numérico), comprobaremos que haya un operador elegido y que no se divida entre cero, y mostraremos el resultado en `lblResult`:

**Evento btnGo_Click en Form1.cs**

```csharp
private void btnGo_Click(object sender, EventArgs e)
{
    // 1. Validar que los dos cuadros de texto contengan números válidos
    if (!double.TryParse(txtNumber1.Text, out double number1) ||
        !double.TryParse(txtNumber2.Text, out double number2))
    {
        MessageBox.Show("Introduce dos números válidos.", "Error de entrada",
            MessageBoxButtons.OK, MessageBoxIcon.Warning);
        return;
    }

    // 2. Comprobar que se ha elegido un operador en el ComboBox
    if (cmbOperator.SelectedItem == null)
    {
        MessageBox.Show("No se ha seleccionado ningún operador.", "Aviso",
            MessageBoxButtons.OK, MessageBoxIcon.Warning);
        return;
    }

    string selOperator = cmbOperator.SelectedItem.ToString();
    double resultado;

    switch (selOperator)
    {
        case "+":
            resultado = number1 + number2;
            break;
        case "-":
            resultado = number1 - number2;
            break;
        case "*":
            resultado = number1 * number2;
            break;
        case "/":
            if (number2 == 0)
            {
                MessageBox.Show("No se puede dividir entre cero.", "Error matemático",
                    MessageBoxButtons.OK, MessageBoxIcon.Error);
                return;
            }
            resultado = number1 / number2;
            break;
        default:
            return;
    }

    lblResult.Text = resultado.ToString();
}
```

Ejecuta de nuevo la aplicación y comprueba tanto las cuatro operaciones como los casos de error (campos vacíos, texto no numérico, operador sin seleccionar o división entre cero).

### 3.3. Mostrar mensajes con MessageBox {#sec-3-3}

En una aplicación de escritorio ya no podemos avisar al usuario mediante `Console.WriteLine`. Para mostrar alertas, errores o preguntas de confirmación en una ventana emergente utilizamos el método estático `MessageBox.Show`, que cuenta con múltiples sobrecargas para personalizar título, botones e icono:

**Uso de MessageBox.Show**

```csharp
// Mensaje sencillo
MessageBox.Show("No se ha seleccionado ningún operador.");

// Sobrecarga con título, botones, icono y comprobación de la respuesta
DialogResult respuesta = MessageBox.Show(
    "¿Deseas eliminar el contacto seleccionado?",
    "Confirmar borrado",
    MessageBoxButtons.YesNo,
    MessageBoxIcon.Question);

if (respuesta == DialogResult.Yes)
{
    // Ejecutar el borrado
}
```

Puedes consultar todas las sobrecargas y opciones (`MessageBoxButtons`, `MessageBoxIcon` y `DialogResult`) en la [documentación oficial de MessageBox.Show en Microsoft Learn](https://learn.microsoft.com/es-es/dotnet/api/system.windows.forms.messagebox.show).

## 4. Proyecto final: Contactos {#sec-4}

Para poner en práctica todo lo visto en este tutorial, crea una aplicación Windows Forms llamada **Contactos** con un aspecto similar al siguiente:

![Captura del proyecto final Contacts con campos Nombre, Edad, Teléfono, botón Add, ListBox y botón Remove](/img/ud09/windows_forms_img/p14_contacts.png)

*Diseño orientativo de la aplicación *Contactos*.*

> **Especificación del proyecto — agenda de contactos:**
>
> - Diseño La interfaz debe incluir:
>   - Tres etiquetas (`Label`) y tres cuadros de texto (`TextBox`) en la parte superior para *Nombre*, *Edad* y *Teléfono*.
>   - Un botón **Añadir** (`btnAnadir`) debajo de los campos de entrada.
>   - Un cuadro de lista (`ListBox`) debajo del botón Añadir.
>   - Un botón **Eliminar** (`btnEliminar`) debajo del `ListBox`.
>   - Configura correctamente `Anchor` y `MinimumSize` para que la ventana sea redimensionable sin descolocar los controles.
> - Modelo Crea en el proyecto tu propia clase `Contacto` con tres propiedades: `Nombre` (`string`), `Edad` (`int`) y `Telefono` (`string`). Sobrescribe su método `ToString()` para que cada elemento se muestre en el `ListBox` con el formato `Nombre (Edad): Teléfono` (por ejemplo, `Juan Ramírez (44): 615123456`).
> - Eventos
>   - **Botón Añadir:** comprueba que ningún campo esté vacío y que la edad sea un entero válido (`int.TryParse`); si hay algún error, avisa con `MessageBox.Show`. Si todo es correcto, crea un objeto `Contacto`, añádelo a `lstContactos.Items` y limpia los cuadros de texto.
>   - **Botón Eliminar:** si hay algún elemento seleccionado en el `ListBox` (`SelectedIndex != -1`), elimínalo de la lista.
> - Persistencia *(Ampliación — tras ver el [Tema 8: Ficheros](https://lorenalresusta.github.io/Programacion/ud08/apuntes/))*: guarda los contactos en un {{< g "fichero" "fichero de texto" >}} (por ejemplo, una línea por contacto con los campos separados por `;`) cada vez que se añada o elimine un contacto, y carga automáticamente los contactos existentes al arrancar la aplicación (evento `Load` del formulario).
