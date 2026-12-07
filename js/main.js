document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. SAYFA AÇILIŞ EKRANI (PRELOADER - HIZLANDIRILMIŞ)
     ======================================================================== */
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('fade-out');
      setTimeout(() => preloader.remove(), 350);
    }, 800);
  }

  /* ========================================================================
     2. TEMA YÖNETİMİ (Karanlık / Açık Mod)
     ======================================================================== */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');

  const applyTheme = (theme) => {
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('fennec_theme', theme);
    if (themeIcon) {
      themeIcon.className = theme === 'dark' ? 'bi bi-sun' : 'bi bi-moon-stars';
    }
  };

  const savedTheme = localStorage.getItem('fennec_theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const nextTheme = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
    });
  }

  /* ========================================================================
     3. TR / EN DİL GEÇİŞİ
     ======================================================================== */
  const translations = {
    tr: {
      skip_link: 'Ana içeriğe atla',
      nav_about: 'Hakkımızda',
      nav_capabilities: 'Kabiliyetler',
      nav_technology: 'Teknoloji',
      nav_applications: 'Uygulama Alanları',
      nav_projects: 'Projeler',
      nav_timeline: 'Zaman Çizelgesi',
      nav_team: 'Ekip',
      nav_contact: 'İletişim',
      hero_badge: 'Samsun Teknopark • AR-GE & Mühendislik',
      hero_cta_primary: 'Kabiliyetlerimiz',
      hero_cta_secondary: 'İletişime Geç',
      stat_founded: 'TÜBİTAK Teknogirişim ile Kuruluş',
      stat_projects: 'Firma & Akademik AR-GE Projesi',
      stat_patents: 'Patent & Faydalı Model',
      stat_sectors: 'Kritik Teknoloji Sektörü',
      about_eyebrow: 'Kurumsal Kimlik',
      about_title: 'Hakkımızda',
      cap_eyebrow: 'Mühendislik Süreci',
      cap_title: 'Kabiliyetlerimiz',
      tech_eyebrow: 'AR-GE Odak Alanları',
      tech_title: 'Termal Yönetim Teknolojilerimiz',
      tab_liion: 'Li-iyon Batarya',
      tab_elec: 'Elektronik & FDM Isı Alıcı',
      tab_bio: 'Biyomimetik Isı Alıcı',
      tab_air: 'Hava Destekli Soğutma',
      app_eyebrow: 'Sektörel Çözümler',
      app_title: 'Uygulama Alanları',
      proj_eyebrow: 'AR-GE ve Fikri Mülkiyet Portföyü',
      proj_title: 'Projelerimiz ve Patentlerimiz',
      time_eyebrow: 'Kilometre Taşları',
      time_title: 'Yolculuğumuz',
      team_eyebrow: 'Yönetim ve Mühendislik',
      team_title: 'Ekibimiz',
      partners_eyebrow: 'Ekosistem',
      partners_title: 'İşbirliklerimiz ve Destekçilerimiz',
      contact_eyebrow: 'Bize Ulaşın',
      contact_title: 'İletişim'
    },
    en: {
      skip_link: 'Skip to main content',
      nav_about: 'About Us',
      nav_capabilities: 'Capabilities',
      nav_technology: 'Technology',
      nav_applications: 'Applications',
      nav_projects: 'Projects',
      nav_timeline: 'Timeline',
      nav_team: 'Team',
      nav_contact: 'Contact',
      hero_badge: 'Samsun Technopark • R&D & Engineering',
      hero_cta_primary: 'Our Capabilities',
      hero_cta_secondary: 'Get in Touch',
      stat_founded: 'Founded via TÜBİTAK BiGG',
      stat_projects: 'Corporate & Academic R&D Projects',
      stat_patents: 'Patents & Utility Models',
      stat_sectors: 'Critical Technology Sectors',
      about_eyebrow: 'Corporate Identity',
      about_title: 'About Us',
      cap_eyebrow: 'Engineering Workflow',
      cap_title: 'Our Capabilities',
      tech_eyebrow: 'R&D Focus Areas',
      tech_title: 'Thermal Management Technologies',
      tab_liion: 'Li-ion Battery',
      tab_elec: 'Electronics & PCM Heat Sink',
      tab_bio: 'Biomimetic Heat Sink',
      tab_air: 'Air-Assisted Cooling',
      app_eyebrow: 'Industry Solutions',
      app_title: 'Application Areas',
      proj_eyebrow: 'R&D and IP Portfolio',
      proj_title: 'Projects & Patents',
      time_eyebrow: 'Milestones',
      time_title: 'Our Journey',
      team_eyebrow: 'Leadership & Engineering',
      team_title: 'Our Team',
      partners_eyebrow: 'Ecosystem',
      partners_title: 'Collaborations & Supporters',
      contact_eyebrow: 'Reach Out',
      contact_title: 'Contact'
    }
  };

  const langToggleBtn = document.getElementById('lang-toggle');
  let currentLang = localStorage.getItem('fennec_lang') || 'tr';

  const applyLanguage = (lang) => {
    currentLang = lang;
    localStorage.setItem('fennec_lang', lang);
    htmlEl.setAttribute('lang', lang);
    if (langToggleBtn) langToggleBtn.textContent = lang === 'tr' ? 'EN' : 'TR';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        const span = el.querySelector('span');
        if (span && el.classList.contains('btn')) {
          span.textContent = translations[lang][key];
        } else {
          el.textContent = translations[lang][key];
        }
      }
    });
  };

  applyLanguage(currentLang);

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      applyLanguage(currentLang === 'tr' ? 'en' : 'tr');
    });
  }

  /* ========================================================================
     4. MOBİL MENÜ & SAYFA ÜSTÜNE DÖN
     ======================================================================== */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const scrollTopBtn = document.getElementById('scroll-top-btn');

  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ========================================================================
     5. SCROLL GİRİŞ ANİMASYONLARI & ANİMASYONLU SAYAÇLAR
     ======================================================================== */
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  const animateCounter = (el) => {
    const target = Number(el.getAttribute('data-target'));
    const noPlus = el.hasAttribute('data-no-plus');
    const duration = 1200;
    const startVal = target > 100 ? target - 18 : 0;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const current = Math.floor(startVal + (target - startVal) * progress);
      el.textContent = noPlus ? `${current}` : `${current}+`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.stat-number').forEach((num) => counterObserver.observe(num));

  /* ========================================================================
     6. TEKNOLOJİ SEKMELERİ
     ======================================================================== */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach((panel) => {
        panel.classList.remove('active');
        panel.hidden = true;
      });

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const targetPanel = document.getElementById(btn.getAttribute('aria-controls'));
      if (targetPanel) {
        targetPanel.classList.add('active');
        targetPanel.hidden = false;
      }
    });
  });

  /* ========================================================================
     7. PROJELER VE PATENTLER SEKMELERİ
     ======================================================================== */
  const ptabBtns = document.querySelectorAll('.ptab-btn');
  const ptabPanels = document.querySelectorAll('.ptab-panel');

  ptabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      ptabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      ptabPanels.forEach((panel) => {
        panel.classList.remove('active');
        panel.hidden = true;
        panel.style.display = 'none';
      });

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const targetId = btn.getAttribute('aria-controls');
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.add('active', 'in-view');
        targetPanel.hidden = false;
        targetPanel.style.display = 'block';
      }
    });
  });

  /* ========================================================================
     8. HERO KIZILÖTESİ SPOTLIGHT & 3D TILT KART
     ======================================================================== */
  const heroSection = document.getElementById('hero');
  const irGlow = document.getElementById('ir-cursor-glow');
  const tiltCard = document.getElementById('hero-tilt-card');

  if (heroSection && irGlow) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      irGlow.style.opacity = '1';
      irGlow.style.left = `${e.clientX - rect.left}px`;
      irGlow.style.top = `${e.clientY - rect.top}px`;
    });
    heroSection.addEventListener('mouseleave', () => {
      irGlow.style.opacity = '0';
    });
  }

  if (tiltCard) {
    tiltCard.addEventListener('mousemove', (e) => {
      const rect = tiltCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      tiltCard.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    tiltCard.addEventListener('mouseleave', () => {
      tiltCard.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
    });
  }

  /* ========================================================================
     9. BÖLÜM & SAYFA GEÇİŞ YÜKLENME EKRANI (HIZLI & AKICI)
     ======================================================================== */
  const sectionLoader = document.getElementById('section-loader');
  const loaderLabel = document.getElementById('loader-target-label');

  const triggerSectionLoader = (labelText, callback) => {
    if (!sectionLoader) {
      if (callback) callback();
      return;
    }
    if (loaderLabel) loaderLabel.textContent = labelText || 'Yükleniyor...';

    const fill = sectionLoader.querySelector('.loader-fill');
    if (fill) {
      fill.style.animation = 'none';
      void fill.offsetWidth;
      fill.style.animation = '';
    }

    sectionLoader.classList.add('active');

    setTimeout(() => {
      if (callback) callback();
      setTimeout(() => {
        sectionLoader.classList.remove('active');
      }, 140);
    }, 220);
  };

  document.querySelectorAll('a[href^="#"], a[href="ekip.html"], a[href="index.html"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const label = anchor.textContent.trim() || 'Fennec Teknoloji';

      if (href.startsWith('#')) {
        const targetEl = document.querySelector(href);
        if (targetEl) {
          e.preventDefault();
          triggerSectionLoader(label, () => {
            targetEl.scrollIntoView({ behavior: 'instant' });
          });
        }
      } else if (href === 'ekip.html' || href === 'index.html') {
        e.preventDefault();
        triggerSectionLoader(label, () => {
          window.location.href = href;
        });
      }
    });
  });

  const sectionLineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('section-entered');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.section').forEach((sec) => sectionLineObserver.observe(sec));

  /* ========================================================================
     10. FORM DOĞRULAMA, KVKK MODALI VE ÇEREZ BİLDİRİMİ
     ======================================================================== */
  const contactForm = document.getElementById('contact-form');
  const contactFeedback = document.getElementById('contact-feedback');

  if (contactForm && contactFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject').value;
      const message = document.getElementById('contact-message').value.trim();
      const kvkk = document.getElementById('kvkk-consent').checked;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !emailRegex.test(email) || !subject || !message || !kvkk) {
        contactFeedback.className = 'form-feedback error';
        contactFeedback.textContent = 'Lütfen tüm zorunlu alanları doldurun ve KVKK onay kutusunu işaretleyin.';
        return;
      }

      contactFeedback.className = 'form-feedback success';
      contactFeedback.textContent = 'Mesajınız başarıyla alındı. Ekibimiz en kısa sürede dönüş sağlayacaktır.';
      contactForm.reset();
    });
  }

  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterFeedback = document.getElementById('newsletter-feedback');

  if (newsletterForm && newsletterFeedback) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('newsletter-email').value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email)) {
        newsletterFeedback.className = 'form-feedback error';
        newsletterFeedback.textContent = 'Lütfen geçerli bir e-posta adresi girin.';
        return;
      }

      newsletterFeedback.className = 'form-feedback success';
      newsletterFeedback.textContent = 'Bülten aboneliğiniz tamamlandı.';
      newsletterForm.reset();
    });
  }

  const kvkkModal = document.getElementById('kvkk-modal');
  const openKvkkBtns = [
    document.getElementById('open-kvkk-inline'),
    document.getElementById('open-kvkk-footer')
  ];
  const closeKvkkBtn = document.getElementById('close-kvkk-modal');

  if (kvkkModal) {
    openKvkkBtns.forEach((btn) => {
      if (btn) btn.addEventListener('click', () => kvkkModal.showModal());
    });
    if (closeKvkkBtn) closeKvkkBtn.addEventListener('click', () => kvkkModal.close());
  }

  const cookieBanner = document.getElementById('cookie-banner');
  const acceptCookiesBtn = document.getElementById('accept-cookies');
  const rejectCookiesBtn = document.getElementById('reject-cookies');
  const openCookieSettingsBtn = document.getElementById('open-cookie-settings');

  if (cookieBanner) {
    if (!localStorage.getItem('fennec_cookie_consent')) {
      cookieBanner.hidden = false;
    }
    const saveCookieConsent = (choice) => {
      localStorage.setItem('fennec_cookie_consent', choice);
      cookieBanner.hidden = true;
    };
    if (acceptCookiesBtn) acceptCookiesBtn.addEventListener('click', () => saveCookieConsent('accepted'));
    if (rejectCookiesBtn) rejectCookiesBtn.addEventListener('click', () => saveCookieConsent('essential_only'));
    if (openCookieSettingsBtn) openCookieSettingsBtn.addEventListener('click', () => {
      cookieBanner.hidden = false;
    });
  }

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});