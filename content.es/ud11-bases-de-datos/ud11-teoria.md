---
title: "UD11 · Teoría"
weight: 1
bookToc: true
---

# UD11 · Acceso a bases de datos (MySQL y MariaDB)

## 1 Introducción (instalación y despliegue de las herramientas) {#sec-1}

Este material tiene como finalidad servir de ejemplo para el diseño y la implementación de una aplicación de gestión con acceso a bases de datos utilizando para ello un entorno gráfico como {{< g "windowsforms" "Windows Forms" >}}.

### 1.1 Instalación del SGBD {#sec-1-1}

Para trabajar en este tema vamos a utilizar la herramienta XAMPP que se puede descargar del siguiente enlace: [https://www.apachefriends.org/es/index.html](https://www.apachefriends.org/es/index.html), que nos permitirá trabajar más cómodamente.

![Panel de control de XAMPP con Apache y MySQL iniciados, señalando el botón Admin de MySQL](/img/ud11/11_bases_de_datos_img/02_xampp_panel.jpg)

*Panel de control de XAMPP: servicios Apache y MySQL iniciados y acceso a phpMyAdmin mediante el botón **Admin**.*

### 1.2 Descarga del conector o driver {#sec-1-2}

Para instalar el conector o driver lo podemos hacer de dos formas (la opción recomendada en .NET moderno es **NuGet**, ya que no requiere registro ni instalaciones manuales):

1.  Desde el gestor de paquetes **NuGet** que lleva el propio Visual Studio (paquete oficial `MySql.Data`, o su alternativa libre de alto rendimiento `MySqlConnector`):

    ![Instalación del paquete MySQL.Data desde el gestor de paquetes NuGet en Visual Studio](/img/ud11/11_bases_de_datos_img/03_nuget_connector.png)

    *Búsqueda e instalación del paquete `MySql.Data` desde NuGet en Visual Studio.*

2.  Desde la página web de MySQL [https://dev.mysql.com/downloads/](https://dev.mysql.com/downloads/) y descargamos el que necesitemos, en este caso, el **Connector/NET**. Para hacerlo seguramente nos pedirá que nos registremos en Oracle.

    ![Listado de conectores en la web de MySQL mostrando Connector/NET](/img/ud11/11_bases_de_datos_img/04_mysql_connector_web.png)

    *Sección de conectores en la página oficial de descargas de MySQL.*

### 1.3 Importar la BD para empezar a trabajar {#sec-1-3}

Para empezar importaremos una base de datos sencilla con tres tablas descargando el script SQL [`academia.sql` haciendo clic aquí](https://lorenalresusta.github.io/Programacion/original/11_bases_de_datos/academia.sql). Para importar la base de datos debemos entrar primero en phpMyAdmin; para ello pulsamos en **Admin** de MySQL y luego creamos una base de datos nueva que se llamará ***academia***, ***nos posicionamos en ella y luego pulsamos en*** **Importar**.

![Interfaz de phpMyAdmin señalando la pestaña Importar](/img/ud11/11_bases_de_datos_img/05_xampp_phpmyadmin.jpg)

*Interfaz de phpMyAdmin mostrando la pestaña **Importar** para cargar el script SQL de la base de datos `academia`.*

> [!TIP]
> **Prueba primero la consulta en phpMyAdmin.** Si allí falla, el problema es el SQL. Si allí funciona, busca en tu código C#. Así divides el problema en dos.

## 2 Proyecto completo Academia {#sec-2}

### 2.1 Análisis de la aplicación {#sec-2-1}

#### 2.1.1 Análisis de Requerimientos {#sec-2-1-1}

Se trata de una aplicación para control y gestión de una academia: tenemos **alumnos**, de los cuales guardaremos: `dni`, `apellidos`, `nombre`, `población` y `teléfono`, y tenemos **cursos** a los cuales se pueden matricular los alumnos. Un alumno se puede matricular en más de un curso; de los cursos almacenamos: `código`, `título`, `lugar de realización`, `número de plazas` y `precio`.

El cliente nos ha pedido una aplicación con ventanas, no de consola, por lo tanto habrá que realizarla con **Windows Forms**.

#### 2.1.2 Diseño de la BD academia {#sec-2-1-2}

##### 2.1.2.1 Modelo E/R

![Diagrama Entidad/Relación de la base de datos academia](/img/ud11/11_bases_de_datos_img/06_modelo_er.png)

*Modelo Entidad/Relación de la base de datos `academia`.*

##### 2.1.2.2 Modelo Relacional

A partir del modelo E/R definimos el siguiente modelo relacional (con los nombres exactos de columnas de `academia.sql`), indicando las claves principales con subrayado y las claves ajenas resaltadas:

> **alumnos**(dni, nombre, apellidos, telefono, poblacion)
>
> **matriculas**(dni, codigo)
>
> **cursos**(codigo, titulo, n_plazas, precio, lugar_realizacion)

#### 2.1.3 Diagrama de Casos de Uso {#sec-2-1-3}

![Diagrama de Casos de Uso de la aplicación Academia](/img/ud11/11_bases_de_datos_img/07_casos_de_uso.png)

*Diagrama de casos de uso de la aplicación Academia.*

#### 2.1.4 Diagrama de clases {#sec-2-1-4}

![Diagrama de clases completo de la aplicación Academia](/img/ud11/11_bases_de_datos_img/08_diagrama_clases.png)

*Diagrama de {{< g "clase" "clases" >}} completo del proyecto Academia (haz clic sobre la imagen para ampliarla).*

### 2.2 Capas de la programación {#sec-2-2}

#### 2.2.1 Clases de la capa de presentación (formularios) {#sec-2-2-1}

| Formulario | Diseño de la interfaz |
|---|---|
| **Pantalla principal**<br>`frmAcademia` | ![Formulario frmAcademia: pantalla principal](/img/ud11/11_bases_de_datos_img/09_frm_academia.png) |
| **Mantenimiento de alumnos**<br>`frmAlumnos` | ![Formulario frmAlumnos: mantenimiento de alumnos](/img/ud11/11_bases_de_datos_img/10_frm_alumnos.png) |
| **Mantenimiento de cursos**<br>`frmCursos` | ![Formulario frmCursos: mantenimiento de cursos](/img/ud11/11_bases_de_datos_img/11_frm_cursos.png) |
| **Gestión de matrículas**<br>`frmMatriculas` | ![Formulario frmMatriculas: gestión de matrículas](/img/ud11/11_bases_de_datos_img/12_frm_matriculas.png) |

#### 2.2.2 Clases de la capa de negocio {#sec-2-2-2}

![Diagrama de clases de la capa de negocio](/img/ud11/11_bases_de_datos_img/13_capa_negocio.png)

*Clases pertenecientes a la capa de negocio.*

#### 2.2.3 Clases de la capa de datos (acceso a la base de datos) {#sec-2-2-3}

![Diagrama de la clase BaseDatos de la capa de datos](/img/ud11/11_bases_de_datos_img/14_capa_datos.png)

*Clase de la capa de acceso a datos (`BaseDatos`).*

### 2.3 Implementación {#sec-2-3}

Para empezar la implementación lo haremos en sentido inverso a las flechas, que son las que indican que una clase está acoplada con otra (usa, tiene o hereda).

**En este orden:**

1.  `BaseDatos`
2.  `Alumno`
3.  `GestionAlumnos`
4.  `FrmAlumnos`

![Relaciones de acoplamiento entre FormAlumnos, GestionAlumnos, Alumno y BaseDatos](/img/ud11/11_bases_de_datos_img/15_orden_implementacion.png)

*Orden de implementación inverso a las dependencias.*

#### 2.3.1 Capa de datos {#sec-2-3-1}

Empezaremos a programar el sistema por la clase menos acoplada del sistema (menos acoplada significa que no llama ni utiliza ninguna otra clase del sistema, ver diagrama de clases) que se encuentra en la capa de datos: la clase `BaseDatos`, que tiene un método privado para conectar con la base de datos y dos métodos públicos estáticos:

- `Consulta()`: que devuelve un objeto `DataTable` o `null` dependiendo de que la consulta devuelva o no datos.
- `Modificacion()`: que devuelve el número de registros afectados en un `INSERT`, `DELETE` o `UPDATE`.

> [!CAUTION]
> **Nunca unas lo que escribe el usuario a una consulta SQL.** Usa siempre parámetros (`@dni`). Es el fallo que permite la inyección SQL y uno de los más explotados.

##### 2.3.1.1 La clase **BaseDatos**

**BaseDatos.cs (C#)**

```csharp
using System;
using System.Data;
using MySql.Data.MySqlClient;

namespace academia_03data
{
    static class BaseDatos
    {
        // Propiedades para rastrear el estado de la última operación
        public static string Error { get; private set; }
        public static int NumRegModif { get; private set; }

        /// Crea y devuelve una conexión a la base de datos.
        private static MySqlConnection Conectar()
        {
            try
            {
                // Tip: En el futuro, mueve esta cadena al App.config o appsettings.json
                string cad = "datasource=127.0.0.1; port=3306; username=root; password=; database=academia;";
                return new MySqlConnection(cad);
            }
            catch (Exception ex)
            {
                Error = "Error de conexión: " + ex.Message;
                return null;
            }
        }

        /// Ejecuta sentencias INSERT, UPDATE o DELETE.
        /// Devuelve el número de registros afectados o -1 si hay error.
        public static int Modificacion(string sql, params MySqlParameter[] parametros)
        {
            try
            {
                using (MySqlConnection conexionBD = Conectar())
                {
                    if (conexionBD == null) return -1;

                    using (MySqlCommand comando = new MySqlCommand(sql, conexionBD))
                    {
                        if (parametros != null) comando.Parameters.AddRange(parametros);

                        conexionBD.Open();
                        NumRegModif = comando.ExecuteNonQuery();
                        Error = "";
                        return NumRegModif;
                    }
                }
            }
            catch (MySqlException ex)
            {
                Error = "Error SQL: " + ex.Message;
                NumRegModif = -1;
                return -1;
            }
            catch (Exception ex)
            {
                Error = "Error en modificación: " + ex.Message;
                NumRegModif = -1;
                return -1;
            }
        }

        /// Ejecuta sentencias SELECT y devuelve un DataTable con los resultados.
        public static DataTable Consulta(string sql, params MySqlParameter[] parametros)
        {
            try
            {
                using (MySqlConnection conexionBD = Conectar())
                {
                    if (conexionBD == null) return null;

                    using (MySqlCommand comando = new MySqlCommand(sql, conexionBD))
                    {
                        if (parametros != null) comando.Parameters.AddRange(parametros);

                        using (MySqlDataAdapter adapter = new MySqlDataAdapter(comando))
                        {
                            DataTable dt = new DataTable();
                            adapter.Fill(dt);

                            // Guardamos cuántos registros trajo la consulta
                            NumRegModif = dt.Rows.Count;
                            Error = "";
                            return dt;
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                Error = "Error en consulta: " + ex.Message;
                NumRegModif = -1;
                return null;
            }
        }

        /// Método abreviado para crear parámetros rápidamente.
        public static MySqlParameter P(string nombre, object valor) =>
            new MySqlParameter(nombre, valor ?? DBNull.Value);
    }
}
```

> **Como podemos observar, en caso de error:**
>
> - Almacena `-1` en la propiedad `NumRegModif`.
> - Almacena el texto del error en la propiedad `Error`.
> - Devuelve `null` (o `-1` en modificaciones).
>
> Esto se hace para manejar el error desde las capas de arriba. Si mostráramos el error en esta capa por consola o con un formulario con `MessageBox.Show("texto")` o algo parecido, estaríamos acoplando esta capa con la de presentación, lo que no es nada conveniente.

#### 2.3.2 Capa de negocio {#sec-2-3-2}

##### 2.3.2.1 La clase Alumno

Una clase que contiene todas las propiedades de un alumno, junto con sus *getters* y *setters* y los constructores: uno sin {{< g "parametro" "parámetros" >}} y otro completo con todas las propiedades (en el mismo orden que las columnas de la tabla `alumnos`). Esta clase representa los datos que vemos en el formulario de un alumno:

**Alumno.cs (C#)**

```csharp
public class Alumno
{
    public string Dni { get; set; }
    public string Nombre { get; set; }
    public string Apellidos { get; set; }
    public string Telefono { get; set; }
    public string Poblacion { get; set; }

    public Alumno() { }

    public Alumno(string dni, string nombre, string apellidos, string telefono, string poblacion)
    {
        Dni = dni;
        Nombre = nombre;
        Apellidos = apellidos;
        Telefono = telefono;
        Poblacion = poblacion;
    }
}
```

##### 2.3.2.2 La clase GestionAlumnos

**GestionAlumnos.cs (C#)**

```csharp
class GestionAlumnos
{
    public Alumno Alumno { set; get; }  // El alumno con el que trabajaremos

    public GestionAlumnos()
    {
        Alumno = new Alumno();
    }

    public string Error()
    {
        // Devuelve el error si lo hay de la clase BaseDatos
    }

    public void Primero()
    {
        // Busca el primer alumno y si lo encuentra lo asigna a la propiedad Alumno
    }

    public void Ultimo()
    {
        // Busca el último alumno y si lo encuentra lo asigna a la propiedad Alumno
    }

    public void Siguiente()
    {
        // Busca el siguiente alumno al actual (this.Alumno.Dni) usando GetOne con parámetro @dni y si lo encuentra lo asigna a Alumno
    }

    public void Anterior()
    {
        // Busca el anterior alumno al actual (this.Alumno.Dni) usando GetOne con parámetro @dni y si lo encuentra lo asigna a Alumno
    }

    // Este método actualiza los datos de alumno cargado, hace un select con la clave principal Alumno.Dni
    // y si existe en la base de datos hace un update; en caso de no existir devuelve -1 para que la capa de encima pueda sacar un mensaje
    public int Edit()
    {
        if (string.IsNullOrWhiteSpace(this.Alumno.Dni) || this.GetById(this.Alumno.Dni) == null)
            return -1;

        return BaseDatos.Modificacion(
            @"UPDATE alumnos
            SET nombre = @nombre,
                apellidos = @apellidos,
                telefono = @telefono,
                poblacion = @poblacion
            WHERE dni = @dni",

            BaseDatos.P("@nombre", this.Alumno.Nombre),
            BaseDatos.P("@apellidos", this.Alumno.Apellidos),
            BaseDatos.P("@telefono", this.Alumno.Telefono),
            BaseDatos.P("@poblacion", this.Alumno.Poblacion),
            BaseDatos.P("@dni", this.Alumno.Dni)
        );
    }

    // Este método inserta un nuevo alumno cuyos datos tenemos cargados en la propiedad Alumno,
    // para ello primero mira que el alumno no exista en la base de datos; en caso de que ya exista devuelve -1
    public int Insert()
    {
        // Este método intenta insertar el alumno que tenemos en la propiedad GestionAlumnos.Alumno:
        //   - Si no existe su DNI en la base de datos lo inserta y devuelve 1
        //   - Si existe su DNI o hay algún error devuelve -1
    }

    public int Remove()
    {
        // Este método borra de la base de datos el alumno con la clave principal: Alumno.Dni.
        // La ventana de confirmación (MessageBox) se pedirá desde la capa de presentación (FrmAlumnos) antes de llamar aquí.
    }

    // Este método obtiene el alumno cuyo dni se pasa como parámetro
    public Alumno GetById(string dni)
    {
        DataTable dt = BaseDatos.Consulta(@"select * from alumnos where dni = @dni", BaseDatos.P("@dni", dni));
        if (dt != null && dt.Rows.Count > 0)
        {
            Alumno a = new Alumno(
                dt.Rows[0]["dni"].ToString(),
                dt.Rows[0]["nombre"].ToString(),
                dt.Rows[0]["apellidos"].ToString(),
                dt.Rows[0]["telefono"].ToString(),
                dt.Rows[0]["poblacion"].ToString()
            );
            return (a);
        }
        return (null);
    }

    public Alumno GetOne(string sql, params MySqlParameter[] parametros)
    {
        DataTable dt = BaseDatos.Consulta(sql, parametros);
        if (dt != null && dt.Rows.Count > 0)
        {
            Alumno a = new Alumno(
                dt.Rows[0]["dni"].ToString(),
                dt.Rows[0]["nombre"].ToString(),
                dt.Rows[0]["apellidos"].ToString(),
                dt.Rows[0]["telefono"].ToString(),
                dt.Rows[0]["poblacion"].ToString()
            );
            return (a);
        }
        return (null);
    }

    // Este método obtiene un conjunto de alumnos a partir de una consulta parametrizada; si no se la pasamos devuelve todos los alumnos
    public List<Alumno> GetAll(string sql = "select * from alumnos order by dni", params MySqlParameter[] parametros)
    {
        List<Alumno> alumnos = new List<Alumno>();
        DataTable dt = BaseDatos.Consulta(sql, parametros);

        for (int i = 0; dt != null && i < dt.Rows.Count; i++)
        {
            alumnos.Add(new Alumno(
                dt.Rows[i]["dni"].ToString(),
                dt.Rows[i]["nombre"].ToString(),
                dt.Rows[i]["apellidos"].ToString(),
                dt.Rows[i]["telefono"].ToString(),
                dt.Rows[i]["poblacion"].ToString()
            ));
        }
        return (alumnos);
    }
}
```

### 2.4 Capa de presentación {#sec-2-4}

Clases: ***FrmAlumnos, FrmCursos y FrmMatriculas***

> FrmAlumnos

Esta capa de presentación se va construyendo poco a poco para ir probando las clases de abajo. Esta clase tiene un objeto ***GestionAlumnos*** y tiene varios métodos importantes:

- ***`MapearNegocioPresentacion()`***

  > Carga las propiedades de un objeto `Alumno` a los cuadros de texto del formulario, por ejemplo:  
  > `this.txtDni.Text = this.gestionAlumnos.Alumno.Dni;`

- ***`MapearPresentacionNegocio()`***

  > Carga las propiedades de los `TextBox` del formulario a las propiedades del objeto `Alumno`, por ejemplo:  
  > `this.gestionAlumnos.Alumno.Dni = this.txtDni.Text;`

- Métodos para contestar a los eventos del ratón al hacer clic sobre los botones:
  - `btnPrimero_Click()`
  - `btnUltimo_Click()`
  - `btnAnterior_Click()`
  - `btnSiguiente_Click()`
  - `btnEdit_Click()`
  - `btnInsert_Click()`
  - `btnRemove_Click()`
  - `btnFind_Click()`
  - `btnClear_Click()`

- Eventos al cargar la pantalla y al hacer clic en el ***DataGridView***:
  - `FrmAlumnos_Load()`
  - `dgvAlumnos_CellClick()` (recomendado frente a `CellContentClick`, que solo dispara al pulsar exactamente sobre el texto de la celda)

## 3 Ejercicio propuesto {#sec-3}

A partir de los ejemplos de código y del análisis propuesto, desarrolla la aplicación de la Academia completa. Los pasos a seguir son los siguientes:

1.  Primero haz que funcione la parte del mantenimiento de alumnos. En segundo lugar implementa el mantenimiento de cursos y en tercer lugar implementa la parte de matrículas.

2.  Una vez creado el proyecto, una buena idea para mantener la separación entre capas es tener las {{< g "clase" "clases" >}} pertenecientes a cada una de ellas en carpetas diferentes; en el ejemplo tenemos:

    - `01view` → para las vistas, es decir, los formularios
    - `02application` → para las clases de la lógica de negocio
    - `03data` → para las clases de acceso a datos

    ![Estructura de carpetas de la solución academia en Visual Studio](/img/ud11/11_bases_de_datos_img/16_estructura_carpetas.png)

    *Organización por carpetas en el Explorador de soluciones.*

3.  Creación del esqueleto de la aplicación y añadir las clases `BaseDatos` y `Alumno` en sus carpetas correspondientes.

4.  Creación del formulario de alumnos `frmAlumnos` y poner como propiedad del formulario la clase `GestionAlumnos`, según el diagrama de clases.

5.  En el formulario hay que cambiar de nombre a todos los objetos siguiendo la siguiente nomenclatura: **tres letras del tipo de objeto que es y luego a qué objeto afecta**, por ejemplo:
    - **Labels:** `lblDni`, `lblNombre`, … `lblMensajes` (para sacar los errores de la base de datos)
    - **TextBox:** `txtDni`, `txtNombre`, `txtApellidos`, `txtTelefono`, `txtPoblacion`
    - **DataGridView:** `dgvAlumnos` (para sacar todos los alumnos)

6.  En el formulario `frmAlumnos` realizar los métodos:
    - ***`MapearNegocioPresentacion()`*** — del objeto `Alumno` a los `TextBox`
    - ***`MapearPresentacionNegocio()`*** — de los `TextBox` al objeto `Alumno`
    - En el ***evento Load*** del formulario pondremos lo siguiente para cargar todos los alumnos:
      - `dgvAlumnos.DataSource = this.GestionAlumnos.GetAll();` — para cargar la lista de alumnos en el `DataGridView`

7.  En la clase ***`GestionAlumnos`*** hacer los métodos:
    - `Error()` — devuelve `BaseDatos.Error`
    - `Primero()`, `Ultimo()` — podemos llamar al método de instancia:
      - `this.GetOne(sql, parametros)` que devuelve el primer alumno que aparece en la consulta o `null` si no lo encuentra.
    - `Siguiente()` y `Anterior()` — debemos tener un alumno cargado en la propiedad `Alumno` y, si es así, lo usamos con una consulta parametrizada (`@dni`) para sacar el siguiente o anterior; en caso contrario no hacemos nada.
    - Podéis basaros en el método `Edit()` que ya está hecho para implementar los siguientes métodos:
      - `Remove()` — borra el `Alumno` de la BD si existe
      - `Insert()` — inserta el `Alumno` en la BD si no existe
    - `Buscar()`:
      - Cuando pulsemos buscará (usando consultas parametrizadas con `GetAll(sql, parametros)`) por los datos que haya cargados en los `TextBox`:
        - `txtDni` (que sea igual). Si este campo está vacío busca por el siguiente.
        - `txtNombre` (busca por subcadena con `LIKE`). Si este campo está vacío busca por el siguiente.
        - `txtApellidos` (busca por subcadena con `LIKE`). Si este campo está vacío busca por el siguiente.
        - `txtTelefono` (que sea igual). Si este campo está vacío busca por el siguiente.
        - `txtPoblacion` (por subcadena con `LIKE`).
      - El resultado se mostrará en el `DataGridView` (`dgvAlumnos`).

8.  Enlazar el formulario `frmAlumnos` con la clase `GestionAlumnos`:
    - Evento `Click` de los botones **Primero**, **Último**, **Siguiente** y **Anterior**: llamarán al método correspondiente de la clase `GestionAlumnos`.
    - Evento `Click` de los botones **Editar**, **Insertar** y **Borrar** (en `btnRemove_Click` pide confirmación al usuario mediante `MessageBox.Show` antes de llamar a `Remove()`).
    - Evento `Click` del botón **Buscar**.
    - Evento `CellClick` (o `CellContentClick`) que se produce al pulsar en una fila del `DataGridView` y que provocará que el alumno seleccionado se cargue en el objeto `GestionAlumnos.Alumno` y se mapee en los `TextBox` del formulario.

> [!TIP]
> **Ponte a prueba.** ¿Has terminado la unidad? Intenta ganar la medalla en el [juego de la UD11](/ud11-bases-de-datos/ud11-juego/): quiz, parejas y caza de errores.
