/**
 * Main interactive logic for Andrea Zefi's portfolio.
 * Handles IT/EN i18n, theme switching, skill filtering, interactive terminal,
 * mobile nav, active section highlight, scroll reveal, and demo contact form.
 */
(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const state = {
    lang: document.documentElement.getAttribute('lang') === 'it' ? 'it' : 'en',
    theme: document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark',
    skillFilter: 'all',
    terminalCmd: 'profile'
  };

  /* Helper: resolve dotted key like "hero.subtitle" */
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
    renderTerminal(state.terminalCmd);

    // Clear stale validation status text on language switch
    const status = document.getElementById('form-status');
    if (status) {
      status.textContent = '';
      status.className = 'form-status';
    }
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
   * 2. Theme Toggle (Dark / Light)
   * ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0B0E14' : '#F6F8FB');
    }
  }

  function initThemeToggle() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    applyTheme(state.theme);

    btn.addEventListener('click', () => {
      const next = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('az-theme', next);
      } catch (e) {}
    });
  }

  /* ------------------------------------------------------------------------
   * 3. Skills Grid & Category Filters
   * ------------------------------------------------------------------------ */
  function getCategoryLabel(cat) {
    if (cat === 'systems') return t('skills.catSystems');
    if (cat === 'web') return t('skills.catWeb');
    return t('skills.catData');
  }

  function renderSkills() {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;

    const filtered = state.skillFilter === 'all'
      ? DATA.skills
      : DATA.skills.filter((item) => item.category === state.skillFilter);

    grid.innerHTML = filtered
      .map((skill) => {
        const desc = skill.desc[state.lang] || skill.desc.en;
        const topics = skill.topics.map((topic) => `<li>${escapeHtml(topic)}</li>`).join('');
        return `
          <article class="skill-card" style="--lang-color: ${escapeHtml(skill.color)}">
            <div class="skill-card-top">
              <span class="skill-icon" aria-hidden="true">${escapeHtml(skill.symbol)}</span>
              <span class="skill-category">${escapeHtml(getCategoryLabel(skill.category))}</span>
            </div>
            <div>
              <h3 class="skill-name">${escapeHtml(skill.name)}</h3>
              <p class="skill-desc">${escapeHtml(desc)}</p>
            </div>
            <ul class="skill-topics">${topics}</ul>
          </article>
        `;
      })
      .join('');
  }

  function initSkillFilters() {
    const container = document.getElementById('skill-filters');
    if (!container) return;

    container.addEventListener('click', (event) => {
      const btn = event.target.closest('.filter-btn');
      if (!btn) return;

      const filter = btn.getAttribute('data-filter');
      if (!filter || filter === state.skillFilter) return;

      state.skillFilter = filter;
      container.querySelectorAll('.filter-btn').forEach((el) => {
        el.classList.toggle('is-active', el === btn);
      });
      renderSkills();
    });
  }

  /* ------------------------------------------------------------------------
   * 4. Projects Grid
   * ------------------------------------------------------------------------ */
  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const statusTemplate = t('projects.statusTemplate');
    const statusLive = t('projects.statusLive');
    const slotLabel = t('projects.slotLabel');
    const repoLinkLabel = t('projects.repoLink');

    grid.innerHTML = DATA.projects
      .map((project) => {
        const title = project.title[state.lang] || project.title.en;
        const desc = project.desc[state.lang] || project.desc.en;
        const tags = project.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join('');
        const isLive = project.status === 'live';
        const statusLabel = isLive ? statusLive : statusTemplate;

        return `
          <article class="project-card">
            <div class="project-top">
              <span class="project-folder" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                </svg>
              </span>
              <span class="project-status${isLive ? ' is-live' : ''}">${escapeHtml(statusLabel)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(title)}</h3>
            <p class="project-desc">${escapeHtml(desc)}</p>
            <ul class="tag-row">${tags}</ul>
            <div class="project-footer">
              <span class="project-slot">${escapeHtml(slotLabel)} ${escapeHtml(project.slot)}</span>
              <a href="${escapeHtml(project.url)}" target="_blank" rel="noopener noreferrer" class="project-link">
                <span>${escapeHtml(repoLinkLabel)}</span>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M7 17L17 7"></path>
                  <path d="M7 7h10v10"></path>
                </svg>
              </a>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
   * 5. Interactive Hero Terminal
   * ------------------------------------------------------------------------ */
  function promptLine(cmdText) {
    return `<span class="term-line"><span class="term-prompt">andrea@vallauri:~$</span> <span class="term-cmd">${escapeHtml(cmdText)}</span></span>`;
  }

  function buildTerminalHtml(cmd) {
    const cursor = `<span class="term-line"><span class="term-prompt">andrea@vallauri:~$</span><span class="term-cursor" aria-hidden="true"></span></span>`;

    if (cmd === 'skills') {
      return [
        promptLine('ls -1 skills/'),
        `<span class="term-line"><span class="term-dir">systems/</span>   C   C#   Python</span>`,
        `<span class="term-line"><span class="term-dir">web/</span>       HTML   CSS   JavaScript</span>`,
        `<span class="term-line"><span class="term-dir">data/</span>      JSON</span>`,
        `<span class="term-line"><span class="term-dir">shell/</span>     bash</span>`,
        `<span class="term-line term-muted"> </span>`,
        cursor
      ].join('');
    }

    if (cmd === 'school') {
      return [
        promptLine('cat education.txt'),
        `<span class="term-line"><span class="term-key">institute</span>  : ${escapeHtml(DATA.meta.school)}</span>`,
        `<span class="term-line"><span class="term-key">track</span>      : ${escapeHtml(t('terminal.schoolTrack'))}</span>`,
        `<span class="term-line"><span class="term-key">year</span>       : ${escapeHtml(t('terminal.year'))}</span>`,
        `<span class="term-line"><span class="term-key">location</span>   : ${escapeHtml(t('terminal.location'))}</span>`,
        `<span class="term-line term-muted"> </span>`,
        cursor
      ].join('');
    }

    if (cmd === 'clear') {
      return [
        promptLine('clear'),
        `<span class="term-line term-muted">${escapeHtml(t('terminal.cleared'))}</span>`,
        `<span class="term-line term-muted"> </span>`,
        cursor
      ].join('');
    }

    // Default: cat profile.json
    return [
      promptLine('cat profile.json'),
      `<span class="term-line"><span class="term-punct">{</span></span>`,
      `<span class="term-line">  <span class="term-key">"name"</span><span class="term-punct">:</span> <span class="term-str">"${escapeHtml(DATA.meta.name)}"</span><span class="term-punct">,</span></span>`,
      `<span class="term-line">  <span class="term-key">"role"</span><span class="term-punct">:</span> <span class="term-str">"${escapeHtml(t('terminal.role'))}"</span><span class="term-punct">,</span></span>`,
      `<span class="term-line">  <span class="term-key">"school"</span><span class="term-punct">:</span> <span class="term-str">"I.I.S. G. Vallauri"</span><span class="term-punct">,</span></span>`,
      `<span class="term-line">  <span class="term-key">"location"</span><span class="term-punct">:</span> <span class="term-str">"${escapeHtml(t('terminal.location'))}"</span><span class="term-punct">,</span></span>`,
      `<span class="term-line">  <span class="term-key">"year"</span><span class="term-punct">:</span> <span class="term-num">4</span><span class="term-punct">,</span></span>`,
      `<span class="term-line">  <span class="term-key">"languages"</span><span class="term-punct">: [</span><span class="term-str">"C"</span>, <span class="term-str">"C#"</span>, <span class="term-str">"Python"</span>, <span class="term-str">"HTML"</span>,</span>`,
      `<span class="term-line">                <span class="term-str">"CSS"</span>, <span class="term-str">"JS"</span>, <span class="term-str">"JSON"</span>, <span class="term-str">"bash"</span><span class="term-punct">],</span></span>`,
      `<span class="term-line">  <span class="term-key">"i18n"</span><span class="term-punct">: [</span><span class="term-str">"EN"</span>, <span class="term-str">"IT"</span><span class="term-punct">]</span></span>`,
      `<span class="term-line"><span class="term-punct">}</span></span>`,
      cursor
    ].join('');
  }

  function renderTerminal(cmd) {
    const output = document.getElementById('terminal-output');
    if (!output) return;
    output.innerHTML = buildTerminalHtml(cmd);

    document.querySelectorAll('.cmd-chip').forEach((chip) => {
      chip.classList.toggle('is-active', chip.getAttribute('data-cmd') === cmd);
    });
  }

  function initTerminal() {
    document.querySelectorAll('.cmd-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const cmd = chip.getAttribute('data-cmd') || 'profile';
        state.terminalCmd = cmd;
        renderTerminal(cmd);
      });
    });
  }

  /* ------------------------------------------------------------------------
   * 6. Mobile Navigation & Active Link Highlight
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

      nav.querySelectorAll('.nav-link').forEach((link) => {
        link.addEventListener('click', closeMenu);
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && nav.classList.contains('is-open')) {
          closeMenu();
          toggle.focus();
        }
      });
    }

    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    sections.forEach((section) => spy.observe(section));
  }

  /* ------------------------------------------------------------------------
   * 7. Scroll Reveal
   * ------------------------------------------------------------------------ */
  function initReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
   * 8. Demo Contact Form Validation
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

      const okMsg = (t('contact.successDemo') || '').replace('{name}', name);
      status.textContent = okMsg;
      status.className = 'form-status is-success';
      form.reset();
    });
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
    initTerminal();
    initNavigation();
    initReveal();
    initContactForm();
    applyTranslations();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
