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
    langStorageKey: 'ak-portfolio-lang',
  };

  let currentLang = 'en';
  const langChangeHooks = [];

  const TRANSLATIONS = {
    en: {
      'page.title': 'AHMED KHALED® — Computer Techniques Engineer & Full-Stack Developer',
      'nav.about': 'About',
      'nav.work': 'Work',
      'nav.skills': 'Skills',
      'nav.contact': 'Contact',
      'nav.cta': 'Get In Touch',
      'nav.menu': 'Toggle Navigation Menu',
      'hero.location': 'Kirkuk, Iraq',
      'hero.title1': 'Engineering Ideas That',
      'hero.title2': 'Start With Precision.',
      'hero.subtitle': 'Computer Techniques Engineer, Full-Stack Web Developer & 2D/3D AutoCAD Designer crafting fast web platforms and technical models.',
      'hero.cta': 'Get In Touch',
      'hero.toolchain': 'Engineered & Deployed With',
      'about.index': '01 / Profile & Academic Background',
      'about.title': 'Hardware Logic Meets Clean Web Architecture',
      'about.p1.a': 'I am ',
      'about.p1.name': 'Ahmed Khaled',
      'about.p1.b': ' (Ahmed Khalid Faydullah), a 3rd-stage Computer Techniques Engineering student specializing in the ',
      'about.p1.branch': 'Electronics Branch',
      'about.p1.c': ' at Technical Engineering College / Kirkuk — Northern Technical University.',
      'about.p2.a': 'My engineering work focuses on building lightweight, ultra-fast ',
      'about.p2.stack': 'Vanilla HTML5, CSS3, and JavaScript web architectures',
      'about.p2.b': ' free of unnecessary framework bloat, paired with strict security hardening (CSP, HSTS, and role-based Firestore rules), real-time multiplayer servers, and precision ',
      'about.p2.cad': '2D/3D CAD modeling',
      'about.p2.c': '.',
      'about.m1.num': 'Stage 3',
      'about.m1.label': 'Electronics Branch',
      'about.m2.num': '0 Bloat',
      'about.m2.label': 'Vanilla Architecture',
      'about.m3.num': '2D / 3D',
      'about.m3.label': 'AutoCAD Drafting',
      'edu.badge': 'Academic Record',
      'edu.degree': 'B.Sc. Computer Techniques Engineering',
      'edu.institution': 'Technical Engineering College / Kirkuk — Northern Technical University',
      'edu.k.branch': 'Branch',
      'edu.v.branch': 'Electronics (3rd Stage)',
      'edu.k.location': 'Location',
      'edu.v.location': 'Kirkuk, Iraq',
      'edu.k.languages': 'Languages',
      'edu.v.languages': 'Arabic, Turkmen, English',
      'work.index': '02 / Selected Engineering & Design',
      'work.title': 'Featured Work',
      'work.filter.all': 'All',
      'work.filter.web': 'Web Development',
      'work.filter.cad': 'AutoCAD 2D/3D',
      'work.filter.game': 'Game Dev',
      'work.filterLabel': 'Filter projects by category',
      'work.p1.badge': 'Web Development',
      'work.p1.title': 'Academic File Repository Platform',
      'work.p1.desc': 'Full-stack student resource portal built with HTML5, Vanilla CSS3, JavaScript, and Firebase Firestore featuring role-based admin controls, live academic timetables, and CSP/HSTS security hardening.',
      'work.p1.link': 'Visit Live Portal',
      'work.p2.badge': 'Game Dev',
      'work.p2.title': 'Retro Arcade Table Tennis Game',
      'work.p2.desc': 'Real-time multiplayer canvas game backed by Node.js, Express, Socket.io, and MongoDB with continuous sub-step physics, Crazy Ball acceleration mode, and persistent leaderboards.',
      'work.p2.link': 'View on GitHub',
      'work.p3.badge': 'AutoCAD 2D/3D',
      'work.p3.title': 'Architectural & Geometric 2D/3D AutoCAD',
      'work.p3.desc': 'Technical blueprints, orthographic elevations, and 3D solid modeling showcases engineered with exact geometric precision and published on YouTube (@Snow_059).',
      'work.p3.link': 'Watch on YouTube',
      'skills.index': '03 / Capabilities & Stack',
      'skills.title': 'Technical Stack & Toolchain',
      'skills.c1.title': 'Web & Backend',
      'skills.c1.desc': 'Semantic front-end interfaces, real-time WebSocket servers, and cloud/NoSQL data architectures.',
      'skills.c2.title': 'Programming & Engineering',
      'skills.c2.desc': 'Compiled systems languages, low-level microprocessor assembly, cross-platform apps, and scientific computation.',
      'skills.c3.title': 'CAD & Design',
      'skills.c3.desc': 'Architectural floorplans, orthographic schematics, and parametric 3D solid modeling.',
      'contact.index': '04 / Initiate Conversation',
      'contact.title': 'Get In Touch',
      'contact.ch.email': 'Direct Email',
      'contact.ch.youtube': 'YouTube Showcase',
      'contact.copy': 'Copy',
      'contact.copied': 'Copied!',
      'contact.copyEmailAria': 'Copy email address to clipboard',
      'contact.copyGithubAria': 'Copy GitHub URL to clipboard',
      'contact.copyYoutubeAria': 'Copy YouTube URL to clipboard',
      'form.name': 'Name',
      'form.namePlaceholder': 'Your full name',
      'form.email': 'Email',
      'form.emailPlaceholder': 'you@example.com',
      'form.message': 'Message',
      'form.messagePlaceholder': 'Tell me about your web platform, real-time system, or AutoCAD 2D/3D project...',
      'form.submit': 'Send Message',
      'form.confirmed': 'Your message has been validated and prepared.',
      'form.openEmail': 'Open Email App',
      'form.counter': '{used} / {max} \u2022 {remaining} left',
      'form.err.nameReq': 'Please enter your name.',
      'form.err.nameMin': 'Name must be at least 2 characters.',
      'form.err.emailReq': 'Please enter your email address.',
      'form.err.emailInvalid': 'Please enter a valid email address.',
      'form.err.msgReq': 'Please enter a message.',
      'form.err.msgMin': 'Message must be at least 10 characters.',
      'form.err.msgMax': 'Message must not exceed {max} characters.',
      'form.confirmNamed': 'Thank you, {name}. Your message is validated and ready to send.',
      'footer.rights': 'Crafted with Semantic HTML5, Vanilla CSS3 & JavaScript.',
      'footer.top': 'Top',
      'footer.email': 'Email',
      'theme.toLight': 'Switch to Light Mode',
      'theme.toDark': 'Switch to Dark Mode',
      'lang.switchTo': 'Switch to Arabic',
    },
    ar: {
      'page.title': 'أحمد خالد® — مهندس تقنيات حاسوب ومطور ويب متكامل',
      'nav.about': 'نبذة عني',
      'nav.work': 'أعمالي',
      'nav.skills': 'المهارات',
      'nav.contact': 'تواصل معي',
      'nav.cta': 'تواصل معي',
      'nav.menu': 'فتح قائمة التنقل',
      'hero.location': 'كركوك، العراق',
      'hero.title1': 'أفكار هندسية',
      'hero.title2': 'تبدأ بالدقة والإتقان.',
      'hero.subtitle': 'مهندس تقنيات حاسوب، مطوّر ويب متكامل، ومصمم AutoCAD ثنائي وثلاثي الأبعاد لبناء منصات ويب سريعة ونماذج هندسية دقيقة.',
      'hero.cta': 'تواصل معي',
      'hero.toolchain': 'تم التطوير والنشر باستخدام',
      'about.index': '01 / النبذة الشخصية والخلفية الأكاديمية',
      'about.title': 'منطق العتاد الصلب يلتقي بهندسة الويب النظيفة',
      'about.p1.a': 'أنا ',
      'about.p1.name': 'أحمد خالد',
      'about.p1.b': ' (أحمد خالد فيض الله)، طالب في المرحلة الثالثة بهندسة تقنيات الحاسوب تخصص ',
      'about.p1.branch': 'فرع الإلكترونيات',
      'about.p1.c': ' في الكلية التقنية الهندسية / كركوك — الجامعة التقنية الشمالية.',
      'about.p2.a': 'يركز عملي الهندسي على بناء ',
      'about.p2.stack': 'معماريات ويب خفيفة وفائقة السرعة بـ HTML5 و CSS3 و JavaScript الخالصة',
      'about.p2.b': ' دون أي أعباء إضافية من أطر العمل، مع تعزيز الأمان (CSP و HSTS وقواعد Firestore المعتمدة على الصلاحيات)، وبناء خوادم ألعاب جماعية فورية، بالإضافة إلى ',
      'about.p2.cad': 'النمذجة الهندسية 2D/3D عبر CAD',
      'about.p2.c': '.',
      'about.m1.num': 'المرحلة 3',
      'about.m1.label': 'فرع الإلكترونيات',
      'about.m2.num': 'أداء خالص',
      'about.m2.label': 'بنية بدون أطر عمل',
      'about.m3.num': '2D / 3D',
      'about.m3.label': 'الرسم بـ AutoCAD',
      'edu.badge': 'السجل الأكاديمي',
      'edu.degree': 'بكالوريوس هندسة تقنيات الحاسوب',
      'edu.institution': 'الكلية التقنية الهندسية / كركوك — الجامعة التقنية الشمالية',
      'edu.k.branch': 'التخصص',
      'edu.v.branch': 'الإلكترونيات (المرحلة الثالثة)',
      'edu.k.location': 'الموقع',
      'edu.v.location': 'كركوك، العراق',
      'edu.k.languages': 'اللغات',
      'edu.v.languages': 'العربية، التركمانية، الإنجليزية',
      'work.index': '02 / مختارات هندسية وتصميمية',
      'work.title': 'أبرز الأعمال',
      'work.filter.all': 'الكل',
      'work.filter.web': 'تطوير الويب',
      'work.filter.cad': 'AutoCAD 2D/3D',
      'work.filter.game': 'تطوير الألعاب',
      'work.filterLabel': 'تصفية المشاريع حسب الفئة',
      'work.p1.badge': 'تطوير الويب',
      'work.p1.title': 'منصة مستودع الملفات الأكاديمية',
      'work.p1.desc': 'بوابة موارد طلابية متكاملة مبنية بـ HTML5 و Vanilla CSS3 و JavaScript و Firebase Firestore، تتضمن لوحة تحكم بصلاحيات المشرفين وجداول دراسية حية وتحصيناً أمنياً عبر CSP/HSTS.',
      'work.p1.link': 'زيارة المنصة',
      'work.p2.badge': 'تطوير الألعاب',
      'work.p2.title': 'لعبة تنس الطاولة الجماعية الكلاسيكية',
      'work.p2.desc': 'لعبة HTML5 Canvas جماعية بالزمن الحقيقي مدعومة بـ Node.js و Express و Socket.io و MongoDB، مع فيزياء حركة دقيقة ووضع تسارع Crazy Ball ولوحة متصدرين دائمة.',
      'work.p2.link': 'عرض على GitHub',
      'work.p3.badge': 'AutoCAD 2D/3D',
      'work.p3.title': 'تصاميم معمارية وهندسية 2D/3D بـ AutoCAD',
      'work.p3.desc': 'مخططات هندسية ومساقط عمودية ونماذج مجسمة ثلاثية الأبعاد مصممة بدقة هندسية عالية ومنشورة على قناة YouTube (@Snow_059).',
      'work.p3.link': 'مشاهدة على YouTube',
      'skills.index': '03 / القدرات والأدوات التقنية',
      'skills.title': 'المهارات والأدوات الهندسية',
      'skills.c1.title': 'الويب والخوادم',
      'skills.c1.desc': 'واجهات أمامية دلالية، خوادم WebSocket بالزمن الحقيقي، وهياكل قواعد بيانات سحابية و NoSQL.',
      'skills.c2.title': 'البرمجة والهندسة',
      'skills.c2.desc': 'لغات النظم المترجمة، برمجة لغة التجميع للمعالجات الدقيقة، تطبيقات متعددة المنصات، والحوسبة العلمية.',
      'skills.c3.title': 'التصميم الهندسي CAD',
      'skills.c3.desc': 'مخططات معمارية، رسومات هندسية قياسية، ونمذجة مجسمات ثلاثية الأبعاد.',
      'contact.index': '04 / ابدأ المحادثة',
      'contact.title': 'تواصل معي',
      'contact.ch.email': 'البريد المباشر',
      'contact.ch.youtube': 'قناة YouTube',
      'contact.copy': 'نسخ',
      'contact.copied': 'تم النسخ!',
      'contact.copyEmailAria': 'نسخ البريد الإلكتروني',
      'contact.copyGithubAria': 'نسخ رابط GitHub',
      'contact.copyYoutubeAria': 'نسخ رابط YouTube',
      'form.name': 'الاسم',
      'form.namePlaceholder': 'الاسم الكامل',
      'form.email': 'البريد الإلكتروني',
      'form.emailPlaceholder': 'you@example.com',
      'form.message': 'الرسالة',
      'form.messagePlaceholder': 'حدثني عن منصتك الإلكترونية، نظامك الفوري، أو مشروع AutoCAD 2D/3D...',
      'form.submit': 'إرسال الرسالة',
      'form.confirmed': 'تم التحقق من رسالتك وتجهيزها للإرسال.',
      'form.openEmail': 'فتح تطبيق البريد',
      'form.counter': '{used} / {max} \u2022 متبقي {remaining}',
      'form.err.nameReq': 'يرجى إدخال اسمك.',
      'form.err.nameMin': 'يجب أن لا يقل الاسم عن حرفين.',
      'form.err.emailReq': 'يرجى إدخال البريد الإلكتروني.',
      'form.err.emailInvalid': 'يرجى إدخال بريد إلكتروني صحيح.',
      'form.err.msgReq': 'يرجى كتابة رسالة.',
      'form.err.msgMin': 'يجب أن لا تقل الرسالة عن 10 أحرف.',
      'form.err.msgMax': 'يجب ألا تتجاوز الرسالة {max} حرف.',
      'form.confirmNamed': 'شكراً لك، {name}. رسالتك جاهزة للإرسال.',
      'footer.rights': 'مصمم بـ HTML5 الدلالية و Vanilla CSS3 و JavaScript.',
      'footer.top': 'الأعلى',
      'footer.email': 'البريد',
      'theme.toLight': 'التبديل إلى الوضع الفاتح',
      'theme.toDark': 'التبديل إلى الوضع الداكن',
      'lang.switchTo': 'التبديل إلى الإنجليزية',
    },
  };

  const t = (key, vars = {}) => {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    let str = dict[key] !== undefined ? dict[key] : (TRANSLATIONS.en[key] || key);
    Object.keys(vars).forEach((k) => {
      str = str.replace(`{${k}}`, String(vars[k]));
    });
    return str;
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
        iconOpen.toggleAttribute('hidden', isOpen);
        iconClose.toggleAttribute('hidden', !isOpen);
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

    const desktopQuery = window.matchMedia('(min-width: 721px)');
    const closeOnDesktop = (event) => {
      if (event.matches) setMenuState(false);
    };
    if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', closeOnDesktop);
    else if (desktopQuery.addListener) desktopQuery.addListener(closeOnDesktop);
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
          btn.setAttribute('aria-pressed', String(isActive));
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
        validate: (val) => (!val ? t('form.err.nameReq') : val.length < 2 ? t('form.err.nameMin') : ''),
      },
      email: {
        input: document.getElementById('contactEmail'),
        error: document.getElementById('emailError'),
        validate: (val) => (!val ? t('form.err.emailReq') : !CONFIG.emailPattern.test(val) ? t('form.err.emailInvalid') : ''),
      },
      message: {
        input: document.getElementById('contactMessage'),
        error: document.getElementById('messageError'),
        validate: (val) => (
          !val
            ? t('form.err.msgReq')
            : val.length < 10
              ? t('form.err.msgMin')
              : val.length > CONFIG.maxMessageLength
                ? t('form.err.msgMax', { max: CONFIG.maxMessageLength })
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

      messageCounter.textContent = t('form.counter', {
        used,
        max: CONFIG.maxMessageLength,
        remaining,
      });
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
        bannerText.textContent = t('form.confirmNamed', { name });
        banner.classList.add('visible');
      }

      form.reset();
      updateMessageCounter();
      Object.values(fields).forEach(({ input }) => input.classList.remove('is-valid', 'is-invalid'));
    });

    langChangeHooks.push(() => {
      updateMessageCounter();
      Object.values(fields).forEach((field) => {
        if (field.input && field.error && field.error.textContent) {
          validateField(field);
        }
      });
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
        iconSun.toggleAttribute('hidden', !isDark);
        iconMoon.toggleAttribute('hidden', isDark);
      }

      toggleBtn.setAttribute('aria-label', isDark ? t('theme.toLight') : t('theme.toDark'));
      toggleBtn.setAttribute('title',      isDark ? t('theme.toLight') : t('theme.toDark'));
    };

    langChangeHooks.push(() => {
      const isDark = htmlEl.getAttribute('data-theme') === 'dark';
      toggleBtn.setAttribute('aria-label', isDark ? t('theme.toLight') : t('theme.toDark'));
      toggleBtn.setAttribute('title',      isDark ? t('theme.toLight') : t('theme.toDark'));
    });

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

    const RESET_DELAY = 2000;

    const activateCopied = (btn, originalLabel) => {
      btn.textContent = t('contact.copied');
      btn.classList.add('is-copied');
      btn.setAttribute('aria-label', t('contact.copied'));

      setTimeout(() => {
        btn.textContent = t('contact.copy');
        btn.classList.remove('is-copied');
        const ariaKey = btn.dataset.i18nAriaLabel;
        btn.setAttribute('aria-label', ariaKey ? t(ariaKey) : originalLabel);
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
   * 9. Bilingual Language Toggle (EN / AR) with State Persistence
   */
  const initLanguageToggle = () => {
    const toggleBtn = document.getElementById('langToggle');
    const htmlEl = document.documentElement;

    const applyLanguage = (lang) => {
      currentLang = lang === 'ar' ? 'ar' : 'en';
      htmlEl.lang = currentLang;
      htmlEl.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
      document.title = t('page.title');

      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        if (key) {
          el.textContent = t(key);
        }
      });

      document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.dataset.i18nPlaceholder;
        if (key) {
          el.setAttribute('placeholder', t(key));
        }
      });

      document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
        const key = el.dataset.i18nAriaLabel;
        if (key) {
          el.setAttribute('aria-label', t(key));
        }
      });

      if (toggleBtn) {
        toggleBtn.textContent = currentLang === 'ar' ? 'EN' : 'AR';
        const label = t('lang.switchTo');
        toggleBtn.setAttribute('aria-label', label);
        toggleBtn.setAttribute('title', label);
      }

      langChangeHooks.forEach((fn) => fn(currentLang));
    };

    const getInitialLang = () => {
      try {
        return localStorage.getItem(CONFIG.langStorageKey) === 'ar' ? 'ar' : 'en';
      } catch (_) {
        return 'en';
      }
    };

    applyLanguage(getInitialLang());

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const nextLang = currentLang === 'ar' ? 'en' : 'ar';
        applyLanguage(nextLang);
        try {
          localStorage.setItem(CONFIG.langStorageKey, nextLang);
        } catch (_) {}
      });
    }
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
    initLanguageToggle();
  });
})();