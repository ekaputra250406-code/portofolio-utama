// =========================================================================
// LOGIKA INTERAKTIF PORTOFOLIO (VANILLA JS MODULAR)
// =========================================================================

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  const state = {
    lang: "id",
    lenis: null,
    rotatorTimer: null,
    rotatorIndex: 0,
    rotatorChar: 0,
    rotatorDeleting: false,
    activeProjectId: null,
    lastFocusedEl: null,
    activeNavEl: null,
    revealObserver: null
  };

  // Helper kecil untuk DOM
  const $ = (id) => document.getElementById(id);
  const setText = (id, text) => {
    const el = $(id);
    if (el) el.textContent = text || "";
  };

  const isHttpUrl = (value) => typeof value === "string" && /^https?:\/\//i.test(value.trim());

  const resolveAssetPath = (path) => {
    if (!path || typeof path !== "string") return "";
    const trimmed = path.trim();
    if (!trimmed) return "";
    if (/^(https?:\/\/|data:|\.\/|\/)/i.test(trimmed)) return trimmed;
    return `./assets/images/${trimmed}`;
  };

  const updateMetaTag = (selector, content) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute("content", content || "");
  };

  const getInitialLang = () => {
    const params = new URLSearchParams(window.location.search);
    const urlLang = (params.get("lang") || "").toLowerCase();
    if (urlLang === "id" || urlLang === "en") return urlLang;

    try {
      const saved = localStorage.getItem("portfolio.lang");
      if (saved === "id" || saved === "en") return saved;
    } catch (_) {
      // Abaikan jika localStorage diblokir
    }
    return "id";
  };

  // =========================================================================
  // RENDER KONTEN DARI src/data.js
  // =========================================================================
  function renderLanguage(lang) {
    state.lang = lang === "en" ? "en" : "id";
    const profile = portfolioData.profile;
    const data = portfolioData[state.lang];

    // Update atribut HTML & SEO meta
    document.documentElement.lang = state.lang;
    document.title = data.meta.title;
    updateMetaTag('meta[name="description"]', data.meta.description);
    updateMetaTag('meta[property="og:title"]', data.meta.title);
    updateMetaTag('meta[property="og:description"]', data.meta.description);

    // Sinkronkan switcher bahasa [ ID | EN ]
    document.querySelectorAll(".lang-sw button").forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle("on", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Skip link & Navbar
    setText("skip-link", data.nav.skip);
    setText("brand-name", profile.brand);
    setText("brand-dot", profile.brandDot);
    setText("nav-projects", data.nav.projects);
    setText("nav-about", data.nav.about);
    setText("nav-skills", data.nav.skills);
    setText("nav-contact", data.nav.contact);

    // Mobile drawer
    setText("m-nav-projects", data.nav.projects);
    setText("m-nav-about", data.nav.about);
    setText("m-nav-skills", data.nav.skills);
    setText("m-nav-contact", data.nav.contact);
    setText("m-location", profile.location);

    // Tombol Download CV otomatis tersembunyi jika cvUrl kosong ("")
    const hasCv = Boolean(profile.cvUrl && profile.cvUrl.trim());
    ["header-cv-btn", "m-cv-btn"].forEach((btnId) => {
      const btn = $(btnId);
      if (!btn) return;
      if (hasCv) {
        btn.hidden = false;
        btn.href = profile.cvUrl.trim();
        btn.textContent = data.nav.downloadCv;
      } else {
        btn.hidden = true;
        btn.removeAttribute("href");
      }
    });

    // Hero Section (3 Kolom)
    setText("hero-eyebrow", data.hero.eyebrow);
    setText("hero-title-1", data.hero.titleLine1);
    setText("hero-title-2", data.hero.titleLine2);
    setText("hero-rot-prefix", data.hero.rotatorPrefix);
    setText("hero-lead", data.hero.lead);
    setText("hero-cta-primary", data.hero.ctaPrimary);
    setText("hero-cta-secondary", data.hero.ctaSecondary);
    setText("hero-scroll-label", data.hero.scrollHint);

    // Portrait fallback alt & src
    const portraitFallback = $("portrait-fallback");
    if (portraitFallback) {
      portraitFallback.src = resolveAssetPath(profile.avatarUrl);
      portraitFallback.alt = data.hero.avatarAlt || profile.name;
    }

    // Hero stats
    const statsEl = $("hero-stats");
    if (statsEl) {
      statsEl.innerHTML = data.hero.stats
        .map(
          (stat) => `
            <div>
              <b>${escapeHtml(stat.value)}</b>
              <small>${escapeHtml(stat.label)}</small>
              <span class="hs-sub">${escapeHtml(stat.sub)}</span>
            </div>
          `
        )
        .join("");
    }

    // Hero tags
    const tagsEl = $("hero-tags");
    if (tagsEl) {
      tagsEl.innerHTML = data.hero.tags
        .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
        .join("");
    }

    // Hero social icons
    renderHeroSocials(profile, data);

    // Tech marquee strip (digandakan agar loop tak terputus)
    renderMarquee();

    // Section 01: Projects
    setText("projects-kick", data.projectsSection.kick);
    setText("projects-title", data.projectsSection.title);
    setText("projects-subtitle", data.projectsSection.subtitle);
    renderProjects(data);

    // Section 02: About
    setText("about-kick", data.about.kick);
    setText("about-title", data.about.title);
    const aboutParaEl = $("about-paragraphs");
    if (aboutParaEl) {
      aboutParaEl.innerHTML = data.about.paragraphs
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");
    }
    setText("edu-label", data.about.education.label);
    setText("edu-degree", data.about.education.degree);
    setText("edu-institution", data.about.education.institution);
    setText("edu-period", data.about.education.period);
    setText("edu-coursework", data.about.education.coursework);
    setText("principles-label", data.about.principles.label);
    const principlesList = $("principles-list");
    if (principlesList) {
      principlesList.innerHTML = data.about.principles.items
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join("");
    }

    // Section 03: Skills
    setText("skills-kick", data.skillsSection.kick);
    setText("skills-title", data.skillsSection.title);
    setText("skills-subtitle", data.skillsSection.subtitle);
    renderSkills(data.skillsSection.categories);

    // Section 04: Contact
    setText("contact-kick", data.contact.kick);
    setText("contact-title", data.contact.title);
    setText("contact-subtitle", data.contact.subtitle);
    setText("contact-email-display", profile.email);
    renderContactActions(profile, data.contact);

    // Footer
    setText("ft-brand-name", profile.brand);
    setText("ft-brand-dot", profile.brandDot);
    setText("ft-tagline", data.footer.tagline);
    setText("ft-copy", `© ${new Date().getFullYear()} ${profile.name}. ${data.footer.copyright}`);
    setText("ft-nav-heading", data.footer.navHeading);
    setText("ft-nav-projects", data.nav.projects);
    setText("ft-nav-about", data.nav.about);
    setText("ft-nav-skills", data.nav.skills);
    setText("ft-nav-contact", data.nav.contact);
    setText("ft-connect-heading", data.footer.connectHeading);
    setText("ft-llms-link", data.footer.llmsLabel);

    const ftGithub = $("ft-github-link");
    if (ftGithub) ftGithub.href = profile.github;
    const ftEmail = $("ft-email-link");
    if (ftEmail) ftEmail.href = `mailto:${profile.email}`;

    // Perbarui modal jika sedang terbuka
    if (state.activeProjectId) {
      fillModalContent(state.activeProjectId);
    }

    // Restart rotator teks & sinkronkan sliding pill + observer
    startRotator(data.hero.rotatorItems);
    setupRevealObserver();
    bindCardTilt();
    requestAnimationFrame(() => moveNavPill(state.activeNavEl));
  }

  function renderHeroSocials(profile, data) {
    const container = $("hero-socials");
    if (!container) return;

    const githubIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.02 11.02 0 0 1 5.8 0c2.2-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`;
    const mailIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`;
    const copyIcon = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
    const linkedinIcon = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3 9.75h4v11.5H3V9.75Zm7 0h3.84v1.57h.05c.54-1.01 1.85-2.08 3.81-2.08 4.07 0 4.82 2.68 4.82 6.16v5.85h-4v-5.19c0-1.24-.02-2.83-1.72-2.83-1.73 0-1.99 1.35-1.99 2.74v5.28h-4V9.75Z"/></svg>`;

    let html = `
      <a href="${escapeHtml(profile.github)}" target="_blank" rel="noopener noreferrer" class="hsb-btn" aria-label="GitHub" title="GitHub">${githubIcon}</a>
      <a href="mailto:${escapeHtml(profile.email)}" class="hsb-btn" aria-label="Email" title="Email">${mailIcon}</a>
      <button type="button" class="hsb-btn" data-copy-email aria-label="${escapeHtml(data.contact.btnCopyEmail)}" title="${escapeHtml(data.contact.btnCopyEmail)}">${copyIcon}</button>
    `;

    if (isHttpUrl(profile.linkedin)) {
      html += `<a href="${escapeHtml(profile.linkedin)}" target="_blank" rel="noopener noreferrer" class="hsb-btn" aria-label="LinkedIn" title="LinkedIn">${linkedinIcon}</a>`;
    }

    container.innerHTML = html;
    bindCopyButtons(container, profile.email, data.contact);
  }

  function renderMarquee() {
    const mq = $("tech-marquee");
    if (!mq) return;
    const items = portfolioData.marqueeItems || [];
    const markup = items.map((item) => `<span>${escapeHtml(item)}</span>`).join("");
    mq.innerHTML = markup + markup;
  }

  function renderProjects(data) {
    const grid = $("projects-grid");
    if (!grid) return;

    const labels = data.projectsSection;
    const cursorView = data.cursor.view;

    grid.innerHTML = data.projects
      .map((project, idx) => {
        const imgSrc = resolveAssetPath(project.image);
        const liveBtn = isHttpUrl(project.liveUrl)
          ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn-card btn-card-primary">${escapeHtml(labels.btnLive)} ↗</a>`
          : `<span class="btn-card btn-card-muted">${escapeHtml(labels.btnDevBadge)}</span>`;

        const repoBtn = isHttpUrl(project.repoUrl)
          ? `<a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn-card">${escapeHtml(labels.btnRepo)}</a>`
          : "";

        const techHtml = project.techStack
          .map((tech) => `<span>${escapeHtml(tech)}</span>`)
          .join("");

        return `
          <article class="card rv ${project.featured ? "pc-big" : ""}" style="--d:${(idx * 0.08).toFixed(2)}s" data-cursor="${escapeHtml(cursorView)}">
            ${
              imgSrc
                ? `<div class="card-media"><img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(project.title)}" loading="lazy" onerror="this.parentElement.remove()"></div>`
                : ""
            }
            <div class="card-body">
              <div>
                <div class="card-meta-row">
                  <span class="proj-idx">${escapeHtml(project.index)} / ${escapeHtml(project.year)}</span>
                  <span class="status-badge ${project.isLive ? "" : "status-dev"}">
                    <i aria-hidden="true"></i>
                    ${escapeHtml(project.status)}
                  </span>
                </div>
                <h3 class="proj-title">${escapeHtml(project.title)}</h3>
                <p class="proj-summary">${escapeHtml(project.summary)}</p>
                <div class="proj-stack">${techHtml}</div>
              </div>

              <div class="card-actions">
                ${liveBtn}
                ${repoBtn}
                <button type="button" class="btn-card" data-open-modal="${escapeHtml(project.id)}">
                  ${escapeHtml(labels.btnCaseStudy)} →
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        state.lastFocusedEl = e.currentTarget;
        openModal(btn.dataset.openModal);
      });
    });
  }

  function renderSkills(categories) {
    const grid = $("skills-grid");
    if (!grid) return;

    grid.innerHTML = categories
      .map(
        (cat, idx) => `
          <article class="skill-card rv" style="--d:${(idx * 0.06).toFixed(2)}s">
            <div class="skill-card-head">
              <h3>${escapeHtml(cat.name)}</h3>
              <span>${escapeHtml(cat.index)}</span>
            </div>
            <div class="skill-pills">
              ${cat.items.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
            </div>
          </article>
        `
      )
      .join("");
  }

  function renderContactActions(profile, contact) {
    const container = $("contact-actions");
    if (!container) return;

    let html = `
      <a href="mailto:${escapeHtml(profile.email)}" class="cta">
        ${escapeHtml(contact.btnEmail)}
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path>
        </svg>
      </a>
      <button type="button" class="cta-ghost" data-copy-email>
        <span data-copy-label>${escapeHtml(contact.btnCopyEmail)}</span>
      </button>
      <a href="${escapeHtml(profile.github)}" target="_blank" rel="noopener noreferrer" class="cta-ghost">
        ${escapeHtml(contact.btnGithub)} ↗
      </a>
    `;

    if (isHttpUrl(profile.linkedin)) {
      html += `<a href="${escapeHtml(profile.linkedin)}" target="_blank" rel="noopener noreferrer" class="cta-ghost">${escapeHtml(contact.btnLinkedin)} ↗</a>`;
    }

    container.innerHTML = html;
    bindCopyButtons(container, profile.email, contact);
  }

  function bindCopyButtons(scope, email, contactLabels) {
    scope.querySelectorAll("[data-copy-email]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(email);
        } catch (_) {
          // Fallback textarea copy
          const ta = document.createElement("textarea");
          ta.value = email;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        const label = btn.querySelector("[data-copy-label]");
        if (label) {
          label.textContent = contactLabels.copiedEmail;
          setTimeout(() => {
            label.textContent = portfolioData[state.lang].contact.btnCopyEmail;
          }, 1800);
        } else {
          btn.style.borderColor = "#fff";
          setTimeout(() => {
            btn.style.borderColor = "";
          }, 1200);
        }
      });
    });
  }

  // =========================================================================
  // MODAL STUDI KASUS PROYEK
  // =========================================================================
  function fillModalContent(projectId) {
    const data = portfolioData[state.lang];
    const project = data.projects.find((p) => p.id === projectId);
    if (!project) return;

    const labels = data.projectsSection.modalLabels;
    const statusEl = $("modal-status");
    if (statusEl) {
      statusEl.className = `status-badge ${project.isLive ? "" : "status-dev"}`;
      statusEl.innerHTML = `<i aria-hidden="true"></i>${escapeHtml(project.status)}`;
    }

    setText("modal-year", `${project.index} / ${project.year}`);
    setText("modal-title", project.title);
    setText("modal-label-problem", labels.problem);
    setText("modal-problem", project.problem);
    setText("modal-label-architecture", labels.architecture);
    setText("modal-architecture", project.architecture);
    setText("modal-label-highlights", labels.highlights);
    setText("modal-close-footer-btn", labels.close);

    const imgWrap = $("modal-image-wrap");
    const imgEl = $("modal-image");
    const imgSrc = resolveAssetPath(project.image);
    if (imgWrap && imgEl) {
      if (imgSrc) {
        imgWrap.hidden = false;
        imgEl.src = imgSrc;
        imgEl.alt = project.title;
        imgEl.onerror = () => {
          imgWrap.hidden = true;
        };
      } else {
        imgWrap.hidden = true;
        imgEl.removeAttribute("src");
      }
    }

    const stackEl = $("modal-stack");
    if (stackEl) {
      stackEl.innerHTML = project.techStack.map((t) => `<span>${escapeHtml(t)}</span>`).join("");
    }

    const highlightsEl = $("modal-highlights");
    if (highlightsEl) {
      highlightsEl.innerHTML = project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("");
    }

    const liveBtn = $("modal-live-btn");
    const devBadge = $("modal-dev-badge");
    if (liveBtn && devBadge) {
      if (isHttpUrl(project.liveUrl)) {
        liveBtn.hidden = false;
        liveBtn.href = project.liveUrl;
        liveBtn.textContent = `${labels.liveBtn} ↗`;
        devBadge.hidden = true;
      } else {
        liveBtn.hidden = true;
        liveBtn.removeAttribute("href");
        devBadge.hidden = false;
        devBadge.innerHTML = `<i aria-hidden="true"></i>${escapeHtml(data.projectsSection.btnDevBadge)}`;
      }
    }

    const repoBtn = $("modal-repo-btn");
    if (repoBtn) {
      if (isHttpUrl(project.repoUrl)) {
        repoBtn.hidden = false;
        repoBtn.href = project.repoUrl;
        repoBtn.textContent = `${labels.repoBtn} ↗`;
      } else {
        repoBtn.hidden = true;
      }
    }
  }

  function openModal(projectId) {
    state.activeProjectId = projectId;
    fillModalContent(projectId);
    const modal = $("case-study-modal");
    if (!modal) return;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    if (state.lenis) state.lenis.stop();
    $("modal-close-btn")?.focus();
  }

  function closeModal() {
    const modal = $("case-study-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    state.activeProjectId = null;
    document.body.classList.remove("modal-open");
    if (state.lenis) state.lenis.start();
    if (state.lastFocusedEl) state.lastFocusedEl.focus();
  }

  // =========================================================================
  // TYPING ROTATOR DI HERO
  // =========================================================================
  function startRotator(items) {
    if (state.rotatorTimer) clearTimeout(state.rotatorTimer);
    const target = $("hero-rot-text");
    if (!target || !Array.isArray(items) || !items.length) return;

    if (prefersReducedMotion) {
      target.textContent = items[0];
      return;
    }

    state.rotatorIndex = 0;
    state.rotatorChar = 0;
    state.rotatorDeleting = false;

    const tick = () => {
      const current = items[state.rotatorIndex % items.length];
      if (!state.rotatorDeleting) {
        state.rotatorChar++;
        target.textContent = current.slice(0, state.rotatorChar);
        if (state.rotatorChar >= current.length) {
          state.rotatorDeleting = true;
          state.rotatorTimer = setTimeout(tick, 1800);
          return;
        }
        state.rotatorTimer = setTimeout(tick, 58);
      } else {
        state.rotatorChar--;
        target.textContent = current.slice(0, state.rotatorChar);
        if (state.rotatorChar <= 0) {
          state.rotatorDeleting = false;
          state.rotatorIndex = (state.rotatorIndex + 1) % items.length;
          state.rotatorTimer = setTimeout(tick, 340);
          return;
        }
        state.rotatorTimer = setTimeout(tick, 32);
      }
    };

    tick();
  }

  // =========================================================================
  // DOT-MATRIX INTERACTIVE PORTRAIT CANVAS
  // (Graceful fallback ke <img> monokrom jika CORS / file:// memblokir read)
  // =========================================================================
  function initDotPortrait() {
    const wrap = $("dot-portrait");
    const canvas = $("portrait-canvas");
    const imgEl = $("portrait-fallback");
    if (!wrap || !canvas || !imgEl) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let points = [];
    let pointer = { x: -999, y: -999, active: false };
    let rafId = null;

    const sampleImage = () => {
      if (!imgEl.naturalWidth || !imgEl.naturalHeight) return false;
      const rect = wrap.getBoundingClientRect();
      const width = Math.max(180, Math.round(rect.width));
      const height = Math.max(220, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Gambar sumber ke offscreen canvas dengan object-fit: cover top
      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const offCtx = off.getContext("2d", { willReadFrequently: true });
      if (!offCtx) return false;

      const scale = Math.max(width / imgEl.naturalWidth, height / imgEl.naturalHeight);
      const drawW = imgEl.naturalWidth * scale;
      const drawH = imgEl.naturalHeight * scale;
      const dx = (width - drawW) / 2;
      const dy = 0;

      offCtx.drawImage(imgEl, dx, dy, drawW, drawH);

      let pixels;
      try {
        pixels = offCtx.getImageData(0, 0, width, height).data;
      } catch (_) {
        // Terjadi pada file:// (tainted canvas) — gunakan fallback <img>
        return false;
      }

      const gap = width < 320 ? 5.5 : 6.2;
      const newPoints = [];
      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          const px = Math.floor(x);
          const py = Math.floor(y);
          const i = (py * width + px) * 4;
          const lum = (0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2]) / 255;

          // Tingkatkan kontras sedikit agar siluet wajah tajam di latar gelap
          const boosted = Math.pow(Math.max(0, (lum - 0.08) / 0.92), 1.15);
          if (boosted > 0.08) {
            newPoints.push({
              x,
              y,
              ox: x,
              oy: y,
              r: 0.45 + boosted * (gap * 0.34),
              a: 0.18 + boosted * 0.78
            });
          }
        }
      }

      points = newPoints;
      wrap.classList.add("canvas-ready");
      drawPoints(width, height);
      return true;
    };

    const drawPoints = (width, height) => {
      ctx.clearRect(0, 0, width, height);
      const radius = 84;

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        let targetX = p.ox;
        let targetY = p.oy;

        if (pointer.active && !prefersReducedMotion) {
          const dx = p.ox - pointer.x;
          const dy = p.oy - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius && dist > 0.1) {
            const force = (1 - dist / radius) * 14;
            targetX = p.ox + (dx / dist) * force;
            targetY = p.oy + (dy / dist) * force;
          }
        }

        p.x += (targetX - p.x) * 0.16;
        p.y += (targetY - p.y) * 0.16;

        ctx.fillStyle = `rgba(255, 255, 255, ${p.a.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const animate = () => {
      if (!wrap.classList.contains("canvas-ready")) return;
      const rect = wrap.getBoundingClientRect();
      drawPoints(Math.round(rect.width), Math.round(rect.height));
      rafId = requestAnimationFrame(animate);
    };

    if (!isTouchDevice) {
      wrap.addEventListener("pointermove", (e) => {
        const rect = wrap.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
      });
      wrap.addEventListener("pointerleave", () => {
        pointer.active = false;
      });
    }

    const start = () => {
      if (sampleImage() && !prefersReducedMotion && !isTouchDevice) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(animate);
      }
    };

    if (imgEl.complete && imgEl.naturalWidth > 0) {
      start();
    } else {
      imgEl.addEventListener("load", start, { once: true });
    }

    let resizeTimeout;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        if (wrap.classList.contains("canvas-ready")) sampleImage();
      }, 180);
    });
  }

  // =========================================================================
  // CUSTOM CURSOR & DOT-GRID SPOTLIGHT
  // =========================================================================
  function initCursorAndSpotlight() {
    if (isTouchDevice) return;

    const ring = $("cursor-ring");
    const dot = $("cursor-dot");
    const label = $("cursor-label");
    const spot = $("cursor-spot");
    if (!ring || !dot || !spot) return;

    document.body.classList.add("has-custom-cursor");

    let mx = -200;
    let my = -200;
    let rx = mx;
    let ry = my;
    let visible = false;

    document.addEventListener(
      "pointermove",
      (e) => {
        mx = e.clientX;
        my = e.clientY;
        dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
        spot.style.transform = `translate3d(${mx - 260}px, ${my - 260}px, 0)`;

        if (!visible) {
          visible = true;
          ring.classList.add("on");
          dot.classList.add("on");
        }

        const target = e.target;
        const card = target.closest("[data-cursor]");
        const interactive = target.closest("a, button, [role='button']");

        if (card && !interactive) {
          ring.classList.add("v");
          ring.classList.remove("h");
          if (label) label.textContent = card.getAttribute("data-cursor") || "";
        } else if (interactive) {
          ring.classList.add("h");
          ring.classList.remove("v");
          if (label) label.textContent = "";
        } else {
          ring.classList.remove("h", "v");
          if (label) label.textContent = "";
        }
      },
      { passive: true }
    );

    document.addEventListener("pointerdown", () => ring.classList.add("dn"));
    document.addEventListener("pointerup", () => ring.classList.remove("dn"));
    document.addEventListener("pointerleave", () => {
      visible = false;
      ring.classList.remove("on");
      dot.classList.remove("on");
    });

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  // =========================================================================
  // NAVBAR GLASS SCROLL + SLIDING PILL + SECTION SPY
  // =========================================================================
  function moveNavPill(el) {
    const pill = $("nav-pill");
    const container = $("nav-links");
    if (!pill || !container || !el) {
      if (pill) pill.style.opacity = "0";
      return;
    }
    const cRect = container.getBoundingClientRect();
    const eRect = el.getBoundingClientRect();
    pill.style.left = `${eRect.left - cRect.left}px`;
    pill.style.width = `${eRect.width}px`;
    pill.style.opacity = "1";
  }

  function initNavbar() {
    const nav = $("site-nav");
    const linksWrap = $("nav-links");
    const links = Array.from(document.querySelectorAll("[data-nav-link]"));

    const onScroll = () => {
      if (nav) nav.classList.toggle("sc", window.scrollY > 36);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (linksWrap) {
      links.forEach((link) => {
        link.addEventListener("mouseenter", () => moveNavPill(link));
      });
      linksWrap.addEventListener("mouseleave", () => moveNavPill(state.activeNavEl));
    }

    // Active section spy
    const sections = links
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            links.forEach((link) => {
              const isMatch = link.getAttribute("href") === id;
              link.classList.toggle("on", isMatch);
              if (isMatch) {
                state.activeNavEl = link;
                moveNavPill(link);
              }
            });
          });
        },
        { rootMargin: "-42% 0px -48% 0px" }
      );
      sections.forEach((sec) => spy.observe(sec));
    }

    window.addEventListener("resize", () => moveNavPill(state.activeNavEl));

    // Mobile drawer
    const burger = $("burger-btn");
    const drawer = $("mobile-drawer");
    const toggleDrawer = (forceOpen) => {
      if (!burger || !drawer) return;
      const open = typeof forceOpen === "boolean" ? forceOpen : !drawer.classList.contains("open");
      burger.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", String(open));
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("modal-open", open);
      if (state.lenis) {
        open ? state.lenis.stop() : state.lenis.start();
      }
    };

    if (burger) burger.addEventListener("click", () => toggleDrawer());
    document.querySelectorAll("[data-drawer-link]").forEach((link) => {
      link.addEventListener("click", () => toggleDrawer(false));
    });
  }

  // =========================================================================
  // 3D CARD TILT & SCROLL REVEAL
  // =========================================================================
  function bindCardTilt() {
    if (isTouchDevice || prefersReducedMotion) return;
    document.querySelectorAll(".card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--rx", `${(-py * 3.8).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${(px * 3.8).toFixed(2)}deg`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  function setupRevealObserver() {
    if (state.revealObserver) state.revealObserver.disconnect();
    const elements = document.querySelectorAll(".rv");
    if (!elements.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("in"));
      return;
    }

    state.revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => state.revealObserver.observe(el));
  }

  // =========================================================================
  // SMOOTH SCROLL (LENIS) + GSAP PROGRESS BAR
  // =========================================================================
  function initMotion() {
    const progressEl = $("scroll-progress");

    const updateProgressFallback = () => {
      if (!progressEl) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      progressEl.style.transform = `scaleX(${ratio})`;
    };

    if (prefersReducedMotion) {
      window.addEventListener("scroll", updateProgressFallback, { passive: true });
      updateProgressFallback();
      return;
    }

    // Lenis smooth scroll
    if (typeof Lenis !== "undefined") {
      state.lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        touchMultiplier: 1.4
      });

      if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);
        state.lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((time) => {
          state.lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (time) => {
          state.lenis.raf(time);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      }
    }

    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined" && progressEl) {
      gsap.to(progressEl, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.15
        }
      });

      gsap.from(".hero-in", {
        y: 26,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
        clearProps: "transform,opacity"
      });
    } else {
      window.addEventListener("scroll", updateProgressFallback, { passive: true });
      updateProgressFallback();
    }
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // =========================================================================
  // INISIALISASI
  // =========================================================================
  function init() {
    renderLanguage(getInitialLang());

    // Event switcher bahasa [ ID | EN ]
    document.querySelectorAll(".lang-sw button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang;
        if (nextLang === state.lang) return;
        try {
          localStorage.setItem("portfolio.lang", nextLang);
        } catch (_) {}
        const url = new URL(window.location.href);
        url.searchParams.set("lang", nextLang);
        window.history.replaceState({}, "", url.toString());
        renderLanguage(nextLang);
      });
    });

    // Event modal
    $("modal-backdrop")?.addEventListener("click", closeModal);
    $("modal-close-btn")?.addEventListener("click", closeModal);
    $("modal-close-footer-btn")?.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.activeProjectId) closeModal();
    });

    initNavbar();
    initCursorAndSpotlight();
    initDotPortrait();
    initMotion();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
