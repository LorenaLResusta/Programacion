(function () {
  "use strict";

  var data = window.SITE_DATA;
  if (!data || !Array.isArray(data.pages)) return;

  var body = document.body;
  var pageId = body.getAttribute("data-page-id") || "home";
  var rawRoot = body.getAttribute("data-site-root") || ".";
  var rootPrefix = rawRoot.replace(/\/+$/, "");

  function resolveUrl(relPath) {
    if (!relPath) return rootPrefix + "/index.html";
    return rootPrefix + "/" + relPath.replace(/^\/+/, "");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  // -------------------------------------------------------------------------
  // 0. Tema claro / oscuro (Bootstrap 5.3 data-bs-theme)
  // -------------------------------------------------------------------------
  var THEME_KEY = "portal_prog_theme";
  function getInitialTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch (e) {}
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-bs-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
    var icon = document.getElementById("themeToggleIcon");
    var btn = document.getElementById("themeToggleBtn");
    if (icon) {
      icon.className = theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
    }
    if (btn) {
      var label = theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro";
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    }
  }

  var activeTheme = getInitialTheme();
  document.documentElement.setAttribute("data-bs-theme", activeTheme);

  var pagesById = {};
  data.pages.forEach(function (p) {
    pagesById[p.id] = p;
  });

  var currentPage = pagesById[pageId] || null;
  var isHome = pageId === "home";

  // Recordar última lectura para el banner en portada
  if (currentPage) {
    try {
      localStorage.setItem(
        "temario_csharp_last_page",
        JSON.stringify({
          id: currentPage.id,
          title: currentPage.title,
          badge: currentPage.badge,
          path: currentPage.path,
          ts: Date.now()
        })
      );
    } catch (e) {}
  }

  // -------------------------------------------------------------------------
  // 1. Barra superior fija (Bootstrap 5.3 navbar sticky-top)
  // -------------------------------------------------------------------------
  var crumbHtml = "";
  if (currentPage) {
    crumbHtml =
      '<span class="text-body-tertiary d-none d-md-inline" aria-hidden="true">/</span>' +
      '<span class="text-body-secondary small fw-semibold text-truncate d-none d-md-inline" style="max-width: 320px;" title="' +
      escapeHtml(currentPage.title) +
      '">' +
      escapeHtml(currentPage.shortTitle || currentPage.title) +
      "</span>";
  }

  var relatedHtml = "";
  if (currentPage && currentPage.related && pagesById[currentPage.related.id]) {
    var relPage = pagesById[currentPage.related.id];
    relatedHtml =
      '<a class="btn btn-sm btn-outline-primary rounded-pill d-inline-flex align-items-center gap-1 fw-semibold" href="' +
      escapeHtml(resolveUrl(relPage.path)) +
      '" title="' +
      escapeHtml(relPage.title) +
      '">' +
      '<i class="bi bi-arrow-left-right" aria-hidden="true"></i>' +
      "<span>" +
      escapeHtml(currentPage.related.label) +
      "</span></a>";
  }

  var togglerCls = isHome
    ? "navbar-toggler d-lg-none border-0 p-1 me-1"
    : "navbar-toggler border-0 p-1 me-1";

  var navbar = document.createElement("nav");
  navbar.className = "navbar sticky-top bg-body border-bottom shadow-sm py-2 portal-no-print";
  navbar.setAttribute("aria-label", "Navegación principal del portal");
  navbar.innerHTML =
    '<div class="container-xxl d-flex align-items-center justify-content-between gap-2">' +
    '  <div class="d-flex align-items-center gap-2 min-w-0">' +
    '    <button class="' +
    togglerCls +
    '" type="button" data-bs-toggle="offcanvas" data-bs-target="#courseSidebar" aria-controls="courseSidebar" aria-label="Abrir menú de unidades">' +
    '      <span class="navbar-toggler-icon"></span>' +
    "    </button>" +
    '    <a class="navbar-brand d-flex align-items-center gap-2 fw-bold mb-0 me-1 text-body" href="' +
    escapeHtml(resolveUrl("index.html")) +
    '" title="Ir a la portada del temario">' +
    '      <span class="portal-brand-mark d-inline-flex align-items-center justify-content-center rounded-2 text-white fw-bold shadow-sm">C#</span>' +
    '      <span class="fs-6">Programación 1º DAM</span>' +
    "    </a>" +
    crumbHtml +
    "  </div>" +
    '  <div class="d-flex align-items-center gap-2 flex-shrink-0">' +
    relatedHtml +
    '    <button type="button" class="btn btn-sm btn-outline-secondary d-inline-flex align-items-center gap-2" id="siteSearchTrigger" aria-label="Buscar en el temario">' +
    '      <i class="bi bi-search" aria-hidden="true"></i>' +
    '      <span class="d-none d-sm-inline">Buscar</span>' +
    '      <kbd class="d-none d-md-inline bg-body-tertiary text-body-secondary border rounded px-1 py-0 small">Ctrl+K</kbd>' +
    "    </button>" +
    '    <button type="button" class="btn btn-sm btn-outline-secondary d-inline-flex align-items-center justify-content-center" id="themeToggleBtn" aria-label="Cambiar tema">' +
    '      <i class="bi ' +
    (activeTheme === "dark" ? "bi-sun-fill" : "bi-moon-stars-fill") +
    '" id="themeToggleIcon" aria-hidden="true"></i>' +
    "    </button>" +
    "  </div>" +
    "</div>" +
    '<div class="reading-progress-track" aria-hidden="true"><div class="reading-progress-bar" id="siteProgressBar"></div></div>';

  // -------------------------------------------------------------------------
  // 2. Shell Bootstrap: Sidebar fijo en escritorio + Offcanvas en móvil
  // -------------------------------------------------------------------------
  var groups = [
    { id: "eval1", label: "1ª Evaluación", sub: "Fundamentos de C#", badge: "text-bg-primary" },
    { id: "eval2", label: "2ª Evaluación", sub: "POO, Colecciones y Bibliotecas", badge: "text-bg-info" },
    { id: "eval3", label: "3ª Evaluación", sub: "Ficheros, Persistencia y BD", badge: "text-bg-success" }
  ];

  var sidebarLinksHtml =
    '<div class="mb-3">' +
    '  <a class="portal-nav-link d-flex align-items-center gap-2 px-2 py-2 rounded-2 text-decoration-none small' +
    (isHome ? " active" : "") +
    '" href="' +
    escapeHtml(resolveUrl("index.html")) +
    '">' +
    '    <i class="bi bi-house-door-fill text-primary" aria-hidden="true"></i>' +
    "    <span>Portada e índice general</span>" +
    "  </a>" +
    "</div>";

  groups.forEach(function (g) {
    var items = data.pages.filter(function (p) {
      return p.group === g.id;
    });
    if (!items.length) return;
    sidebarLinksHtml +=
      '<div class="mb-3">' +
      '  <div class="px-2 pb-1 mb-1 border-bottom d-flex align-items-center justify-content-between">' +
      '    <span class="text-uppercase fw-bold text-body-secondary" style="font-size: 0.72rem; letter-spacing: 0.05em;">' +
      escapeHtml(g.label) +
      "</span>" +
      "  </div>" +
      '  <ul class="list-unstyled mb-0 d-flex flex-column gap-1">';
    items.forEach(function (p) {
      var activeCls = p.id === pageId ? " active" : "";
      var indentCls = p.isComplement ? " ps-3" : "";
      var pillCls =
        p.id === pageId
          ? "badge text-bg-primary"
          : p.isComplement
          ? "badge bg-info-subtle text-info-emphasis border border-info-subtle"
          : "badge bg-body-secondary text-body-emphasis";
      sidebarLinksHtml +=
        "    <li>" +
        '      <a class="portal-nav-link d-flex align-items-center gap-2 px-2 py-1 rounded-2 text-decoration-none small' +
        activeCls +
        indentCls +
        '" href="' +
        escapeHtml(resolveUrl(p.path)) +
        '"' +
        (p.id === pageId ? ' aria-current="page"' : "") +
        ">" +
        '        <span class="' +
        pillCls +
        ' flex-shrink-0" style="min-width: 2.2rem;">' +
        escapeHtml(p.pill) +
        "</span>" +
        '        <span class="text-truncate" title="' +
        escapeHtml(p.title) +
        '">' +
        escapeHtml(p.shortTitle || p.title) +
        "</span>" +
        "      </a>" +
        "    </li>";
    });
    sidebarLinksHtml += "  </ul></div>";
  });

  var shell = document.createElement("div");
  shell.className = isHome ? "container-xxl py-4" : "container py-4";
  if (!isHome) {
    shell.style.maxWidth = "980px";
  }

  var sidebar = document.createElement("aside");
  sidebar.className = isHome
    ? "portal-sidebar offcanvas-lg offcanvas-start bg-body border rounded-3 shadow-sm p-lg-3 portal-no-print"
    : "offcanvas offcanvas-start bg-body portal-no-print";
  sidebar.id = "courseSidebar";
  sidebar.setAttribute("tabindex", "-1");
  sidebar.setAttribute("aria-labelledby", "courseSidebarLabel");

  var desktopSidebarHeading = isHome
    ? '  <div class="d-none d-lg-flex align-items-center justify-content-between pb-2 mb-2 border-bottom">' +
      '    <span class="fw-bold small text-body-emphasis"><i class="bi bi-journal-code me-1 text-primary"></i>Unidades del curso</span>' +
      '    <span class="badge rounded-pill text-bg-light border text-body-secondary">13</span>' +
      "  </div>"
    : "";

  sidebar.innerHTML =
    '<div class="offcanvas-header border-bottom">' +
    '  <div>' +
    '    <h2 class="offcanvas-title fs-6 fw-bold mb-0" id="courseSidebarLabel">Temario 1º DAM</h2>' +
    '    <div class="small text-body-secondary">Programación en C# / .NET</div>' +
    "  </div>" +
    '  <button type="button" class="btn-close" data-bs-dismiss="offcanvas" data-bs-target="#courseSidebar" aria-label="Cerrar menú"></button>' +
    "</div>" +
    '<div class="offcanvas-body d-block ' +
    (isHome ? "p-3 p-lg-0" : "p-3") +
    '">' +
    desktopSidebarHeading +
    sidebarLinksHtml +
    "</div>";

  var mainEl = document.createElement("main");
  mainEl.className = "flex-grow-1 min-w-0";

  // Mover el contenedor principal existente de la página dentro de <main>
  var existingContainer = body.querySelector(":scope > .container");
  if (existingContainer) {
    existingContainer.classList.remove("container");
    existingContainer.classList.add("w-100");
    mainEl.appendChild(existingContainer);
  }

  if (isHome) {
    var layout = document.createElement("div");
    layout.className = "d-lg-flex gap-4 align-items-start";
    layout.appendChild(sidebar);
    layout.appendChild(mainEl);
    shell.appendChild(layout);
  } else {
    shell.appendChild(mainEl);
    body.appendChild(sidebar);
  }

  body.insertBefore(shell, body.firstChild);
  body.insertBefore(navbar, shell);

  applyTheme(activeTheme);

  var themeBtn = document.getElementById("themeToggleBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      activeTheme = activeTheme === "dark" ? "light" : "dark";
      applyTheme(activeTheme);
    });
  }

  // -------------------------------------------------------------------------
  // 3. Búsqueda global (Ctrl+K) usando Modal nativo de Bootstrap 5.3
  // -------------------------------------------------------------------------
  var searchEntries = [];
  data.pages.forEach(function (p) {
    searchEntries.push({
      type: p.isComplement ? "Complemento" : "Tema",
      title: p.title,
      meta: p.subtitle || p.badge,
      href: resolveUrl(p.path),
      searchText: normalizeText(
        p.title + " " + (p.subtitle || "") + " " + (p.badge || "") + " " + (p.keywords || "")
      ),
      priority: 2
    });
    if (Array.isArray(p.sections)) {
      p.sections.forEach(function (sec) {
        searchEntries.push({
          type: p.pill,
          title: sec.text,
          meta: p.shortTitle || p.title,
          href: resolveUrl(p.path) + (sec.id ? "#" + sec.id : ""),
          searchText: normalizeText(sec.text + " " + p.title + " " + p.pill),
          priority: 1
        });
      });
    }
  });

  window.siteSearchQuery = function (query, limit) {
    var q = normalizeText(query).trim();
    var maxItems = limit || 24;
    if (!q) {
      return searchEntries
        .filter(function (e) {
          return e.priority === 2;
        })
        .slice(0, maxItems);
    }
    var terms = q.split(/\s+/).filter(Boolean);
    var scored = [];
    for (var i = 0; i < searchEntries.length; i++) {
      var entry = searchEntries[i];
      var match = true;
      for (var t = 0; t < terms.length; t++) {
        if (entry.searchText.indexOf(terms[t]) === -1) {
          match = false;
          break;
        }
      }
      if (!match) continue;
      var normTitle = normalizeText(entry.title);
      var score = entry.priority * 10;
      if (normTitle.indexOf(q) !== -1) score += 25;
      if (normTitle.indexOf(terms[0]) === 0) score += 15;
      scored.push({ entry: entry, score: score });
    }
    scored.sort(function (a, b) {
      return b.score - a.score;
    });
    return scored.slice(0, maxItems).map(function (s) {
      return s.entry;
    });
  };

  var modalWrap = document.createElement("div");
  modalWrap.className = "modal fade portal-no-print";
  modalWrap.id = "siteSearchModal";
  modalWrap.setAttribute("tabindex", "-1");
  modalWrap.setAttribute("aria-labelledby", "siteSearchModalLabel");
  modalWrap.setAttribute("aria-hidden", "true");
  modalWrap.innerHTML =
    '<div class="modal-dialog modal-lg modal-dialog-scrollable">' +
    '  <div class="modal-content shadow-lg border">' +
    '    <div class="modal-header py-2 px-3 gap-2">' +
    '      <i class="bi bi-search text-body-secondary fs-5" aria-hidden="true"></i>' +
    '      <label for="siteSearchInput" id="siteSearchModalLabel" class="visually-hidden">Buscar en todo el temario</label>' +
    '      <input type="text" class="form-control border-0 shadow-none bg-transparent" id="siteSearchInput" placeholder="Buscar tema o apartado (ej. LINQ, MySQL, override, StreamReader, JSON)..." autocomplete="off">' +
    '      <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>' +
    "    </div>" +
    '    <div class="modal-body p-2" id="siteSearchResults" style="max-height: 56vh;"></div>' +
    '    <div class="modal-footer py-2 px-3 bg-body-tertiary justify-content-between small text-body-secondary">' +
    "      <span>Usa &uarr; &darr; para navegar y Enter para abrir</span>" +
    '      <span id="siteSearchCount"></span>' +
    "    </div>" +
    "  </div>" +
    "</div>";

  body.appendChild(modalWrap);

  var searchInput = document.getElementById("siteSearchInput");
  var searchResultsEl = document.getElementById("siteSearchResults");
  var searchCountEl = document.getElementById("siteSearchCount");
  var searchTrigger = document.getElementById("siteSearchTrigger");
  var bsSearchModal = window.bootstrap && window.bootstrap.Modal ? new window.bootstrap.Modal(modalWrap) : null;
  var currentResults = [];
  var selectedIdx = 0;

  function renderSearchResults(query) {
    currentResults = window.siteSearchQuery(query, 28);
    selectedIdx = 0;
    searchCountEl.textContent =
      currentResults.length + (currentResults.length === 1 ? " resultado" : " resultados");

    if (!currentResults.length) {
      searchResultsEl.innerHTML =
        '<div class="text-center text-body-secondary py-4">No se encontraron temas ni apartados para <strong>' +
        escapeHtml(query) +
        "</strong>.</div>";
      return;
    }

    searchResultsEl.innerHTML =
      '<div class="list-group list-group-flush">' +
      currentResults
        .map(function (item, idx) {
          return (
            '<a class="list-group-item list-group-item-action border-0 rounded-2 d-flex align-items-center justify-content-between gap-3 py-2 px-3 search-result-item' +
            (idx === 0 ? " active" : "") +
            '" href="' +
            escapeHtml(item.href) +
            '" data-idx="' +
            idx +
            '">' +
            '  <div class="min-w-0">' +
            '    <div class="fw-semibold text-truncate">' +
            escapeHtml(item.title) +
            "</div>" +
            '    <div class="small text-body-secondary text-truncate">' +
            escapeHtml(item.meta) +
            "</div>" +
            "  </div>" +
            '  <span class="badge rounded-pill text-bg-secondary flex-shrink-0">' +
            escapeHtml(item.type) +
            "</span>" +
            "</a>"
          );
        })
        .join("") +
      "</div>";
  }

  function updateSelected(newIdx) {
    var items = searchResultsEl.querySelectorAll(".search-result-item");
    if (!items.length) return;
    if (newIdx < 0) newIdx = items.length - 1;
    if (newIdx >= items.length) newIdx = 0;
    if (items[selectedIdx]) items[selectedIdx].classList.remove("active");
    selectedIdx = newIdx;
    items[selectedIdx].classList.add("active");
    items[selectedIdx].scrollIntoView({ block: "nearest" });
  }

  function openSearch(prefill) {
    if (typeof prefill === "string") searchInput.value = prefill;
    renderSearchResults(searchInput.value);
    if (bsSearchModal) bsSearchModal.show();
  }

  modalWrap.addEventListener("shown.bs.modal", function () {
    searchInput.focus();
    searchInput.select();
  });

  if (searchTrigger) {
    searchTrigger.addEventListener("click", function () {
      openSearch();
    });
  }

  searchInput.addEventListener("input", function () {
    renderSearchResults(searchInput.value);
  });

  searchInput.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      updateSelected(selectedIdx + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      updateSelected(selectedIdx - 1);
    } else if (e.key === "Enter") {
      var active = searchResultsEl.querySelector(".search-result-item.active");
      if (active) {
        e.preventDefault();
        window.location.href = active.getAttribute("href");
      }
    }
  });

  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (modalWrap.classList.contains("show")) {
        if (bsSearchModal) bsSearchModal.hide();
      } else {
        openSearch();
      }
    }
  });

  // -------------------------------------------------------------------------
  // 4. Paginación inferior (Anterior / Índice general / Siguiente)
  // -------------------------------------------------------------------------
  if (currentPage) {
    var prevPage = currentPage.prev ? pagesById[currentPage.prev] : null;
    var nextPage = currentPage.next ? pagesById[currentPage.next] : null;

    var pager = document.createElement("nav");
    pager.className = "row g-3 my-4 portal-no-print";
    pager.setAttribute("aria-label", "Navegación entre unidades");

    var prevCol = prevPage
      ? '<div class="col-md-5">' +
        '  <a class="card h-100 text-decoration-none shadow-sm portal-card-hover" href="' +
        escapeHtml(resolveUrl(prevPage.path)) +
        '">' +
        '    <div class="card-body py-3 px-3">' +
        '      <div class="small text-uppercase fw-bold text-body-secondary mb-1"><i class="bi bi-arrow-left me-1"></i>Anterior</div>' +
        '      <div class="fw-bold text-body">' +
        escapeHtml(prevPage.shortTitle || prevPage.title) +
        "</div>" +
        "    </div>" +
        "  </a>" +
        "</div>"
      : '<div class="col-md-5 d-none d-md-block"></div>';

    var homeCol =
      '<div class="col-md-2">' +
      '  <a class="card h-100 text-decoration-none bg-primary-subtle border-primary-subtle shadow-sm portal-card-hover d-flex align-items-center justify-content-center text-center" href="' +
      escapeHtml(resolveUrl("index.html")) +
      '">' +
      '    <div class="card-body py-3 px-2 d-flex flex-column align-items-center justify-content-center">' +
      '      <i class="bi bi-grid-fill text-primary mb-1" aria-hidden="true"></i>' +
      '      <span class="small fw-bold text-primary-emphasis">Índice</span>' +
      "    </div>" +
      "  </a>" +
      "</div>";

    var nextCol = nextPage
      ? '<div class="col-md-5">' +
        '  <a class="card h-100 text-decoration-none shadow-sm portal-card-hover text-md-end" href="' +
        escapeHtml(resolveUrl(nextPage.path)) +
        '">' +
        '    <div class="card-body py-3 px-3">' +
        '      <div class="small text-uppercase fw-bold text-body-secondary mb-1">Siguiente<i class="bi bi-arrow-right ms-1"></i></div>' +
        '      <div class="fw-bold text-body">' +
        escapeHtml(nextPage.shortTitle || nextPage.title) +
        "</div>" +
        "    </div>" +
        "  </a>" +
        "</div>"
      : '<div class="col-md-5 d-none d-md-block"></div>';

    pager.innerHTML = prevCol + homeCol + nextCol;

    var footer = mainEl.querySelector("footer");
    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(pager, footer);
    }
  }

  // -------------------------------------------------------------------------
  // 5. Pie de página institucional global
  // -------------------------------------------------------------------------
  if (!document.getElementById("portalGlobalFooter")) {
    var globalFooter = document.createElement("footer");
    globalFooter.id = "portalGlobalFooter";
    globalFooter.className = "portal-site-footer text-white text-center small py-2 px-3 mt-4";
    globalFooter.innerHTML =
      "&copy; Nacho Cabanes, Nacho Iborra y Javier Blasco &mdash; I.E.S. San Vicente";
    if (shell && shell.parentNode) {
      shell.parentNode.insertBefore(globalFooter, shell.nextSibling);
    } else {
      body.appendChild(globalFooter);
    }
  }

  // -------------------------------------------------------------------------
  // 6. Botón flotante Volver arriba + barra de progreso de lectura
  // -------------------------------------------------------------------------
  var backTop = document.createElement("button");
  backTop.type = "button";
  backTop.className =
    "btn btn-primary rounded-circle shadow portal-back-top d-inline-flex align-items-center justify-content-center portal-no-print";
  backTop.setAttribute("aria-label", "Volver al inicio de la página");
  backTop.setAttribute("title", "Volver arriba");
  backTop.innerHTML = '<i class="bi bi-chevron-up fs-5" aria-hidden="true"></i>';
  body.appendChild(backTop);

  backTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  var progressBar = document.getElementById("siteProgressBar");
  function onScroll() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    var docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    if (progressBar) progressBar.style.width = pct.toFixed(1) + "%";
    backTop.classList.toggle("visible", scrollTop > 380);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
