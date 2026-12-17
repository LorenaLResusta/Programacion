"""Genera content/ de Programacion a partir de los apuntes de fxblascob (copia local en SRC)."""
import html, json, re, shutil, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from convertir_fxblascob import convertir
from bs4 import BeautifulSoup

SRC = Path(sys.argv[1]).resolve(); DST = Path(sys.argv[2]).resolve()
WEB = "https://lorenalresusta.github.io/Programacion/"
ORIG = WEB + "original/"
GIT = "https://github.com/LorenaLResusta/Programacion/tree/main/static/original/"
FUENTE = "https://fxblascob.github.io/programacion/"

# (carpeta, título, [(html, carpeta hugo, título)], [(diapositivas/pdf, texto)], código)
TEMAS = [
    ("ud01", "Toma de contacto con C#", [("01/01_toma_de_contacto.html", "apuntes", "Apuntes")], [("01/01_toma_de_contacto_presentacion.html", "Diapositivas")], None),
    ("ud02", "Estructuras de control", [("02_bucles/02_bucles.html", "apuntes", "Apuntes")], [("02_bucles/02_bucles_presentacion.html", "Diapositivas")], None),
    ("ud03", "Tipos de datos básicos", [("03_tipos_datos_basicos/03_tipos_datos_basicos.html", "apuntes", "Apuntes")], [("03_tipos_datos_basicos/03_tipos_datos_basicos_presentacion.html", "Diapositivas")], None),
    ("ud04", "Arrays, estructuras y cadenas de texto", [("04_arrays/04_arrays.html", "apuntes", "Apuntes")], [("04_arrays/04_arrays_presentacion.html", "Diapositivas")], None),
    ("ud05", "Introducción a las funciones", [("05_funciones/05_funciones.html", "apuntes", "Apuntes")], [("05_funciones/05_funciones_presentacion.html", "Diapositivas")], None),
    ("ud06", "Programación orientada a objetos", [("06_poo/06_poo.html", "apuntes", "Apuntes")],
     [("06_poo/06_poo_presentacion.html", "Diapositivas"), ("06_poo/06_poo_proyecto_libro.html", "Taller guiado: Proyecto Libro"), ("06_poo/06_poo_space_invaders.html", "Taller guiado: ConsoleInvaders")], "06_poo"),
    ("ud07", "Gestión dinámica de memoria y programación funcional",
     [("07_estructuras_dinamicas/07_estructuras_dinamicas.html", "apuntes", "Apuntes: gestión dinámica de memoria"), ("07_estructuras_dinamicas/programacion_funcional.html", "programacion-funcional", "Apuntes: expresiones lambda y LINQ")],
     [("07_estructuras_dinamicas/07_estructuras_dinamicas_presentacion.html", "Diapositivas: gestión dinámica de memoria"), ("07_estructuras_dinamicas/programacion_funcional_presentacion.html", "Diapositivas: lambdas y LINQ")], "07_estructuras_dinamicas"),
    ("ud08", "Manejo de ficheros", [("08_ficheros/08_ficheros.html", "apuntes", "Apuntes")], [("08_ficheros/08_ficheros_presentacion.html", "Diapositivas")], None),
    ("ud09", "Bibliotecas adicionales y Windows Forms",
     [("09_bibliotecas/09_bibliotecas.html", "apuntes", "Apuntes: bibliotecas de uso frecuente"), ("09_bibliotecas/windows_forms/windows_forms.html", "windows-forms", "Apuntes: Windows Forms")],
     [("09_bibliotecas/09_bibliotecas_presentacion.html", "Diapositivas: bibliotecas"), ("09_bibliotecas/windows_forms/windows_forms_presentacion.html", "Diapositivas: Windows Forms")], "09_bibliotecas"),
    ("ud10", "Serialización y persistencia de objetos", [("10_serializacion/tema10_serializacion.html", "apuntes", "Apuntes")], [("10_serializacion/tema10_serializacion_presentacion.html", "Diapositivas")], "10_serializacion"),
    ("ud11", "Acceso a bases de datos (MySQL y MariaDB)", [("11_bases_de_datos/11_bases_de_datos.html", "apuntes", "Apuntes")], [("11_bases_de_datos/11_bases_de_datos_presentacion.html", "Diapositivas")], "11_bases_de_datos"),
    ("ud12", "Consumir una API REST", [], [], "12_api_rest"),
    ("ud13", "Aplicaciones web MVC con ASP.NET Core", [], [], "13_web_mvc"),
]
EXTRA = {  # contenidos de los temas que solo tienen proyectos
    "ud12": ["Peticiones HTTP a un servicio REST desde C#.", "Lectura de respuestas en JSON y conversión a objetos.", "Tres proyectos de ejemplo, uno de ellos de consola y otro con la API de Star Wars."],
    "ud13": ["El patrón modelo, vista y controlador en ASP.NET Core.", "Acceso a la base de datos con Entity Framework Core.", "Acceso a la base de datos con ODBC."],
}


def biblio(paginas):
    L = ["## Bibliografía", ""]
    for f in paginas:
        t = BeautifulSoup((SRC / f).read_text(encoding="utf-8"), "html.parser").title.get_text(strip=True)
        L.append(f"- Cabanes, N., Iborra, N. y Blasco, J. *{t}*. Apuntes de Programación de 1.º DAM y DAW, I.E.S. San Vicente. <{FUENTE}{f}>")
    return L


enlaces = {}
for ud, _, ap, _, _ in TEMAS:
    for f, carpeta, _ in ap:
        enlaces[f] = f"{WEB}{ud}/{carpeta}/"
enlaces["index.html"] = WEB

for n, (ud, titulo, ap, diap, codigo) in enumerate(TEMAS, 1):
    d = DST / "content" / ud
    if d.exists():
        shutil.rmtree(d)
    d.mkdir(parents=True)
    L = [f'+++\ntitle = "Tema {n}. {titulo}"\nweight = {n}\n+++\n']
    if ap:
        s = BeautifulSoup((SRC / ap[0][0]).read_text(encoding="utf-8"), "html.parser")
        sub = s.select_one(".hero-subtitle")
        if sub:
            L.append(sub.get_text(" ", strip=True) + ".\n")
    if ud in EXTRA:
        L.append("### Contenidos\n"); L += [f"- {x}" for x in EXTRA[ud]]; L.append("")
    L.append("### Material del tema\n")
    L += [f"- [{txt}]({ORIG}{f})" for f, txt in diap]
    if codigo:
        L.append(f"- [Proyectos y código de ejemplo]({GIT}{codigo})")
    L.append("")
    if ap:
        L.append("## Apartados del tema\n\n{{% pages display=\"tree\" %}}\n")
    L += biblio([f for f, _, _ in ap] or ["index.html"])
    (d / "_index.md").write_text("\n".join(L) + "\n", encoding="utf-8")
    for k, (f, carpeta, t) in enumerate(ap, 1):
        md = convertir(SRC / f, d / carpeta / "index.md", t, k, enlaces, ORIG, SRC)
        print(ud, carpeta, md.count("\n"), "líneas")
