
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
        width: 100%;
        max-width: 420px;
        padding: 12px;
        margin-bottom: 16px;
        border: 1px solid var(--admin-border, #ddd);
        background: #fff;
        color: var(--admin-text, #382A32);
      }


#korean-import-management .ki-brand-group {
  margin-bottom: 32px;
}

#korean-import-management .ki-brand-heading {
  margin: 0 0 18px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--admin-border, #ddd);
  color: var(--admin-plum, #48243D);
  font-family: var(--admin-heading-font, Georgia, serif);
  font-size: 29px;
  font-weight: 500;
}

#korean-import-management .ki-category-group {
  margin: 0 0 24px 12px;
}

#korean-import-management .ki-category-heading {
  margin: 0 0 14px;
  color: var(--admin-muted, #81766F);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
}

#korean-import-management .ki-product-card-header {
  display: flex;
  align-items: flex-start;
  gap: 18px;
  margin-bottom: 12px;
}

#korean-import-management .ki-product-image,
#korean-import-management .ki-product-image-placeholder {
  width: 112px;
  height: 132px;
  flex: 0 0 112px;
}

#korean-import-management .ki-product-image {
  object-fit: contain;
  padding: 7px;
  background: #fff;
  border: 1px solid var(--admin-soft-border, #eee);
}

#korean-import-management .ki-product-image-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  box-sizing: border-box;
  background: var(--admin-ivory, #F7F4EE);
  color: var(--admin-muted, #81766F);
  font-size: 9px;
  text-align: center;
}

#korean-import-management .ki-product-information {
  min-width: 0;
}

#korean-import-management .ki-product-information h5 {
  margin: 0;
  color: var(--admin-plum, #48243D);
  font-family: var(--admin-heading-font, Georgia, serif);
  font-size: 21px;
  font-weight: 500;
  line-height: 1.4;
}

@media (max-width: 480px) {
  #korean-import-management .ki-product-card-header {
    gap: 12px;
  }

  #korean-import-management .ki-product-image,
  #korean-import-management .ki-product-image-placeholder {
    width: 88px;
    height: 108px;
    flex-basis: 88px;
  }
}

#korean-import-management .ki-product-image {
  width: 120px;
  height: 145px;
  flex-shrink: 0;
  object-fit: contain;
  padding: 8px;
  background: #fff;
  border: 1px solid var(--admin-soft-border, #eee);
}

#korean-import-management .ki-product-image-placeholder {
  width: 120px;
  height: 145px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--admin-ivory, #F7F4EE);
  color: var(--admin-muted, #81766F);
  font-size: 9px;
  text-align: center;
}

.ki-product-card-header {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 12px;
}

@media (max-width: 480px) {
  .ki-product-card-header {
    gap: 12px;
  }

  #korean-import-management .ki-product-image,
  #korean-import-management .ki-product-image-placeholder {
    width: 90px;
    height: 115px;
  }
}

#korean-import-management .ki-product-card {
  padding: 22px;
  margin-bottom: 14px;
  background: #fff;
  border: 1px solid var(--admin-border, #ddd);
  box-shadow: 0 5px 18px rgba(41, 21, 34, 0.025);
}

#korean-import-management .ki-product-card h4 {
  margin: 0;
  color: var(--admin-plum, #48243D);
  font-family: var(--admin-heading-font, Georgia, serif);
  font-size: 23px;
  font-weight: 500;
  line-height: 1.4;
}

#korean-import-management .ki-product-subtitle {
  margin: 7px 0 12px;
  color: var(--admin-muted, #81766F);
  font-size: 10px;
}

#korean-import-management .ki-product-status {
  margin: 0 0 14px;
  font-size: 11px;
  color: var(--admin-plum, #48243D);
}

#korean-import-management .ki-product-card details {
  border-top: 1px solid var(--admin-soft-border, #eee);
  padding-top: 12px;
}

#korean-import-management .ki-product-card summary {
  color: var(--admin-plum, #48243D);
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
  letter-spacing: .5px;
}

#korean-import-management .ki-product-card details table {
  min-width: 0;
  margin-top: 12px;
}

#korean-import-management .ki-product-card details th {
  width: 38%;
  min-width: 120px;
}

      #korean-import-management .ki-table-wrap {
        width: 100%;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
      }

     #korean-import-management table {
  width: 100%;
  min-width: 2800px;
  border-collapse: collapse;
  table-layout: auto;
  font-size: 11px;
}

#korean-import-management th {
  min-width: 115px;
  white-space: normal;
}

