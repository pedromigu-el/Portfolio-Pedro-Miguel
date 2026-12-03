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

  let currentLang = localStorage.getItem(STORAGE_KEY) || 'pt';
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

  function renderProjects() {
    const container = document.getElementById('projects-grid');
    if (!container || !data.projects) return;

    const filtered = data.projects.filter((project) => {
      return activeProjectFilter === 'all' || project.category === activeProjectFilter;
    });

    container.innerHTML = filtered
      .map((project) => {
        const badge = getLocalized(project.badge, currentLang);
        const context = getLocalized(project.context, currentLang);
        const title = getLocalized(project.title, currentLang);
        const desc = getLocalized(project.description, currentLang);

        return `
          <article class="project-card reveal is-visible">
            <div class="project-top">
              <span class="badge ${project.category === 'industrial' ? 'badge-accent' : 'badge-outline'}">${badge}</span>
              <span class="project-context">${context}</span>
            </div>
            <h3>${title}</h3>
            <p>${desc}</p>
            <div class="skill-tags">
              ${project.tags.map((tag) => `<span class="skill-tag">${tag}</span>`).join('')}
            </div>
          </article>
        `;
      })
      .join('');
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

        return `
          <article class="course-card reveal is-visible">
            <div>
              <span class="badge ${badgeClass}">${typeLabel}</span>
            </div>
            <h4>${title}</h4>
            <p class="course-inst">${course.institution}</p>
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
        return `
          <article class="tech-card reveal is-visible">
            <h3>${title}</h3>
            <div class="tech-list">
              ${group.items.map((item) => `<span class="tech-pill">${item}</span>`).join('')}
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
    localStorage.setItem(STORAGE_KEY, lang);

    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.documentElement.dataset.lang = lang;

    if (i18n[lang]['meta.title']) {
      document.title = i18n[lang]['meta.title'];
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (i18n[lang][key]) {
        el.textContent = i18n[lang][key];
      }
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const isMatch = btn.getAttribute('data-lang-btn') === lang;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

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
  }

  /* ---------- Mobile Navigation ---------- */
  function initMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;

    function closeDrawer() {
      toggle.setAttribute('aria-expanded', 'false');
      drawer.hidden = true;
    }

    toggle.addEventListener('click', () => {
      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isExpanded));
      drawer.hidden = isExpanded;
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
        link.classList.toggle('is-active', href === `#${currentId}`);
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
