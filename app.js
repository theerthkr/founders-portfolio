(function () {
  const founders = window.FOUNDERS_DATA || [];
  const tabsContainer = document.getElementById("founder-tabs");
  const panelEl = document.getElementById("founder-panel");
  const executiveCardEl = document.getElementById("executive-card");
  const projectsGridEl = document.getElementById("projects-grid");
  const projectsSubtitleEl = document.getElementById("projects-subtitle");
  const timelineEl = document.getElementById("experience-timeline");
  const capabilitiesEl = document.getElementById("capabilities-list");
  const directLinkEl = document.getElementById("founder-direct-link");

  let activeIndex = 0;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderTabs() {
    tabsContainer.innerHTML = founders
      .map((f, idx) => {
        const selected = idx === activeIndex;
        return `
          <button
            type="button"
            class="founder-tab"
            role="tab"
            id="tab-${escapeHtml(f.id)}"
            aria-selected="${selected}"
            aria-controls="founder-panel"
            tabindex="${selected ? "0" : "-1"}"
            data-index="${idx}"
          >
            <span class="tab-avatar-wrap">
              <img
                src="${escapeHtml(f.avatar)}"
                alt="${escapeHtml(f.fullName)}"
                loading="eager"
                onerror="this.style.display='none'; this.parentElement.textContent='${escapeHtml(f.initials)}';"
              />
            </span>
            <span class="tab-meta">
              <span class="tab-name">${escapeHtml(f.shortName)}</span>
              <span class="tab-badge">${escapeHtml(f.badge)}</span>
            </span>
            <span class="tab-swatch" data-swatch="${escapeHtml(f.theme)}" aria-hidden="true"></span>
          </button>
        `;
      })
      .join("");

    tabsContainer.querySelectorAll(".founder-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.index);
        selectFounder(idx, true);
      });
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          const next = (activeIndex + 1) % founders.length;
          selectFounder(next, true);
          tabsContainer.querySelector(`[data-index="${next}"]`)?.focus();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          const prev = (activeIndex - 1 + founders.length) % founders.length;
          selectFounder(prev, true);
          tabsContainer.querySelector(`[data-index="${prev}"]`)?.focus();
        }
      });
    });
  }

  function renderFounder(founder) {
    document.body.setAttribute("data-theme", founder.theme);
    panelEl.setAttribute("aria-labelledby", `tab-${founder.id}`);

    // Executive card
    executiveCardEl.innerHTML = `
      <div class="portrait-column">
        <div class="portrait-frame">
          <img
            src="${escapeHtml(founder.avatar)}"
            alt="Portrait of ${escapeHtml(founder.fullName)}"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
          />
          <span class="portrait-fallback" style="display:none">${escapeHtml(founder.initials)}</span>
        </div>
        <div class="portrait-facts">
          <div class="portrait-fact-row">
            <span class="portrait-fact-label">Handle</span>
            <span>${escapeHtml(founder.alias)}</span>
          </div>
          <div class="portrait-fact-row">
            <span class="portrait-fact-label">Base</span>
            <span>${escapeHtml(founder.location)}</span>
          </div>
          <div class="portrait-fact-row">
            <span class="portrait-fact-label">Focus</span>
            <span>${escapeHtml(founder.badge)}</span>
          </div>
        </div>
      </div>

      <div class="executive-content">
        <div>
          <span class="founder-role-pill">${escapeHtml(founder.role)}</span>
          <h2 class="founder-name">${escapeHtml(founder.fullName)}</h2>
          <p class="founder-headline">${escapeHtml(founder.headline)}</p>
          <p class="founder-bio">${escapeHtml(founder.bio)}</p>
        </div>

        <div class="metrics-row">
          ${founder.metrics
            .map(
              (m) => `
            <div class="metric-box">
              <span class="metric-value">${escapeHtml(m.value)}</span>
              <span class="metric-label">${escapeHtml(m.label)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;

    // Projects
    projectsSubtitleEl.textContent = `Enterprise solutions inspired by ${founder.shortName}'s shipped engineering & product portfolio.`;
    projectsGridEl.innerHTML = founder.projects
      .map(
        (p) => `
      <article class="project-card">
        <div class="project-top">
          <span class="project-category">${escapeHtml(p.category)}</span>
          <span class="project-year">${escapeHtml(p.year)}</span>
        </div>
        <h3 class="project-title">${escapeHtml(p.title)}</h3>
        <p class="project-origin">${escapeHtml(p.clientContext)}</p>
        <p class="project-summary">${escapeHtml(p.summary)}</p>
        <div class="project-impact">
          <strong>Enterprise Value</strong>
          ${escapeHtml(p.impact)}
        </div>
        <div class="project-footer">
          <div class="stack-tags">
            ${p.stack.map((t) => `<span class="stack-tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          <a class="project-link" href="${escapeHtml(p.link)}" target="_blank" rel="noopener noreferrer">
            Inspect Reference Project <span aria-hidden="true">→</span>
          </a>
        </div>
      </article>
    `
      )
      .join("");

    // Experience timeline
    timelineEl.innerHTML = founder.experience
      .map(
        (exp) => `
      <article class="timeline-item">
        <div class="timeline-header">
          <h3 class="timeline-role">${escapeHtml(exp.role)}</h3>
          <span class="timeline-period">${escapeHtml(exp.period)}</span>
        </div>
        <p class="timeline-company">${escapeHtml(exp.company)}</p>
        <p class="timeline-summary">${escapeHtml(exp.summary)}</p>
      </article>
    `
      )
      .join("");

    // Capabilities
    capabilitiesEl.innerHTML = founder.capabilities
      .map((cap) => `<li>${escapeHtml(cap)}</li>`)
      .join("");

    // Direct external profile button
    directLinkEl.innerHTML = `
      <a class="direct-btn" href="${escapeHtml(founder.website.url)}" target="_blank" rel="noopener noreferrer">
        Visit ${escapeHtml(founder.website.label)} <span aria-hidden="true">↗</span>
      </a>
    `;

    // Trigger subtle entrance animation
    panelEl.classList.remove("profile-animate");
    void panelEl.offsetWidth;
    panelEl.classList.add("profile-animate");
  }

  function selectFounder(index, updateHash) {
    if (index < 0 || index >= founders.length) return;
    activeIndex = index;
    renderTabs();
    renderFounder(founders[activeIndex]);
    if (updateHash) {
      history.replaceState(null, "", `#${founders[activeIndex].id}`);
    }
  }

  // Respect URL hash on load (#madhav, #theerth, #chandraveer)
  function initFromHash() {
    const hash = window.location.hash.replace("#", "").toLowerCase();
    const matchIndex = founders.findIndex((f) => f.id === hash);
    selectFounder(matchIndex >= 0 ? matchIndex : 0, false);
  }

  window.addEventListener("hashchange", initFromHash);
  initFromHash();
})();
