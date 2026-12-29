/* ==========================================================================
   Shared Layout, Navigation (Real Links + Slot-Roll Hover), Footer & Cards
   ========================================================================== */

(function () {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  if (!DATA.showDraftHints) document.body.classList.add("hide-draft-hints");

  const ICONS = {
    arrowUpRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`,
    arrowLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.34 17V10.67H6.21V17H8.34M7.27 9.79A1.24 1.24 0 1 0 7.27 7.31A1.24 1.24 0 0 0 7.27 9.79M17.79 17V13.48C17.79 11.6 16.79 10.5 15.17 10.5C14.13 10.5 13.5 11.07 13.21 11.55V10.67H11.09C11.12 11.27 11.09 17 11.09 17H13.21V13.46C13.21 13.26 13.23 13.07 13.29 12.93C13.45 12.54 13.81 12.14 14.41 12.14C15.2 12.14 15.66 12.74 15.66 13.62V17H17.79Z"/></svg>`,
    behance: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.6 11.3C10.5 10.9 11 10.1 11 9.1C11 7.1 9.4 6.5 7.4 6.5H2V17.5H7.6C9.8 17.5 11.5 16.4 11.5 14.2C11.5 12.8 10.8 11.7 9.6 11.3ZM4.4 8.5H7C8 8.5 8.6 8.8 8.6 9.6C8.6 10.4 8 10.8 7.1 10.8H4.4V8.5ZM7.2 15.5H4.4V12.7H7.3C8.4 12.7 9.1 13.2 9.1 14.1C9.1 15.1 8.4 15.5 7.2 15.5ZM19.5 7.3H14.8V8.8H19.5V7.3ZM17.2 9.8C14.8 9.8 13.1 11.5 13.1 13.8C13.1 16.3 14.7 17.8 17.3 17.8C19.2 17.8 20.6 16.9 21.1 15.2H19.1C18.8 15.8 18.1 16.1 17.3 16.1C16.1 16.1 15.4 15.4 15.3 14.3H21.2C21.4 11.7 19.9 9.8 17.2 9.8ZM15.3 12.9C15.5 11.9 16.2 11.4 17.2 11.4C18.2 11.4 18.9 12 19 12.9H15.3Z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><polyline points="3 7 12 13 21 7"></polyline></svg>`
  };
  window.UI_ICONS = ICONS;

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  window.escHtml = esc;

  function slotLabel(text) {
    return `<span class="slot-text" aria-hidden="true">${Array.from(text)
      .map((ch) => {
        const c = ch === " " ? "&nbsp;" : esc(ch);
        return `<span class="slot-char"><span>${c}</span><span>${c}</span></span>`;
      })
      .join("")}</span><span class="sr-only" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);">${esc(text)}</span>`;
  }
  window.slotLabel = slotLabel;

  function showToast(msg) {
    let el = document.getElementById("site-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "site-toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
  }
  window.showToast = showToast;

  // Renders real screenshot if supplied, otherwise crisp domain-authentic mockup
  function renderProjectVisual(project) {
    if (project.thumbnail) {
      return `<img src="${esc(project.thumbnail)}" alt="${esc(project.thumbnailAlt)}" loading="lazy" />`;
    }
    return window.renderProjectMockup(project.mockupType);
  }
  window.renderProjectVisual = renderProjectVisual;

  // Previous clean thumbnail-only editorial format (matching reference gallery)
  function renderGalleryCard(project, options = {}) {
    const isPanoramic = Boolean(options.allowPanoramic && project.layout === "panoramic");
    const isContain = project.fitMode === "contain";
    const bgStyle = project.cardBg ? `style="background-color:${esc(project.cardBg)};"` : "";
    const cleanPills = (project.pills || []).slice(0, 2);
    return `
      <a href="project.html?slug=${encodeURIComponent(project.slug)}"
         class="gallery-card ${isPanoramic ? "is-panoramic" : ""} ${isContain ? "is-contain" : ""} reveal"
         ${bgStyle}
         aria-label="View case study: ${esc(project.title)}">
        ${renderProjectVisual(project)}
        <div class="gallery-overlay">
          <div class="gallery-top">
            <h3 class="roll-title">
              <span>${esc(project.title)}</span>
              <span aria-hidden="true">${esc(project.title)}</span>
            </h3>
            <span class="frost-arrow" aria-hidden="true">
              ${ICONS.arrowUpRight}
              ${ICONS.arrowUpRight}
            </span>
          </div>
          <div class="gallery-bottom">
            <div class="frost-pills">
              ${cleanPills.map((pill) => `<span class="frost-pill">${esc(pill)}</span>`).join("")}
            </div>
          </div>
        </div>
      </a>
    `;
  }
  window.renderGalleryCard = renderGalleryCard;

  function renderHeader() {
    const mount = document.getElementById("site-header-mount");
    if (!mount) return;
    const page = document.body.dataset.page || "home";
    const total = String(DATA.projects.length).padStart(2, "0");
    const isStatic = page !== "home";
    const c = DATA.profile.contact;

    mount.innerHTML = `
      <a href="#main-content" class="skip-link">Skip to content</a>
      <header class="site-header ${isStatic ? "is-static" : ""}">
        <div class="nav-inner">
          <a href="index.html" class="nav-brand slot-link">${slotLabel(DATA.profile.brandMark)}</a>
          <nav class="nav-center" aria-label="Primary navigation">
            <a href="index.html" class="nav-item slot-link" ${page === "home" ? 'aria-current="page"' : ""}>${slotLabel("Home")}</a>
            <a href="work.html" class="nav-item slot-link" ${page === "work" || page === "project" ? 'aria-current="page"' : ""}>${slotLabel(`Work(${total})`)}</a>
            <a href="about.html" class="nav-item slot-link" ${page === "about" ? 'aria-current="page"' : ""}>${slotLabel("About")}</a>
          </nav>
          <div class="nav-right-group">
            <a href="${esc(c.behance.url)}" class="nav-icon-link" target="_blank" rel="noopener noreferrer" aria-label="Behance profile" title="Behance">${ICONS.behance}</a>
            <a href="${esc(c.linkedin.url)}" class="nav-icon-link" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" title="LinkedIn">${ICONS.linkedin}</a>
            <a href="mailto:${esc(c.email)}" class="nav-icon-link" aria-label="Send email to Murali" title="${esc(c.email)}">${ICONS.mail}</a>
            <a href="contact.html" class="nav-cta slot-link" ${page === "contact" ? 'aria-current="page"' : ""}>${slotLabel("Let's Talk")}</a>
          </div>
        </div>
      </header>
    `;
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer-mount");
    if (!mount) return;
    const c = DATA.profile.contact;
    const total = String(DATA.projects.length).padStart(2, "0");

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-top">
            <div>
              <h3 class="footer-col-label">Socials</h3>
              <ul class="footer-links">
                <li><a class="social-line" href="${esc(c.behance.url)}" target="_blank" rel="noopener noreferrer">${ICONS.behance} Behance</a></li>
                <li><a class="social-line" href="${esc(c.linkedin.url)}" target="_blank" rel="noopener noreferrer">${ICONS.linkedin} LinkedIn</a></li>
                <li><a href="${esc(c.resume.url)}" target="_blank" rel="noopener">Resume</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-col-label">Menu</h3>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="work.html">Work (${total})</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="contact.html">Contact</a></li>
              </ul>
            </div>

            <div class="footer-contact-col">
              <h3 class="footer-col-label">Contact</h3>
              <ul class="footer-links">
                <li><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>
                <li><a href="contact.html">Let’s Talk ↗</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-wordmark" aria-hidden="true">${esc(DATA.profile.fullName)}</div>

          <div class="footer-utility">
            <a href="${esc(c.resume.url)}" target="_blank" rel="noopener">View Resume ↗</a>
            <button type="button" id="back-to-top">BACK TO TOP ↑</button>
            <span>© 2026 ${esc(DATA.profile.fullName)}</span>
          </div>
        </div>
      </footer>
    `;

    const backTop = document.getElementById("back-to-top");
    if (backTop) {
      backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }
  }

  function initPageTransitions() {
    requestAnimationFrame(() => document.body.classList.add("is-ready"));
    document.addEventListener("click", (e) => {
      const link = e.target.closest("a");
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || link.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey) {
        return;
      }
      if (link.origin === window.location.origin) {
        e.preventDefault();
        document.body.classList.add("is-leaving");
        setTimeout(() => { window.location.href = href; }, 220);
      }
    });
    window.addEventListener("pageshow", () => {
      document.body.classList.remove("is-leaving");
      document.body.classList.add("is-ready");
    });
  }

  function initReveals() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "90px 0px 90px 0px" }
    );
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight + 90) {
        el.classList.add("is-visible");
      } else {
        obs.observe(el);
      }
    });
  }
  window.initReveals = initReveals;

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    if (typeof window.initCurrentPage === "function") window.initCurrentPage();
    initReveals();
    initPageTransitions();
  });
})();
