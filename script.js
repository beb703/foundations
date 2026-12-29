(() => {
  // Shared navigation and current-year footer.
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menuButton && nav) {
    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open menu");
      nav.classList.remove("is-open");
    };
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
      nav.classList.toggle("is-open", !isOpen);
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  // Data-driven feature directory. Edit modules.json to add or change entries.
  const grid = document.querySelector("#module-grid");
  if (grid) initModuleCatalog();

  function initModuleCatalog() {
    const search = document.querySelector("#feature-search");
    const categoryFilter = document.querySelector("#category-filter");
    const riskFilter = document.querySelector("#risk-filter");
    const sortFilter = document.querySelector("#sort-filter");
    const clearButton = document.querySelector("#clear-filters");
    const emptyReset = document.querySelector("#empty-reset");
    const emptyState = document.querySelector("#catalog-empty");
    const errorState = document.querySelector("#catalog-error");
    const countLabel = document.querySelector("#results-label");
    const countValue = document.querySelector("#results-count");
    const categoryTabs = Array.from(document.querySelectorAll("[data-category-tab]"));
    const dialog = document.querySelector("#module-dialog");
    let modules = [];

    const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);

    const categoryNames = {
      combat: "Combat",
      utility: "Utility",
      automation: "Automation",
      visuals: "Visuals"
    };
    const riskNames = {
      unassessed: "Unassessed",
      allowed: "Allowed",
      review: "Use at risk",
      restricted: "Restricted"
    };

    const activeCategory = () => categoryFilter?.value || "all";
    const activeRisk = () => riskFilter?.value || "all";
    const activeSort = () => sortFilter?.value || "featured";

    const filteredModules = () => {
      const query = (search?.value || "").trim().toLowerCase();
      const category = activeCategory();
      const risk = activeRisk();
      const filtered = modules.filter((module) => {
        const categoryMatch = category === "all" || module.category === category;
        const riskMatch = risk === "all" || module.risk === risk;
        const haystack = [
          module.id, module.name, module.summary, module.description, module.details,
          ...(module.tags || []), categoryNames[module.category] || module.category,
          riskNames[module.risk] || module.risk
        ].join(" ").toLowerCase();
        return categoryMatch && riskMatch && (!query || haystack.includes(query));
      });

      const sort = activeSort();
      if (sort === "name-asc") filtered.sort((a,b) => a.name.localeCompare(b.name));
      if (sort === "name-desc") filtered.sort((a,b) => b.name.localeCompare(a.name));
      if (sort === "category") filtered.sort((a,b) =>
        (categoryNames[a.category] || a.category).localeCompare(categoryNames[b.category] || b.category) ||
        a.name.localeCompare(b.name)
      );
      return filtered;
    };

    const renderCard = (module) => {
      const category = categoryNames[module.category] || "Other";
      const risk = riskNames[module.risk] || "Unassessed";
      const tags = (module.tags || []).slice(0,3).map(tag =>
        `<span class="module-tag">${escapeHTML(tag)}</span>`
      ).join("");
      const placeholder = module.availability === "Placeholder";
      return `
        <article class="module-card">
          <div class="module-card-top">
            <span class="module-card-category">${escapeHTML(category)}</span>
            <span class="module-card-id">${escapeHTML(module.id)}</span>
          </div>
          <h3>${escapeHTML(module.name)}</h3>
          <p class="module-card-summary">${escapeHTML(module.summary)}</p>
          <div class="module-card-tags">${tags}</div>
          <div class="module-card-bottom">
            <div class="module-card-badges">
              <span class="risk-badge risk-${escapeHTML(module.risk)}">${escapeHTML(risk)}</span>
              ${placeholder ? '<span class="placeholder-badge">PLACEHOLDER</span>' : ""}
            </div>
            <button class="module-details-button" type="button" data-module-id="${escapeHTML(module.id)}" aria-label="View details for ${escapeHTML(module.name)}">Details ↗</button>
          </div>
        </article>`;
    };

    const updateCounts = (visibleModules) => {
      const assessed = modules.filter(module => module.risk && module.risk !== "unassessed").length;
      const total = document.querySelector("#stat-total");
      const assessedNode = document.querySelector("#stat-assessed");
      const categoriesNode = document.querySelector("#stat-categories");
      const allTabCount = document.querySelector("#tab-count-all");
      if (total) total.textContent = String(modules.length).padStart(2,"0");
      if (assessedNode) assessedNode.textContent = String(assessed).padStart(2,"0");
      if (categoriesNode) categoriesNode.textContent = String(new Set(modules.map(module => module.category)).size).padStart(2,"0");
      if (allTabCount) allTabCount.textContent = String(modules.length);
      if (countLabel) countLabel.textContent = visibleModules.length ? "BROWSING MODULES" : "NO MATCHING MODULES";
      if (countValue) countValue.textContent = `${visibleModules.length} / ${modules.length} ENTRIES`;
    };

    const render = () => {
      const visible = filteredModules();
      grid.innerHTML = visible.map(renderCard).join("");
      grid.setAttribute("aria-busy", "false");
      updateCounts(visible);
      if (emptyState) emptyState.hidden = visible.length !== 0;
    };

    const resetFilters = () => {
      if (search) search.value = "";
      if (categoryFilter) categoryFilter.value = "all";
      if (riskFilter) riskFilter.value = "all";
      if (sortFilter) sortFilter.value = "featured";
      categoryTabs.forEach(tab => {
        const active = tab.dataset.categoryTab === "all";
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-pressed", String(active));
      });
      render();
    };

    const showDetails = (module) => {
      if (!dialog || !module) return;
      const category = categoryNames[module.category] || "Other";
      const risk = riskNames[module.risk] || "Unassessed";
      const riskNode = document.querySelector("#detail-risk");
      const setText = (id,value) => {
        const node = document.querySelector(id);
        if (node) node.textContent = value || "Not specified";
      };
      setText("#detail-title", module.name);
      setText("#detail-category", category.toUpperCase());
      setText("#detail-summary", module.summary);
      setText("#detail-description", module.description);
      setText("#detail-id", module.id);
      setText("#detail-version", module.version);
      setText("#detail-reviewed", module.reviewedOn || "Not reviewed");
      setText("#detail-availability", module.availability);
      setText("#detail-risk-note", module.riskNote);
      setText("#detail-status", String(module.availability || "Unknown").toUpperCase());
      if (riskNode) {
        riskNode.className = `risk-badge risk-${module.risk || "unassessed"}`;
        riskNode.textContent = risk.toUpperCase();
      }
      const tags = document.querySelector("#detail-tags");
      if (tags) tags.innerHTML = (module.tags || []).map(tag => `<span class="module-tag">${escapeHTML(tag)}</span>`).join("");
      if (typeof dialog.showModal === "function") dialog.showModal();
    };

    search?.addEventListener("input", render);
    categoryFilter?.addEventListener("change", () => {
      categoryTabs.forEach(tab => {
        const active = tab.dataset.categoryTab === activeCategory();
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-pressed", String(active));
      });
      render();
    });
    riskFilter?.addEventListener("change", render);
    sortFilter?.addEventListener("change", render);

    categoryTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        const category = tab.dataset.categoryTab || "all";
        if (categoryFilter) categoryFilter.value = category;
        categoryTabs.forEach(item => {
          const active = item === tab;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        render();
      });
    });

    clearButton?.addEventListener("click", resetFilters);
    emptyReset?.addEventListener("click", resetFilters);

    grid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-module-id]");
      if (!button) return;
      const module = modules.find(item => item.id === button.dataset.moduleId);
      showDetails(module);
    });

    if (dialog) {
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
      });
    }

    document.addEventListener("keydown", (event) => {
      const target = event.target;
      const isTyping = target instanceof HTMLElement &&
        (target.isContentEditable || ["INPUT","TEXTAREA","SELECT"].includes(target.tagName));
      if (event.key === "/" && !isTyping && !event.ctrlKey && !event.metaKey && !event.altKey && search) {
        event.preventDefault();
        search.focus();
      }
    });

    fetch("modules.json", { cache: "no-store" })
      .then(response => {
        if (!response.ok) throw new Error(`Catalog request failed: ${response.status}`);
        return response.json();
      })
      .then(data => {
        if (!data || !Array.isArray(data.modules)) throw new Error("Invalid catalog format");
        modules = data.modules.filter(module =>
          module && module.id && module.name && module.category
        );
        if (!modules.length) throw new Error("Catalog is empty");
        render();
      })
      .catch(error => {
        console.error("Foundations module catalog:", error);
        grid.setAttribute("aria-busy", "false");
        grid.innerHTML = "";
        if (errorState) errorState.hidden = false;
        if (countLabel) countLabel.textContent = "CATALOG UNAVAILABLE";
        if (countValue) countValue.textContent = "—";
      });
  }

  // Keep FAQ pages focused on one expanded answer at a time.
  const faqItems = Array.from(document.querySelectorAll(".faq-item"));
  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      faqItems.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });
})();