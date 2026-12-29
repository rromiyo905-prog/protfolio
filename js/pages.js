/* ==========================================================================
   Page Renderers & Motion Choreography
   - 3D Helical Hero Carousel
   - Scroll-linked Word-by-Word Reveal
   - Overlapping Venn Circles Stagger
   - 3D Cylindrical Rotating Industry Ring
   - Dynamic Work Filter Grid & Dark Editorial Case Studies
   ========================================================================== */

(function () {
  const DATA = window.PORTFOLIO_DATA;
  const esc = window.escHtml;
  const ICONS = window.UI_ICONS;

  /* ------------------------------------------------------------------------
     3D Helical Hero Card Carousel (pure GPU transform + scroll twist)
     ------------------------------------------------------------------------ */
  function initHeroHelix(ringEl, scrollWrap) {
    if (!ringEl) return;
    const withThumbs = DATA.projects.filter((p) => Boolean(p.thumbnail));
    const total = 16;
    const cards = [];

    for (let i = 0; i < total; i++) {
      const proj = withThumbs[i % withThumbs.length];
      const card = document.createElement("div");
      card.className = "helix-card";
      card.innerHTML = `<img src="${esc(proj.thumbnail)}" alt="" loading="eager" />`;
      ringEl.appendChild(card);
      cards.push(card);
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let baseAngle = 0;
    let scrollTwist = 0;

    function layoutCards(timeAngle) {
      const isMobile = window.innerWidth < 768;
      const radius = isMobile ? 200 : Math.min(520, window.innerWidth * 0.36);
      const yAmp = isMobile ? 125 : 210;

      cards.forEach((card, i) => {
        const theta = (i / total) * 360 + timeAngle + scrollTwist;
        const rad = (theta * Math.PI) / 180;
        const y = Math.sin(rad * 2.0) * yAmp * 0.65 + Math.cos(rad) * (isMobile ? 55 : 95);
        const depth = Math.cos(rad); // -1 back to +1 front
        const opacity = 0.28 + ((depth + 1) / 2) * 0.64;
        const scale = 0.78 + ((depth + 1) / 2) * 0.22;

        card.style.transform = `rotateY(${theta}deg) translateZ(${radius}px) translateY(${y.toFixed(1)}px) scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
      });
    }

    const onScroll = () => {
      if (!scrollWrap) return;
      const rect = scrollWrap.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - window.innerHeight)));
      scrollTwist = progress * 55;
      ringEl.style.transform = `rotateZ(${(-6 + progress * 9).toFixed(2)}deg) rotateX(${(8 - progress * 10).toFixed(2)}deg)`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    layoutCards(0);

    if (!prefersReduced) {
      let last = performance.now();
      const tick = (now) => {
        const dt = Math.min(50, now - last);
        last = now;
        baseAngle = (baseAngle + dt * 0.0085) % 360;
        layoutCards(baseAngle);
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }

  /* ------------------------------------------------------------------------
     Word-by-Word Scroll Reveal (Mission Statement & Giant Headings)
     ------------------------------------------------------------------------ */
  function setupWordReveal(container) {
    if (!container) return;
    const text = container.textContent.trim();
    const words = text.split(/\s+/);
    container.innerHTML = words.map((w) => `<span class="reveal-word">${esc(w)}</span>`).join(" ");
    const wordEls = Array.from(container.querySelectorAll(".reveal-word"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      wordEls.forEach((w) => w.classList.add("is-lit"));
      return;
    }

    const update = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.9;
      const end = vh * 0.3;
      const p = Math.max(0, Math.min(1, (start - rect.top) / Math.max(1, start - end)));
      const litCount = Math.round(p * wordEls.length);
      wordEls.forEach((w, i) => w.classList.toggle("is-lit", i < litCount));
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------------
     3D Cylindrical Rotating Industry Ring inside Bento Card
     ------------------------------------------------------------------------ */
  function buildCylinderRing(mount) {
    if (!mount) return;
    const labels = [
      "AI Products",
      "Hospitality",
      "Travel Tech",
      "Healthcare",
      "Enterprise",
      "HR Tech",
      "AI Products",
      "Hospitality",
      "Travel Tech",
      "Healthcare"
    ];
    const count = labels.length;
    const radius = window.innerWidth < 768 ? 250 : 410;

    mount.innerHTML = `
      <div class="cylinder-tilt">
        <div class="cylinder-spinner">
          ${labels
            .map((label, i) => {
              const angle = (i / count) * 360;
              return `<span class="cylinder-item" style="transform: rotateY(${angle}deg) translateZ(${radius}px);">${esc(label)}</span>`;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     SCROLL & CLICK GLASSY FOLDER SHOWCASE (Selected Work on Home)
     Reference-inspired sticky vertical folder deck + right-hand glass pill rail
     ------------------------------------------------------------------------ */
  function renderSelectedWorkShowcase(mountId) {
    const mount = document.getElementById(mountId);
    if (!mount) return;
    const projects = DATA.projects || [];
    const total = String(projects.length).padStart(2, "0");
    if (!projects.length) return;

    function folderCardMarkup(proj, idx, isMobile) {
      const href = `project.html?slug=${encodeURIComponent(proj.slug)}`;
      const topLabel = proj.category || proj.domain || "Case Study";
      const subLabel = `${proj.company} · ${proj.index}`;
      const isWide = proj.layout === "panoramic";
      return `
        <a href="${href}" class="sw-sq-card ${isMobile ? "is-mobile-card" : ""} ${isWide ? "is-wide-img" : ""}" data-sw-card="${idx}" aria-label="Open ${esc(proj.title)} case study" aria-hidden="${!isMobile && idx !== 0 ? "true" : "false"}">
          <div class="sw-sq-inner">
            ${isWide ? `<img class="sw-sq-bg" src="${esc(proj.thumbnail)}" alt="" aria-hidden="true" loading="${idx < 2 ? "eager" : "lazy"}" />` : ""}
            <img class="sw-sq-img" src="${esc(proj.thumbnail)}" alt="${esc(proj.thumbnailAlt || proj.title)}" loading="${idx < 2 ? "eager" : "lazy"}" />
            <div class="sw-sq-scrim" aria-hidden="true"></div>
            <span class="sw-sq-top">${esc(topLabel)}</span>
            <div class="sw-sq-bottom">
              <h3 class="sw-sq-title">${esc(proj.title)}</h3>
              <span class="sw-sq-sub">${esc(subLabel)}</span>
            </div>
          </div>
        </a>
      `;
    }

    mount.innerHTML = `
      <!-- Desktop Sticky Scroll + Click Interactive Split -->
      <div class="sw-showcase-scroll" id="sw-scroll-wrap" style="--sw-count:${projects.length};">
        <div class="sw-showcase-sticky">
          <div class="sw-glow-orb is-blue" aria-hidden="true"></div>
          <div class="sw-glow-orb is-ivory" aria-hidden="true"></div>
          <div class="sw-layout container">
            <!-- Left Glass Folder Card Deck -->
            <div class="sw-stage" aria-live="polite">
              <div class="sw-deck" id="sw-deck">
                ${projects.map((proj, i) => folderCardMarkup(proj, i, false)).join("")}
              </div>
            </div>

            <!-- Right Heading + Interactive Glass Pill Rail -->
            <aside class="sw-rail">
              <div class="sw-rail-head">
                <h2 class="sw-heading" id="selected-work-heading">Selected <span class="dim">work</span></h2>
                <p class="sw-sub">Seven products across SaaS, AI, travel &amp; HR.</p>
                <span class="sw-hint">Scroll · or click a project</span>
              </div>

              <div class="sw-nav-list" id="sw-wheel" role="tablist" aria-label="Selected projects">
                ${projects
                  .map((proj, i) => {
                    const href = `project.html?slug=${encodeURIComponent(proj.slug)}`;
                    return `
                      <div class="sw-nav-item ${i === 0 ? "is-active" : ""}" data-sw-nav="${i}" role="tab" aria-selected="${i === 0}" tabindex="${i === 0 ? "0" : "-1"}">
                        <span class="sw-nav-icon is-arrow" aria-hidden="true">←</span>
                        <span class="sw-nav-icon is-check" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-6.5"/></svg></span>
                        <span class="sw-nav-icon is-bookmark" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.2 2.5h7.6v11L8 10.6 4.2 13.5v-11z"/></svg></span>
                        <span class="sw-nav-title">${esc(proj.title)}</span>
                        <a href="${href}" class="sw-nav-read" tabindex="${i === 0 ? "0" : "-1"}" aria-label="Read ${esc(proj.title)} case study">Read case</a>
                      </div>
                    `;
                  })
                  .join("")}
              </div>

              <div class="sw-rail-foot">
                <span class="sw-counter" id="sw-counter">01 / ${total}</span>
                <a href="work.html" class="sw-view-all">View all works (${total}) ${ICONS.arrowUpRight}</a>
              </div>
            </aside>
          </div>
        </div>
      </div>

      <!-- Tablet / Mobile Non-Sticky Tap Carousel -->
      <div class="sw-mobile container">
        <div class="sw-mobile-head">
          <h2 class="sw-heading">Selected <span class="dim">work</span></h2>
          <p class="sw-sub">Tap a project to explore each case study.</p>
        </div>

        <div class="sw-mobile-tabs" role="tablist" aria-label="Projects">
          ${projects
            .map(
              (proj, i) => `
              <button type="button" class="sw-mobile-pill ${i === 0 ? "is-active" : ""}" data-sw-mob-tab="${i}" role="tab" aria-selected="${i === 0}">
                <span>${esc(proj.index)}</span>
                <span>${esc(proj.title.split(" (")[0])}</span>
              </button>
            `
            )
            .join("")}
        </div>

        <div class="sw-mobile-stage" id="sw-mobile-stage">
          ${folderCardMarkup(projects[0], 0, true)}
        </div>

        <div class="sw-mobile-controls">
          <div class="sw-mob-btns">
            <button type="button" class="sw-mob-nav-btn" id="sw-mob-prev" aria-label="Previous project">← Prev</button>
            <span class="sw-counter" id="sw-mob-counter">01 / ${total}</span>
            <button type="button" class="sw-mob-nav-btn" id="sw-mob-next" aria-label="Next project">Next →</button>
          </div>
          <a href="work.html" class="sw-view-all">View all works (${total}) ${ICONS.arrowUpRight}</a>
        </div>
      </div>
    `;

    // Desktop state + natural scroll & click sync
    const scrollWrap = document.getElementById("sw-scroll-wrap");
    const cards = Array.from(mount.querySelectorAll("[data-sw-card]"));
    const navItems = Array.from(mount.querySelectorAll("[data-sw-nav]"));
    const counterEl = document.getElementById("sw-counter");

    let activeIdx = 0;
    let isProgrammatic = false;
    let scrollTimer = null;

    function applyDesktopState(idx) {
      const clamped = Math.max(0, Math.min(projects.length - 1, idx));
      activeIdx = clamped;
      const cardGap = window.innerHeight < 760 ? 310 : 350;

      cards.forEach((card, i) => {
        const delta = i - clamped;
        const abs = Math.abs(delta);
        card.classList.toggle("is-active", delta === 0);
        card.classList.toggle("is-adjacent", abs === 1);
        card.setAttribute("aria-hidden", delta === 0 ? "false" : "true");

        let y = delta * cardGap;
        let scale = 1;
        let opacity = 1;
        let blur = 0;
        let z = 10;

        if (abs === 1) {
          y = delta * (cardGap + 12);
          scale = 0.80;
          opacity = 0.34;
          blur = 1.6;
          z = 4;
        } else if (abs >= 2) {
          y = Math.sign(delta) * (cardGap * 1.72);
          scale = 0.68;
          opacity = 0;
          blur = 3;
          z = 1;
        }

        card.style.transform = `translate3d(0, ${y}px, 0) scale(${scale})`;
        card.style.opacity = String(opacity);
        card.style.filter = blur ? `blur(${blur}px)` : "none";
        card.style.zIndex = String(z);
        card.style.pointerEvents = abs <= 1 ? "auto" : "none";
      });

      navItems.forEach((item, i) => {
        const delta = i - clamped;
        const abs = Math.abs(delta);
        const sign = delta < 0 ? -1 : 1;
        const isAct = delta === 0;
        const isPassed = delta < 0;
        const isUpcoming = delta > 0;

        item.classList.toggle("is-active", isAct);
        item.classList.toggle("is-passed", isPassed);
        item.classList.toggle("is-upcoming", isUpcoming);
        item.classList.toggle("is-near", abs === 1);
        item.setAttribute("aria-selected", String(isAct));
        item.setAttribute("tabindex", isAct ? "0" : "-1");
        const link = item.querySelector(".sw-nav-read");
        if (link) link.setAttribute("tabindex", isAct ? "0" : "-1");

        // Curved vertical scroll-wheel arc matching reference zoomed picker
        const compact = window.innerWidth < 1200;
        let wy = 0;
        let wx = compact ? -28 : -54;
        let wScale = 1;
        let wOp = 1;
        let wBlur = 0;
        let wz = 10;

        if (abs === 1) {
          wy = sign * 62;
          wx = compact ? -4 : -8;
          wScale = 0.90;
          wOp = 0.56;
          wBlur = 0.5;
          wz = 6;
        } else if (abs === 2) {
          wy = sign * 116;
          wx = compact ? 18 : 26;
          wScale = 0.80;
          wOp = 0.24;
          wBlur = 1.9;
          wz = 3;
        } else if (abs >= 3) {
          wy = sign * 162;
          wx = compact ? 36 : 52;
          wScale = 0.70;
          wOp = 0;
          wBlur = 3.2;
          wz = 1;
        }

        item.style.transform = `translate3d(${wx}px, calc(-50% + ${wy}px), 0) scale(${wScale})`;
        item.style.opacity = String(wOp);
        item.style.filter = wBlur ? `blur(${wBlur}px)` : "none";
        item.style.zIndex = String(wz);
        item.style.pointerEvents = abs <= 2 ? "auto" : "none";
      });

      if (counterEl) {
        counterEl.textContent = `${String(clamped + 1).padStart(2, "0")} / ${total}`;
      }
    }

    function jumpToIndex(idx, shouldScroll) {
      applyDesktopState(idx);
      if (shouldScroll && scrollWrap && window.innerWidth > 900) {
        const rect = scrollWrap.getBoundingClientRect();
        const wrapTop = window.scrollY + rect.top;
        const maxScroll = Math.max(1, scrollWrap.offsetHeight - window.innerHeight);
        const ratio = projects.length > 1 ? idx / (projects.length - 1) : 0;
        const targetY = wrapTop + ratio * maxScroll;
        isProgrammatic = true;
        clearTimeout(scrollTimer);
        window.scrollTo({ top: targetY, behavior: "smooth" });
        scrollTimer = setTimeout(() => {
          isProgrammatic = false;
        }, 700);
      }
    }

    navItems.forEach((item, i) => {
      item.addEventListener("click", (e) => {
        if (e.target.closest(".sw-nav-read")) return;
        jumpToIndex(i, true);
      });
      item.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowRight") {
          e.preventDefault();
          const next = (i + 1) % projects.length;
          jumpToIndex(next, true);
          navItems[next].focus({ preventScroll: true });
        } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
          e.preventDefault();
          const prev = (i - 1 + projects.length) % projects.length;
          jumpToIndex(prev, true);
          navItems[prev].focus({ preventScroll: true });
        } else if (e.key === "Enter" || e.key === " ") {
          if (i !== activeIdx) {
            e.preventDefault();
            jumpToIndex(i, true);
          }
        }
      });
    });

    // Clicking peeking adjacent folder card jumps directly to it instead of navigating away
    cards.forEach((card, i) => {
      card.addEventListener("click", (e) => {
        if (i !== activeIdx) {
          e.preventDefault();
          jumpToIndex(i, true);
        }
      });
    });

    function onScroll() {
      if (!scrollWrap || window.innerWidth <= 900 || isProgrammatic) return;
      const rect = scrollWrap.getBoundingClientRect();
      const maxScroll = Math.max(1, scrollWrap.offsetHeight - window.innerHeight);
      const scrolled = Math.max(0, Math.min(maxScroll, -rect.top));
      const progress = scrolled / maxScroll;
      const nextIdx = Math.min(projects.length - 1, Math.floor(progress * projects.length));
      if (nextIdx !== activeIdx) applyDesktopState(nextIdx);
    }

    applyDesktopState(0);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => applyDesktopState(activeIdx), { passive: true });

    // Mobile / Tablet tap switcher
    const mobTabs = Array.from(mount.querySelectorAll("[data-sw-mob-tab]"));
    const mobStage = document.getElementById("sw-mobile-stage");
    const mobCounter = document.getElementById("sw-mob-counter");
    const mobPrev = document.getElementById("sw-mob-prev");
    const mobNext = document.getElementById("sw-mob-next");
    let mobIdx = 0;

    function setMobileIdx(nextIdx) {
      mobIdx = (nextIdx + projects.length) % projects.length;
      mobTabs.forEach((btn, i) => {
        const isAct = i === mobIdx;
        btn.classList.toggle("is-active", isAct);
        btn.setAttribute("aria-selected", String(isAct));
        if (isAct) {
          btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
      });
      if (mobStage) {
        mobStage.classList.add("is-swapping");
        setTimeout(() => {
          mobStage.innerHTML = folderCardMarkup(projects[mobIdx], mobIdx, true);
          mobStage.classList.remove("is-swapping");
        }, 120);
      }
      if (mobCounter) mobCounter.textContent = `${String(mobIdx + 1).padStart(2, "0")} / ${total}`;
    }

    mobTabs.forEach((btn, i) => btn.addEventListener("click", () => setMobileIdx(i)));
    if (mobPrev) mobPrev.addEventListener("click", () => setMobileIdx(mobIdx - 1));
    if (mobNext) mobNext.addEventListener("click", () => setMobileIdx(mobIdx + 1));
  }

  /* ------------------------------------------------------------------------
     INTERACTIVE SCROLL-DRIVEN EXPERIENCE SHOWCASE (Reference Node Diagram)
     ------------------------------------------------------------------------ */
  function renderExperienceShowcase(mountId) {
    const mount = document.getElementById(mountId);
    if (!mount) return;
    const exps = DATA.experience;
    const total = String(exps.length).padStart(2, "0");

    // Concentric dotted orbital ring with staggered attractive warm-gold twinkling dots
    const dots = [];
    for (let ring = 0; ring < 3; ring++) {
      const r = 80 + ring * 13;
      const n = 22 + ring * 6;
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2 + ring * 0.25;
        const cx = (120 + Math.cos(a) * r).toFixed(1);
        const cy = (120 + Math.sin(a) * r).toFixed(1);
        const sz = ring === 0 && k % 2 === 0 ? "2.15" : "1.55";
        const delay = (((k * 0.37 + ring * 0.91) % 3.6)).toFixed(2);
        const dur = (2.1 + ((k + ring * 3) % 5) * 0.42).toFixed(2);
        const isGoldStar = (k + ring) % 2 === 0;
        dots.push(
          `<circle class="exp-dot ${isGoldStar ? "is-gold" : ""}" cx="${cx}" cy="${cy}" r="${sz}" style="animation-delay:${delay}s;animation-duration:${dur}s;" />`
        );
      }
    }

    mount.innerHTML = `
      <div class="exp-scroll-wrap" data-exp-wrap>
        <div class="exp-sticky">
          <div class="container exp-inner">
            <div class="exp-heading-block">
              <span class="exp-kicker">My experience</span>
              <h2 class="exp-heading">Where I’ve worked, and the products I designed.</h2>
            </div>

            <div class="exp-stage" data-active="0">
              <!-- Left Column: 4 stacked info cards -->
              <div class="exp-cards-col">
                <div class="exp-info-card">
                  <span class="exp-card-label">Role</span>
                  <div class="exp-card-value exp-swap" data-field="role">${esc(exps[0].role)}</div>
                </div>
                <div class="exp-info-card">
                  <span class="exp-card-label">Company</span>
                  <div class="exp-card-value exp-swap" data-field="company">${esc(exps[0].company)}</div>
                </div>
                <div class="exp-info-card">
                  <span class="exp-card-label">Duration</span>
                  <div class="exp-card-value exp-swap" data-field="duration">${esc(exps[0].duration)}</div>
                </div>
                <div class="exp-info-card is-projects">
                  <span class="exp-card-label">Projects</span>
                  <div class="exp-projects-wrap exp-swap" data-field="projects">
                    ${exps[0].projectsList.map((pr) => `<span class="exp-proj-pill">${esc(pr)}</span>`).join("")}
                  </div>
                </div>
              </div>

              <!-- Left Bezier Connectors SVG -->
              <svg class="exp-connectors-left" viewBox="0 0 120 420" fill="none" preserveAspectRatio="none" aria-hidden="true">
                <path class="exp-path" d="M 0 42 C 58 42, 62 210, 120 210" />
                <path class="exp-path" d="M 0 132 C 54 132, 66 210, 120 210" />
                <path class="exp-path" d="M 0 222 C 52 222, 68 210, 120 210" />
                <path class="exp-path" d="M 0 338 C 60 338, 62 210, 120 210" />
              </svg>

              <!-- Center Portrait Node with Twinkling Gold Orbital Ring -->
              <div class="exp-center-node">
                <div class="exp-gold-halo" aria-hidden="true"></div>
                <svg class="exp-orbit-svg" viewBox="0 0 240 240" aria-hidden="true">
                  <defs>
                    <filter id="gold-glow" x="-120%" y="-120%" width="340%" height="340%">
                      <feGaussianBlur stdDeviation="2.1" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  ${dots.join("")}
                </svg>
                <div class="exp-avatar-circle">
                  <img src="assets/murali-avatar-light.jpg?v=26" alt="Murali R. portrait" loading="lazy" />
                </div>
              </div>

              <!-- Right Horizontal Arrow Connector SVG -->
              <svg class="exp-connector-right" viewBox="0 0 120 60" fill="none" aria-hidden="true">
                <line class="exp-path is-main" x1="0" y1="30" x2="108" y2="30" />
                <circle class="exp-end-dot" cx="110" cy="30" r="3.5" fill="#fff" />
              </svg>

              <!-- Right Column: Active Company Logo Showcase -->
              <div class="exp-company-col">
                <div class="exp-counter mono-sm">
                  <span data-field="counter">${esc(exps[0].index)} / ${total}</span>
                  <span class="exp-counter-sep">·</span>
                  <span data-field="counter-name">${esc(exps[0].company.toUpperCase())}</span>
                </div>

                <div class="exp-logo-stage exp-swap" data-field="logo-stage">
                  <div class="exp-logo-pedestal ${exps[0].logo.endsWith(".png") ? "is-wordmark" : ""}">
                    <img src="${esc(exps[0].logo)}" alt="${esc(exps[0].logoAlt)}" />
                  </div>
                  <div class="exp-company-name">${esc(exps[0].company)}</div>
                  <div class="exp-company-type mono-sm">${esc(exps[0].typeLabel)}</div>
                </div>
              </div>
            </div>

            <!-- Interactive Progress Dots / Direct Jump Controls -->
            <div class="exp-progress-bar" role="tablist" aria-label="Experience companies">
              ${exps
                .map(
                  (e, i) => `
                  <button type="button" class="exp-step-btn ${i === 0 ? "is-active" : ""}" data-step="${i}" role="tab" aria-selected="${i === 0}">
                    <span class="exp-step-idx">${esc(e.index)}</span>
                    <span class="exp-step-name">${esc(e.company.split(" ")[0])}</span>
                  </button>
                `
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>

      <!-- Mobile / Tablet Natural Vertical Sequence (No forced sticky trap) -->
      <div class="exp-mobile-stack container">
        <div class="exp-heading-block">
          <span class="exp-kicker">My experience</span>
          <h2 class="exp-heading">Where I’ve worked, and the products I designed.</h2>
        </div>
        <div class="exp-mobile-list">
          ${exps
            .map(
              (e) => `
              <article class="exp-mobile-card reveal">
                <div class="exp-mobile-top">
                  <div class="exp-logo-pedestal is-sm ${e.logo.endsWith(".png") ? "is-wordmark" : ""}">
                    <img src="${esc(e.logo)}" alt="${esc(e.logoAlt)}" loading="lazy" />
                  </div>
                  <span class="mono-sm" style="color:var(--ink-muted);">${esc(e.index)} / ${total}</span>
                </div>
                <div class="exp-mobile-meta">
                  <h3>${esc(e.company)}</h3>
                  <div class="exp-mobile-role">${esc(e.role)} · <span>${esc(e.duration)}</span></div>
                  <div class="exp-projects-wrap" style="margin-top:0.75rem;">
                    ${e.projectsList.map((pr) => `<span class="exp-proj-pill">${esc(pr)}</span>`).join("")}
                  </div>
                </div>
              </article>
            `
            )
            .join("")}
        </div>
      </div>
    `;

    const wrap = mount.querySelector("[data-exp-wrap]");
    const stage = mount.querySelector(".exp-stage");
    const stepBtns = Array.from(mount.querySelectorAll(".exp-step-btn"));
    const orbit = mount.querySelector(".exp-orbit-svg");

    const fRole = mount.querySelector('[data-field="role"]');
    const fCompany = mount.querySelector('[data-field="company"]');
    const fDuration = mount.querySelector('[data-field="duration"]');
    const fProjects = mount.querySelector('[data-field="projects"]');
    const fCounter = mount.querySelector('[data-field="counter"]');
    const fCounterName = mount.querySelector('[data-field="counter-name"]');
    const fLogoStage = mount.querySelector('[data-field="logo-stage"]');

    let currentIdx = 0;
    let swapTimer = null;

    function applyCompany(idx) {
      if (idx === currentIdx) return;
      currentIdx = idx;
      const item = exps[idx];
      stage.dataset.active = String(idx);
      stage.classList.add("is-switching");
      stage.style.setProperty("--exp-accent", item.accent);

      stepBtns.forEach((btn, i) => {
        btn.classList.toggle("is-active", i === idx);
        btn.setAttribute("aria-selected", String(i === idx));
      });

      clearTimeout(swapTimer);
      swapTimer = setTimeout(() => {
        fRole.textContent = item.role;
        fCompany.textContent = item.company;
        fDuration.textContent = item.duration;
        fProjects.innerHTML = item.projectsList.map((pr) => `<span class="exp-proj-pill">${esc(pr)}</span>`).join("");
        fCounter.textContent = `${item.index} / ${total}`;
        fCounterName.textContent = item.company.toUpperCase();
        fLogoStage.innerHTML = `
          <div class="exp-logo-pedestal ${item.logo.endsWith(".png") ? "is-wordmark" : ""}">
            <img src="${esc(item.logo)}" alt="${esc(item.logoAlt)}" />
          </div>
          <div class="exp-company-name">${esc(item.company)}</div>
          <div class="exp-company-type mono-sm">${esc(item.typeLabel)}</div>
        `;
        stage.classList.remove("is-switching");
      }, 170);
    }

    stage.style.setProperty("--exp-accent", exps[0].accent);

    // Click progress pills to smoothly scroll to that company slice
    stepBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetIdx = Number(btn.dataset.step);
        const scrollable = Math.max(1, wrap.offsetHeight - window.innerHeight);
        const wrapTop = wrap.getBoundingClientRect().top + window.scrollY;
        const targetY = wrapTop + ((targetIdx + 0.5) / exps.length) * scrollable;
        window.scrollTo({ top: targetY, behavior: "smooth" });
      });
    });

    // Natural non-hijacked scroll listener (works identically scrolling down & back up!)
    const onScroll = () => {
      if (window.innerWidth <= 900) return;
      const rect = wrap.getBoundingClientRect();
      const scrollable = Math.max(1, wrap.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(0.9999, -rect.top / scrollable));
      const idx = Math.min(exps.length - 1, Math.floor(progress * exps.length));
      applyCompany(idx);

      if (orbit) {
        orbit.style.transform = `rotate(${(progress * 110).toFixed(1)}deg)`;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------------
     HOME PAGE
     ------------------------------------------------------------------------ */
  function renderHome() {
    const p = DATA.profile;
    const total = String(DATA.projects.length).padStart(2, "0");

    // 1. Hero
    const heroMount = document.getElementById("home-hero");
    if (heroMount) {
      const introHtml = p.hero.introParts
        .map((part) => (part.hl ? `<span class="hl">${esc(part.text)}</span>` : esc(part.text)))
        .join("");

      heroMount.innerHTML = `
        <div class="hero-sticky">
          <div class="helix-stage" aria-hidden="true">
            <div class="helix-ring" id="hero-helix-ring"></div>
          </div>
          <div class="hero-vignette" aria-hidden="true"></div>
          <div class="hero-wordmark-wrap">
            <h1 class="hero-wordmark">${esc(p.hero.wordmark)}</h1>
          </div>
          <div class="hero-bottom-intro">
            <p class="hero-intro-line">${introHtml}</p>
          </div>
        </div>
      `;
      initHeroHelix(document.getElementById("hero-helix-ring"), heroMount);
    }

    // 2. Mission Statement + Overlapping Venn Diagram
    const missionEl = document.getElementById("home-mission-text");
    if (missionEl) {
      missionEl.textContent = p.missionStatement;
      setupWordReveal(missionEl);
    }

    const vennMount = document.getElementById("home-venn");
    if (vennMount) {
      vennMount.innerHTML = p.vennLabels
        .map((lbl) => `<div class="venn-circle"><span>${esc(lbl)}</span></div>`)
        .join("");

      const circles = Array.from(vennMount.querySelectorAll(".venn-circle"));
      const vennObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              circles.forEach((c, idx) => setTimeout(() => c.classList.add("is-lit"), idx * 240));
              vennObs.disconnect();
            }
          });
        },
        { threshold: 0.3 }
      );
      vennObs.observe(vennMount);
    }

    // 3. Selected Work — Reference-Inspired Scroll & Click Glassy Folder Showcase
    renderSelectedWorkShowcase("home-work-section");

    // 4. Giant Marquee + Frosted Glass About Bento + 3D Cylindrical Industry Ring + Experience
    const marqueeEl = document.getElementById("home-marquee-track");
    if (marqueeEl) {
      const seq = p.marqueePhrases.map((ph) => `<span>${esc(ph)}</span><span class="m-dot">·</span>`).join("");
      marqueeEl.innerHTML = seq + seq;
    }

    const bentoMount = document.getElementById("home-about-bento");
    if (bentoMount) {
      bentoMount.innerHTML = `
        <div class="bento-glass reveal">
          <div class="bento-top-split">
            <div>
              <span class="eyebrow">About Me</span>
              <p class="bento-bio-text">${esc(p.aboutParagraphs[0])} ${esc(p.aboutParagraphs[1])}</p>
            </div>
            <div class="bento-lists-pair">
              <div>
                <span class="eyebrow">Capabilities</span>
                <ul class="editorial-list">
                  ${DATA.capabilities.slice(0, 6).map((c) => `<li>${esc(c)}</li>`).join("")}
                </ul>
              </div>
              <div>
                <span class="eyebrow">Industries</span>
                <ul class="editorial-list">
                  ${DATA.industries.map((ind) => `<li>${esc(ind)}</li>`).join("")}
                </ul>
              </div>
            </div>
          </div>

          <div class="cylinder-stage" id="industry-cylinder" aria-hidden="true"></div>

          <div class="bento-bottom-row">
            <a href="about.html" class="inline-arrow-link">Read bio ${ICONS.arrowRight}</a>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:1.1rem;">
              <a href="${esc(p.contact.behance.url)}" target="_blank" rel="noopener noreferrer" class="social-pill">${ICONS.behance} Behance</a>
              <a href="${esc(p.contact.linkedin.url)}" target="_blank" rel="noopener noreferrer" class="social-pill">${ICONS.linkedin} LinkedIn</a>
              <a href="mailto:${esc(p.contact.email)}" class="social-pill">${ICONS.mail} Email</a>
            </div>
          </div>
        </div>
      `;
      buildCylinderRing(document.getElementById("industry-cylinder"));
    }

    // 5. Scroll-driven connected-node Experience Showcase
    renderExperienceShowcase("home-experience-section");
  }

  /* ------------------------------------------------------------------------
     WORK PAGE
     ------------------------------------------------------------------------ */
  function renderWork() {
    const filterMount = document.getElementById("work-filters");
    const gridMount = document.getElementById("work-grid");
    const countLabel = document.getElementById("work-count-label");
    if (!filterMount || !gridMount) return;

    const filters = ["All", "SaaS", "AI", "Travel", "Enterprise"];
    let active = "All";

    function update() {
      const list = active === "All" ? DATA.projects : DATA.projects.filter((p) => p.filters.includes(active));
      if (countLabel) countLabel.textContent = `Showing ${list.length} of ${DATA.projects.length} curated projects`;
      gridMount.innerHTML = list
        .map((proj, i) => {
          const href = `project.html?slug=${encodeURIComponent(proj.slug)}`;
          const topLabel = proj.category || proj.domain || "Case Study";
          const subLabel = `${proj.company} · ${proj.index}`;
          const isWide = proj.layout === "panoramic";
          return `
            <a href="${href}" class="sw-sq-card is-work-card ${isWide ? "is-wide-img" : ""} reveal" style="transition-delay:${i * 45}ms;" aria-label="Open ${esc(proj.title)} case study">
              <div class="sw-sq-inner">
                ${isWide ? `<img class="sw-sq-bg" src="${esc(proj.thumbnail)}" alt="" aria-hidden="true" loading="${i < 3 ? "eager" : "lazy"}" />` : ""}
                <img class="sw-sq-img" src="${esc(proj.thumbnail)}" alt="${esc(proj.thumbnailAlt || proj.title)}" loading="${i < 3 ? "eager" : "lazy"}" />
                <div class="sw-sq-scrim" aria-hidden="true"></div>
                <span class="sw-sq-top">${esc(topLabel)}</span>
                <div class="sw-sq-bottom">
                  <h3 class="sw-sq-title">${esc(proj.title)}</h3>
                  <span class="sw-sq-sub">${esc(subLabel)}</span>
                </div>
              </div>
            </a>
          `;
        })
        .join("");
      gridMount.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
      filterMount.querySelectorAll(".filter-pill").forEach((btn) => {
        const isOn = btn.dataset.filter === active;
        btn.classList.toggle("is-active", isOn);
        btn.setAttribute("aria-pressed", String(isOn));
      });
    }

    filterMount.innerHTML = filters
      .map((name) => {
        const n = name === "All" ? DATA.projects.length : DATA.projects.filter((p) => p.filters.includes(name)).length;
        return `<button type="button" class="filter-pill" data-filter="${esc(name)}" aria-pressed="${name === "All"}">${esc(name)} (${String(n).padStart(2, "0")})</button>`;
      })
      .join("");

    filterMount.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      active = btn.dataset.filter;
      update();
    });

    update();
  }

  /* ------------------------------------------------------------------------
     ABOUT PAGE
     ------------------------------------------------------------------------ */
  function renderAbout() {
    const p = DATA.profile;
    const resume = p.contact.resume;

    const split = document.getElementById("about-split");
    if (split) {
      split.innerHTML = `
        <div class="about-bio-panel reveal">
          <div>
            <span class="eyebrow">Bio</span>
            ${p.aboutParagraphs.map((para) => `<p class="bento-bio-text">${esc(para)}</p>`).join("")}
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.85rem;">
            <a href="${esc(resume.url)}" target="_blank" rel="noopener" class="pill-btn is-light">View Resume ${ICONS.arrowUpRight}</a>
            <a href="${esc(resume.atsPdfUrl)}" download="Muralitharan-Ramasamy-Resume-ATS.pdf" class="pill-btn is-outline">ATS PDF ↓</a>
            <a href="${esc(p.contact.behance.url)}" target="_blank" rel="noopener noreferrer" class="pill-btn is-outline">${ICONS.behance} Behance</a>
            <a href="${esc(p.contact.linkedin.url)}" target="_blank" rel="noopener noreferrer" class="pill-btn is-outline">${ICONS.linkedin} LinkedIn</a>
            <a href="mailto:${esc(p.contact.email)}" class="pill-btn is-outline">${ICONS.mail} Email</a>
          </div>
        </div>
        <div class="about-portrait-panel has-photo reveal">
          <img src="assets/murali-portrait.jpg?v=25" alt="Portrait of ${esc(p.fullName)}, UI/UX Designer" loading="eager" />
          <div class="portrait-photo-caption">
            <span>${esc(p.fullName)}</span>
            <span>UI/UX &amp; Product Designer</span>
          </div>
        </div>
      `;
    }

    renderExperienceShowcase("about-experience-showcase");

    const bento = document.getElementById("about-experience-bento");
    if (bento) {
      bento.innerHTML = `
        <div class="bento-glass reveal">
          <div class="bento-top-split">
            <div>
              <span class="eyebrow">Education</span>
              <div class="exp-table">
                ${DATA.education
                  .map(
                    (ed) => `
                    <div class="exp-row">
                      <div>
                        <div class="exp-title">${esc(ed.title)}</div>
                        <p class="exp-meta" style="margin-top:0.2rem;">${esc(ed.institution)} · ${esc(ed.detail)}</p>
                      </div>
                      <div class="exp-date">${esc(ed.period)}</div>
                    </div>
                  `
                  )
                  .join("")}
              </div>
            </div>
            <div class="bento-lists-pair">
              <div>
                <span class="eyebrow">Capabilities</span>
                <ul class="editorial-list">
                  ${DATA.capabilities.map((c) => `<li>${esc(c)}</li>`).join("")}
                </ul>
              </div>
              <div>
                <span class="eyebrow">Industries</span>
                <ul class="editorial-list">
                  ${DATA.industries.map((ind) => `<li>${esc(ind)}</li>`).join("")}
                </ul>
              </div>
            </div>
          </div>

          <div class="cylinder-stage" id="about-cylinder" aria-hidden="true"></div>

          <div class="bento-bottom-row">
            <a href="work.html" class="inline-arrow-link">View Selected Work ${ICONS.arrowRight}</a>
          </div>
        </div>
      `;
      buildCylinderRing(document.getElementById("about-cylinder"));
    }

    const skills = document.getElementById("about-skills");
    if (skills) {
      skills.innerHTML = DATA.skills
        .map(
          (sk, i) => `
          <article class="skill-editorial-item skill-tone-${esc(sk.tone || "gold")} reveal" style="transition-delay:${i * 65}ms;">
            <div class="skill-item-top">
              <span class="skill-num" aria-hidden="true">${esc(sk.index)}</span>
              <span class="skill-subtitle">${sk.tone === "exploring" ? '<i class="skill-dot" aria-hidden="true"></i>' : ""}${esc(sk.subtitle)}</span>
            </div>
            <h3 class="skill-item-title">${esc(sk.category)}</h3>
            <ul class="skill-chip-list" aria-label="${esc(sk.category)} skills">
              ${sk.items
                .map(
                  (name) => `<li class="skill-token">${esc(name)}</li>`
                )
                .join("")}
            </ul>
          </article>
        `
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     CONTACT PAGE
     ------------------------------------------------------------------------ */
  function renderContact() {
    const mount = document.getElementById("contact-list");
    if (!mount) return;
    const c = DATA.profile.contact;

    mount.innerHTML = `
      <div class="contact-row reveal">
        <span class="eyebrow">Email</span>
        <div class="contact-value">${esc(c.email)}</div>
        <div class="contact-row-actions">
          <button type="button" class="pill-btn is-outline" id="copy-email-btn">${ICONS.copy} Copy</button>
          <a href="mailto:${esc(c.email)}" class="pill-btn is-light">${ICONS.mail} Send email</a>
        </div>
      </div>

      <div class="contact-row reveal">
        <span class="eyebrow">LinkedIn</span>
        <div class="contact-value">${esc(c.linkedin.handle)}</div>
        <div class="contact-row-actions">
          <a href="${esc(c.linkedin.url)}" class="pill-btn is-outline" target="_blank" rel="noopener noreferrer">${ICONS.linkedin} Open LinkedIn</a>
        </div>
      </div>

      <div class="contact-row reveal">
        <span class="eyebrow">Behance</span>
        <div class="contact-value">${esc(c.behance.handle)}</div>
        <div class="contact-row-actions">
          <a href="${esc(c.behance.url)}" class="pill-btn is-outline" target="_blank" rel="noopener noreferrer">${ICONS.behance} Open Behance</a>
        </div>
      </div>

      <div class="contact-row reveal">
        <span class="eyebrow">Resume</span>
        <div class="contact-value">${esc(c.resume.fileLabel)}</div>
        <div class="contact-row-actions">
          <a href="${esc(c.resume.url)}" target="_blank" rel="noopener" class="pill-btn is-outline">Preview ${ICONS.arrowUpRight}</a>
          <a href="${esc(c.resume.atsPdfUrl)}" download="Muralitharan-Ramasamy-Resume-ATS.pdf" class="pill-btn is-light">Download PDF ↓</a>
        </div>
      </div>
    `;

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(c.email);
          window.showToast("Email copied to clipboard");
        } catch {
          window.showToast(`Copy manually: ${c.email}`);
        }
      });
    }

    mount.querySelectorAll("[data-placeholder-link]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        window.showToast(`Placeholder: add real ${el.getAttribute("data-placeholder-link")} in js/content.js`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     CASE STUDY DETAIL PAGE
     ------------------------------------------------------------------------ */
  function renderProject() {
    const mount = document.getElementById("case-study-root");
    if (!mount) return;
    const slug = new URLSearchParams(window.location.search).get("slug") || DATA.projects[0].slug;
    const idx = DATA.projects.findIndex((p) => p.slug === slug);
    const project = idx >= 0 ? DATA.projects[idx] : DATA.projects[0];
    const nextProject = DATA.projects[(idx >= 0 ? idx + 1 : 1) % DATA.projects.length];

    document.title = `${project.title} — ${DATA.profile.fullName}`;

    let s = 1;
    const num = () => String(s++).padStart(2, "0");

    let pmsBlocks = "";
    if (project.slug === "pms") {
      pmsBlocks = `
        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Product Modules</h2>
          </div>
          <div class="cs-text is-full">
            <p>${esc(project.modulesIntro)}</p>
            <div class="module-grid">
              ${project.modules.map((m, i) => `<div class="module-tile"><span>0${i + 1}</span><span>${esc(m)}</span></div>`).join("")}
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Challenges &amp; UX Decisions</h2>
          </div>
          <div class="cs-text is-full">
            <div class="decision-table-wrap">
              <table class="decision-table">
                <thead><tr><th>Challenge</th><th>Design Approach / Decision</th></tr></thead>
                <tbody>
                  ${project.challenges.map((r) => `<tr><td>${esc(r.challenge)}</td><td>${esc(r.decision)}</td></tr>`).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Illustrative UX Concepts</h2>
          </div>
          <div class="cs-text is-full">
            <p>Schematic UI logic cards derived from grounded discussions. <span class="confirm-tag">Replace with actual redacted UI screens</span></p>
            <div class="ux-diagrams">
              <div class="ux-card">
                <div class="ux-card-head"><strong>Room-Level Status Breakdown</strong><span class="mono-sm" style="color:var(--ink-muted);">Booking Control</span></div>
                <p class="ux-caption">Display individual room states instead of one ambiguous booking status.</p>
                <div class="status-row">
                  <span class="status-chip s-green"><i></i>2 In-House</span>
                  <span class="status-chip s-amber"><i></i>1 Pending</span>
                  <span class="status-chip s-muted"><i></i>2 Checked-Out</span>
                </div>
                <div class="ux-alert"><strong>Dependency:</strong> “3 Deluxe rooms; cancel 1” — assigned rooms must be unassigned before cancellation.</div>
              </div>

              <div class="ux-card">
                <div class="ux-card-head"><strong>Folio &amp; OTA Separation</strong><span class="mono-sm" style="color:var(--ink-muted);">Finance</span></div>
                <p class="ux-caption">Separate payment types and distinguish balance reductions from refunds.</p>
                <div class="finance-grid">
                  <div class="finance-cell"><span class="k">Total Amount</span><span class="v">Separate line</span></div>
                  <div class="finance-cell"><span class="k">Collected</span><span class="v">Paid funds</span></div>
                  <div class="finance-cell"><span class="k">Pending</span><span class="v">Balance due</span></div>
                  <div class="finance-cell"><span class="k">Complimentary</span><span class="v">Waived</span></div>
                </div>
                <p class="ux-caption">Formula: <strong>Total − OTA Payable = OTA Deduction</strong></p>
              </div>

              <div class="ux-card is-full">
                <div class="ux-card-head"><strong>Day-End Audit — Sequential Dependency Flow</strong><span class="mono-sm" style="color:var(--ink-muted);">Day-End Management</span></div>
                <div class="stepper-flow">
                  ${project.dayEndSteps.map((st, i) => `<span class="stepper-node"><b>0${i + 1}</b>${esc(st)}</span>${i < project.dayEndSteps.length - 1 ? '<span class="stepper-arrow">→</span>' : ""}`).join("")}
                </div>
              </div>

              <div class="ux-card is-full">
                <div class="ux-card-head"><strong>Cash Reconciliation Summary</strong><span class="mono-sm" style="color:var(--ink-muted);">Reports</span></div>
                <div class="finance-grid" style="grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));">
                  <div class="finance-cell"><span class="k">Opening</span><span class="v">1000</span></div>
                  <div class="finance-cell"><span class="k">Additions</span><span class="v">200</span></div>
                  <div class="finance-cell"><span class="k">Sales</span><span class="v">300</span></div>
                  <div class="finance-cell"><span class="k">Expenses</span><span class="v">[− Value]</span></div>
                  <div class="finance-cell"><span class="k">Expected</span><span class="v">[Calc.]</span></div>
                  <div class="finance-cell"><span class="k">Counted</span><span class="v">[Entry]</span></div>
                  <div class="finance-cell"><span class="k">Difference</span><span class="v">Short / Excess</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      `;
    }

    let busBlocks = "";
    if (project.slug === "bus-booking") {
      busBlocks = `
        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Project Overview &amp; My Role</h2>
          </div>
          <div class="cs-text">
            <p>${esc(project.overviewBody[0])}</p>
            <p>${esc(project.overviewBody[1])}</p>
            <div class="competitor-block">
              <span class="eyebrow">Platforms Researched</span>
              <div class="competitor-chips">
                ${project.competitors.map((comp) => `<span class="comp-chip">${esc(comp)}</span>`).join("")}
              </div>
            </div>
            <p>${esc(project.overviewBody[2])}</p>
            <p>${esc(project.overviewBody[3])}</p>
            <p>${esc(project.overviewBody[4])}</p>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Design Process &amp; UX Decisions</h2>
          </div>
          <div class="cs-text is-full">
            <div class="phases-stack">
              ${project.phases
                .map(
                  (ph) => `
                  <article class="phase-card ${ph.statusType === "planned" ? "is-planned" : ""}">
                    <div class="phase-head">
                      <span class="mono-sm" style="color:var(--ink-muted);">${esc(ph.phase)}</span>
                      <span class="phase-badge ${ph.statusType === "done" ? "is-done" : "is-planned"}">${esc(ph.status)}</span>
                    </div>
                    <h3 class="phase-title">${esc(ph.title)}</h3>
                    <div class="phase-body">
                      ${ph.paragraphs.map((para) => `<p>${esc(para)}</p>`).join("")}
                    </div>
                  </article>
                `
                )
                .join("")}
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">My Contributions</h2>
          </div>
          <div class="cs-text is-full">
            <ul class="contrib-grid">
              ${project.contributions
                .map((item, i) => `<li><span class="contrib-num">0${i + 1}</span><span>${esc(item)}</span></li>`)
                .join("")}
            </ul>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Process Artifacts &amp; UI Screens</h2>
          </div>
          <div class="cs-text is-full">
            <p>Visual asset slots reserved for real project files—no placeholder graphics are misrepresented as shipped product screens.</p>
            <div class="screen-slots">
              <div class="screen-slot">
                <span class="confirm-tag">Asset Slot</span>
                <h3>Information Architecture (IA)</h3>
                <p>Add your exported IA diagram mapping the sections and user flows from competitor research.</p>
              </div>
              <div class="screen-slot">
                <span class="confirm-tag">Asset Slot</span>
                <h3>Live UI Snapshot</h3>
                <p>Add approved screenshots of the implemented PyOlliv bus booking screens.</p>
              </div>
            </div>
            <div class="screen-slots" style="margin-top:0.25rem;">
              <div class="screen-slot">
                <span class="confirm-tag">Before</span>
                <h3>Initial UI Design</h3>
                <p>Add your initial UI screens created right after the competitor research and IA phase.</p>
              </div>
              <div class="screen-slot">
                <span class="confirm-tag">After</span>
                <h3>API-Adapted UI Design</h3>
                <p>Add your revised UI screens adjusted to match the integrated third-party API capabilities.</p>
              </div>
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Outcomes &amp; Learnings</h2>
          </div>
          <div class="cs-text is-full">
            <p>This project gave me practical experience in adapting UI designs to real-world product and technical requirements.</p>
            <div class="learnings-grid">
              ${project.learnings
                .map(
                  (l) => `
                  <article class="learning-card">
                    <span class="mono-sm" style="color:var(--ink-muted);">${esc(l.num)}</span>
                    <h3>${esc(l.title)}</h3>
                    <p>${esc(l.text)}</p>
                  </article>
                `
                )
                .join("")}
            </div>
            <div class="takeaway-box">
              <span class="eyebrow">Final Takeaway</span>
              <p>${esc(project.finalTakeaway)}</p>
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Live Application</h2>
          </div>
          <div class="cs-text is-full">
            <div class="live-ref-card">
              <div>
                <span class="eyebrow">Live Interface Reference</span>
                <p class="live-ref-copy">Inspect the currently live PyOlliv Bus Booking page. Note that planned Phase 3 enhancements have not started and are not part of the live application.</p>
                <ul class="cs-bullets" style="margin-top:0.85rem;">
                  ${project.liveHighlights.map((h) => `<li>${esc(h)}</li>`).join("")}
                </ul>
              </div>
              <a href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="pill-btn is-light">
                ${esc(project.liveLabel || "View Live Project")} ${ICONS.arrowUpRight}
              </a>
            </div>
          </div>
        </section>
      `;
    }

    let aiAnnotationBlocks = "";
    if (project.slug === "ai-annotation") {
      aiAnnotationBlocks = `
        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Product Context</h2>
          </div>
          <div class="cs-text">
            ${project.contextParagraphs.map((para) => `<p>${esc(para)}</p>`).join("")}
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Understanding the Existing Product</h2>
          </div>
          <div class="cs-text is-full">
            <div class="cs-text" style="gap:1.1rem;">
              <p>${esc(project.understandingParagraphs[0])}</p>
              <p>${esc(project.understandingParagraphs[1])}</p>
            </div>
            <div class="competitor-block" style="max-width:72ch;">
              <span class="eyebrow">External Reference Platforms (Explored for Research — Not My Designs)</span>
              <div class="competitor-chips">
                ${project.referenceTools.map((tool) => `<span class="comp-chip">${esc(tool)}</span>`).join("")}
              </div>
            </div>
            <div class="cs-text" style="gap:1.1rem;">
              ${project.understandingParagraphs.slice(2).map((para) => `<p>${esc(para)}</p>`).join("")}
            </div>
            <div class="ref-slots-grid">
              <div class="screen-slot">
                <span class="confirm-tag">External Reference</span>
                <h3>Label Studio</h3>
                <p>Optional reference screenshot of Label Studio (clearly labelled as competitor research).</p>
              </div>
              <div class="screen-slot">
                <span class="confirm-tag">External Reference</span>
                <h3>CVAT</h3>
                <p>Optional reference screenshot of CVAT (clearly labelled as competitor research).</p>
              </div>
              <div class="screen-slot">
                <span class="confirm-tag">Original Product</span>
                <h3>Initial Interface</h3>
                <p>Replace with redacted screenshot of the partially built initial product UI.</p>
              </div>
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Exploring Four Visual Directions</h2>
          </div>
          <div class="cs-text is-full">
            <div class="cs-text" style="gap:1.1rem;">
              ${project.explorationParagraphs.map((para) => `<p>${esc(para)}</p>`).join("")}
            </div>
            <div class="directions-grid">
              ${project.directions
                .map(
                  (d) => `
                  <article class="direction-slot">
                    <span class="mono-sm" style="color:var(--ink-muted);">${esc(d.label)}</span>
                    <div class="direction-frame">
                      <span class="confirm-tag">Original UI Slot</span>
                      <p>${esc(d.desc)}</p>
                    </div>
                  </article>
                `
                )
                .join("")}
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Client-Selected Direction</h2>
          </div>
          <div class="cs-text is-full">
            <div class="purple-choice-card">
              <div class="purple-choice-head">
                <span class="eyebrow" style="color:#c4b5fd;">Approved Visual Direction</span>
                <span class="phase-badge is-selected">Selected by Client</span>
              </div>
              <h3 class="purple-choice-title">The Client’s Choice: Purple &amp; Black</h3>
              <div class="phase-body">
                ${project.selectedChoiceParagraphs.map((para) => `<p>${esc(para)}</p>`).join("")}
              </div>
              <div class="screen-slots" style="margin-top:0.75rem;">
                <div class="screen-slot is-purple">
                  <span class="confirm-tag">Selected Direction</span>
                  <h3>Purple &amp; Black Theme Screen</h3>
                  <p>Insert your approved purple-and-black concept screen selected by the client.</p>
                </div>
                <div class="screen-slot is-purple">
                  <span class="confirm-tag">Consistency</span>
                  <h3>Applied Across Screens</h3>
                  <p>Insert additional screens showing consistent styling built on the approved direction.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Design Progress &amp; Project Status</h2>
          </div>
          <div class="cs-text is-full">
            <div class="progress-panel">
              <div class="progress-head">
                <div>
                  <span class="eyebrow">First-Phase Scope Completion</span>
                  <div class="progress-value">~70% <span class="mono-sm" style="color:var(--ink-muted);font-weight:400;">of Phase 1 scope completed</span></div>
                </div>
                <span class="phase-badge is-planned">Paused · Client Funding</span>
              </div>
              <div class="progress-bar-track" role="progressbar" aria-valuenow="70" aria-valuemin="0" aria-valuemax="100" aria-label="Approximately 70 percent of Phase 1 project scope completed">
                <div class="progress-bar-fill" style="width:70%;"></div>
              </div>
              <p class="mono-sm" style="color:var(--ink-muted);text-transform:none;letter-spacing:0.01em;">
                Note: Represents first-phase project scope progress only—not a measured business outcome or user-performance metric. Subsequent work was paused due to client-side funding constraints.
              </p>
            </div>
            <div class="cs-text" style="gap:1.1rem;margin-top:0.4rem;">
              ${project.progressParagraphs.map((para) => `<p>${esc(para)}</p>`).join("")}
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">My Contributions</h2>
          </div>
          <div class="cs-text is-full">
            <ul class="contrib-grid">
              ${project.contributions
                .map((item, i) => `<li><span class="contrib-num">${String(i + 1).padStart(2, "0")}</span><span>${esc(item)}</span></li>`)
                .join("")}
            </ul>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Final UI Showcase</h2>
          </div>
          <div class="cs-text is-full">
            <p>Gallery slots reserved for your actual redacted AI annotation product screenshots. No fabricated product screens are shown here.</p>
            <div class="screen-slots">
              <div class="screen-slot">
                <span class="confirm-tag">Actual UI Slot</span>
                <h3>Primary Annotation Screen</h3>
                <p>Replace with your actual purple-and-black annotation interface screenshot.</p>
              </div>
              <div class="screen-slot">
                <span class="confirm-tag">Actual UI Slot</span>
                <h3>Secondary Workflow Screen</h3>
                <p>Replace with an additional redesigned screen from Phase 1.</p>
              </div>
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Outcomes &amp; Learnings</h2>
          </div>
          <div class="cs-text is-full">
            <p>This project was an important learning experience during the early stage of my UI/UX career. It helped me understand how design works within an existing product development environment.</p>
            <div class="learnings-grid">
              ${project.learnings
                .map(
                  (l) => `
                  <article class="learning-card">
                    <span class="mono-sm" style="color:var(--ink-muted);">${esc(l.num)}</span>
                    <h3>${esc(l.title)}</h3>
                    <p>${esc(l.text)}</p>
                  </article>
                `
                )
                .join("")}
            </div>
            <div class="takeaway-box">
              <span class="eyebrow">Final Takeaway</span>
              ${project.finalTakeaways.map((para) => `<p>${esc(para)}</p>`).join("")}
            </div>
          </div>
        </section>
      `;
    }

    let flightBlocks = "";
    if (project.slug === "flight-booking") {
      flightBlocks = `
        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Project Overview &amp; My Role</h2>
          </div>
          <div class="cs-text">
            ${project.overviewBody.map((para) => `<p>${esc(para)}</p>`).join("")}
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Understanding the Flight Domain</h2>
          </div>
          <div class="cs-text is-full">
            <p>Exploring the API provider’s demo website helped map core flight concepts before designing the UI:</p>
            <div class="ref-slots-grid">
              ${project.domainGroups
                .map(
                  (grp) => `
                  <article class="learning-card">
                    <span class="eyebrow">${esc(grp.label)}</span>
                    <ul class="cs-bullets" style="margin-top:0.35rem;">
                      ${grp.items.map((it) => `<li>${esc(it)}</li>`).join("")}
                    </ul>
                  </article>
                `
                )
                .join("")}
            </div>
            <div class="cs-text" style="gap:1rem;margin-top:0.6rem;">
              ${project.discoveryBody.map((para) => `<p>${esc(para)}</p>`).join("")}
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Design Process &amp; One-Way Journey</h2>
          </div>
          <div class="cs-text is-full">
            <div class="cs-text" style="gap:1rem;">
              ${project.apiIntro.map((para) => `<p>${esc(para)}</p>`).join("")}
            </div>
            <div class="journey-grid">
              ${project.oneWayStages
                .map(
                  (st) => `
                  <article class="journey-card">
                    <span class="mono-sm" style="color:var(--ink-muted);">${esc(st.num)}</span>
                    <h3>${esc(st.title)}</h3>
                    <p>${esc(st.text)}</p>
                  </article>
                `
                )
                .join("")}
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Additional Services &amp; Pricing</h2>
          </div>
          <div class="cs-text is-full">
            <p>During the booking process, users customise their journey and see the total fare update based on selected add-on services:</p>
            <div class="addons-grid">
              ${project.addons
                .map(
                  (a, i) => `
                  <article class="learning-card">
                    <span class="mono-sm" style="color:var(--ink-muted);">0${i + 1}</span>
                    <h3>${esc(a.title)}</h3>
                    <p>${esc(a.text)}</p>
                  </article>
                `
                )
                .join("")}
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Connecting Flight Highlight</h2>
          </div>
          <div class="cs-text is-full">
            <div class="flight-spotlight-card">
              <div class="flight-spotlight-head">
                <span class="eyebrow" style="color:#93c5fd;">Key UX Highlight</span>
                <span class="phase-badge is-flight">Multi-Segment Flow</span>
              </div>
              <h3 class="purple-choice-title">Segment-Wise Seat &amp; Meal Selection</h3>
              <div class="phase-body">
                ${project.segmentBody.map((para) => `<p>${esc(para)}</p>`).join("")}
              </div>
              <div class="segment-flow-grid">
                ${project.segmentSteps
                  .map(
                    (sg) => `
                    <article class="segment-card">
                      <span class="mono-sm" style="color:#93c5fd;">${esc(sg.step)}</span>
                      <h4>${esc(sg.title)}</h4>
                      <ul class="cs-bullets" style="margin-top:0.25rem;">
                        ${sg.items.map((it) => `<li>${esc(it)}</li>`).join("")}
                      </ul>
                    </article>
                  `
                  )
                  .join("")}
              </div>
              <div class="screen-slots" style="margin-top:0.6rem;">
                <div class="screen-slot is-flight">
                  <span class="confirm-tag">Actual UI Slot</span>
                  <h3>Flight Segment 1 &amp; 2 Selection</h3>
                  <p>Insert your actual connecting-flight seat/meal selector screens.</p>
                </div>
                <div class="screen-slot is-flight">
                  <span class="confirm-tag">Actual UI Slot</span>
                  <h3>Review Selections Screen</h3>
                  <p>Insert your segment-wise selection summary before traveller details.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Project Progress &amp; Roadmap</h2>
          </div>
          <div class="cs-text is-full">
            <div class="phase-pair-grid">
              ${project.phases
                .map(
                  (ph) => `
                  <article class="phase-card ${ph.statusType === "planned" ? "is-planned" : ""}">
                    <div class="phase-head">
                      <span class="mono-sm" style="color:var(--ink-muted);">${esc(ph.phase)}</span>
                      <span class="phase-badge ${ph.statusType === "done" ? "is-done" : "is-planned"}">${esc(ph.status)}</span>
                    </div>
                    <h3 class="phase-title">${esc(ph.title)}</h3>
                    <div class="phase-body">
                      ${ph.paragraphs.map((para) => `<p>${esc(para)}</p>`).join("")}
                    </div>
                  </article>
                `
                )
                .join("")}
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">My Contributions</h2>
          </div>
          <div class="cs-text is-full">
            <ul class="contrib-grid">
              ${project.contributions
                .map((item, i) => `<li><span class="contrib-num">${String(i + 1).padStart(2, "0")}</span><span>${esc(item)}</span></li>`)
                .join("")}
            </ul>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Final UI Showcase</h2>
          </div>
          <div class="cs-text is-full">
            <p>Gallery slots reserved for your actual redacted flight booking UI screenshots—no fabricated product screens are shown here.</p>
            <div class="screen-slots">
              <div class="screen-slot">
                <span class="confirm-tag">Actual UI Slot</span>
                <h3>Search &amp; Results Screen</h3>
                <p>Replace with your actual One-Way flight search and results UI.</p>
              </div>
              <div class="screen-slot">
                <span class="confirm-tag">Actual UI Slot</span>
                <h3>Fare Details &amp; Add-Ons</h3>
                <p>Replace with seat, meal, baggage, and dynamic fare update screens.</p>
              </div>
              <div class="screen-slot">
                <span class="confirm-tag">Actual UI Slot</span>
                <h3>Traveller Details &amp; Payment</h3>
                <p>Replace with your traveller entry and payment stage screenshot.</p>
              </div>
              <div class="screen-slot">
                <span class="confirm-tag">Actual UI Slot</span>
                <h3>Booking Confirmation</h3>
                <p>Replace with your final booking confirmation screen.</p>
              </div>
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Outcomes &amp; Learnings</h2>
          </div>
          <div class="cs-text is-full">
            <p>This project gave me valuable experience working in a completely new product domain and understanding a more detailed travel booking experience. The first phase was successfully completed, delivering the One-Way booking flow based on the integrated API capabilities.</p>
            <div class="learnings-grid">
              ${project.learnings
                .map(
                  (l) => `
                  <article class="learning-card">
                    <span class="mono-sm" style="color:var(--ink-muted);">${esc(l.num)}</span>
                    <h3>${esc(l.title)}</h3>
                    <p>${esc(l.text)}</p>
                  </article>
                `
                )
                .join("")}
            </div>
            <div class="takeaway-box">
              <span class="eyebrow">Final Takeaway</span>
              ${project.finalTakeaways.map((para) => `<p>${esc(para)}</p>`).join("")}
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Live Application</h2>
          </div>
          <div class="cs-text is-full">
            <div class="live-ref-card">
              <div>
                <span class="eyebrow">Live Interface Reference</span>
                <p class="live-ref-copy">Explore the live PyOlliv Flight Booking page. Phase 2 enhancements (Round Trip workflow and ticket cancellation flow) are planned and have not yet been implemented as part of the completed Phase 1 design scope.</p>
                <ul class="cs-bullets" style="margin-top:0.85rem;">
                  ${project.liveHighlights.map((h) => `<li>${esc(h)}</li>`).join("")}
                </ul>
              </div>
              <a href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="pill-btn is-light">
                ${esc(project.liveLabel || "View Live Project")} ${ICONS.arrowUpRight}
              </a>
            </div>
          </div>
        </section>
      `;
    }

    let hrBlocks = "";
    if (project.slug === "hr-management") {
      hrBlocks = `
        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Project Purpose</h2>
          </div>
          <div class="cs-text is-full">
            <span class="eyebrow" style="color:#E8D5A3;">Why We Built This System</span>
            ${project.purposeParagraphs.map((para) => `<p>${esc(para)}</p>`).join("")}
            <h3 class="hr-subhead">Key Objectives</h3>
            <ul class="contrib-grid">
              ${project.keyObjectives
                .map((item, i) => `<li><span class="contrib-num hr-accent">${String(i + 1).padStart(2, "0")}</span><span>${esc(item)}</span></li>`)
                .join("")}
            </ul>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Development Phases</h2>
          </div>
          <div class="cs-text is-full">
            <p>The HR Management System was developed progressively across three planned phases—clearly separating completed modules from upcoming enhancements.</p>
            <div class="hr-timeline-grid">
              ${project.phases
                .map(
                  (ph, i) => `
                  <article class="hr-phase-tile ${ph.isPlanned ? "is-planned" : "is-completed"} reveal" style="transition-delay:${i * 75}ms;">
                    <div class="hr-phase-tile-head">
                      <span class="mono-sm hr-accent">${esc(ph.code)}</span>
                      <span class="phase-badge ${ph.isPlanned ? "is-planned-amber" : "is-done"}">${esc(ph.status)}</span>
                    </div>
                    <h3 class="hr-phase-tile-title">${esc(ph.title)}</h3>
                    <p>${esc(ph.summary)}</p>
                  </article>
                `
                )
                .join("")}
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Phase 01 — Visitor Management</h2>
          </div>
          <div class="cs-text is-full">
            <div class="phase-card hr-phase-card">
              <div class="phase-head">
                <span class="eyebrow hr-accent">Phase 01 · QR-Based Registration</span>
                <span class="phase-badge is-done">Completed</span>
              </div>
              <h3 class="phase-title">Digitising the Office Visitor Registration Process</h3>
              <div class="phase-body">
                ${project.visitorParagraphs.map((para) => `<p>${esc(para)}</p>`).join("")}
              </div>

              <div class="hr-why-box">
                <span class="eyebrow" style="color:#E8D5A3;">Why Visitor Information Is Collected</span>
                <p class="hr-why-lead">Maintaining digital visitor records supports visitor identification, improves workplace security, and helps HR coordinate meetings efficiently.</p>
                <div class="hr-reasons-grid">
                  ${project.visitorReasons
                    .map((r) => `<div class="hr-reason-item"><span class="contrib-num hr-accent">${esc(r.label)}</span><span>${esc(r.text)}</span></div>`)
                    .join("")}
                </div>
              </div>
            </div>

            <div class="hr-subblock">
              <div class="hr-subblock-head">
                <span class="eyebrow hr-accent">User Journey</span>
                <h3 class="hr-subhead" style="margin-top:0.25rem;">Visitor Registration Flow</h3>
              </div>
              <div class="hr-flow-grid">
                ${project.visitorFlow
                  .map(
                    (st, i) => `
                    <article class="hr-flow-card ${st.highlight ? "is-highlight" : ""} reveal" style="transition-delay:${i * 65}ms;">
                      <div class="hr-flow-top">
                        <span class="hr-flow-step">Step ${esc(st.step)}</span>
                        ${st.highlight ? `<span class="hr-otp-pill">Verification</span>` : ""}
                      </div>
                      <h3>${esc(st.title)}</h3>
                      <p>${esc(st.text)}</p>
                      ${
                        st.fields
                          ? `<ul class="hr-field-pills">${st.fields.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>`
                          : ""
                      }
                    </article>
                  `
                  )
                  .join("")}
              </div>
            </div>

            <div class="hr-subblock">
              <h3 class="hr-subhead">UX Design Focus</h3>
              <ul class="contrib-grid">
                ${project.visitorUxFocus
                  .map((item, i) => `<li><span class="contrib-num hr-accent">${String(i + 1).padStart(2, "0")}</span><span>${esc(item)}</span></li>`)
                  .join("")}
              </ul>
            </div>

            <div class="hr-slots-grid">
              <div class="screen-slot">
                <span class="confirm-tag">Screenshot Slot</span>
                <h3>Visitor Registration Form</h3>
                <p>Replace with your actual QR visitor registration form screen showing full name, address, mobile number, purpose and photo upload.</p>
              </div>
              <div class="screen-slot">
                <span class="confirm-tag">Screenshot Slot</span>
                <h3>OTP Verification Screen</h3>
                <p>Replace with your actual mobile number OTP verification interface.</p>
              </div>
              <div class="screen-slot">
                <span class="confirm-tag">Screenshot Slot</span>
                <h3>HR Portal Visitor View</h3>
                <p>Replace with your actual HR Management Portal screen showing submitted visitor details for meeting coordination.</p>
              </div>
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Phase 02 — Employee Attendance</h2>
          </div>
          <div class="cs-text is-full">
            <div class="phase-card hr-phase-card">
              <div class="phase-head">
                <span class="eyebrow hr-accent">Phase 02 · Attendance Application</span>
                <span class="phase-badge is-done">Completed</span>
              </div>
              <h3 class="phase-title">Simplifying Employee Attendance Tracking</h3>
              <div class="phase-body">
                ${project.attendanceParagraphs.map((para) => `<p>${esc(para)}</p>`).join("")}
              </div>

              <div class="hr-dual-grid">
                <div class="hr-mini-panel">
                  <span class="eyebrow" style="color:#E8D5A3;">Key Functionality</span>
                  <ul class="cs-bullets" style="margin-top:0.55rem;">
                    ${project.attendanceFeatures.map((f) => `<li>${esc(f)}</li>`).join("")}
                  </ul>
                </div>
                <div class="hr-mini-panel">
                  <span class="eyebrow" style="color:#E8D5A3;">UX Design Focus</span>
                  <ul class="cs-bullets" style="margin-top:0.55rem;">
                    ${project.attendanceUxFocus.map((f) => `<li>${esc(f)}</li>`).join("")}
                  </ul>
                </div>
              </div>
            </div>

            <div class="screen-slots" style="margin-top:0.25rem;">
              <div class="screen-slot">
                <span class="confirm-tag">Screenshot Slot</span>
                <h3>Employee Login Screen</h3>
                <p>Replace with your actual employee attendance application login interface.</p>
              </div>
              <div class="screen-slot">
                <span class="confirm-tag">Screenshot Slot</span>
                <h3>Attendance Marking Screen</h3>
                <p>Replace with your actual work-time attendance marking view.</p>
              </div>
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Phase 03 — Planned Enhancements</h2>
          </div>
          <div class="cs-text is-full">
            <div class="phase-card is-planned hr-planned-card">
              <div class="phase-head">
                <span class="eyebrow" style="color:#E8D5A3;">Phase 03 · Future Roadmap</span>
                <span class="phase-badge is-planned-amber">Planned</span>
              </div>
              <h3 class="phase-title">Expanding the HR Management Experience</h3>
              <p class="hr-planned-note">The third phase is planned to expand the platform with additional employee management and HR administration capabilities. These enhancements are planned and have not yet been implemented.</p>
              <div class="hr-timeline-grid" style="margin-top:0.35rem;">
                ${project.plannedFeatures
                  .map(
                    (pf) => `
                    <article class="hr-planned-item">
                      <h4>${esc(pf.title)}</h4>
                      <ul class="cs-bullets" style="margin-top:0.45rem;">
                        ${pf.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
                      </ul>
                    </article>
                  `
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">My Contributions</h2>
          </div>
          <div class="cs-text is-full">
            <p>As a UI/UX Designer, I contributed to the design of the HR Management System across its visitor management and attendance management experiences.</p>
            <ul class="contrib-grid">
              ${project.contributions
                .map((item, i) => `<li><span class="contrib-num hr-accent">${String(i + 1).padStart(2, "0")}</span><span>${esc(item)}</span></li>`)
                .join("")}
            </ul>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Key Learnings</h2>
          </div>
          <div class="cs-text is-full">
            <p>Working on this project helped me understand how to design interfaces for different user groups within one operational product.</p>
            <div class="learnings-grid">
              ${project.learnings
                .map(
                  (lr, i) => `
                  <article class="learning-card">
                    <span class="mono-sm hr-accent">${String(i + 1).padStart(2, "0")}</span>
                    <h3>${esc(lr.title)}</h3>
                    <p>${esc(lr.text)}</p>
                  </article>
                `
                )
                .join("")}
            </div>
          </div>
        </section>

        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">Project Progress Overview</h2>
          </div>
          <div class="cs-text is-full">
            <div class="hr-progress-summary">
              ${project.phases
                .map(
                  (ph) => `
                  <div class="hr-progress-row ${ph.isPlanned ? "is-planned" : ""}">
                    <div class="hr-progress-meta">
                      <span class="mono-sm hr-accent">${esc(ph.code)}</span>
                      <span class="hr-progress-name">${esc(ph.title)}</span>
                    </div>
                    <span class="phase-badge ${ph.isPlanned ? "is-planned-amber" : "is-done"}">${esc(ph.status)}</span>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
        </section>
      `;
    }

    const sectionsHtml = (project.sections || [])
      .map(
        (sec) => `
        <section class="cs-section reveal">
          <div class="cs-section-aside">
            <span class="cs-section-num">${num()}</span>
            <h2 class="cs-section-title">${esc(sec.label)}</h2>
          </div>
          <div class="cs-text ${sec.screenSlots ? "is-full" : ""}">
            ${(sec.body || []).map((b) => `<p>${esc(b)}</p>`).join("")}
            ${sec.bullets ? `<ul class="cs-bullets">${sec.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
            ${
              sec.screenSlots
                ? `<div class="screen-slots">${sec.screenSlots
                    .map(
                      (sl) => `
                      <div class="screen-slot">
                        <span class="confirm-tag">Screenshot Slot</span>
                        <h3>${esc(sl.title)}</h3>
                        <p>${esc(sl.desc)}</p>
                      </div>
                    `
                    )
                    .join("")}</div>`
                : ""
            }
          </div>
        </section>
      `
      )
      .join("");

    mount.innerHTML = `
      <div class="container">
        <div class="cs-hero">
          <a href="work.html" class="cs-back">${ICONS.arrowLeft} Back to all work</a>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.75rem;">
            <span class="eyebrow">Case Study ${esc(project.index)}</span>
            <span class="frost-pill">${esc(project.depth)}</span>
            ${project.verifiedContent ? "" : `<span class="confirm-tag">Verify Details</span>`}
          </div>
          <div class="cs-title-row">
            <div>
              <h1 class="cs-title">${esc(project.title)}</h1>
              <p class="cs-lead">${esc(project.overview)}</p>
            </div>
            ${
              project.liveUrl
                ? `<a href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="pill-btn is-light cs-live-btn">
                     ${esc(project.liveLabel || "View Live Project")} ${ICONS.arrowUpRight}
                   </a>`
                : ""
            }
          </div>

          <div class="cs-meta-grid">
            <div class="cs-meta-cell"><span class="k">Company</span><span class="v">${esc(project.company)}</span></div>
            <div class="cs-meta-cell"><span class="k">Industry</span><span class="v">${esc(project.domain)}</span></div>
            <div class="cs-meta-cell"><span class="k">Platform</span><span class="v">${esc(project.platform)}</span></div>
            <div class="cs-meta-cell"><span class="k">Role</span><span class="v">${esc(project.role)}</span></div>
            <div class="cs-meta-cell"><span class="k">Ownership</span><span class="v">${esc(project.ownership)}</span></div>
          </div>

          ${
            project.draftNote
              ? `<div class="confirm-banner" style="margin-top:1.5rem;">
                   <strong>Pre-publish verification:</strong> ${esc(project.draftNote)}
                 </div>`
              : ""
          }

          <div class="cs-cover ${project.fitMode === "contain" ? "is-contain" : ""}" ${project.cardBg ? `style="background-color:${esc(project.cardBg)};"` : ""}>
            ${window.renderProjectVisual(project)}
          </div>
          ${project.isPlaceholderImage ? `<p class="mono-sm" style="color:var(--ink-muted);margin-top:0.75rem;text-align:right;">${project.verifiedContent ? "Illustrative 3D cover thumbnail — not a shipped product screenshot" : "Illustrative placeholder UI mockup — replace with actual redacted product screenshot"}</p>` : ""}
        </div>

        <div class="cs-body">
          ${pmsBlocks}
          ${aiAnnotationBlocks}
          ${busBlocks}
          ${flightBlocks}
          ${hrBlocks}
          ${sectionsHtml}
        </div>

        <div style="padding-bottom:clamp(4rem,7vw,6rem);">
          <a href="project.html?slug=${encodeURIComponent(nextProject.slug)}" class="next-project reveal">
            <div>
              <span class="eyebrow">Next Project · ${esc(nextProject.index)}</span>
              <div class="next-project-title">${esc(nextProject.title)}</div>
              <span class="mono-sm" style="color:var(--ink-muted);display:inline-block;margin-top:0.35rem;">${esc(nextProject.company)} · ${esc(nextProject.domain)}</span>
            </div>
            <span class="pill-btn">View project ${ICONS.arrowRight}</span>
          </a>
        </div>
      </div>
    `;
  }

  window.initCurrentPage = function () {
    const page = document.body.dataset.page;
    if (page === "home") renderHome();
    else if (page === "work") renderWork();
    else if (page === "about") renderAbout();
    else if (page === "contact") renderContact();
    else if (page === "project") renderProject();
  };
})();
