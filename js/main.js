/**
 * AHMED KHALED® — Portfolio Main Controller
 * Modular Vanilla ES6+ Architecture
 */
(() => {
  'use strict';

  const getRecipientEmail = () => {
    const user = ['ahmed', 'julhaji'].join('');
    const domain = ['gmail', 'com'].join('.');
    return `${user}\u0040${domain}`;
  };

  const CONFIG = {
    backToTopThreshold: 320,
    maxMessageLength: 2000,
    emailPattern: /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/,
    prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  };

  /**
   * 0. Hydrate Protected Email Elements (anti-scraper)
   */
  const initProtectedEmail = () => {
    const email = getRecipientEmail();
    const channelLink = document.getElementById('emailChannelLink');
    const channelValue = document.getElementById('emailChannelValue');
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const footerEmailLink = document.getElementById('footerEmailLink');

    if (channelValue) {
      channelValue.textContent = email;
    }
    if (channelLink) {
      channelLink.href = `mailto:${email}`;
    }
    if (copyEmailBtn) {
      copyEmailBtn.dataset.copy = email;
    }
    if (footerEmailLink) {
      footerEmailLink.href = `mailto:${email}`;
    }
  };

  /**
   * 1. Dynamic Footer Copyright Year
   */
  const initFooterYear = () => {
    const yearEl = document.getElementById('footerYear');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  };

  /**
   * 2. Mobile Navigation Drawer
   */
  const initMobileNav = () => {
    const toggleBtn = document.getElementById('mobileToggle');
    const drawer = document.getElementById('mobileDrawer');
    const iconOpen = document.getElementById('menuIconOpen');
    const iconClose = document.getElementById('menuIconClose');

    if (!toggleBtn || !drawer) return;

    const setMenuState = (isOpen) => {
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      drawer.classList.toggle('open', isOpen);
      if (iconOpen && iconClose) {
        iconOpen.hidden = isOpen;
        iconClose.hidden = !isOpen;
      }
    };

    toggleBtn.addEventListener('click', () => {
      const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      setMenuState(!isExpanded);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuState(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setMenuState(false);
        toggleBtn.focus();
      }
    });
  };

  /**
   * 3. Top Scroll Progress Bar & Back-to-Top Button
   */
  const initScrollControls = () => {
    const progressBar = document.getElementById('scrollProgressBar');
    const backToTopBtn = document.getElementById('backToTopBtn');
    let isTicking = false;

    const renderScrollState = () => {
      isTicking = false;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollableHeight > 0 ? Math.min(1, Math.max(0, scrollY / scrollableHeight)) : 0;

      if (progressBar) {
        progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      if (backToTopBtn) {
        backToTopBtn.classList.toggle('visible', scrollY > CONFIG.backToTopThreshold);
      }
    };

    const requestTick = () => {
      if (!isTicking) {
        window.requestAnimationFrame(renderScrollState);
        isTicking = true;
      }
    };

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: CONFIG.prefersReducedMotion ? 'auto' : 'smooth',
        });
      });
    }

    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', requestTick, { passive: true });
    renderScrollState();
  };

  /**
   * 4. Interactive Project Category Filtering
   */
  const initProjectFilter = () => {
    const filterButtons = document.querySelectorAll('.filter-pill');
    const projectCards = document.querySelectorAll('.work-card');

    if (!filterButtons.length || !projectCards.length) return;

    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const selectedCategory = button.dataset.filter;

        filterButtons.forEach((btn) => {
          const isActive = btn === button;
          btn.classList.toggle('active', isActive);
          btn.setAttribute('aria-selected', String(isActive));
        });

        projectCards.forEach((card) => {
          const cardCategories = (card.dataset.categories || '').split(' ');
          const isVisible = selectedCategory === 'all' || cardCategories.includes(selectedCategory);

          card.classList.toggle('is-hidden', !isVisible);
          if (isVisible) {
            card.classList.add('is-visible');
          }
        });
      });
    });
  };

  /**
   * 5. IntersectionObserver Scroll-Spy & Reveal Animations
   */
  const initObservers = () => {
    const navLinks = document.querySelectorAll('.nav-link[data-nav]');
    const sections = document.querySelectorAll('main section[id]');
    const revealTargets = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window)) {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if (sections.length && navLinks.length) {
      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const currentId = entry.target.id;
              navLinks.forEach((link) => {
                link.classList.toggle('active', link.dataset.nav === currentId);
              });
            }
          });
        },
        { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
      );

      sections.forEach((section) => spyObserver.observe(section));
    }

    if (revealTargets.length) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
      );

      revealTargets.forEach((target) => revealObserver.observe(target));
    }
  };

  /**
   * 6. Contact Form Validation & Mailto Dispatch
   */
  const initContactForm = () => {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const fields = {
      name: {
        input: document.getElementById('contactName'),
        error: document.getElementById('nameError'),
        validate: (val) => (!val ? 'Please enter your name.' : val.length < 2 ? 'Name must be at least 2 characters.' : ''),
      },
      email: {
        input: document.getElementById('contactEmail'),
        error: document.getElementById('emailError'),
        validate: (val) => (!val ? 'Please enter your email address.' : !CONFIG.emailPattern.test(val) ? 'Please enter a valid email address.' : ''),
      },
      message: {
        input: document.getElementById('contactMessage'),
        error: document.getElementById('messageError'),
        validate: (val) => (
          !val
            ? 'Please enter a message.'
            : val.length < 10
              ? 'Message must be at least 10 characters.'
              : val.length > CONFIG.maxMessageLength
                ? `Message must not exceed ${CONFIG.maxMessageLength} characters.`
                : ''
        ),
      },
    };

    const banner = document.getElementById('confirmationBanner');
    const bannerText = document.getElementById('confirmationText');
    const mailtoLink = document.getElementById('mailtoDispatch');
    const messageCounter = document.getElementById('messageCounter');

    const updateMessageCounter = () => {
      if (!messageCounter || !fields.message.input) return;
      const used = fields.message.input.value.length;
      const remaining = Math.max(0, CONFIG.maxMessageLength - used);

      messageCounter.textContent = `${used} / ${CONFIG.maxMessageLength} \u2022 ${remaining} left`;
      messageCounter.classList.toggle('is-near-limit', remaining <= 100 && remaining > 0);
      messageCounter.classList.toggle('is-at-limit', remaining === 0);
    };

    const validateField = ({ input, error, validate }) => {
      const message = validate(input.value.trim());
      error.textContent = message;

      if (message) {
        input.classList.add('is-invalid');
        input.classList.remove('is-valid');
        input.setAttribute('aria-invalid', 'true');
        return false;
      }

      input.classList.remove('is-invalid');
      input.classList.add('is-valid');
      input.removeAttribute('aria-invalid');
      return true;
    };

    Object.values(fields).forEach((field) => {
      field.input.addEventListener('input', () => {
        validateField(field);
        if (field === fields.message) {
          updateMessageCounter();
        }
      });
    });

    updateMessageCounter();

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const results = Object.values(fields).map((field) => ({
        field,
        isValid: validateField(field),
      }));

      const firstInvalid = results.find((item) => !item.isValid);
      if (firstInvalid) {
        firstInvalid.field.input.focus();
        return;
      }

      const name = fields.name.input.value.trim().replace(/[\r\n]+/g, ' ');
      const email = fields.email.input.value.trim();
      const message = fields.message.input.value.trim();

      const subject = encodeURIComponent(`Engineering Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

      if (mailtoLink) {
        mailtoLink.href = `mailto:${getRecipientEmail()}?subject=${subject}&body=${body}`;
      }

      if (banner && bannerText) {
        bannerText.textContent = `Thank you, ${name}. Your message is validated and ready to send.`;
        banner.classList.add('visible');
      }

      form.reset();
      updateMessageCounter();
      Object.values(fields).forEach(({ input }) => input.classList.remove('is-valid', 'is-invalid'));
    });
  };

  /**
   * 7. Dark Mode Toggle (persisted via localStorage)
   */
  const initThemeToggle = () => {
    const toggleBtn  = document.getElementById('themeToggle');
    const iconSun    = document.getElementById('themeIconSun');
    const iconMoon   = document.getElementById('themeIconMoon');
    const htmlEl     = document.documentElement;
    const metaTheme  = document.querySelector('meta[name="theme-color"]');

    if (!toggleBtn) return;

    const DARK_CLASS  = 'dark';
    const STORAGE_KEY = 'ak-portfolio-theme';
    const DARK_META   = '#0D0D0D';
    const LIGHT_META  = '#F5F5F5';

    /** Apply a theme without storing — used on init */
    const applyTheme = (isDark) => {
      htmlEl.setAttribute('data-theme', isDark ? 'dark' : 'light');
      if (metaTheme) metaTheme.setAttribute('content', isDark ? DARK_META : LIGHT_META);

      if (iconSun && iconMoon) {
        iconSun.hidden  = !isDark;
        iconMoon.hidden =  isDark;
      }

      toggleBtn.setAttribute('aria-label', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
      toggleBtn.setAttribute('title',      isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    };

    /** Toggle and persist */
    const toggleTheme = () => {
      const isDark = htmlEl.getAttribute('data-theme') !== 'dark';
      applyTheme(isDark);
      try { localStorage.setItem(STORAGE_KEY, isDark ? DARK_CLASS : 'light'); } catch (_) {}
    };

    /** Determine initial theme: stored preference → system preference */
    const getInitialTheme = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored === DARK_CLASS)  return true;
        if (stored === 'light') return false;
      } catch (_) {}
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    };

    applyTheme(getInitialTheme());
    toggleBtn.addEventListener('click', toggleTheme);

    /** Follow system preference changes when no stored preference exists */
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      try { if (!localStorage.getItem(STORAGE_KEY)) applyTheme(e.matches); } catch (_) { applyTheme(e.matches); }
    });
  };

  /**
   * 8. Universal Copy-to-Clipboard for Channel Cards
   *    Targets every [data-copy] button inside .contact-channels
   */
  const initCopyButtons = () => {
    const buttons = document.querySelectorAll('.contact-channels [data-copy]');
    if (!buttons.length) return;

    const LABEL_DEFAULT = 'Copy';
    const LABEL_COPIED  = 'Copied!';
    const RESET_DELAY   = 2000;

    const activateCopied = (btn, originalLabel) => {
      btn.textContent = LABEL_COPIED;
      btn.classList.add('is-copied');
      btn.setAttribute('aria-label', 'Copied!');

      setTimeout(() => {
        btn.textContent = LABEL_DEFAULT;
        btn.classList.remove('is-copied');
        btn.setAttribute('aria-label', originalLabel);
        btn._copyPending = false;
      }, RESET_DELAY);
    };

    buttons.forEach((btn) => {
      const value       = btn.dataset.copy || '';
      const originalLabel = btn.getAttribute('aria-label') || 'Copy to clipboard';
      btn._copyPending  = false;

      btn.addEventListener('click', () => {
        if (btn._copyPending) return; // debounce
        btn._copyPending = true;

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(value)
            .then(() => activateCopied(btn, originalLabel))
            .catch(() => {
              btn._copyPending = false;
            });
        } else {
          // Fallback: textarea + execCommand for older / non-secure contexts
          try {
            const ta = document.createElement('textarea');
            ta.value = value;
            ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none;';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            activateCopied(btn, originalLabel);
          } catch (_) {
            btn._copyPending = false;
          }
        }
      });
    });
  };

  /**
   * Bootstrap Application
   */
  document.addEventListener('DOMContentLoaded', () => {
    initProtectedEmail();
    initFooterYear();
    initMobileNav();
    initScrollControls();
    initProjectFilter();
    initObservers();
    initContactForm();
    initThemeToggle();
    initCopyButtons();
  });
})();