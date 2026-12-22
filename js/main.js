/**
 * Minimal client-side logic for Andrea Zefi's portfolio.
 * Handles EN/IT i18n, light/dark toggle, skill filters, mobile nav,
 * active section links, and demo contact form validation.
 */
(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const state = {
    lang: document.documentElement.getAttribute('lang') === 'it' ? 'it' : 'en',
    theme: document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light',
    skillFilter: 'all'
  };

  function t(key) {
    const dict = DATA.i18n[state.lang] || DATA.i18n.en;
    return key.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), dict);
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------------
   * 1. Internationalization (EN / IT)
   * ------------------------------------------------------------------------ */
  function applyTranslations() {
    document.documentElement.setAttribute('lang', state.lang);

    const pageTitle = t('page.title');
    if (pageTitle) document.title = pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    const pageDesc = t('page.description');
    if (metaDesc && pageDesc) metaDesc.setAttribute('content', pageDesc);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n'));
      if (val !== null) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n-placeholder'));
      if (val !== null) el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n-aria'));
      if (val !== null) el.setAttribute('aria-label', val);
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === state.lang));
    });

    renderSkills();
    renderProjects();

    const status = document.getElementById('form-status');
    if (status) {
      status.textContent = '';
      status.className = 'form-status';
    }

    document.dispatchEvent(new CustomEvent('az:langchange', { detail: { lang: state.lang } }));
  }

  function setLanguage(lang) {
    if (lang !== 'en' && lang !== 'it') return;
    state.lang = lang;
    try {
      localStorage.setItem('az-lang', lang);
    } catch (e) {}
    applyTranslations();
  }

  /* ------------------------------------------------------------------------
   * 2. Theme Toggle (Light default / Dark)
   * ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#111111' : '#F5F5F5');
    }
  }

  function initThemeToggle() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    applyTheme(state.theme);

    btn.addEventListener('click', () => {
      const next = state.theme === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try {
        localStorage.setItem('az-theme-v2', next);
      } catch (e) {}
    });
  }

  /* ------------------------------------------------------------------------
   * 3. Skills Wireframe Grid & Filter Tabs
   * ------------------------------------------------------------------------ */
  function getCategoryLabel(cat) {
    if (cat === 'systems') return t('skills.catSystems');
    if (cat === 'web') return t('skills.catWeb');
    return t('skills.catData');
  }

  function renderSkills() {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;

    const items = state.skillFilter === 'all'
      ? DATA.skills
      : DATA.skills.filter((item) => item.category === state.skillFilter);

    grid.innerHTML = items
      .map((skill, idx) => {
        const desc = skill.desc[state.lang] || skill.desc.en;
        return `
          <article class="skill-cell is-anim-in" style="animation-delay: ${idx * 35}ms">
            <div class="skill-head">
              <h3 class="skill-name">${escapeHtml(skill.name)}</h3>
              <span class="skill-cat">${escapeHtml(getCategoryLabel(skill.category))}</span>
            </div>
            <p class="skill-desc">${escapeHtml(desc)}</p>
            <p class="skill-tags">${escapeHtml(skill.topics)}</p>
          </article>
        `;
      })
      .join('');
  }

  function initSkillFilters() {
    const container = document.getElementById('skill-filters');
    if (!container) return;

    container.addEventListener('click', (event) => {
      const btn = event.target.closest('.filter-tab');
      if (!btn) return;
      const filter = btn.getAttribute('data-filter');
      if (!filter || filter === state.skillFilter) return;

      state.skillFilter = filter;
      container.querySelectorAll('.filter-tab').forEach((el) => {
        el.classList.toggle('is-active', el === btn);
      });
      renderSkills();
    });
  }

  /* ------------------------------------------------------------------------
   * 4. Projects (Figma Wireframe Placeholders + Live Mini-UI Preview)
   * ------------------------------------------------------------------------ */
  function buildConverterMiniPreview() {
    return `
      <div class="mini-cv" aria-hidden="true">
        <div class="mini-cv-bar">
          <span class="mini-cv-brand"></span>
          <div class="mini-cv-links">
            <span></span><span></span><span></span>
          </div>
          <span class="mini-cv-toggle"></span>
        </div>
        <div class="mini-cv-tabs">
          <span class="is-on"></span><span></span><span></span><span></span><span></span>
        </div>
        <div class="mini-cv-body">
          <div class="mini-cv-drop">
            <span class="mini-handle tl"></span>
            <span class="mini-handle tr"></span>
            <span class="mini-handle bl"></span>
            <span class="mini-handle br"></span>
            <svg class="wireframe-x" viewBox="0 0 100 100" preserveAspectRatio="none">
              <line x1="0" y1="0" x2="100" y2="100"></line>
              <line x1="100" y1="0" x2="0" y2="100"></line>
            </svg>
            <span class="mini-cv-pill">drop files</span>
          </div>
          <div class="mini-cv-panel">
            <div class="mini-cv-grid">
              <span>.png</span>
              <span>.jpg</span>
              <span class="is-on">.pdf</span>
              <span>.wav</span>
              <span>.txt</span>
              <span>.json</span>
            </div>
            <div class="mini-cv-btn">convert</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const placeholderTag = t('projects.placeholderTag');
    const liveTag = t('projects.statusLive');
    const repoLink = t('projects.repoLink');
    const openLink = t('projects.openLink');

    grid.innerHTML = DATA.projects
      .map((project, idx) => {
        const title = project.title[state.lang] || project.title.en;
        const desc = project.desc[state.lang] || project.desc.en;
        const isLive = project.status === 'live';
        const status = isLive ? liveTag : placeholderTag;
        const linkLabel = project.internal ? openLink : repoLink;
        const targetAttrs = project.internal ? '' : ' target="_blank" rel="noopener noreferrer"';

        const previewHtml = project.previewType === 'converter'
          ? buildConverterMiniPreview()
          : `
            <svg class="wireframe-x" viewBox="0 0 100 100" preserveAspectRatio="none">
              <line x1="0" y1="0" x2="100" y2="100"></line>
              <line x1="100" y1="0" x2="0" y2="100"></line>
            </svg>
            <span class="placeholder-caption">${escapeHtml(project.previewLabel)}</span>
          `;

        return `
          <article class="project-card${isLive ? ' is-live' : ''} reveal" style="--reveal-delay: ${idx * 70}ms">
            <a href="${escapeHtml(project.url)}"${targetAttrs} class="placeholder-box project-thumb${project.previewType === 'converter' ? ' has-mini-ui' : ''}" aria-label="${escapeHtml(title)}">
              ${previewHtml}
            </a>
            <div class="project-head">
              <h3 class="project-title">${escapeHtml(title)}</h3>
              <span class="project-slot${isLive ? ' is-live' : ''}">${escapeHtml(status)}</span>
            </div>
            <p class="project-desc">${escapeHtml(desc)}</p>
            <div class="project-meta">
              <span class="project-stack">${escapeHtml(project.stack)}</span>
              <a href="${escapeHtml(project.url)}"${targetAttrs} class="project-link">${escapeHtml(linkLabel)}</a>
            </div>
          </article>
        `;
      })
      .join('');

    observeReveals(grid.querySelectorAll('.reveal'));
  }

  /* ------------------------------------------------------------------------
   * 5. Navigation & Active Section Highlight
   * ------------------------------------------------------------------------ */
  function initNavigation() {
    const toggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('site-nav');

    if (toggle && nav) {
      const closeMenu = () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      };

      toggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(isOpen));
      });

      nav.querySelectorAll('.nav-link:not(.nav-dropdown-toggle), .dropdown-item').forEach((link) => {
        link.addEventListener('click', closeMenu);
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && nav.classList.contains('is-open')) {
          closeMenu();
          toggle.focus();
        }
      });
    }

    // Dropdown menus (e.g. Applications)
    const dropdowns = Array.from(document.querySelectorAll('[data-dropdown]'));
    const closeAllDropdowns = (except) => {
      dropdowns.forEach((dd) => {
        if (dd === except) return;
        dd.classList.remove('is-open');
        const btn = dd.querySelector('.nav-dropdown-toggle');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    };

    dropdowns.forEach((dd) => {
      const btn = dd.querySelector('.nav-dropdown-toggle');
      if (!btn) return;
      btn.addEventListener('click', (event) => {
        event.stopPropagation();
        const willOpen = !dd.classList.contains('is-open');
        closeAllDropdowns(dd);
        dd.classList.toggle('is-open', willOpen);
        btn.setAttribute('aria-expanded', String(willOpen));
      });
    });

    document.addEventListener('click', (event) => {
      if (!event.target.closest('[data-dropdown]')) {
        closeAllDropdowns(null);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeAllDropdowns(null);
      }
    });

    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ------------------------------------------------------------------------
   * 6. Demo Contact Form Validation
   * ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    if (!form || !status) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const message = form.elements.message.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !message) {
        status.textContent = t('contact.errRequired');
        status.className = 'form-status is-error';
        return;
      }

      if (!emailRegex.test(email)) {
        status.textContent = t('contact.errEmail');
        status.className = 'form-status is-error';
        return;
      }

      status.textContent = (t('contact.successDemo') || '').replace('{name}', name);
      status.className = 'form-status is-success';
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
   * 7. Smooth Motion: Scroll Progress, Section Reveals & Page Transitions
   * ------------------------------------------------------------------------ */
  let revealObserver = null;

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function observeReveals(nodes) {
    if (!nodes || !nodes.length) return;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      nodes.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
    }
    nodes.forEach((el) => revealObserver.observe(el));
  }

  function initScrollProgress() {
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    let ticking = false;
    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      bar.style.transform = `scaleX(${progress})`;
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  function initPageTransitions() {
    if (prefersReducedMotion()) return;

    window.addEventListener('pageshow', () => {
      document.body.classList.remove('is-leaving');
    });

    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href]');
      if (!link) return;
      if (link.hasAttribute('download') || link.target === '_blank') return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;

      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('http://') || href.startsWith('https://')) {
        return;
      }

      // Fade out gently before navigating between local HTML pages
      let targetUrl;
      try {
        targetUrl = new URL(href, window.location.href);
      } catch (e) {
        return;
      }
      if (targetUrl.origin !== window.location.origin) return;
      if (targetUrl.pathname === window.location.pathname && targetUrl.hash) return;

      event.preventDefault();
      document.body.classList.add('is-leaving');
      window.setTimeout(() => {
        window.location.href = targetUrl.href;
      }, 160);
    });
  }

  function initMotion() {
    document.querySelectorAll('main .section, .hero-copy, .hero-frame, .converter-hero, .converter-section').forEach((el) => {
      el.classList.add('reveal');
    });
    observeReveals(document.querySelectorAll('.reveal'));
    initScrollProgress();
    initPageTransitions();
  }

  /* ------------------------------------------------------------------------
   * Boot
   * ------------------------------------------------------------------------ */
  function init() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang')));
    });

    initThemeToggle();
    initSkillFilters();
    initNavigation();
    initContactForm();
    applyTranslations();
    initMotion();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
