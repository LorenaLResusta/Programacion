"""Convierte una página de apuntes de fxblascob.github.io (Bootstrap: hero, toc, topic-section, code-block,
exercise-box, solved-item, callout…) en Markdown para Hugo con el tema Relearn.

    python3 -I convertir_fxblascob.py ORIGEN.html DESTINO/index.md --titulo "..." --peso N [--enlaces mapa.json] [--base URL]

- Copia las imágenes que usa la página junto a DESTINO (bundle de Hugo), con la misma ruta relativa.
- Los bloques de código pasan a ```csharp (o sql/xml/json/text según el nombre del fichero).
- Los ejercicios propuestos pasan a citas «**Ejercicios propuestos:**»; las soluciones, a {{% expand %}}.
- Los títulos conservan su id original ({#sec-2-1}), así los enlaces internos #sec-… siguen funcionando.
- --enlaces: JSON {"ruta/original.html": "/ruta/hugo/"} para reescribir enlaces a otras páginas;
  el resto de enlaces relativos .html/.pdf se dirigen a --base + ruta original.
Necesita bs4 y pandoc.
"""
import argparse, json, os, re, shutil, subprocess, sys
from pathlib import Path, PurePosixPath
from bs4 import BeautifulSoup, Comment

LENG = {".sql": "sql", ".xml": "xml", ".json": "json", ".html": "html", ".cshtml": "html", ".txt": "text", ".csv": "text", ".js": "javascript"}


def lenguaje(titulo, codigo):
    t = (titulo or "").strip().lower()
    for ext, l in LENG.items():
        if t.endswith(ext):
            return l
    if re.search(r"\b(salida|resultado|pantalla|consola)\b", t):
        return "text"
    if re.match(r"\s*(select|insert|create|update|delete)\b", codigo, re.I):
        return "sql"
    return "csharp"


def marca(s, texto):
    p = s.new_tag("p"); p.string = texto; return p


