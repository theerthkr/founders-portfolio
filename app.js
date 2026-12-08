(function () {
  const founders = window.FOUNDERS || [];
  const tabsEl = document.getElementById("founder-tabs");
  const introEl = document.getElementById("founder-intro");
  const panelEl = document.getElementById("founder-panel");
  const projectsEl = document.getElementById("projects-list");
  const experienceEl = document.getElementById("experience-list");

  const ARROW_SVG =
    '<svg class="icon-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 11.5L11.5 4.5M5.5 4.5h6v6"/></svg>';

  let activeIndex = 0;
  let tabButtons = [];
  let indicatorEl = null;

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function mountTabs() {
    tabsEl.innerHTML = founders
      .map(
        (f, idx) => `
          <button
            type="button"
            class="founder-tab"
            role="tab"
            id="tab-${esc(f.id)}"
            aria-selected="${idx === activeIndex}"
            aria-controls="founder-panel"
            tabindex="${idx === activeIndex ? "0" : "-1"}"
            data-index="${idx}"
          >
            <span class="tab-dot" data-swatch="${esc(f.theme)}" aria-hidden="true"></span>
            <span>${esc(f.shortName)}</span>
          </button>
        `
      )
      .join("") + '<span class="tab-indicator" aria-hidden="true"></span>';

    tabButtons = Array.from(tabsEl.querySelectorAll(".founder-tab"));
    indicatorEl = tabsEl.querySelector(".tab-indicator");

    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectFounder(Number(btn.dataset.index), true, true);
      });

      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          const next = (activeIndex + 1) % founders.length;
          selectFounder(next, true, true);
          tabButtons[next]?.focus();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          const prev = (activeIndex - 1 + founders.length) % founders.length;
          selectFounder(prev, true, true);
          tabButtons[prev]?.focus();
        }
      });
    });
  }

  function updateTabIndicator() {
    if (!tabButtons.length || !indicatorEl) return;
    const firstTop = tabButtons[0].offsetTop;
    const wrapped = tabButtons.some((btn) => Math.abs(btn.offsetTop - firstTop) > 4);
    tabsEl.classList.toggle("is-wrapped", wrapped);
    if (wrapped) return;

    const activeBtn = tabButtons[activeIndex];
    if (!activeBtn) return;
    indicatorEl.style.width = `${activeBtn.offsetWidth}px`;
    indicatorEl.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
  }

  function syncTabStates() {
    tabButtons.forEach((btn, idx) => {
      const active = idx === activeIndex;
      btn.setAttribute("aria-selected", String(active));
      btn.setAttribute("tabindex", active ? "0" : "-1");
    });
    updateTabIndicator();
  }

  function renderFounder(founder, animate) {
    document.body.setAttribute("data-theme", founder.theme);
    panelEl.setAttribute("aria-labelledby", `tab-${founder.id}`);

    introEl.innerHTML = `
      <div class="portrait-box">
        <img
          src="${esc(founder.avatar)}"
          alt="${esc(founder.name)}"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
        />
        <span class="portrait-initials" style="display:none">${esc(founder.initials)}</span>
      </div>
      <div>
        <h1 class="founder-name">${esc(founder.name)}</h1>
        <p class="founder-role">${esc(founder.role)}</p>
        <p class="founder-bio">${esc(founder.bio)}</p>
        <a class="founder-external" href="${esc(founder.linkUrl)}" target="_blank" rel="noopener noreferrer">
          ${esc(founder.linkLabel)} ${ARROW_SVG}
        </a>
      </div>
    `;

    projectsEl.innerHTML = founder.projects
      .map(
        (p) => `
        <li class="project-row">
          <div class="project-title-col">
            <h3 class="project-title">${esc(p.title)}</h3>
            <span class="project-domain">${esc(p.domain)}</span>
          </div>
          <p class="project-summary">${esc(p.summary)}</p>
          <div class="project-meta">
            <span class="project-year">${esc(p.year)}</span>
            <a class="project-link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">
              View ${ARROW_SVG}
            </a>
          </div>
        </li>
      `
      )
      .join("");

    experienceEl.innerHTML = founder.experience
      .map(
        (exp) => `
        <li class="exp-row">
          <span class="exp-period">${esc(exp.period)}</span>
          <div>
            <h3 class="exp-role">${esc(exp.role)}</h3>
            <span class="exp-company">${esc(exp.company)}</span>
          </div>
          <p class="exp-summary">${esc(exp.summary)}</p>
        </li>
      `
      )
      .join("");

    if (animate) {
      [introEl, panelEl].forEach((el) => {
        el.classList.remove("is-switching");
        void el.offsetWidth;
        el.classList.add("is-switching");
      });
    }
  }

  function selectFounder(index, updateHash, animate) {
    if (index < 0 || index >= founders.length) return;
    activeIndex = index;
    syncTabStates();
    renderFounder(founders[activeIndex], animate);
    if (updateHash) {
      history.replaceState(null, "", `#${founders[activeIndex].id}`);
    }
  }

  function initFromHash() {
    const hash = window.location.hash.replace("#", "").toLowerCase();
    const idx = founders.findIndex((f) => f.id === hash);
    selectFounder(idx >= 0 ? idx : 0, false, false);
  }

  mountTabs();
  window.addEventListener("hashchange", initFromHash);
  window.addEventListener("resize", updateTabIndicator);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateTabIndicator);
  }
  initFromHash();
})();
