
/* =========================================================
   CURATED WITH CARE BY M.
   KOREAN IMPORT MANAGEMENT DASHBOARD
   ========================================================= */

(() => {
  "use strict";

  const VIEWS = [
    {
      name: "korean_import_dashboard_summary",
      title: "Import Overview"
    },
    {
      name: "korean_import_catalogue_dashboard",
      title: "Product Catalogue"
    },
    {
      name: "korean_import_brand_breakdown",
      title: "Brand Directory"
    },
    {
      name: "korean_import_category_breakdown",
      title: "Category Breakdown"
    }
  ];

  const escapeValue = (value) => {
    if (value === null || value === undefined) return "—";

    if (typeof value === "object") {
      return JSON.stringify(value);
    }

    return String(value);
  };

  function addStyles() {
    if (document.getElementById("korean-import-styles")) return;

    const style = document.createElement("style");
    style.id = "korean-import-styles";

    style.textContent = `
      #korean-import-management {
        margin-top: 40px;
      }

      #korean-import-management .ki-heading {
        margin-bottom: 22px;
      }

      #korean-import-management .ki-heading h2 {
        margin: 0 0 8px;
        font-family: var(--admin-heading-font, Georgia, serif);
        font-size: 34px;
        font-weight: 500;
        color: var(--admin-plum, #48243D);
      }

      #korean-import-management .ki-heading p {
        color: var(--admin-muted, #81766F);
        font-size: 11px;
      }

      #korean-import-management .ki-status {
        margin: 12px 0 20px;
        font-size: 11px;
        color: var(--admin-muted, #81766F);
      }

      #korean-import-management .ki-stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 12px;
        margin-bottom: 22px;
      }

      #korean-import-management .ki-stat {
        background: #fff;
        border: 1px solid var(--admin-border, #ddd);
        padding: 18px;
        min-width: 0;
      }

      #korean-import-management .ki-stat span {
        display: block;
        font-size: 9px;
        text-transform: uppercase;
        letter-spacing: 1px;
        color: var(--admin-muted, #81766F);
        overflow-wrap: anywhere;
      }

      #korean-import-management .ki-stat strong {
        display: block;
        margin-top: 8px;
        font-family: var(--admin-heading-font, Georgia, serif);
        font-size: 29px;
        font-weight: 500;
        color: var(--admin-plum, #48243D);
        overflow-wrap: anywhere;
      }

      #korean-import-management .ki-panel {
        margin-bottom: 20px;
        padding: 22px;
        background: #fff;
        border: 1px solid var(--admin-border, #ddd);
      }

      #korean-import-management .ki-panel h3 {
        margin: 0 0 14px;
        font-family: var(--admin-heading-font, Georgia, serif);
        font-size: 25px;
        font-weight: 500;
        color: var(--admin-plum, #48243D);
      }

      #korean-import-management .ki-search {
        display: block;
        width: 100%;
        max-width: 420px;
        box-sizing: border-box;
        padding: 12px;
        margin-bottom: 20px;
        border: 1px solid var(--admin-border, #ddd);
        border-radius: 0;
        background: #fff;
        color: var(--admin-text, #382A32);
        font: inherit;
      }

      #korean-import-management .ki-search:focus {
        outline: 2px solid var(--admin-plum, #48243D);
        outline-offset: 2px;
      }

      #korean-import-management .ki-brand-sector {
        margin-bottom: 30px;
      }

      #korean-import-management .ki-brand-sector-heading {
        margin: 0 0 16px;
        padding-bottom: 10px;
        border-bottom: 1px solid var(--admin-border, #ddd);
        color: var(--admin-plum, #48243D);
        font-family: var(--admin-heading-font, Georgia, serif);
        font-size: 24px;
        font-weight: 500;
      }

      #korean-import-management .ki-brand-directory {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(135px, 1fr));
        gap: 12px;
      }

      #korean-import-management .ki-brand-directory-card {
        display: flex;
        min-width: 0;
        min-height: 100px;
        box-sizing: border-box;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 15px 10px;
        border: 1px solid var(--admin-border, #ddd);
        background: #fff;
        color: var(--admin-plum, #48243D);
        text-align: center;
        text-decoration: none;
        transition: border-color .2s ease, background .2s ease;
      }

      #korean-import-management .ki-brand-directory-card:hover {
        border-color: var(--admin-plum, #48243D);
        background: var(--admin-ivory, #F7F4EE);
      }

      #korean-import-management .ki-brand-directory-card h4 {
        margin: 0;
        font-family: var(--admin-heading-font, Georgia, serif);
        font-size: 17px;
        font-weight: 500;
        overflow-wrap: anywhere;
      }

      #korean-import-management .ki-brand-directory-card p {
        margin: 7px 0 0;
        color: var(--admin-muted, #81766F);
        font-size: 10px;
      }

      #korean-import-management .ki-brand-sector[hidden],
      #korean-import-management .ki-brand-directory-card[hidden] {
        display: none !important;
      }

      #korean-import-management .ki-table-wrap {
        width: 100%;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
      }

      #korean-import-management table {
        width: 100%;
        min-width: 900px;
        border-collapse: collapse;
        table-layout: auto;
        font-size: 11px;
      }

      #korean-import-management th,
      #korean-import-management td {
        min-width: 115px;
        max-width: 260px;
        padding: 11px 12px;
        text-align: left;
        vertical-align: top;
        border-bottom: 1px solid var(--admin-soft-border, #eee);
        overflow-wrap: anywhere;
        white-space: normal;
        line-height: 1.7;
      }

      #korean-import-management th {
        color: var(--admin-plum, #48243D);
        background: var(--admin-ivory, #F7F4EE);
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: .5px;
      }

      #korean-import-management .ki-error {
        color: #9b3434;
        font-size: 11px;
      }

      #korean-import-management .ki-empty {
        color: var(--admin-muted, #81766F);
        font-size: 11px;
      }

      #korean-import-management .ki-refresh {
        margin: 0 0 18px;
        padding: 10px 16px;
        border: 1px solid var(--admin-border, #ddd);
        background: #fff;
        color: var(--admin-plum, #48243D);
        cursor: pointer;
      }

      #korean-import-management .ki-refresh:disabled {
        opacity: .6;
        cursor: wait;
      }

      @media (max-width: 650px) {
        #korean-import-management .ki-panel {
          padding: 17px 13px;
        }

        #korean-import-management .ki-heading h2 {
          font-size: 29px;
        }

        #korean-import-management .ki-brand-directory {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 9px;
        }

        #korean-import-management .ki-brand-directory-card {
          min-height: 90px;
          padding: 12px 8px;
        }

        #korean-import-management .ki-brand-directory-card h4 {
          font-size: 15px;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
      element.className = className;
    }

    if (text !== undefined) {
      element.textContent = text;
    }

    return element;
  }

  function renderTable(container, rows) {
    container.replaceChildren();

    if (!rows || rows.length === 0) {
      container.appendChild(
        createElement(
          "p",
          "ki-empty",
          "No records are currently available."
        )
      );
      return;
    }

    const columns = Object.keys(rows[0]);
    const wrapper = createElement("div", "ki-table-wrap");
    const table = document.createElement("table");
    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");

    columns.forEach((column) => {
      headerRow.appendChild(
        createElement("th", "", column.replaceAll("_", " "))
      );
    });

    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");

    rows.forEach((row) => {
      const tr = document.createElement("tr");

      columns.forEach((column) => {
        const td = document.createElement("td");
        td.textContent = escapeValue(row[column]);
        tr.appendChild(td);
      });

      tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    wrapper.appendChild(table);
    container.appendChild(wrapper);
  }

  function renderCatalogueCards(container, rows) {
    container.replaceChildren();

    if (!rows || rows.length === 0) {
      container.appendChild(
        createElement(
          "p",
          "ki-empty",
          "No brands or products are available."
        )
      );
      return;
    }

    const findField = (row, names) => {
      const key = Object.keys(row).find((field) =>
        names.includes(field.toLowerCase())
      );

      return key ? row[key] : null;
    };

    const sectors = [
      "Skincare",
      "Makeup",
      "Haircare",
      "Beauty Devices"
    ];

    const groups = new Map();

    rows.forEach((product) => {
      const category = String(
        findField(product, ["product_category", "category"]) || "Other"
      ).trim();

      const brand = String(
        findField(product, ["brand_name", "brand"]) || "Unassigned Brand"
      ).trim();

      if (!groups.has(category)) {
        groups.set(category, new Map());
      }

      const brands = groups.get(category);
      brands.set(brand, (brands.get(brand) || 0) + 1);
    });

    const orderedCategories = [
      ...sectors.filter((category) => groups.has(category)),
      ...[...groups.keys()]
        .filter((category) => !sectors.includes(category))
        .sort()
    ];

    orderedCategories.forEach((category) => {
      const section = createElement("section", "ki-brand-sector");

      section.appendChild(
        createElement(
          "h3",
          "ki-brand-sector-heading",
          category + " Brands"
        )
      );

      const directory = createElement("div", "ki-brand-directory");

      [...groups.get(category).entries()]
        .sort((a, b) => a[0].localeCompare(b[0]))
        .forEach(([brand, count]) => {
          const card = createElement("a", "ki-brand-directory-card");

          card.dataset.initial = brand.charAt(0).toUpperCase();
          card.dataset.search = brand.toLowerCase();

          card.href =
            "korean-brand-directory.html?brand=" +
            encodeURIComponent(brand);

          card.appendChild(createElement("h4", "", brand));
          card.appendChild(
            createElement("p", "", `${count} products`)
          );

          directory.appendChild(card);
        });

      section.appendChild(directory);
      container.appendChild(section);
    });
  }

  function renderSummary(container, rows) {
    container.replaceChildren();

    if (!rows || !rows.length) {
      container.appendChild(
        createElement(
          "p",
          "ki-empty",
          "No overview data is available."
        )
      );
      return;
    }

    const stats = createElement("div", "ki-stats");
    const summary = rows[0];

    Object.entries(summary).forEach(([key, value]) => {
      if (typeof value !== "number") return;

      const card = createElement("div", "ki-stat");

      card.appendChild(
        createElement("span", "", key.replaceAll("_", " "))
      );

      card.appendChild(
        createElement("strong", "", escapeValue(value))
      );

      stats.appendChild(card);
    });

    if (!stats.children.length) {
      renderTable(container, rows);
      return;
    }

    container.appendChild(stats);
  }

  async function loadView(view) {
    const { data, error } = await supabaseClient
      .from(view.name)
      .select("*");

    if (error) {
      throw new Error(error.message);
    }

    return data || [];
  }

  async function loadDashboard(root) {
    const status = root.querySelector("#ki-status");
    const refreshButton = root.querySelector("#ki-refresh");

    status.textContent = "Loading Korean import information…";
    refreshButton.disabled = true;

    for (const view of VIEWS) {
      const panel = root.querySelector(
        `[data-view="${view.name}"]`
      );

      const content = panel.querySelector(".ki-content");

      try {
        const rows = await loadView(view);

        if (view.name === "korean_import_dashboard_summary") {
          renderSummary(content, rows);
        } else if (
          view.name === "korean_import_catalogue_dashboard"
        ) {
          renderCatalogueCards(content, rows);
        } else {
          renderTable(content, rows);
        }

        panel.dataset.loaded = "true";
      } catch (error) {
        content.replaceChildren(
          createElement(
            "p",
            "ki-error",
            `Could not load this section: ${error.message}`
          )
        );
      }
    }

    const loaded = VIEWS.filter((view) => {
      const panel = root.querySelector(
        `[data-view="${view.name}"]`
      );

      return panel.dataset.loaded === "true";
    }).length;

    status.textContent =
      `${loaded} of ${VIEWS.length} dashboard sections loaded.`;

    refreshButton.disabled = false;
  }

  function createDashboard() {
    if (typeof supabaseClient === "undefined") {
      console.error("Supabase client was not found.");
      return;
    }

    const main = document.querySelector("main");

    if (!main) {
      console.error("Admin dashboard main section was not found.");
      return;
    }

    if (document.getElementById("korean-import-management")) {
      return;
    }

    addStyles();

    const root = createElement("section");
    root.id = "korean-import-management";

    const heading = createElement("div", "ki-heading");

    heading.appendChild(
      createElement("h2", "", "Korean Import Management")
    );

    heading.appendChild(
      createElement(
        "p",
        "",
        "A separate workspace for researching brands, products and import readiness."
      )
    );

    const status = createElement("p", "ki-status", "");
    status.id = "ki-status";

    const refresh = createElement(
      "button",
      "ki-refresh",
      "Refresh Data"
    );

    refresh.id = "ki-refresh";
    refresh.type = "button";

    refresh.addEventListener("click", () => {
      loadDashboard(root);
    });

    root.append(heading, status, refresh);

   
    const discoverTest = createElement(
      "button",
      "ki-refresh",
      "Test Image Discovery — IMP-0012"
    );

    discoverTest.type = "button";

    discoverTest.addEventListener("click", async () => {
      discoverTest.disabled = true;
      status.textContent = "Searching for the Anua product image…";

      try {
        const { data, error } = await supabaseClient.functions.invoke(
          "discover-product-images",
          {
            body: {
              catalogue_code: "IMP-0012"
            }
          }
        );

        if (error) {
          let message = error.message;

          if (error.context?.json) {
            try {
              const details = await error.context.json();
              message = details.error || JSON.stringify(details);
            } catch (_) {}
          }

          throw new Error(message);
        }

        status.textContent = data.success
          ? "Image candidate saved for IMP-0012. Check the candidate table."
          : "Response: " + JSON.stringify(data);

      } catch (error) {
        status.textContent = "Image discovery failed: " + error.message;
      } finally {
        discoverTest.disabled = false;
      }
    });

    root.appendChild(discoverTest);

    VIEWS.forEach((view) => {
      const panel = createElement("section", "ki-panel");
      panel.dataset.view = view.name;

      panel.appendChild(
        createElement("h3", "", view.title)
      );

      const content = createElement("div", "ki-content");

      content.appendChild(
        createElement("p", "ki-empty", "Waiting for data…")
      );

      panel.appendChild(content);
      root.appendChild(panel);
    });

    main.appendChild(root);

    const catalogueSearch = document.createElement("input");

    catalogueSearch.type = "search";
    catalogueSearch.className = "ki-search";
    catalogueSearch.placeholder = "Search brands…";

    catalogueSearch.setAttribute(
      "aria-label",
      "Search brands"
    );

    const cataloguePanel = root.querySelector(
      '[data-view="korean_import_catalogue_dashboard"]'
    );

    cataloguePanel.insertBefore(
      catalogueSearch,
      cataloguePanel.querySelector(".ki-content")
    );

    catalogueSearch.addEventListener("input", () => {
      const query = catalogueSearch.value.trim().toLowerCase();

      const cards = cataloguePanel.querySelectorAll(
        ".ki-brand-directory-card"
      );

      cards.forEach((card) => {
        card.hidden = !card.dataset.search.includes(query);
      });

      cataloguePanel
        .querySelectorAll(".ki-brand-sector")
        .forEach((section) => {
          const visibleCards = section.querySelectorAll(
            ".ki-brand-directory-card:not([hidden])"
          );

          section.hidden = visibleCards.length === 0;
        });
    });

    loadDashboard(root);
  }

  function start() {
    if (typeof supabaseClient === "undefined") {
      console.error("Supabase client is unavailable.");
      return;
    }

    createDashboard();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