def convertir(origen, destino, titulo, peso, enlaces, base, raiz_web=None):
    origen = Path(origen); destino = Path(destino)
    s = BeautifulSoup(origen.read_text(encoding="utf-8"), "html.parser")
    raiz = s.select_one(".container") or s.body
    for c in raiz.find_all(string=lambda t: isinstance(t, Comment)):
        c.extract()
    for sel in ["header.hero", "nav.toc", "footer", "script", "style", "button", ".copy-btn"]:
        for e in raiz.select(sel):
            e.decompose()
    rel_origen = PurePosixPath(os.path.relpath(origen.resolve(), Path(raiz_web or os.getcwd()).resolve()).replace(os.sep, "/"))

    # Bloques de código
    for cb in raiz.select(".code-block"):
        cab = cb.select_one(".code-header span")
        tit = cab.get_text(" ", strip=True) if cab else ""
        pre = cb.find("pre")
        codigo = pre.get_text() if pre else cb.get_text()
        nuevo = s.new_tag("div")
        if tit:
            p = s.new_tag("p"); st = s.new_tag("strong"); st.string = tit; p.append(st); nuevo.append(p)
        np = s.new_tag("pre"); c = s.new_tag("code", attrs={"class": "language-" + lenguaje(tit, codigo)}); c.string = codigo.rstrip("\n"); np.append(c)
        nuevo.append(np)
        cb.replace_with(nuevo)
    for pre in raiz.find_all("pre"):
        if not pre.find("code"):
            c = s.new_tag("code", attrs={"class": "language-text"}); c.string = pre.get_text().rstrip("\n")
            pre.clear(); pre.append(c)
        elif not any(k.startswith("language-") for k in pre.code.get("class", [])):
            pre.code["class"] = ["language-" + lenguaje("", pre.code.get_text())]

    # Ejercicios propuestos
    for box in raiz.select(".exercise-box"):
        t = box.select_one(".exercise-box-title")
        nombre = t.get_text(" ", strip=True).capitalize() if t else "Ejercicios propuestos"
        q = s.new_tag("blockquote")
        p = s.new_tag("p"); st = s.new_tag("strong"); st.string = nombre + ":"; p.append(st); q.append(p)
        ul = s.new_tag("ul")
        items = box.select(".exercise-item")
        for it in items:
            li = s.new_tag("li")
            idt = it.select_one(".exercise-id"); body = it.select_one(".exercise-body") or it
            if idt:
                li.append(idt.get_text(strip=True) + " ")
            for ch in list(body.contents):
                li.append(ch)
            ul.append(li)
        if items:
            q.append(ul)
        else:
            if t:
                t.decompose()
            for ch in list(box.contents):
                q.append(ch)
        box.replace_with(q)

    # Ejercicios resueltos: enunciado visible, solución plegada
    for it in raiz.select(".solved-item"):
        ans = it.select_one(".solved-answer")
        col = ans.find_parent(class_="collapse") if ans else None
        for b in it.select('[data-bs-toggle], a.btn'):
            b.decompose()
        if ans:
            bloque = [marca(s, "@@EXPAND@@")] + list(ans.contents) + [marca(s, "@@/EXPAND@@")]
            (col or ans).replace_with(*bloque)
        badge = it.select_one(".solved-badge")
        if badge:
            badge.replace_with(badge.get_text(strip=True) + ". ")
        it.unwrap()
    for e in raiz.select(".collapse"):
        e.unwrap()

    # Avisos y cajas destacadas
    for e in raiz.select(".callout-important, .callout, .method-example, .relational-box, .class-banner"):
        e.name = "blockquote"; e.attrs = {}

    # Figuras
    for fig in raiz.find_all("figure"):
        img = fig.find("img"); cap = fig.find("figcaption")
        nuevo = s.new_tag("p")
        if img:
            nuevo.append(img)
        fig.replace_with(nuevo)
        if cap:
            em = s.new_tag("em")
            for ch in list(cap.contents):
                em.append(ch)
            pc = s.new_tag("p"); pc.append(em); nuevo.insert_after(pc)

    # Imágenes: copiar al bundle
    for img in raiz.find_all("img"):
        src = img.get("src", "")
        if src and not re.match(r"^(https?:|data:)", src):
            o = (origen.parent / src).resolve()
            if o.is_file():
                d = destino.parent / src
                d.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(o, d)
        for k in list(img.attrs):
            if k not in ("src", "alt", "title"):
                del img[k]

    # Enlaces
    for a in raiz.find_all("a", href=True):
        h = a["href"]
        if re.match(r"^(https?:|mailto:|#)", h):
            continue
        ruta, _, ancla = h.partition("#")
        clave = os.path.normpath(os.path.join(str(rel_origen.parent), ruta)).replace("\\", "/") if ruta else str(rel_origen)
        if clave in enlaces:
            a["href"] = enlaces[clave] + ("#" + ancla if ancla else "")
        elif base:
            a["href"] = base + clave + ("#" + ancla if ancla else "")

    # Títulos: conservar id
    for h in raiz.find_all(["h2", "h3", "h4"]):
        hid = h.get("id") or (h.parent.get("id") if h.parent and h.parent.name == "section" and h.parent.find(["h2"]) is h else None)
        for b in h.select(".badge, .badge-optional"):
            b.replace_with(" (ampliación)" if "ampli" in b.get_text().lower() else "")
        texto = re.sub(r"\s+", " ", h.get_text(" ", strip=True)).replace(" .", ".")
        h.clear(); h.append(texto + (f" @@ID:{hid}@@" if hid else ""))
        h.attrs = {}
    # Subir un nivel si no hay h2 (el h1 es el título de la página)
    for sec in raiz.find_all("section"):
        sec.unwrap()
    for e in raiz.find_all(class_="table-wrap"):
        e.unwrap()
    for e in raiz.find_all(["span", "small", "i"]):
        if not e.get_text(strip=True):
            e.decompose()

    html = "".join(str(x) for x in raiz.contents)
    md = subprocess.run(["pandoc", "-f", "html", "-t", "gfm-raw_html", "--wrap=none"], input=html, capture_output=True, text=True, check=True).stdout
    md = re.sub(r" @@ID:([\w-]+)@@", r" {#\1}", md)
    md = re.sub(r"^@@EXPAND@@\s*$", '{{% details title="Ver solución" %}}', md, flags=re.M)
    md = re.sub(r"^@@/EXPAND@@\s*$", "{{% /details %}}", md, flags=re.M)
    md = md.replace("``` csharp", "```csharp").replace("``` text", "```text").replace("``` sql", "```sql").replace("``` xml", "```xml").replace("``` json", "```json").replace("``` html", "```html").replace("``` javascript", "```javascript")
    md = md.replace("{{% /details %}}\n", "{{% /details %}}\n\n")
    md = re.sub(r"^(Caso \d+)\. ", r"**\1.** ", md, flags=re.M)
    md = re.sub(r"\n{3,}", "\n\n", md).strip() + "\n"
    destino.parent.mkdir(parents=True, exist_ok=True)
    cab = f'+++\ntitle = "{titulo}"\nweight = {peso}\n+++\n\n'
    destino.write_text(cab + md, encoding="utf-8")
    return md


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("origen"); ap.add_argument("destino")
    ap.add_argument("--titulo", required=True); ap.add_argument("--peso", type=int, default=1)
    ap.add_argument("--enlaces"); ap.add_argument("--base", default="")
    ap.add_argument("--raiz", help="carpeta raíz de la web original (por defecto, la actual)")
    a = ap.parse_args()
    enl = json.loads(Path(a.enlaces).read_text(encoding="utf-8")) if a.enlaces else {}
    convertir(a.origen, a.destino, a.titulo, a.peso, enl, a.base, a.raiz)
