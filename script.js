// ============================================================================
// LÓGICA DA HOME BILÍNGUE (PT / EN) & COMPATIBILIDADE — MARINA BASTOS
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  if (typeof DADOS_SITE === "undefined") {
    console.error("Arquivo dados.js não encontrado.");
    return;
  }

  const anoAtualEl = document.getElementById("ano-atual");
  if (anoAtualEl) {
    anoAtualEl.textContent = String(new Date().getFullYear());
  }

  // Compatibilidade preservada para indicacoes.html
  if (document.getElementById("lista-indicacoes")) {
    inicializarIndicacoesLegado();
  }

  // Inicializa a nova Home (index.html) apenas quando presente
  if (!document.getElementById("home-app")) return;

  const STORAGE_KEY = "marina_site_lang";

  // Ícones SVG minimalistas de traço fino (estilo Lucide — zero emojis)
  const ICONS = {
    printer:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg>',
    mail:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    arrowUpRight:
      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>',
    arrowRight:
      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    chevronDown:
      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    microscope:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>',
    users:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    radio:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>',
    briefcase:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    layers:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    mapPin:
      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>'
  };

  function getSavedLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get("lang");
      if (urlLang === "en" || urlLang === "pt") {
        localStorage.setItem(STORAGE_KEY, urlLang);
        return urlLang;
      }
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "en" || stored === "pt") return stored;
    } catch (_) {
      // Ignora falhas de acesso ao localStorage em modo restrito
    }
    return "pt"; // Português é sempre o idioma padrão
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignora caso armazenamento local esteja indisponível
    }
  }

  function getInitialTab() {
    const hash = (window.location.hash || "").toLowerCase();
    if (hash === "#curriculo" || hash === "#cv") return "cv";
    return "overview";
  }

  const state = {
    lang: getSavedLang(),
    activeTab: getInitialTab(),
    activeFilter: "all",
    openDetails: new Set(),
    openArticleId: null
  };

  // --------------------------------------------------------------------------
  // 1. CONTROLE DE IDIOMA (PT | EN) COM PERSISTÊNCIA GLOBAL
  // --------------------------------------------------------------------------
  function setLanguage(lang) {
    if (lang !== "pt" && lang !== "en") return;
    state.lang = lang;
    saveLang(lang);
    renderAll();
  }

  function getMediaKitUrl() {
    const base = DADOS_SITE.shared.links.midiaKit;
    return state.lang === "en" ? `${base}?lang=en` : base;
  }

  // --------------------------------------------------------------------------
  // 2. ALTERNÂNCIA DE ABAS (VISÃO GERAL <-> CURRÍCULO)
  // --------------------------------------------------------------------------
  function setActiveTab(tab, options = {}) {
    if (tab !== "overview" && tab !== "cv") return;
    state.activeTab = tab;

    if (options.filter) {
      state.activeFilter = options.filter;
    }

    const panelOverview = document.getElementById("panel-overview");
    const panelCv = document.getElementById("panel-cv");
    const tabOverview = document.getElementById("tab-overview");
    const tabCv = document.getElementById("tab-cv");

    const isOverview = tab === "overview";
    panelOverview.hidden = !isOverview;
    panelCv.hidden = isOverview;

    tabOverview.classList.toggle("is-active", isOverview);
    tabOverview.setAttribute("aria-selected", String(isOverview));
    tabCv.classList.toggle("is-active", !isOverview);
    tabCv.setAttribute("aria-selected", String(!isOverview));

    if (options.updateHash !== false && typeof history !== "undefined" && history.replaceState) {
      if (isOverview) {
        const cleanUrl = (window.location.pathname || "/") + (window.location.search || "");
        history.replaceState(null, "", cleanUrl);
      } else {
        history.replaceState(null, "", "#curriculo");
      }
    }

    if (!isOverview) {
      renderCurriculum();
    }

    if (options.scrollToTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // --------------------------------------------------------------------------
  // 3. RENDERIZAÇÃO GLOBAL (PRESERVA IDIOMA EM TODAS AS ABAS E MODAIS)
  // --------------------------------------------------------------------------
  function renderAll() {
    const t = DADOS_SITE.i18n[state.lang];
    const shared = DADOS_SITE.shared;

    document.documentElement.lang = t.htmlLang;
    document.title = t.meta.title;
    const metaDesc = document.getElementById("meta-description");
    if (metaDesc) metaDesc.setAttribute("content", t.meta.description);

    // Topbar
    document.getElementById("nav-brand-name").textContent = shared.nomeCurto;
    document.getElementById("nav-brand-role").textContent = t.nav.role;
    document.getElementById("tab-overview").textContent = t.nav.overview;
    document.getElementById("tab-cv").textContent = t.nav.cv;
    document.getElementById("nav-links-label").textContent = t.nav.links;

    const langToggle = document.getElementById("lang-toggle");
    langToggle.setAttribute("aria-checked", state.lang === "en" ? "true" : "false");
    langToggle.setAttribute("aria-label", t.nav.langAria);
    document.getElementById("lang-opt-pt").classList.toggle("is-active", state.lang === "pt");
    document.getElementById("lang-opt-en").classList.toggle("is-active", state.lang === "en");

    // Rodapé
    document.getElementById("footer-nome").textContent = shared.nome;
    document.getElementById("footer-note").textContent = t.ui.footerNote;
    document.getElementById("footer-top-link").textContent = t.ui.backToTop;
    const footerMk = document.getElementById("footer-midiakit-link");
    footerMk.href = getMediaKitUrl();
    footerMk.textContent = state.lang === "en" ? "Media Kit" : "Mídia Kit";
    document.getElementById("footer-links-link").textContent = t.nav.links;

    // Render das duas abas + folha de impressão do CV
    renderBentoOverview();
    renderCurriculum();
    renderPrintCvSheet();

    // Atualiza o modal caso esteja aberto durante a troca de idioma
    if (state.openArticleId) {
      populateArticleModal(state.openArticleId);
    }
  }

  // --------------------------------------------------------------------------
  // 4. ABA 1 — BENTO GRID MINIMALISTA
  // --------------------------------------------------------------------------
  function renderBentoOverview() {
    const root = document.getElementById("bento-root");
    if (!root) return;

    const t = DADOS_SITE.i18n[state.lang];
    const shared = DADOS_SITE.shared;
    const links = shared.links;
    const { hero, bento } = t;

    const quickLinks = [
      { label: hero.quickLinks.lattes, href: links.lattes, external: true },
      { label: hero.quickLinks.orcid, href: links.orcid, external: true },
      { label: hero.quickLinks.linkedin, href: links.linkedin, external: true },
      { label: hero.quickLinks.links, href: links.linktree, external: false }
    ];

    root.innerHTML = `
      <!-- 1. BLOCO HERO PRINCIPAL (8 cols) -->
      <article class="bento-card hero-card span-8">
        <div>
          <div class="hero-top">
            <img
              src="${shared.foto}"
              alt="${shared.nome}"
              class="hero-avatar"
            />
            <div class="hero-identity">
              <span class="mono-kicker">${ICONS.mapPin}<span>${hero.kicker}</span></span>
              <h1 class="hero-name">${shared.nome}</h1>
              <p class="hero-positioning">${hero.positioning}</p>
            </div>
          </div>

          <p class="hero-bio" style="margin-top: 1.05rem;">${hero.bio}</p>

          <div class="hero-tags" style="margin-top: 1.05rem;">
            ${hero.interests.map((item) => `<span class="mono-tag">${item}</span>`).join("")}
          </div>
        </div>

        <div class="hero-footer">
          <div class="hero-cta-row">
            <button type="button" class="btn btn-sage" data-action="print-cv">
              ${ICONS.printer}
              <span>${hero.btnPrint}</span>
            </button>
            <a href="${links.email}" class="btn btn-ghost">
              ${ICONS.mail}
              <span>${hero.btnContact}</span>
            </a>
          </div>

          <div class="quick-links-bar" aria-label="Links acadêmicos">
            ${quickLinks
              .map(
                (q) => `
                <a
                  href="${q.href}"
                  class="quick-link"
                  ${q.external ? 'target="_blank" rel="noopener noreferrer"' : ""}
                >
                  <span>${q.label}</span>
                  ${ICONS.arrowUpRight}
                </a>
              `
              )
              .join("")}
          </div>
        </div>
      </article>

      <!-- 2. BLOCO DIVULGAÇÃO CIENTÍFICA (4 cols — Verde-Sálvia Profundo) -->
      <aside class="bento-card bento-card--sage scicomm-card span-4">
        <div>
          <div class="card-eyebrow-row">
            <span class="mono-kicker">${ICONS.radio}<span>${bento.divulgacao.kicker}</span></span>
          </div>

          <h2 class="scicomm-handle">${bento.divulgacao.title}</h2>
          <p class="scicomm-desc">${bento.divulgacao.description}</p>

          <div class="scicomm-channels" style="margin-top: 1.15rem;">
            ${bento.divulgacao.channels.map((ch) => `<span class="mono-tag">${ch}</span>`).join("")}
          </div>
        </div>

        <div class="scicomm-actions">
          <a href="${getMediaKitUrl()}" class="btn btn-paper btn-sm">
            <span>${bento.divulgacao.ctaMediaKit}</span>
            ${ICONS.arrowUpRight}
          </a>
          <a href="${links.instagram}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost-light btn-sm">
            <span>${bento.divulgacao.ctaInstagram}</span>
            ${ICONS.arrowUpRight}
          </a>
        </div>
      </aside>

      <!-- 3. BLOCO PESQUISA & PRODUÇÃO CIENTÍFICA (7 cols — Areia Quente) -->
      <section class="bento-card bento-card--sand span-7" aria-labelledby="bento-research-heading">
        <div class="card-eyebrow-row">
          <span class="mono-kicker">${ICONS.microscope}<span>${bento.pesquisa.kicker}</span></span>
          <button type="button" class="card-action-link" data-go-cv-filter="research">
            <span>${bento.pesquisa.viewAll}</span>
            ${ICONS.arrowRight}
          </button>
        </div>

        <h2 class="card-heading" id="bento-research-heading">${bento.pesquisa.title}</h2>

        <div class="research-list">
          ${bento.pesquisa.items
            .map(
              (item) => `
              <article class="research-item">
                <div class="research-item-head">
                  <span class="mono-date-badge">${item.tag}</span>
                  <span class="role-pill">${item.role}</span>
                </div>
                <h3 class="research-item-title">${item.title}</h3>
                <p class="research-item-venue">${item.venue}</p>
                <p class="research-item-impact">${item.impact}</p>
                ${
                  item.articleId
                    ? `<button type="button" class="research-item-cta" data-open-article="${item.articleId}">
                         <span>${item.actionLabel}</span>
                         ${ICONS.arrowRight}
                       </button>`
                    : `<button type="button" class="research-item-cta" data-go-cv-filter="${item.timelineFilter || "research"}">
                         <span>${item.actionLabel}</span>
                         ${ICONS.arrowRight}
                       </button>`
                }
              </article>
            `
            )
            .join("")}
        </div>
      </section>

      <!-- 4. BLOCO LIDERANÇA, EXTENSÃO & ENSINO (5 cols) -->
      <section class="bento-card span-5" aria-labelledby="bento-pillars-heading">
        <div class="card-eyebrow-row">
          <span class="mono-kicker">${ICONS.users}<span>${bento.extensaoEnsino.kicker}</span></span>
          <button type="button" class="card-action-link" data-go-cv-filter="extension">
            <span>${bento.extensaoEnsino.viewAll}</span>
            ${ICONS.arrowRight}
          </button>
        </div>

        <h2 class="card-heading" id="bento-pillars-heading">${bento.extensaoEnsino.title}</h2>

        <div class="pillars-list">
          ${bento.extensaoEnsino.pillars
            .map(
              (p) => `
              <div class="pillar-row">
                <span class="pillar-period">${p.period}</span>
                <h3 class="pillar-title">${p.title}</h3>
                <p class="pillar-summary">${p.summary}</p>
              </div>
            `
            )
            .join("")}
        </div>
      </section>

      <!-- 5. FAIXA HORIZONTAL: ATUAÇÃO & PARCERIAS (12 cols — Sálvia Suave) -->
      <section class="bento-card bento-card--sage-soft span-12" aria-labelledby="bento-partners-heading">
        <div class="card-eyebrow-row">
          <span class="mono-kicker">${ICONS.briefcase}<span>${bento.parcerias.kicker}</span></span>
        </div>

        <h2 class="card-heading" id="bento-partners-heading">${bento.parcerias.title}</h2>

        <div class="partners-grid">
          ${bento.parcerias.items
            .map(
              (partner) => `
              <div class="partner-pane">
                <div>
                  <div class="partner-head">
                    <h3 class="partner-org">${partner.org}</h3>
                    <span class="mono-date-badge">${partner.period}</span>
                  </div>
                  <p class="partner-role" style="margin-top: 0.2rem;">${partner.role}</p>
                  <p class="partner-desc" style="margin-top: 0.5rem;">${partner.description}</p>
                </div>

                <div class="partner-foot">
                  <span class="partner-badge">${partner.badge}</span>
                  <a
                    href="${links[partner.urlKey]}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="card-action-link"
                  >
                    <span>${partner.ctaLabel}</span>
                    ${ICONS.arrowUpRight}
                  </a>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      </section>

      <!-- 6. BLOCO COMPACTO: FORMAÇÃO, PRÊMIOS, FERRAMENTAS & IDIOMAS (12 cols — Bronze-Areia Suave) -->
      <section class="bento-card bento-card--bronze-soft span-12" aria-label="${bento.compacto.kicker}">
        <div class="card-eyebrow-row" style="margin-bottom: 1.15rem;">
          <span class="mono-kicker">${ICONS.layers}<span>${bento.compacto.kicker}</span></span>
        </div>

        <div class="compact-grid">
          <div class="compact-col">
            <h3 class="compact-label">${bento.compacto.education.label}</h3>
            <ul class="compact-list">
              ${bento.compacto.education.lines.map((line) => `<li>${line}</li>`).join("")}
            </ul>
          </div>

          <div class="compact-col">
            <h3 class="compact-label">${bento.compacto.awards.label}</h3>
            <ul class="compact-list">
              ${bento.compacto.awards.items.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </div>

          <div class="compact-col">
            <h3 class="compact-label">${bento.compacto.tools.label}</h3>
            <div class="chips-wrap">
              ${bento.compacto.tools.chips.map((chip) => `<span class="mono-tag">${chip}</span>`).join("")}
            </div>
          </div>

          <div class="compact-col">
            <h3 class="compact-label">${bento.compacto.languages.label}</h3>
            <ul class="lang-list">
              ${bento.compacto.languages.items
                .map((l) => `<li class="lang-row"><strong>${l.name}</strong><span>${l.level}</span></li>`)
                .join("")}
            </ul>
          </div>
        </div>
      </section>
    `;

    // Eventos dentro do Bento Grid
    root.querySelectorAll('[data-action="print-cv"]').forEach((btn) => {
      btn.addEventListener("click", printCurriculum);
    });

    root.querySelectorAll("[data-open-article]").forEach((btn) => {
      btn.addEventListener("click", () => abrirModalArtigo(btn.dataset.openArticle));
    });

    root.querySelectorAll("[data-go-cv-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setActiveTab("cv", { filter: btn.dataset.goCvFilter, scrollToTop: true });
      });
    });
  }

  // --------------------------------------------------------------------------
  // 5. ABA 2 — CURRÍCULO (LINHA DO TEMPO CURADA & FILTROS RÁPIDOS)
  // --------------------------------------------------------------------------
  function renderCurriculum() {
    const t = DADOS_SITE.i18n[state.lang];
    const cv = t.curriculo;
    const links = DADOS_SITE.shared.links;

    document.getElementById("cv-kicker-text").textContent = cv.kicker;
    document.getElementById("cv-title").textContent = cv.title;
    const cvSubEl = document.getElementById("cv-subtitle");
    cvSubEl.textContent = cv.subtitle || "";
    cvSubEl.hidden = !cv.subtitle;
    document.getElementById("btn-print-cv-tab-label").textContent = cv.btnPrint;

    const filtersContainer = document.getElementById("cv-filters");
    filtersContainer.innerHTML = cv.filters
      .map(
        (f) => `
        <button
          type="button"
          class="filter-pill ${state.activeFilter === f.key ? "is-active" : ""}"
          data-filter="${f.key}"
          aria-pressed="${state.activeFilter === f.key}"
        >
          ${f.label}
        </button>
      `
      )
      .join("");

    filtersContainer.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeFilter = btn.dataset.filter;
        renderCurriculum();
      });
    });

    const filteredItems =
      state.activeFilter === "all"
        ? cv.items
        : cv.items.filter((item) => item.categories.includes(state.activeFilter));

    const total = filteredItems.length;
    document.getElementById("cv-count").textContent = `${total} ${total === 1 ? cv.countSingular : cv.countPlural}`;

    const currentItems = filteredItems.filter((item) => item.current);
    const completedItems = filteredItems.filter((item) => !item.current);

    const renderGroup = (label, items) => {
      if (items.length === 0) return "";
      return `
        <div class="timeline-group">
          <h2 class="timeline-group-label">${label}</h2>
          <div class="timeline-stream">
            ${items
              .map((item) => {
                const hasDetails = Array.isArray(item.details) && item.details.length > 0;
                const isExpanded = state.openDetails.has(item.id);
                const badgesHtml = item.categories
                  .map((cat) => `<span class="tl-cat-badge">${cv.categoryLabels[cat] || cat}</span>`)
                  .join("");

                const hasFooterActions = hasDetails || item.articleId || item.externalUrlKey;

                return `
                  <article class="tl-item ${item.current ? "is-current" : ""}">
                    <div class="tl-date-col">
                      <span class="tl-period">${item.period}</span>
                      <span class="tl-dot" aria-hidden="true"></span>
                    </div>

                    <div class="tl-card">
                      <div class="tl-card-top">
                        <h3 class="tl-title">${item.title}</h3>
                        <div class="tl-badges">${badgesHtml}</div>
                      </div>
                      <p class="tl-inst">${item.institution}</p>
                      <p class="tl-impact">${item.impact}</p>

                      ${
                        hasFooterActions
                          ? `
                            <div class="tl-footer-actions">
                              ${
                                hasDetails
                                  ? `<button
                                       type="button"
                                       class="tl-toggle-btn"
                                       data-toggle-detail="${item.id}"
                                       aria-expanded="${isExpanded}"
                                       aria-controls="detail-${item.id}"
                                     >
                                       <span>${isExpanded ? t.ui.hideDetails : t.ui.seeDetails}</span>
                                       ${ICONS.chevronDown}
                                     </button>`
                                  : ""
                              }
                              ${
                                item.articleId
                                  ? `<button
                                       type="button"
                                       class="tl-toggle-btn"
                                       data-open-article="${item.articleId}"
                                     >
                                       <span>${t.ui.readSynthesis}</span>
                                       ${ICONS.arrowRight}
                                     </button>`
                                  : ""
                              }
                              ${
                                item.externalUrlKey && links[item.externalUrlKey]
                                  ? `<a
                                       href="${links[item.externalUrlKey]}"
                                       target="_blank"
                                       rel="noopener noreferrer"
                                       class="tl-toggle-btn"
                                       style="text-decoration: none;"
                                     >
                                       <span>${item.externalUrlLabel}</span>
                                       ${ICONS.arrowUpRight}
                                     </a>`
                                  : ""
                              }
                            </div>
                          `
                          : ""
                      }

                      ${
                        hasDetails
                          ? `
                            <div class="tl-details" id="detail-${item.id}" ${isExpanded ? "" : "hidden"}>
                              <ul>
                                ${item.details.map((d) => `<li>${d}</li>`).join("")}
                              </ul>
                            </div>
                          `
                          : ""
                      }
                    </div>
                  </article>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    };

    const timelineRoot = document.getElementById("cv-timeline-root");
    timelineRoot.innerHTML =
      renderGroup(cv.groupCurrent, currentItems) +
      renderGroup(cv.groupCompleted, completedItems);

    timelineRoot.querySelectorAll("[data-toggle-detail]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleDetail;
        const panel = document.getElementById(`detail-${id}`);
        const expanded = state.openDetails.has(id);
        if (expanded) {
          state.openDetails.delete(id);
          btn.setAttribute("aria-expanded", "false");
          btn.querySelector("span").textContent = t.ui.seeDetails;
          if (panel) panel.hidden = true;
        } else {
          state.openDetails.add(id);
          btn.setAttribute("aria-expanded", "true");
          btn.querySelector("span").textContent = t.ui.hideDetails;
          if (panel) panel.hidden = false;
        }
      });
    });

    timelineRoot.querySelectorAll("[data-open-article]").forEach((btn) => {
      btn.addEventListener("click", () => abrirModalArtigo(btn.dataset.openArticle));
    });
  }

  // --------------------------------------------------------------------------
  // 6. FOLHA DE IMPRESSÃO / EXPORTAÇÃO PDF DO CURRÍCULO (NO IDIOMA ATIVO)
  // --------------------------------------------------------------------------
  function renderPrintCvSheet() {
    const sheet = document.getElementById("cv-print-sheet");
    if (!sheet) return;

    const t = DADOS_SITE.i18n[state.lang];
    const shared = DADOS_SITE.shared;
    const { hero, bento, curriculo, ui } = t;
    const ps = ui.printSheet;

    const langsInline = bento.compacto.languages.items
      .map((l) => `${l.name} (${l.level})`)
      .join(" · ");

    sheet.innerHTML = `
      <header class="cvp-header">
        <h1 class="cvp-name">${shared.nome}</h1>
        <p class="cvp-positioning">${hero.positioning}</p>
        <p class="cvp-contact">
          ${shared.links.emailTexto} · Lattes: lattes.cnpq.br/0260846804894564 · ORCID: 0009-0008-3357-5237 · marinabastosmed.com.br
        </p>
      </header>

      <section class="cvp-section">
        <h2 class="cvp-section-title">${ps.headingSummary}</h2>
        <p class="cvp-summary">${hero.bio}</p>
      </section>

      <section class="cvp-section cvp-two-col">
        <div>
          <h2 class="cvp-section-title">${ps.headingEducation}</h2>
          <ul class="cvp-list">
            ${bento.compacto.education.lines.map((l) => `<li>${l}</li>`).join("")}
          </ul>
        </div>
        <div>
          <h2 class="cvp-section-title">${ps.headingAwards}</h2>
          <ul class="cvp-list">
            ${bento.compacto.awards.items.map((a) => `<li>${a}</li>`).join("")}
          </ul>
        </div>
      </section>

      <section class="cvp-section">
        <h2 class="cvp-section-title">${ps.headingSkills}</h2>
        <p class="cvp-summary">
          <strong>${bento.compacto.tools.label}:</strong> ${bento.compacto.tools.chips.join(" · ")}
        </p>
        <p class="cvp-summary" style="margin-top: 2.5pt;">
          <strong>${bento.compacto.languages.label}:</strong> ${langsInline}
        </p>
      </section>

      <section class="cvp-section">
        <h2 class="cvp-section-title">${ps.headingTimeline}</h2>
        ${curriculo.items
          .map(
            (item) => `
            <div class="cvp-tl-item">
              <div class="cvp-tl-period">${item.period}</div>
              <div>
                <div class="cvp-tl-title">${item.title}</div>
                <div class="cvp-tl-inst">${item.institution}</div>
                <p class="cvp-tl-impact">${item.impact}</p>
              </div>
            </div>
          `
          )
          .join("")}
      </section>

      <footer class="cvp-footer">
        ${ps.generatedNote} ${shared.atualizacaoLattes}
      </footer>
    `;
  }

  function printCurriculum() {
    const t = DADOS_SITE.i18n[state.lang];
    const previousTitle = document.title;
    document.body.classList.remove("printing-article");
    document.title = t.ui.printSheet.docTitle;

    const restore = () => {
      document.title = previousTitle;
      window.removeEventListener("afterprint", restore);
    };
    window.addEventListener("afterprint", restore);
    window.print();
    setTimeout(restore, 1200);
  }

  // --------------------------------------------------------------------------
  // 7. MODAL DE LEITURA & CITAÇÃO DE PUBLICAÇÕES
  // --------------------------------------------------------------------------
  function populateArticleModal(articleId) {
    const meta = DADOS_SITE.shared.artigosMeta[articleId];
    const t = DADOS_SITE.i18n[state.lang];
    const loc = t.artigos[articleId];
    if (!meta || !loc) return;

    document.getElementById("modal-categoria").textContent = loc.categoria;
    document.getElementById("modal-tempo").textContent = `${loc.data} · ${loc.tempoLeitura}`;
    document.getElementById("modal-veiculo").textContent =
      meta.pmid
        ? `${meta.veiculoCurto} · DOI: ${meta.doi} · PMID: ${meta.pmid}`
        : `${meta.veiculoCurto} · DOI: ${meta.doi}`;
    document.getElementById("modal-titulo").textContent = meta.titulo;
    document.getElementById("modal-autores").textContent = meta.autores;
    document.getElementById("modal-abstract-label").textContent = t.ui.abstractLabel;
    document.getElementById("modal-resumo").textContent = loc.resumo;
    document.getElementById("modal-conteudo").innerHTML = loc.conteudo;
    document.getElementById("modal-citation-label").textContent = t.ui.citationLabel;
    document.getElementById("modal-citacao").textContent = meta.citacao;
    document.getElementById("modal-cite-label").textContent = t.ui.citeBtn;
    document.getElementById("modal-print-label").textContent = t.ui.printArticleBtn;
    document.getElementById("btn-fechar-modal").setAttribute("aria-label", t.ui.closeModalAria);

    document.getElementById("modal-palavras-chave").innerHTML = loc.palavrasChave
      .map((kw) => `<span class="mono-tag">${kw}</span>`)
      .join("");

    const linksHtml = [];
    if (meta.arquivoPdf) {
      linksHtml.push(
        `<a href="${encodeURI(meta.arquivoPdf)}" target="_blank" rel="noopener noreferrer" class="btn btn-sage btn-sm"><span>${t.ui.openPdfBtn}</span>${ICONS.arrowUpRight}</a>`
      );
    }
    if (meta.linkRevista) {
      linksHtml.push(
        `<a href="${meta.linkRevista}" target="_blank" rel="noopener noreferrer" class="btn btn-sage btn-sm"><span>${t.ui.openJournalBtn}</span>${ICONS.arrowUpRight}</a>`
      );
    }
    if (meta.linkPubmed) {
      linksHtml.push(
        `<a href="${meta.linkPubmed}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm"><span>${t.ui.openPubmedBtn} (${meta.pmid})</span>${ICONS.arrowUpRight}</a>`
      );
    }
    if (meta.linkExterno) {
      linksHtml.push(
        `<a href="${meta.linkExterno}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm"><span>${t.ui.openDoiBtn}</span>${ICONS.arrowUpRight}</a>`
      );
    }

    document.getElementById("modal-link-externo-wrapper").innerHTML = linksHtml.join("");
  }

  function abrirModalArtigo(articleId) {
    const modal = document.getElementById("modal-artigo");
    if (!modal || !DADOS_SITE.shared.artigosMeta[articleId]) return;

    state.openArticleId = articleId;
    populateArticleModal(articleId);

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function fecharModalArtigo() {
    const modal = document.getElementById("modal-artigo");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    state.openArticleId = null;
  }

  // --------------------------------------------------------------------------
  // 8. EVENTOS GLOBAIS DA HOME
  // --------------------------------------------------------------------------
  document.getElementById("tab-overview").addEventListener("click", () => {
    setActiveTab("overview", { scrollToTop: true });
  });

  document.getElementById("tab-cv").addEventListener("click", () => {
    setActiveTab("cv", { scrollToTop: true });
  });

  document.getElementById("brand-home-link").addEventListener("click", (e) => {
    e.preventDefault();
    setActiveTab("overview", { scrollToTop: true });
  });

  document.getElementById("footer-top-link").addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.getElementById("lang-toggle").addEventListener("click", () => {
    setLanguage(state.lang === "pt" ? "en" : "pt");
  });

  document.getElementById("btn-print-cv-tab").addEventListener("click", printCurriculum);

  const modalEl = document.getElementById("modal-artigo");
  document.getElementById("btn-fechar-modal").addEventListener("click", fecharModalArtigo);
  modalEl.addEventListener("click", (e) => {
    if (e.target === modalEl) fecharModalArtigo();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.openArticleId) {
      fecharModalArtigo();
    }
  });

  document.getElementById("btn-copiar-citacao").addEventListener("click", () => {
    if (!state.openArticleId) return;
    const meta = DADOS_SITE.shared.artigosMeta[state.openArticleId];
    const t = DADOS_SITE.i18n[state.lang];
    if (!meta || !navigator.clipboard) return;
    navigator.clipboard.writeText(meta.citacao).then(() => {
      const lbl = document.getElementById("modal-cite-label");
      lbl.textContent = t.ui.citeCopied;
      setTimeout(() => {
        lbl.textContent = DADOS_SITE.i18n[state.lang].ui.citeBtn;
      }, 1800);
    });
  });

  document.getElementById("btn-imprimir-artigo").addEventListener("click", () => {
    document.body.classList.add("printing-article");
    const cleanup = () => {
      document.body.classList.remove("printing-article");
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    window.print();
    setTimeout(cleanup, 1200);
  });

  window.addEventListener("hashchange", () => {
    const target = getInitialTab();
    if (target !== state.activeTab) {
      setActiveTab(target, { updateHash: false });
    }
  });

  // Render inicial (limpa #visao-geral se vier na URL)
  renderAll();
  const hasOverviewHash = (window.location.hash || "").toLowerCase() === "#visao-geral";
  setActiveTab(state.activeTab, { updateHash: hasOverviewHash });
});

// ----------------------------------------------------------------------------
// COMPATIBILIDADE PRESERVADA PARA indicacoes.html
// ----------------------------------------------------------------------------
function inicializarIndicacoesLegado() {
  const container = document.getElementById("lista-indicacoes");
  if (!container || !Array.isArray(DADOS_SITE.indicacoes)) return;

  container.innerHTML = DADOS_SITE.indicacoes
    .map(
      (item) => `
      <article class="recommendation-card">
        <div class="recommendation-grid">
          <div class="recommendation-main">
            <span class="badge-category">${item.selo || "Indicação Acadêmica"}</span>
            <h3 class="recommendation-title">${item.titulo}</h3>
            ${item.subtitulo ? `<p class="recommendation-subtitle">${item.subtitulo}</p>` : ""}
            ${
              item.depoimentoDestaque
                ? `<blockquote class="editorial-quote recommendation-quote">"${item.depoimentoDestaque}"</blockquote>`
                : ""
            }
            <div class="recommendation-prose">
              ${(item.descricao || []).map((p) => `<p>${p}</p>`).join("")}
            </div>
            <div class="recommendation-cta">
              <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                <span>${item.textoBotao || "Acessar Indicação"}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
              </a>
            </div>
          </div>
          <aside class="recommendation-highlights">
            <h4 class="highlights-heading">O que o curso oferece:</h4>
            <ul class="highlights-list">
              ${(item.pilares || [])
                .map(
                  (pilar) => `
                <li class="highlight-item">
                  <span class="highlight-check">✓</span>
                  <span>${pilar}</span>
                </li>
              `
                )
                .join("")}
            </ul>
          </aside>
        </div>
      </article>
    `
    )
    .join("");
}
