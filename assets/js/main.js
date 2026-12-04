/* ==========================================================================
   MAIN APPLICATION LOGIC
   - Bilingual i18n (PT-BR / EN) with localStorage persistence
   - Dynamic rendering of Skills, Projects, Courses & Tech
   - Interactive filters, scroll spy, reveal animations & mobile drawer
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'pm_portfolio_lang';
  const i18n = window.PORTFOLIO_I18N || {};
  const data = window.PORTFOLIO_DATA || {};

  let currentLang = 'pt';
  try {
    currentLang = localStorage.getItem(STORAGE_KEY) || 'pt';
  } catch (_) {
    currentLang = 'pt';
  }
  if (!i18n[currentLang]) currentLang = 'pt';

  let activeProjectFilter = 'all';
  let activeCourseFilter = 'all';

  /* ---------- Helpers ---------- */
  function getLocalized(value, lang) {
    if (typeof value === 'string') return value;
    if (value && typeof value === 'object') {
      return value[lang] || value.pt || '';
    }
    return '';
  }

  function announce(message) {
    const announcer = document.getElementById('a11y-announcer');
    if (announcer) {
      announcer.textContent = '';
      setTimeout(() => {
        announcer.textContent = message;
      }, 50);
    }
  }

  /* ---------- Render Dynamic Sections ---------- */
  function renderSkills() {
    const container = document.getElementById('skills-grid');
    if (!container || !data.skills) return;

    container.innerHTML = data.skills
      .map((group) => {
        const badgeText = getLocalized(group.badge, currentLang);
        const title = getLocalized(group.title, currentLang);
        const items = group.items[currentLang] || group.items.pt || [];

        return `
          <article class="skill-card reveal is-visible">
            <div class="skill-card-head">
              <h3>${title}</h3>
              <span class="badge ${group.badgeClass}">${badgeText}</span>
            </div>
            <div class="skill-tags">
              ${items.map((item) => `<span class="skill-tag">${item}</span>`).join('')}
            </div>
          </article>
        `;
      })
      .join('');
  }

  function getProjectVisualSvg(type, lang) {
    const isEn = lang === 'en';
    const dict = i18n[lang] || i18n.pt || {};
    const salesLabel = dict['projects.svgSales'] || 'VENDAS';
    const visuals = {
      'smart-home': `
        <svg viewBox="0 0 320 96" fill="none" aria-hidden="true">
          <rect width="320" height="96" rx="8" fill="#14161A"/>
          <path d="M24 48 H110 M210 48 H296" stroke="#EED202" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="4 4"/>
          <rect x="116" y="20" width="88" height="56" rx="8" fill="#1E2228" stroke="#EED202" stroke-width="1.5"/>
          <text x="160" y="45" text-anchor="middle" fill="#EED202" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">SMART ROOM</text>
          <text x="160" y="61" text-anchor="middle" fill="#A5AAB2" font-family="Inter, sans-serif" font-size="9">${isEn ? 'Alexa · Routines' : 'Alexa · Rotinas'}</text>
          <circle cx="58" cy="48" r="14" fill="#292D33" stroke="#3A4049"/>
          <text x="58" y="51" text-anchor="middle" fill="#F5F5F5" font-family="JetBrains Mono, monospace" font-size="8">LUX</text>
          <circle cx="262" cy="48" r="14" fill="#292D33" stroke="#3A4049"/>
          <text x="262" y="51" text-anchor="middle" fill="#F5F5F5" font-family="JetBrains Mono, monospace" font-size="8">AUTO</text>
        </svg>`,
      assistant: `
        <svg viewBox="0 0 320 96" fill="none" aria-hidden="true">
          <rect width="320" height="96" rx="8" fill="#14161A"/>
          <path d="M40 48 H116 M204 48 H280" stroke="#EED202" stroke-opacity="0.35" stroke-width="1.5"/>
          <rect x="116" y="20" width="88" height="56" rx="8" fill="#1E2228" stroke="#EED202" stroke-width="1.5"/>
          <text x="160" y="45" text-anchor="middle" fill="#EED202" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">ELECTRON</text>
          <text x="160" y="61" text-anchor="middle" fill="#A5AAB2" font-family="Inter, sans-serif" font-size="9">Linha Técnica</text>
          <rect x="26" y="34" width="60" height="28" rx="6" fill="#292D33" stroke="#3A4049"/>
          <text x="56" y="51" text-anchor="middle" fill="#F5F5F5" font-family="JetBrains Mono, monospace" font-size="8">MKT</text>
          <rect x="234" y="34" width="60" height="28" rx="6" fill="#292D33" stroke="#3A4049"/>
          <text x="264" y="51" text-anchor="middle" fill="#F5F5F5" font-family="JetBrains Mono, monospace" font-size="8">${salesLabel}</text>
        </svg>`,
      plc: `
        <svg viewBox="0 0 320 96" fill="none" aria-hidden="true">
          <rect width="320" height="96" rx="8" fill="#14161A"/>
          <path d="M52 48 H268" stroke="#A5AAB2" stroke-opacity="0.35" stroke-width="1.5"/>
          <rect x="30" y="28" width="68" height="40" rx="6" fill="#292D33" stroke="#3A4049"/>
          <text x="64" y="51" text-anchor="middle" fill="#F5F5F5" font-family="JetBrains Mono, monospace" font-size="9">${isEn ? 'PLC' : 'CLP'}</text>
          <rect x="126" y="22" width="68" height="52" rx="6" fill="#1E2228" stroke="#EED202" stroke-width="1.5"/>
          <text x="160" y="51" text-anchor="middle" fill="#EED202" font-family="JetBrains Mono, monospace" font-size="9">${isEn ? 'HMI' : 'IHM'}</text>
          <rect x="222" y="28" width="68" height="40" rx="6" fill="#292D33" stroke="#3A4049"/>
          <text x="256" y="51" text-anchor="middle" fill="#F5F5F5" font-family="JetBrains Mono, monospace" font-size="9">SENSOR</text>
        </svg>`,
      cnc: `
        <svg viewBox="0 0 320 96" fill="none" aria-hidden="true">
          <rect width="320" height="96" rx="8" fill="#14161A"/>
          <rect x="34" y="20" width="252" height="56" rx="8" fill="#1E2228" stroke="#3A4049"/>
          <rect x="48" y="32" width="110" height="32" rx="4" fill="#14161A" stroke="#EED202" stroke-opacity="0.6"/>
          <text x="103" y="51" text-anchor="middle" fill="#EED202" font-family="JetBrains Mono, monospace" font-size="9">CNC // UI</text>
          <text x="220" y="45" text-anchor="middle" fill="#F5F5F5" font-family="JetBrains Mono, monospace" font-size="9">RETROFITTING</text>
          <text x="220" y="60" text-anchor="middle" fill="#A5AAB2" font-family="Inter, sans-serif" font-size="8.5">${isEn ? 'Final Tests' : 'Testes Finais'}</text>
        </svg>`
    };
    return visuals[type] || visuals.plc;
  }

  function renderProjects() {
    const container = document.getElementById('projects-grid');
    if (!container || !data.projects) return;

    const filtered = data.projects.filter((project) => {
      return activeProjectFilter === 'all' || project.category === activeProjectFilter;
    });

    const dict = i18n[currentLang] || i18n.pt;

    container.innerHTML = filtered
      .map((project) => {
        const badge = getLocalized(project.badge, currentLang);
        const context = getLocalized(project.context, currentLang);
        const title = getLocalized(project.title, currentLang);
        const desc = getLocalized(project.description, currentLang);
        const objective = getLocalized(project.objective, currentLang);
        const problem = getLocalized(project.problem, currentLang);
        const solution = getLocalized(project.solution, currentLang);
        const role = getLocalized(project.role, currentLang);
        const features = (project.features && (project.features[currentLang] || project.features.pt)) || [];
        const tags = Array.isArray(project.tags)
          ? project.tags
          : ((project.tags && (project.tags[currentLang] || project.tags.pt)) || []);
        const detailsId = `project-details-${project.id}`;

        return `
          <article class="project-card ${project.featured ? 'project-featured' : ''} reveal is-visible">
            <div class="project-visual">${getProjectVisualSvg(project.visualType, currentLang)}</div>
            <div class="project-top">
              <span class="badge ${project.category === 'industrial' ? 'badge-accent' : 'badge-outline'}">${badge}</span>
              <span class="project-context">${context}</span>
            </div>
            <h3>${title}</h3>
            <p>${desc}</p>
            <div class="skill-tags">
              ${tags.map((tag) => `<span class="skill-tag">${tag}</span>`).join('')}
            </div>
            <button type="button" class="project-toggle-btn" aria-expanded="false" aria-controls="${detailsId}" data-project-toggle="${detailsId}">
              <span>${dict['projects.toggleDetails']}</span>
              <span class="project-toggle-icon" aria-hidden="true">+</span>
            </button>
            <div class="project-details" id="${detailsId}" hidden>
              <dl class="project-spec-list">
                <div>
                  <dt>${dict['projects.labelObjective']}</dt>
                  <dd>${objective}</dd>
                </div>
                <div>
                  <dt>${dict['projects.labelProblem']}</dt>
                  <dd>${problem}</dd>
                </div>
                <div>
                  <dt>${dict['projects.labelSolution']}</dt>
                  <dd>${solution}</dd>
                </div>
                <div>
                  <dt>${dict['projects.labelFeatures']}</dt>
                  <dd>
                    <ul class="project-feature-list">
                      ${features.map((f) => `<li>${f}</li>`).join('')}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt>${dict['projects.labelRole']}</dt>
                  <dd>${role}</dd>
                </div>
              </dl>
            </div>
          </article>
        `;
      })
      .join('');

    container.querySelectorAll('[data-project-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-project-toggle');
        const panel = document.getElementById(targetId);
        if (!panel) return;
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        panel.hidden = expanded;
        const labelSpan = btn.querySelector('span:first-child');
        const iconSpan = btn.querySelector('.project-toggle-icon');
        if (labelSpan) {
          labelSpan.textContent = !expanded ? dict['projects.hideDetails'] : dict['projects.toggleDetails'];
        }
        if (iconSpan) {
          iconSpan.textContent = !expanded ? '−' : '+';
        }
      });
    });
  }

  function renderCourses() {
    const container = document.getElementById('courses-grid');
    if (!container || !data.courses) return;

    const filtered = data.courses.filter((course) => {
      return activeCourseFilter === 'all' || course.type === activeCourseFilter;
    });

    const presencialLabel = i18n[currentLang]['edu.presencialLabel'] || 'Presencial';
    const eadLabel = i18n[currentLang]['edu.eadLabel'] || 'EAD';

    container.innerHTML = filtered
      .map((course) => {
        const title = getLocalized(course.title, currentLang);
        const typeLabel = course.type === 'presencial' ? presencialLabel : eadLabel;
        const badgeClass = course.type === 'presencial' ? 'badge-outline' : 'badge-muted';
        const statusText = course.status ? getLocalized(course.status, currentLang) : '';

        return `
          <article class="course-card ${course.featured ? 'course-featured' : ''} reveal is-visible">
            <div class="course-card-top">
              <span class="badge ${badgeClass}">${typeLabel}</span>
              ${course.hours ? `<span class="course-hours">${course.hours}</span>` : ''}
            </div>
            <h4>${title}</h4>
            <p class="course-inst">${course.institution}</p>
            ${statusText ? `<span class="course-status">${statusText}</span>` : ''}
          </article>
        `;
      })
      .join('');
  }

  function renderTechnologies() {
    const container = document.getElementById('tech-grid');
    if (!container || !data.technologies) return;

    container.innerHTML = data.technologies
      .map((group) => {
        const title = getLocalized(group.title, currentLang);
        const items = Array.isArray(group.items)
          ? group.items
          : ((group.items && (group.items[currentLang] || group.items.pt)) || []);
        return `
          <article class="tech-card reveal is-visible">
            <h3>${title}</h3>
            <div class="tech-list">
              ${items.map((item) => `<span class="tech-pill">${item}</span>`).join('')}
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ---------- Language Switcher ---------- */
  function applyLanguage(lang, shouldAnnounce) {
    if (!i18n[lang]) return;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage restrictions
    }

    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.documentElement.dataset.lang = lang;

    if (i18n[lang]['meta.title']) {
      document.title = i18n[lang]['meta.title'];
    }

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && i18n[lang]['meta.description']) {
      metaDesc.setAttribute('content', i18n[lang]['meta.description']);
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (i18n[lang][key]) {
        el.textContent = i18n[lang][key];
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (i18n[lang][key]) {
        el.setAttribute('aria-label', i18n[lang][key]);
      }
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const isMatch = btn.getAttribute('data-lang-btn') === lang;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    const menuToggle = document.getElementById('menu-toggle');
    if (menuToggle) {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      const labelKey = isExpanded ? 'a11y.menuClose' : 'a11y.menuOpen';
      if (i18n[lang][labelKey]) {
        menuToggle.setAttribute('aria-label', i18n[lang][labelKey]);
      }
    }

    renderSkills();
    renderProjects();
    renderCourses();
    renderTechnologies();

    if (shouldAnnounce && i18n[lang]['a11y.langChanged']) {
      announce(i18n[lang]['a11y.langChanged']);
    }
  }

  function initLanguageSwitcher() {
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetLang = btn.getAttribute('data-lang-btn');
        if (targetLang && targetLang !== currentLang) {
          applyLanguage(targetLang, true);
        }
      });
    });
  }

  function initTablistKeyboard(selector) {
    const tabs = Array.from(document.querySelectorAll(selector));
    if (!tabs.length) return;

    tabs.forEach((tab, index) => {
      tab.addEventListener('keydown', (e) => {
        let nextIndex = null;
        if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIndex = 0;
        else if (e.key === 'End') nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
          e.preventDefault();
          tabs[nextIndex].focus();
          tabs[nextIndex].click();
        }
      });
    });
  }

  /* ---------- Filters ---------- */
  function initFilters() {
    document.querySelectorAll('[data-project-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeProjectFilter = btn.getAttribute('data-project-filter') || 'all';
        document.querySelectorAll('[data-project-filter]').forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle('is-active', isActive);
          b.setAttribute('aria-selected', String(isActive));
        });
        renderProjects();
      });
    });

    document.querySelectorAll('[data-course-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCourseFilter = btn.getAttribute('data-course-filter') || 'all';
        document.querySelectorAll('[data-course-filter]').forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle('is-active', isActive);
          b.setAttribute('aria-selected', String(isActive));
        });
        renderCourses();
      });
    });

    initTablistKeyboard('[data-project-filter]');
    initTablistKeyboard('[data-course-filter]');
  }

  /* ---------- Mobile Navigation ---------- */
  function initMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;

    function closeDrawer() {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', (i18n[currentLang] && i18n[currentLang]['a11y.menuOpen']) || 'Abrir menu');
      drawer.hidden = true;
    }

    toggle.addEventListener('click', () => {
      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isExpanded));
      const labelKey = !isExpanded ? 'a11y.menuClose' : 'a11y.menuOpen';
      toggle.setAttribute('aria-label', (i18n[currentLang] && i18n[currentLang][labelKey]) || 'Menu');
      drawer.hidden = isExpanded;
    });

    document.addEventListener('click', (e) => {
      if (!drawer.hidden && !drawer.contains(e.target) && !toggle.contains(e.target)) {
        closeDrawer();
      }
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) {
        closeDrawer();
        toggle.focus();
      }
    });
  }

  /* ---------- Scroll Spy & Header State ---------- */
  function initScrollBehavior() {
    const header = document.getElementById('site-header');
    const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
    const sections = Array.from(document.querySelectorAll('main section[id]'));

    function onScroll() {
      if (header) {
        header.classList.toggle('is-scrolled', window.scrollY > 24);
      }

      const scrollPos = window.scrollY + 140;
      let currentId = '';

      sections.forEach((sec) => {
        if (sec.offsetTop <= scrollPos) {
          currentId = sec.id;
        }
      });

      navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        const isMatch = href === `#${currentId}`;
        link.classList.toggle('is-active', isMatch);
        if (isMatch) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Reveal Animations ---------- */
  function initRevealAnimations() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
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
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ---------- Init ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    initLanguageSwitcher();
    initFilters();
    initMobileMenu();
    applyLanguage(currentLang, false);
    initScrollBehavior();
    initRevealAnimations();
  });
})();