#korean-import-management td {
  min-width: 115px;
  white-space: normal;
  line-height: 1.7;
}

      #korean-import-management th,
      #korean-import-management td {
        padding: 11px 12px;
        text-align: left;
        vertical-align: top;
        border-bottom: 1px solid var(--admin-soft-border, #eee);
        overflow-wrap: anywhere;
        max-width: 260px;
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
      }

      @media (max-width: 650px) {
        #korean-import-management .ki-panel {
          padding: 17px 13px;
        }

        #korean-import-management .ki-heading h2 {
          font-size: 29px;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;

    return element;
  }

  function renderTable(container, rows) {
    container.replaceChildren();

    if (!rows || rows.length === 0) {
      container.appendChild(
        createElement("p", "ki-empty", "No records are currently available.")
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
      createElement("p", "ki-empty", "No products are currently available.")
    );
    return;
  }

  const findField = (row, names) => {
    const key = Object.keys(row).find((field) =>
      names.includes(field.toLowerCase())
    );
    return key ? row[key] : null;
  };

  const groups = new Map();

  rows.forEach((product) => {
    const brand = escapeValue(
      findField(product, ["brand_name", "brand"])
    );
    const category = escapeValue(
      findField(product, ["product_category", "category"])
    );

    if (!groups.has(brand)) groups.set(brand, new Map());

    const categories = groups.get(brand);

    if (!categories.has(category)) categories.set(category, []);

    categories.get(category).push(product);
  });

  groups.forEach((categories, brand) => {
    const brandSection = createElement("section", "ki-brand-group");

    brandSection.appendChild(
      createElement("h3", "ki-brand-heading", brand)
    );

    categories.forEach((products, category) => {
      const categorySection = createElement("section", "ki-category-group");

      categorySection.appendChild(
        createElement("h4", "ki-category-heading", category)
      );

      products.forEach((product) => {
        const card = createElement("article", "ki-product-card");

        const name = escapeValue(
          findField(product, ["product_name", "name"])
        );

        const code = escapeValue(
          findField(product, ["catalogue_code", "product_code"])
        );

        const status = escapeValue(
          findField(product, ["import_status", "compliance_status"])
        );

        const imageUrl = findField(product, [
          "product_image_url",
          "image_url"
        ]);

        const header = createElement("div", "ki-product-card-header");

        let productImage = null;

        try {
          const parsedUrl = new URL(imageUrl);

          if (parsedUrl.protocol === "https:") {
            productImage = document.createElement("img");
            productImage.className = "ki-product-image";
            productImage.src = parsedUrl.href;
            productImage.alt = name;
            productImage.loading = "lazy";

            productImage.addEventListener("error", () => {
              productImage.replaceWith(
                createElement(
                  "div",
                  "ki-product-image-placeholder",
                  "Image pending"
                )
              );
            });
          }
        } catch (error) {
          // Show placeholder if no valid image exists.
        }

        if (!productImage) {
          productImage = createElement(
            "div",
            "ki-product-image-placeholder",
            "Product image pending"
          );
        }

        const information = createElement(
          "div",
          "ki-product-information"
        );

        const title = createElement("h5", "", name);

        const subtitle = createElement(
          "p",
          "ki-product-subtitle",
          `${brand} · ${category} · ${code}`
        );

        const statusLine = createElement(
          "p",
          "ki-product-status",
          `Import status: ${status}`
        );

        information.append(title, subtitle, statusLine);
        header.append(productImage, information);

        const details = document.createElement("details");

        const summary = createElement(
          "summary",
          "",
          "View full product information"
        );

        const table = document.createElement("table");
        const tbody = document.createElement("tbody");

        Object.entries(product).forEach(([key, value]) => {
          const tr = document.createElement("tr");

          const heading = createElement(
            "th",
            "",
            key.replaceAll("_", " ")
          );

          const cell = createElement("td");
          cell.textContent = escapeValue(value);

          tr.append(heading, cell);
          tbody.appendChild(tr);
        });

        table.appendChild(tbody);
        details.append(summary, table);

        card.append(header, details);

        card.dataset.search = Object.values(product)
          .map(escapeValue)
          .join(" ")
          .toLowerCase();

        categorySection.appendChild(card);
      });

      brandSection.appendChild(categorySection);
    });

    container.appendChild(brandSection);
  });
}


   
  function renderSummary(container, rows) {
    container.replaceChildren();

    if (!rows || !rows.length) {
      container.appendChild(
        createElement("p", "ki-empty", "No overview data is available.")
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
      .select("*")
      .limit(100);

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
} else if (view.name === "korean_import_catalogue_dashboard") {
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

    if (document.getElementById("korean-import-management")) return;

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

    const refresh = createElement("button", "ki-refresh", "Refresh Data");
    refresh.id = "ki-refresh";
    refresh.type = "button";
    refresh.addEventListener("click", () => loadDashboard(root));

    root.append(heading, status, refresh);

    VIEWS.forEach((view) => {
      const panel = createElement("section", "ki-panel");
      panel.dataset.view = view.name;

      panel.appendChild(createElement("h3", "", view.title));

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
    catalogueSearch.placeholder = "Search product catalogue…";
    catalogueSearch.setAttribute(
      "aria-label",
      "Search Korean product catalogue"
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
  const cards = cataloguePanel.querySelectorAll(".ki-product-card");

  cards.forEach((card) => {
    card.hidden = !card.dataset.search.includes(query);
  });

  cataloguePanel.querySelectorAll(".ki-category-group").forEach((section) => {
    section.hidden = !section.querySelector(".ki-product-card:not([hidden])");
  });

  cataloguePanel.querySelectorAll(".ki-brand-group").forEach((section) => {
    section.hidden = !section.querySelector(".ki-product-card:not([hidden])");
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
