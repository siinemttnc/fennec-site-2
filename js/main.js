document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. TEMA YÖNETİMİ (Karanlık / Açık Mod)
     ======================================================================== */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');

  const applyTheme = (theme) => {
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('fennec_theme', theme);
    themeIcon.className = theme === 'dark' ? 'bi bi-sun' : 'bi bi-moon-stars';
  };

  const savedTheme = localStorage.getItem('fennec_theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(savedTheme);

  themeToggleBtn.addEventListener('click', () => {
    const nextTheme = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });

  /* ========================================================================
     2. TR / EN DİL GEÇİŞİ (i18n Sözlüğü)
     ======================================================================== */
  const translations = {
    tr: {
      skip_link: 'Ana içeriğe atla',
      nav_about: 'Hakkımızda',
      nav_capabilities: 'Kabiliyetler',
      nav_technology: 'Teknoloji',
      nav_applications: 'Uygulama Alanları',
      nav_projects: 'Projeler',
      nav_timeline: 'Tarihçe',
      nav_team: 'Ekip',
      nav_contact: 'İletişim',
      hero_badge: 'Samsun Teknopark • AR-GE & Mühendislik',
      hero_title: 'Yüksek Güç Yoğunluklu Sistemler İçin Yeni Nesil Termal Yönetim',
      hero_subtitle: 'Li-iyon bataryalar, savunma elektroniği ve havacılık sistemleri için Faz Değiştiren Malzeme (PGM) ve biyomimetik soğutma teknolojileri geliştiriyoruz.',
      hero_cta_primary: 'Kabiliyetlerimiz',
      hero_cta_secondary: 'İletişime Geç',
      stat_founded: 'TÜBİTAK 1512 ile Kuruluş',
      stat_projects: 'Ulusal & Uluslararası AR-GE Projesi',
      stat_sectors: 'Kritik Teknoloji Sektörü',
      stat_tech: 'Özgün Termal Çözüm Mimarisi',
      about_eyebrow: 'Kurumsal Kimlik',
      about_title: 'Hakkımızda',
      about_p1: 'Fennec Teknoloji, 2018 yılında TÜBİTAK Teknogirişim Sermayesi Desteği (1512) ile İTÜ ARI Teknokent bünyesinde kurulmuş bir araştırma ve geliştirme firmasıdır.',
      about_p2: 'Günümüzde faaliyetlerini Samsun Teknopark\'ta sürdüren ekibimiz; savunma, havacılık, uzay, medikal, elektronik ve batarya sektörlerinin artan ısı yönetimi ihtiyaçlarına yönelik yerli ve yenilikçi mühendislik çözümleri üretmektedir.',
      mission_title: 'Misyonumuz',
      mission_text: 'Yüksek ısı akısına sahip kritik elektronik ve enerji depolama sistemlerinin güvenli, verimli ve uzun ömürlü çalışmasını sağlayan özgün termal yönetim ürünleri geliştirmek.',
      vision_title: 'Vizyonumuz',
      vision_text: 'Termal yönetim teknolojileri alanında uluslararası pazarda marka değeri yüksek ürün ve çözümler sunan öncü bir teknoloji şirketi olmak.',
      cap_eyebrow: 'Mühendislik Süreci',
      cap_title: 'Kabiliyetlerimiz',
      cap_desc: 'Fikir aşamasından doğrulama testlerine kadar uçtan uca termal mühendislik desteği sunuyoruz.',
      cap1_title: 'Termal Yönetim Danışmanlığı',
      cap1_desc: 'Sistem seviyesinde ısı yükü analizi, uygun soğutma mimarisi seçimi ve malzeme optimizasyonu konularında teknik danışmanlık.',
      cap2_title: 'Tasarım ve Analiz',
      cap2_desc: 'HAD (CFD) ve sonlu elemanlar tabanlı termal simülasyonlarla ısı alıcı ve batarya modülü geometrilerinin parametrik tasarımı.',
      cap3_title: 'Prototipleme',
      cap3_desc: 'Faz değiştiren malzeme kompozitleri, grafit matris yapılar ve özel geometrili ısı alıcıların fonksiyonel prototip üretimi.',
      cap4_title: 'Ürün Testi',
      cap4_desc: 'Farklı ortam koşulları ve dinamik güç profilleri altında sıcaklık dağılımı, termal direnç ve çevrim kararlılığı doğrulama testleri.',
      tech_eyebrow: 'AR-GE Odak Alanları',
      tech_title: 'Termal Yönetim Teknolojilerimiz',
      tab_liion: 'Li-iyon Batarya',
    tab_elec: 'Elektronik & FDM Isı Alıcı',
    tab_bio: 'Biyomimetik Isı Alıcı',
    tab_air: 'Hava Destekli Soğutma',
      app_eyebrow: 'Sektörel Çözümler',
      app_title: 'Uygulama Alanları',
      app1_title: 'Elektrikli Araçlar',
      app1_desc: 'Batarya paketleri ve güç elektroniği için pasif/hibrit termal dengeleme çözümleri.',
      app2_title: 'Robotik',
      app2_desc: 'Otonom sistemler ve yüksek torklu eyleyiciler için kompakt ısı yönetimi.',
      app3_title: 'Uzay - Havacılık',
      app3_desc: 'Hafif, güvenilir ve zorlu irtifa/vakum koşullarına uyumlu termal kontrol birimleri.',
      app4_title: 'Savunma',
      app4_desc: 'Radar, elektro-optik ve görev bilgisayarları için yüksek ısı akısı yönetimi.',
      app5_title: 'Temiz Enerji',
      app5_desc: 'Enerji depolama sistemleri (ESS) ve invertörler için verimlilik artırıcı soğutma.',
      proj_eyebrow: 'AR-GE Portföyü',
      proj_title: 'Öne Çıkan Projelerimiz',
      time_eyebrow: 'Kilometre Taşları',
      time_title: 'Yolculuğumuz',
      team_eyebrow: 'Yönetim ve Mühendislik',
      team_title: 'Ekibimiz',
      partners_eyebrow: 'Ekosistem',
      partners_title: 'İşbirliklerimiz ve Destekçilerimiz',
      news_title: 'AR-GE Gelişmelerinden Haberdar Olun',
      news_desc: 'Yeni termal yönetim çözümlerimiz, yayınlarımız ve proje duyurularımız için bültenimize kaydolun.',
      news_btn: 'Abone Ol',
      contact_eyebrow: 'Bize Ulaşın',
      contact_title: 'İletişim',
      contact_desc: 'Proje işbirlikleri, teknik danışmanlık ve ürün talepleriniz için bizimle iletişime geçebilirsiniz.',
      form_name: 'Ad Soyad *',
      form_email: 'Kurumsal E-posta *',
      form_subject: 'Konu *',
      form_message: 'Mesajınız *',
      form_submit: 'Mesajı Gönder',
      kvkk_link: 'KVKK Aydınlatma Metni',
      cookie_settings: 'Çerez Tercihleri',
      cookie_text: 'Web sitemizde kullanıcı deneyimini iyileştirmek, tema ve dil tercihlerinizi hatırlamak amacıyla zorunlu ve işlevsel çerezler kullanılmaktadır.',
      cookie_accept: 'Kabul Et',
      cookie_reject: 'Sadece Zorunlu'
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
      hero_title: 'Next-Generation Thermal Management for High Power Density Systems',
      hero_subtitle: 'We develop Phase Change Material (PGM) and biomimetic cooling solutions for Li-ion batteries, defense electronics, and aerospace systems.',
      hero_cta_primary: 'Our Capabilities',
      hero_cta_secondary: 'Get in Touch',
      stat_founded: 'Founded via TÜBİTAK 1512',
      stat_projects: 'National & International R&D Projects',
      stat_sectors: 'Critical Technology Sectors',
      stat_tech: 'Proprietary Thermal Architectures',
      about_eyebrow: 'Corporate Identity',
      about_title: 'About Us',
      about_p1: 'Fennec Technology is an R&D company founded in 2018 at ITU ARI Teknokent with the support of the TÜBİTAK Technopreneurship Capital Support Program (1512).',
      about_p2: 'Currently operating at Samsun Technopark, our team delivers innovative, indigenous thermal management engineering solutions for defense, aerospace, space, medical, electronics, and battery industries.',
      mission_title: 'Our Mission',
      mission_text: 'To develop proprietary thermal management products that ensure safe, efficient, and long-lasting operation of high-heat-flux electronic and energy storage systems.',
      vision_title: 'Our Vision',
      vision_text: 'To become a pioneering technology company offering high brand-value thermal management products and solutions in the international market.',
      cap_eyebrow: 'Engineering Workflow',
      cap_title: 'Our Capabilities',
      cap_desc: 'We provide end-to-end thermal engineering support from conceptual design to experimental validation.',
      cap1_title: 'Thermal Management Consultancy',
      cap1_desc: 'System-level heat load analysis, cooling architecture selection, and material optimization consultancy.',
      cap2_title: 'Design and Analysis',
      cap2_desc: 'Parametric design of heat sinks and battery modules using CFD and finite element thermal simulations.',
      cap3_title: 'Prototyping',
      cap3_desc: 'Functional prototyping of phase change material composites, graphite matrix structures, and custom heat sinks.',
      cap4_title: 'Product Testing',
      cap4_desc: 'Validation testing of temperature distribution, thermal resistance, and cycle stability under dynamic load profiles.',
      tech_eyebrow: 'R&D Focus Areas',
      tech_title: 'Thermal Management Technologies',
      tab_liion: 'Li-ion Battery',
    tab_elec: 'Electronics & PCM Heat Sink',
    tab_bio: 'Biomimetic Heat Sink',
    tab_air: 'Air-Assisted Cooling',
      app_eyebrow: 'Industry Solutions',
      app_title: 'Application Areas',
      app1_title: 'Electric Vehicles',
      app1_desc: 'Passive and hybrid thermal balancing solutions for battery packs and power electronics.',
      app2_title: 'Robotics',
      app2_desc: 'Compact thermal management for autonomous systems and high-torque actuators.',
      app3_title: 'Aerospace & Space',
      app3_desc: 'Lightweight, reliable thermal control units adapted to demanding altitude and vacuum environments.',
      app4_title: 'Defense',
      app4_desc: 'High heat-flux management for radar, electro-optical systems, and mission computers.',
      app5_title: 'Clean Energy',
      app5_desc: 'Efficiency-enhancing cooling for Energy Storage Systems (ESS) and power inverters.',
      proj_eyebrow: 'R&D Portfolio',
      proj_title: 'Featured Projects',
      time_eyebrow: 'Milestones',
      time_title: 'Our Journey',
      team_eyebrow: 'Leadership & Engineering',
      team_title: 'Our Team',
      partners_eyebrow: 'Ecosystem',
      partners_title: 'Collaborations & Supporters',
      news_title: 'Stay Updated on R&D Developments',
      news_desc: 'Subscribe to our newsletter for new thermal management solutions, publications, and project announcements.',
      news_btn: 'Subscribe',
      contact_eyebrow: 'Reach Out',
      contact_title: 'Contact',
      contact_desc: 'Contact us for project collaborations, technical consultancy, and product inquiries.',
      form_name: 'Full Name *',
      form_email: 'Corporate Email *',
      form_subject: 'Subject *',
      form_message: 'Your Message *',
      form_submit: 'Send Message',
      kvkk_link: 'KVKK Privacy Notice',
      cookie_settings: 'Cookie Preferences',
      cookie_text: 'We use essential and functional cookies to improve user experience and remember your theme and language preferences.',
      cookie_accept: 'Accept',
      cookie_reject: 'Essential Only'
    }
  };

  const langToggleBtn = document.getElementById('lang-toggle');
  let currentLang = localStorage.getItem('fennec_lang') || 'tr';

  const applyLanguage = (lang) => {
    currentLang = lang;
    localStorage.setItem('fennec_lang', lang);
    htmlEl.setAttribute('lang', lang);
    langToggleBtn.textContent = lang === 'tr' ? 'EN' : 'TR';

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

  langToggleBtn.addEventListener('click', () => {
    applyLanguage(currentLang === 'tr' ? 'en' : 'tr');
  });

  /* ========================================================================
     3. MOBİL MENÜ & AKTİF MENÜ VURGUSU & SAYFA ÜSTÜNE DÖN
     ======================================================================== */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const scrollTopBtn = document.getElementById('scroll-top-btn');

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

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Aktif bölüm vurgusu
  const sections = document.querySelectorAll('main section[id]');
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach((sec) => navObserver.observe(sec));

  /* ========================================================================
     4. SCROLL GİRİŞ ANİMASYONLARI & ANİMASYONLU SAYAÇLAR
     ======================================================================== */
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  const animateCounter = (el) => {
    const target = Number(el.getAttribute('data-target'));
    const noPlus = el.hasAttribute('data-no-plus');
    const duration = 1400;
    const startVal = target > 100 ? target - 18 : 0;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const current = Math.floor(startVal + (target - startVal) * progress);
      el.textContent = noPlus ? `${current}` : `${current}+`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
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
  }, { threshold: 0.4 });

  document.querySelectorAll('.stat-number').forEach((num) => counterObserver.observe(num));

  /* ========================================================================
     5. TEKNOLOJİ SEKMELERİ (Klavye + Tıklama Erişilebilirliği)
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
     6. FORM DOĞRULAMA (İletişim & Bülten)
     ======================================================================== */
  const contactForm = document.getElementById('contact-form');
  const contactFeedback = document.getElementById('contact-feedback');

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
      contactFeedback.textContent = currentLang === 'tr'
        ? 'Lütfen tüm zorunlu alanları doldurun ve KVKK onay kutusunu işaretleyin.'
        : 'Please complete all required fields and accept the privacy notice.';
      return;
    }

    contactFeedback.className = 'form-feedback success';
    contactFeedback.textContent = currentLang === 'tr'
      ? 'Mesajınız başarıyla alındı. Ekibimiz en kısa sürede dönüş sağlayacaktır.'
      : 'Your message has been received. Our team will contact you shortly.';
    contactForm.reset();
  });

  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterFeedback = document.getElementById('newsletter-feedback');

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletter-email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      newsletterFeedback.className = 'form-feedback error';
      newsletterFeedback.textContent = currentLang === 'tr'
        ? 'Lütfen geçerli bir e-posta adresi girin.'
        : 'Please enter a valid email address.';
      return;
    }

    newsletterFeedback.className = 'form-feedback success';
    newsletterFeedback.textContent = currentLang === 'tr'
      ? 'Bülten aboneliğiniz tamamlandı.'
      : 'You have successfully subscribed to our newsletter.';
    newsletterForm.reset();
  });

  /* ========================================================================
     7. KVKK MODALI VE ÇEREZ BİLDİRİMİ
     ======================================================================== */
  const kvkkModal = document.getElementById('kvkk-modal');
  const openKvkkBtns = [
    document.getElementById('open-kvkk-inline'),
    document.getElementById('open-kvkk-footer')
  ];
  const closeKvkkBtn = document.getElementById('close-kvkk-modal');

  openKvkkBtns.forEach((btn) => {
    if (btn) btn.addEventListener('click', () => kvkkModal.showModal());
  });
  closeKvkkBtn.addEventListener('click', () => kvkkModal.close());

  const cookieBanner = document.getElementById('cookie-banner');
  const acceptCookiesBtn = document.getElementById('accept-cookies');
  const rejectCookiesBtn = document.getElementById('reject-cookies');
  const openCookieSettingsBtn = document.getElementById('open-cookie-settings');

  if (!localStorage.getItem('fennec_cookie_consent')) {
    cookieBanner.hidden = false;
  }

  const saveCookieConsent = (choice) => {
    localStorage.setItem('fennec_cookie_consent', choice);
    cookieBanner.hidden = true;
  };

  acceptCookiesBtn.addEventListener('click', () => saveCookieConsent('accepted'));
  rejectCookiesBtn.addEventListener('click', () => saveCookieConsent('essential_only'));
  openCookieSettingsBtn.addEventListener('click', () => {
    cookieBanner.hidden = false;
  });

  document.getElementById('current-year').textContent = new Date().getFullYear();
});

/* ========================================================================
     9. KIZILÖTESİ TERMAL SPOTLIGHT VE 3D TILT KART ETKİLEŞİMİ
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