(function () {
  const founders = window.FOUNDERS || [];
  const tabsEl = document.getElementById("founder-tabs");
  const railProfileEl = document.getElementById("rail-profile");
  const heroSpreadEl = document.getElementById("hero-spread");
  const projectsGridEl = document.getElementById("projects-grid");
  const experienceGridEl = document.getElementById("experience-grid");
  const panelEl = document.getElementById("founder-panel");

  let activeIndex = 0;
  let tabButtons = [];

  // Bespoke mid-century modernist geometric spot-color plates (one per founder)
  const ART_PLATES = {
    madhav: `
      <svg viewBox="0 0 420 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="420" height="480" fill="#e2dfd7"/>
        <circle cx="115" cy="95" r="150" fill="var(--spot)"/>
        <path d="M420 0 L420 480 L195 480 C240 410 295 360 285 280 C276 205 180 210 155 150 C255 115 335 72 375 0 Z" fill="#161513"/>
        <circle cx="168" cy="268" r="34" fill="#161513"/>
        <path d="M0 370 C70 350 135 390 165 480 L0 480 Z" fill="var(--spot)"/>
      </svg>
    `,
    chandraveer: `
      <svg viewBox="0 0 420 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="420" height="480" fill="#e2dfd7"/>
        <rect x="0" y="0" width="210" height="260" fill="#161513"/>
        <circle cx="210" cy="260" r="145" fill="var(--spot)"/>
        <rect x="210" y="0" width="210" height="120" fill="var(--spot)"/>
        <path d="M0 350 L420 260 L420 480 L0 480 Z" fill="#161513"/>
        <circle cx="110" cy="405" r="42" fill="#eae7e0"/>
      </svg>
    `,
    theerth: `
      <svg viewBox="0 0 420 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="420" height="480" fill="#e2dfd7"/>
        <path d="M0 0 L280 0 L150 480 L0 480 Z" fill="var(--spot)"/>
        <circle cx="290" cy="170" r="118" fill="#161513"/>
        <rect x="190" y="310" width="230" height="170" fill="#161513"/>
        <circle cx="155" cy="310" r="52" fill="#eae7e0"/>
      </svg>
    `
  };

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
            ${esc(f.shortName)}
          </button>
        `
      )
      .join("");

    tabButtons = Array.from(tabsEl.querySelectorAll(".founder-tab"));

    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectFounder(Number(btn.dataset.index), true, true);
      });

      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowRight") {
          e.preventDefault();
          const next = (activeIndex + 1) % founders.length;
          selectFounder(next, true, true);
          tabButtons[next]?.focus();
        } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
          e.preventDefault();
          const prev = (activeIndex - 1 + founders.length) % founders.length;
          selectFounder(prev, true, true);
          tabButtons[prev]?.focus();
        }
      });
    });
  }

  function syncTabs() {
    tabButtons.forEach((btn, idx) => {
      const active = idx === activeIndex;
      btn.setAttribute("aria-selected", String(active));
      btn.setAttribute("tabindex", active ? "0" : "-1");
    });
  }

  function renderFounder(founder, animate) {
    document.body.setAttribute("data-theme", founder.theme);
    panelEl.setAttribute("aria-labelledby", `tab-${founder.id}`);

    railProfileEl.innerHTML = `
      <div class="portrait-plate">
        <img
          src="${esc(founder.avatar)}"
          alt="${esc(founder.name)}"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';"
        />
        <span class="portrait-fallback" style="display:none">${esc(founder.initials)}</span>
      </div>
      <div>
        <p class="rail-caption-name">${esc(founder.name)}</p>
        <a class="rail-link" href="${esc(founder.linkUrl)}" target="_blank" rel="noopener noreferrer">
          ${esc(founder.linkLabel)}
        </a>
      </div>
    `;

    const art = ART_PLATES[founder.id] || ART_PLATES.madhav;
    heroSpreadEl.innerHTML = `
      <div class="hero-copy">
        <div>
          <p class="hero-role">${esc(founder.role)}</p>
          <h1 class="hero-name">${esc(founder.name)}</h1>
          <p class="hero-bio">${esc(founder.bio)}</p>
        </div>
        <div class="hero-cta-row">
          <a class="spot-btn" href="${esc(founder.linkUrl)}" target="_blank" rel="noopener noreferrer">
            Visit Portfolio
          </a>
        </div>
      </div>
      <div class="hero-art">${art}</div>
    `;

    projectsGridEl.innerHTML = founder.projects
      .map(
        (p) => `
        <article class="project-cell">
          <span class="project-domain">${esc(p.domain)}</span>
          <h3 class="project-title">
            <a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.title)}</a>
          </h3>
          <p class="project-summary">${esc(p.summary)}</p>
        </article>
      `
      )
      .join("");

    experienceGridEl.innerHTML = founder.experience
      .map(
        (exp) => `
        <article class="exp-cell">
          <span class="exp-meta">${esc(exp.meta)}</span>
          <h3 class="exp-company">${esc(exp.company)}</h3>
          <p class="exp-role">${esc(exp.role)}</p>
          <p class="exp-summary">${esc(exp.summary)}</p>
        </article>
      `
      )
      .join("");

    if (animate) {
      panelEl.classList.remove("is-turning");
      void panelEl.offsetWidth;
      panelEl.classList.add("is-turning");
    }
  }

  function selectFounder(index, updateHash, animate) {
    if (index < 0 || index >= founders.length) return;
    activeIndex = index;
    syncTabs();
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
  initFromHash();
})();
