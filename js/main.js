document.addEventListener('DOMContentLoaded', () => {
/* ========================================================================
     1. SAYFA AÇILIŞ EKRANI (PRELOADER)
     ======================================================================== */
  const preloader = document.getElementById('preloader');
  if (preloader) {
    if (window.location.hash) {
      preloader.remove();
    } else {
      setTimeout(() => {
        preloader.classList.add('fade-out');
        setTimeout(() => preloader.remove(), 350);
      }, 800);
    }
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
     3. TAM KAPSAMLI TR / EN ÇEVİRİ, VİTRİN KARTI, HARİTA VE FORM UYARI SİSTEMİ
     ======================================================================== */
  const fullPhraseMap = {
    // Menü & Üst Alan
    "Ana içeriğe atla": "Skip to main content",
    "Hakkımızda": "About Us",
    "Kabiliyetler": "Capabilities",
    "Teknoloji": "Technology",
    "Uygulama Alanları": "Applications",
    "Projeler": "Projects",
    "Zaman Çizelgesi": "Timeline",
    "Ekip": "Team",
    "İletişim": "Contact",

    // Hero & Sağ Vitrin Kartı
    "Samsun Teknopark • AR-GE & Mühendislik": "Samsun Technopark • R&D & Engineering",
    "Yüksek Güç Yoğunluklu Sistemler İçin": "Next-Generation Thermal Management for",
    "Yeni Nesil": "High Power",
    "Termal Yönetim": "Density Systems",
    "İsmini termal dayanıklılığın sembolü olan çöl tilkisinden alan Fennec; Li-iyon bataryalar, savunma elektroniği ve havacılık için gelişmiş Faz Değiştiren Malzeme (FDM) ve biyomimetik soğutma teknolojileri geliştirir.": "Named after the desert fox symbolizing thermal endurance, Fennec develops advanced Phase Change Material (PCM) and biomimetic cooling technologies for Li-ion batteries, defense electronics, and aerospace.",
    "Kabiliyetlerimiz": "Our Capabilities",
    "İletişime Geç": "Contact Us",
    "FENNEC BİYO-TERMAL MİMARİ": "FENNEC BIO-THERMAL ARCHITECTURE",
    "Fennec Termal Denge Prensibi": "Fennec Thermal Balance Principle",
    "Çöl tilkisinin ısıyı hızla dağıtan yapısından ilham alan pasif/hibrit soğutma": "Passive and hybrid cooling inspired by the desert fox heat-dissipation anatomy",
    "Soğutma & Koruma": "Cooling & Protection",
    "Kritik limit altı kararlı sıcaklık": "Stable temperature below critical limits",
    "Isı Emilimi & Yayılım": "Heat Absorption & Spreading",
    "FDM + Grafit Matris kompozit": "PCM + Graphite Matrix composite",

    // Sayılarla Fennec
    "TÜBİTAK Teknogirişim ile Kuruluş": "Founded via TÜBİTAK Techno-Entrepreneurship",
    "Firma & Akademik AR-GE Projesi": "Corporate & Academic R&D Projects",
    "Patent & Faydalı Model": "Patents & Utility Models",
    "Kritik Teknoloji Sektörü": "Critical Technology Sectors",

    // Hakkımızda / Misyon / Vizyon
    "Kurumsal Kimlik": "Corporate Identity",
    "Fennec Teknoloji, 2018 yılında TÜBİTAK Teknogirişim Sermayesi Desteği (1512) ile İTÜ ARI Teknokent bünyesinde kurulmuş bir araştırma ve geliştirme firmasıdır.": "Fennec Technology is a research and development company established in 2018 at İTÜ ARI Technokent with support from the TÜBİTAK Techno-Entrepreneurship Capital Program (1512).",
    "Günümüzde faaliyetlerini Samsun Teknopark'ta sürdüren ekibimiz; savunma, havacılık, uzay, medikal, elektronik ve batarya sektörlerinin artan ısı yönetimi ihtiyaçlarına yönelik yerli ve yenilikçi mühendislik çözümleri üretmektedir.": "Continuing its operations at Samsun Technopark, our team develops domestic and innovative engineering solutions for the growing thermal management needs of the defense, aerospace, space, medical, electronics, and battery sectors.",
    "Misyonumuz": "Our Mission",
    "Yüksek ısı akısına sahip kritik elektronik ve enerji depolama sistemlerinin güvenli, verimli ve uzun ömürlü çalışmasını sağlayan özgün termal yönetim ürünleri geliştirmek.": "To develop original thermal management products that ensure safe, efficient, and long-lasting operation of critical electronics and energy storage systems under high heat flux.",
    "Vizyonumuz": "Our Vision",
    "Termal yönetim teknolojileri alanında uluslararası pazarda marka değeri yüksek ürün ve çözümler sunan öncü bir teknoloji şirketi olmak.": "To become a leading technology company delivering high-brand-value products and solutions in thermal management technologies across international markets.",

    // Kabiliyetlerimiz
    "Mühendislik Süreci": "Engineering Workflow",
    "Fikir aşamasından doğrulama testlerine kadar uçtan uca termal mühendislik desteği sunuyoruz.": "We provide end-to-end thermal engineering support from conceptual design to validation testing.",
    "Aşama 01": "Stage 01",
    "Aşama 02": "Stage 02",
    "Aşama 03": "Stage 03",
    "Aşama 04": "Stage 04",
    "Termal Yönetim Danışmanlığı": "Thermal Management Consulting",
    "Sistem seviyesinde ısı yükü analizi, uygun soğutma mimarisi seçimi ve malzeme optimizasyonu konularında teknik danışmanlık.": "Technical consulting on system-level heat load analysis, cooling architecture selection, and material optimization.",
    "Isı Yükü Analizi": "Heat Load Analysis",
    "Mimari Seçimi": "Architecture Selection",
    "Tasarım ve Analiz": "Design & Simulation",
    "HAD (CFD) ve sonlu elemanlar tabanlı termal simülasyonlarla ısı alıcı ve batarya modülü geometrilerinin parametrik tasarımı.": "Parametric design of heat sink and battery module geometries via CFD and finite element thermal simulations.",
    "Topoloji Optimizasyonu": "Topology Optimization",
    "Prototipleme": "Prototyping",
    "Faz değiştiren malzeme kompozitleri, grafit matris yapılar ve özel geometrili ısı alıcıların fonksiyonel prototip üretimi.": "Functional prototyping of phase change material composites, graphite matrix structures, and custom heat sinks.",
    "PGM Kompozit": "PCM Composite",
    "Özel Isı Alıcı": "Custom Heat Sink",
    "Ürün Testi": "Product Testing",
    "Farklı ortam koşulları ve dinamik güç profilleri altında sıcaklık dağılımı, termal direnç ve çevrim kararlılığı doğrulama testleri.": "Validation testing of temperature distribution, thermal resistance, and cycle stability under dynamic power profiles.",
    "IR Termal Kamera": "IR Thermal Camera",
    "Çevrim Testi": "Cycle Testing",

    // Teknoloji Sekmeleri (Sekme Butonları)
    "AR-GE Odak Alanları": "R&D Focus Areas",
    "Termal Yönetim Teknolojilerimiz": "Thermal Management Technologies",
    "Li-iyon Batarya": "Li-ion Battery",
    "Elektronik & FDM Isı Alıcı": "Electronics & PCM Heat Sink",
    "Biyomimetik Isı Alıcı": "Biomimetic Heat Sink",
    "Hava Destekli Soğutma": "Air-Assisted Cooling",

    // Sekme 1: Li-iyon Batarya
    "Optimum performans, optimum çalışma sıcaklıkları.": "Optimum performance, optimum operating temperatures.",
    "Lityum-iyon (Li-iyon) bataryalar yüksek enerji yoğunluğu, uzun çevrim ömrü ve hafiflik özellikleriyle elektrikli taşıtlarda, yenilenebilir enerji sistemlerinde, savunma sanayi, uzay-havacılık ve robotik uygulamalarda tercih edilmektedir. Ancak sıcaklık faktörüne bağlı olarak düşük/yüksek sıcaklıklarda performans kaybı, ısıl sürüklenme (runaway) ve uniform olmayan sıcaklık dağılımı gibi problemlerin çözülmesi gerekir.": "Lithium-ion (Li-ion) batteries are widely used in electric vehicles, renewable energy systems, defense, aerospace, and robotics due to their high energy density, long cycle life, and lightweight profile. However, temperature-dependent issues such as performance degradation at low/high temperatures, thermal runaway, and non-uniform temperature distribution must be addressed.",
    "Fennec Teknoloji tarafından geliştirilen": "In the",
    "FDM / Grafit Matris (PGM)": "PCM / Graphite Matrix (PGM)",
    "kompozit yapısında; grafit matris ısının hızlı yayılımını sağlarken, Faz Değiştiren Malzeme (FDM) açığa çıkan ısıyı absorbe eder. Li-iyon hücrelerin PGM yapısı içerisine paketlenmesi 4 temel avantaj sağlar:": "composite structure developed by Fennec Technology, the graphite matrix enables rapid heat spreading while the Phase Change Material (PCM) absorbs generated heat. Packaging Li-ion cells within the PGM architecture provides 4 key benefits:",
    "Performans iyileşmesi": "Performance enhancement",
    "Isıl sürüklenmenin (thermal runaway) önlenmesi": "Prevention of thermal runaway",
    "Çevrim ömrünün arttırılması": "Extended cycle life",
    "Ortam ısısının absorbe edilmesi": "Absorption of ambient heat",
    "3D Modül Mimarisi": "3D Module Architecture",
    "PGM Entegre Batarya Modülü": "PCM-Integrated Battery Module",
    "Silindirik Li-iyon hücrelerin grafit matris ve FDM bloğu içine yerleşimi": "Integration of cylindrical Li-ion cells inside a graphite matrix and PCM block",
    "Kompozit Yapı": "Composite Structure",
    "PGM Hücre Paketleme Mimarisi": "PCM Cell Packaging Architecture",
    "Isıyı emen FDM ve ısıyı hızla yayan gözenekli grafit matris katmanları": "Heat-absorbing PCM and rapid heat-spreading porous graphite matrix layers",
    "Deneysel Doğrulama": "Experimental Validation",
    "Laboratuvar Termal Test Düzeneği": "Laboratory Thermal Test Bench",
    "Kızılötesi termal kamera ve çok kanallı veri toplama sistemiyle sıcaklık analizi": "Temperature analysis via infrared thermal camera and multi-channel data acquisition system",

    // Sekme 2: Elektronik & FDM Isı Alıcı
    "Elektronik": "Electronics",
    "Mikroelektronik endüstrisindeki gelişmeler ise, elektronik cihazların daha minyatürize, fonksiyonel ve yüksek performansa sahip olmasına imkan verirken; yüksek güç yoğunlukları devre elemanlarında yüksek sıcaklık artışına sebep olmaktadır. İlgili sıcaklık düzeylerinin belirli limitlerin altında tutulması ve yapı içerisinde homojen bir sıcaklık dağılımının sağlanması, elektronik ekipmanların performansını ve güvenilirliğini kısıtlayan/belirleyen temel unsurlardır.": "While advances in the microelectronics industry have enabled electronic devices to become more miniaturized, functional, and high-performing, high power densities cause significant temperature increases in circuit components. Keeping temperatures below specified limits and maintaining uniform temperature distribution across the structure are essential factors governing the performance and reliability of electronic equipment.",
    "Yüksek çalışma sıcaklıklarına bağlı olarak ortaya çıkabilecek hata mekanizmaları elektronik sistemin paketleme seviyesine göre farklılıklar göstermektedir. Isıl yoğunluğun yüksek olduğu işlemci (seviye 0) ve işlemci paketi (seviye 1) seviyelerindeki sıcaklığa bağlı hata mekanizmaları; elektriksel iletkenlikte azalma (düşük devre hızları), sıcak elektron (hot electron), elektriksel aşırı gerilim, termal gerilme ve devre elemanları bağlantı noktalarının kötüleşmesi şeklindedir.": "Failure mechanisms caused by high operating temperatures vary depending on the packaging level of the electronic system. At high heat-density processor (level 0) and processor-package (level 1) levels, temperature-induced failures include reduced electrical conductivity (lower circuit speeds), hot-electron effects, electrical overstress, thermal stress, and degradation of interconnect joints.",
    "Fennec Teknoloji:": "Fennec Technology:",
    "Yüksek çalışma sıcaklıkları kaynaklı hataların giderilmesine/minimize edilmesine yönelik olarak farklı soğutma yöntemleri kullanarak optimizasyon çalışmaları gerçekleştirmektedir.": "Conducts optimization studies using diverse cooling methods to eliminate or minimize failures caused by high operating temperatures.",
    "Pasif Termal Depolama": "Passive Thermal Storage",
    "Faz Değiştiren Madde (FDM) – İlaveli Isı Alıcı": "Phase Change Material (PCM) – Integrated Heat Sink",
    "Yüksek ısı depolama, hareketli parça yok, sessiz ve hafif.": "High thermal storage, no moving parts, silent and lightweight.",
    "Saf Faz Değiştiren Malzemelerin (FDM) düşük ısı iletkenliği sorununu yüksek iletkenliğe sahip gözenekli grafit matris yapısıyla (PGM) birleştirerek yüksek gizli ısı depolama ve hızlı ısı transferini sağlıyoruz.": "By combining the latent heat capacity of Phase Change Materials (PCM) with a high-conductivity porous graphite matrix (PGM), we overcome the low thermal conductivity of pure PCMs and deliver rapid heat transfer.",
    "FDM: Katı-sıvı faz geçişi sırasında yüksek gizli ısı emer": "PCM: Absorbs high latent heat during solid-liquid phase transition",
    "Grafit Matris: Emilen ısıyı tüm hacme hızla yayar": "Graphite Matrix: Rapidly spreads absorbed heat across the entire volume",
    "Prototip & Test": "Prototype & Test",
    "FDM – İlaveli Isı Alıcı Düzeneği": "PCM-Integrated Heat Sink Test Bench",
    "Darbeli güç yükleri altında yüksek gizli ısı emilimi ve pasif sıcaklık dengeleme": "High latent heat absorption and passive temperature stabilization under pulsed power loads",
    "Çalışma Prensibi": "Operating Principle",
    "PGM (Faz Değiştiren Malzeme + Grafit Matris)": "PGM (Phase Change Material + Graphite Matrix)",
    "ISI KAYNAĞI": "HEAT SOURCE",
    "Batarya / Çip": "Battery / Chip",
    "FDM": "PCM",
    "Isıyı Emer": "Absorbs Heat",
    "(Gizli Isı Depolama)": "(Latent Heat Storage)",
    "Sabit Sıcaklık Tutumu": "Temperature Hold",
    "GRAFİT": "GRAPHITE",
    "Isıyı Yayar": "Spreads Heat",
    "Yüksek İletkenlik": "High Conductivity",
    "Termal Denge": "Thermal Balance",
    "Sonuç: Noktasal aşırı ısınma engellenir, sistem termal kararlılığa ulaşır.": "Result: Localized overheating is prevented and the system achieves thermal stability.",
    "PGM Isı Transfer Mekanizması": "PGM Heat Transfer Mechanism",
    "FDM ile gizli ısı depolama ve grafit matris ile hızlı termal yayılım döngüsü": "Latent heat storage with PCM and rapid thermal spreading with a graphite matrix",
    "Kullanım Alanları": "Application Areas",
    "Darbeli yüke maruz kalan elektronik bileşenler / pulsed electronics": "Electronic components subjected to pulsed loads / pulsed electronics",
    "Güç elektroniği ve medikal cihazlar": "Power electronics and medical devices",
    "Kısa süreli enerji depolama / short term-one time use": "Short-term energy storage / short term-one time use",
    "*Füze sistemlerine ait elektronik bileşenler": "*Electronic components for missile systems",
    "Uzay/havacılık": "Aerospace / Space",
    "*Uzay araçları sürücü kontrol elektroniği (Apollo 15, 16, 17)": "*Spacecraft driver control electronics (Apollo 15, 16, 17)",
    "Radar sistemleri ve ikincil soğutucu sistem / secondary coolant": "Radar systems and secondary coolant systems",
    "Otomotiv elektroniği": "Automotive electronics",
    "*Elektronik bileşenlerin yüksek motor ısısından korunması (hot-soak)": "*Protecting electronic components from high engine heat (hot-soak)",
    "Sistem kontrol ve dinamiği": "System control & dynamics",
    "*Eyleyici ve kontrolcü güç modülü": "*Actuator and controller power module",

    // Sekme 3: Biyomimetik Isı Alıcı
    "Doğadan ilham alan.": "Inspired by nature.",
    "Isı alıcı / ısı değiştirici tasarımı, doğadaki ısı ve kütle transferi olaylarının mühendislik sistemlerine adapte edilmeye çalışıldığı temel araştırma alanlarımızdan birisidir.": "Heat sink and heat exchanger design adapting natural heat and mass transfer phenomena to engineering systems is one of our core research areas.",
    "Doğal yüzey ve dallanma yapılarından ilham alan geometriler": "Geometries inspired by natural surfaces and branching structures",
    "Düşük basınç kaybı ile yüksek ısı transfer verimliliği": "High heat transfer efficiency with low pressure drop",
    "Ağırlık ve hacim kısıtlı sistemler için yüksek yüzey yoğunluğu": "High surface density for weight- and volume-constrained systems",
    "Biyomimetik Tasarım": "Biomimetic Design",
    "Doğadan İlham Alan Isı Transfer Yüzeyleri": "Nature-Inspired Heat Transfer Surfaces",
    "Doğadaki ısı ve kütle transferi mekanizmalarının mühendislik çözümlerine uyarlanması": "Adapting natural heat and mass transfer mechanisms to engineering solutions",

    // Sekme 4: Hava Destekli Soğutma
    "Aktif / Hibrit Soğutma": "Active / Hybrid Cooling",
    "Düşük maliyet.": "Cost-effective thermal control.",
    "Düşük güç üretimine sahip elektronik bileşenlerin termal kontrolünde tercih edilmektedir. Farklı soğutma stratejilerine yönelik çalışmalarımız devam etmektedir.": "Preferred for the thermal control of electronic components with lower power dissipation. Our research on diverse cooling strategies is ongoing.",
    "Düşük maliyetli ve güvenilir soğutma mimarisi": "Cost-effective and reliable cooling architecture",
    "Kanal geometrisi ve hava akışı optimizasyonu": "Channel geometry and airflow optimization",
    "Düşük enerji tüketimiyle kararlı çalışma sıcaklığı": "Stable operating temperature with low power consumption",
    "Deneysel Altyapı": "Experimental Infrastructure",
    "Hava Destekli Soğutma Test Kanalı": "Air-Assisted Cooling Test Duct",
    "Kontrollü hava akışı altında kanal geometrisi ve ısı transferi optimizasyon testleri": "Channel geometry and heat transfer optimization tests under controlled airflow",

    // Uygulama Alanları
    "Sektörel Çözümler": "Industry Solutions",
    "Yüksek ısı yoğunluğu ve güvenilirlik gerektiren kritik mühendislik sektörlerine özel termal mimariler.": "Custom thermal architectures for critical engineering sectors requiring high heat flux and reliability.",
    "Elektrikli Araçlar": "Electric Vehicles",
    "Batarya paketleri ve güç elektroniği için pasif/hibrit termal dengeleme çözümleri; hızlı şarjda hücreler arası sıcaklık eşitliği ve ısıl kaçak koruması.": "Passive/hybrid thermal balancing solutions for battery packs and power electronics; cell-to-cell temperature uniformity during fast charging and thermal runaway protection.",
    "Batarya Paketleri": "Battery Packs",
    "Hızlı Şarj Termal Kontrol": "Fast-Charge Thermal Control",
    "Uzay - Havacılık": "Aerospace & Space",
    "Hafif, güvenilir ve zorlu irtifa/vakum koşullarına uyumlu termal kontrol birimleri; hareketli parça gerektirmeyen yüksek enerjili pasif soğutma.": "Lightweight, reliable thermal control units adapted to harsh altitude/vacuum conditions; high-capacity passive cooling without moving parts.",
    "Aviyonik Sistemler": "Avionics Systems",
    "Vakum & İrtifa Uyumu": "Vacuum & Altitude Compliance",
    "Savunma": "Defense",
    "Radar, elektro-optik ve görev bilgisayarları için yüksek ısı akısı ve darbeli güç yükü yönetimi.": "High heat flux and pulsed power load management for radar, electro-optical systems, and mission computers.",
    "Darbeli Yük (Pulsed)": "Pulsed Power Load",
    "Robotik": "Robotics",
    "Otonom sistemler ve yüksek torklu eyleyiciler için kompakt, sessiz ve hafif ısı yönetimi.": "Compact, silent, and lightweight thermal management for autonomous systems and high-torque actuators.",
    "Eyleyici Modülleri": "Actuator Modules",
    "Otonom Platformlar": "Autonomous Platforms",
    "Temiz Enerji": "Clean Energy",
    "Enerji depolama sistemleri (ESS) ve güç invertörleri için verimlilik artırıcı termal depolama.": "Efficiency-enhancing thermal storage for energy storage systems (ESS) and power inverters.",
    "ESS Depolama": "ESS Storage",
    "Güç İnvertörleri": "Power Inverters",

    // Projeler & Patentler
    "AR-GE ve Fikri Mülkiyet Portföyü": "R&D and IP Portfolio",
    "Projelerimiz ve Patentlerimiz": "Projects & Patents",
    "Ulusal ve uluslararası destekli AR-GE projelerimiz ile tescilli fikri mülkiyet varlıklarımız.": "Our nationally and internationally supported R&D projects and registered intellectual property assets.",
    "Firma Projeleri (3)": "Corporate Projects (3)",
    "Akademik Projeler (7)": "Academic Projects (7)",
    "Patentler (5)": "Patents (5)",
    "2024–2026 · Tamamlandı": "2024–2026 · Completed",
    "2023–2026 · Tamamlandı": "2023–2026 · Completed",
    "2023–2024 · Tamamlandı": "2023–2024 · Completed",
    "2022–2023 · Tamamlandı": "2022–2023 · Completed",
    "2021–2023 · Tamamlandı": "2021–2023 · Completed",
    "2020 · Tamamlandı": "2020 · Completed",
    "2025 · Tamamlandı": "2025 · Completed",
    "2026– · Devam ediyor": "2026– · Ongoing",
    "Li-iyon Batarya Modülü için Pasif ve Aktif Yöntemlerin Entegrasyonu ile Yeni Bir Hibrit Termal Yönetim Sistemi Tasarımı": "Design of a Novel Hybrid Thermal Management System Integrating Passive and Active Methods for Li-ion Battery Modules",
    "Pasif ve aktif soğutmayı bir araya getiren hibrit bir termal yönetim sistemi geliştirildi. Sistem, Li-iyon batarya modüllerinin güvenli ve verimli çalışması için tasarlandı.": "A hybrid thermal management system combining passive and active cooling was developed for safe and efficient operation of Li-ion battery modules.",
    "Sanayi Ar-Ge Projeleri Destekleme Programı": "Industrial R&D Projects Grant Program",
    "FDM/Grafit Matris Kompozit Batarya Termal Yönetim Sisteminin Optimizasyonu": "Optimization of PCM/Graphite Matrix Composite Battery Thermal Management System",
    "Faz değiştiren madde (FDM) emdirilmiş grafit matris kompozitlerle çalışan batarya termal yönetim sistemi optimize edildi.": "The battery thermal management system operating with phase change material (PCM) impregnated graphite matrix composites was optimized.",
    "KOBİ Ar-Ge Başlangıç Destek Programı": "SME R&D Start-Up Support Program",
    "FDM İlaveli Batarya Termal Kontrol Sistemi Üretimi": "Manufacturing of PCM-Enhanced Battery Thermal Control System",
    "Fennec Teknoloji'nin kuruluş projesi kapsamında, faz değiştiren madde ilaveli batarya termal kontrol sisteminin üretimi hedeflendi ve gerçekleştirildi.": "Under Fennec Technology's founding project, manufacturing of a phase change material enhanced battery thermal control system was targeted and completed.",
    "Bireysel Genç Girişim Programı": "Individual Young Entrepreneurs Program",

    // Akademik Projeler (7)
    "TÜBİTAK 2518 · Özbekistan": "TÜBİTAK 2518 · Uzbekistan",
    "Çevre Dostu ve Adaptif Termal Ayakkabı: Özbek Yünü, FDM ve Aktif Isı Düzenlemeli Gümüş Kaplı Astar Malzemeleri.": "Eco-Friendly and Adaptive Thermal Footwear: Uzbek Wool, PCM, and Active Heat-Regulating Silver-Coated Lining Materials.",
    "Uluslararası İkili İşbirliği Programı": "International Bilateral Cooperation Program",
    "İklim Dostu Sanayi: Karbon Azaltımı ve Yeşil Dönüşüm Planı": "Climate-Friendly Industry: Carbon Reduction and Green Transition Plan",
    "Sanayi süreçlerinde enerji verimliliği, karbon ayak izinin azaltılması ve yeşil dönüşüm yol haritası çalışması.": "Energy efficiency in industrial processes, carbon footprint reduction, and green transition roadmap study.",
    "Yeşil İnovasyon Teknoloji Mentörlük Programı": "Green Innovation Technology Mentorship Program",
    "Samsun Üniversitesi BAP": "Samsun University SRP",
    "Lityum İyon Hücreler için Faz Değişimi Esaslı Pasif Soğutma Stratejilerinde Termal Enerji Geri Kazanımına Yönelik Yeni Soğuk Plaka Tasarımı": "Novel Cold Plate Design for Thermal Energy Recovery in Phase-Change-Based Passive Cooling Strategies for Li-ion Cells",
    "Bilimsel Araştırma Projesi (BAP)": "Scientific Research Project (SRP)",
    "Karadeniz Teknik Üni. BAP": "Karadeniz Technical Univ. SRP",
    "Yüksek Gözenekli ve Değişken Gözenek Boyutuna Sahip Al6063 Köpük/FDM Kompozit Yapısının Isıl Performansının İncelenmesi": "Investigation of Thermal Performance of High-Porosity Graded-Pore Al6063 Foam / PCM Composite Structure",
    "Li-iyon Batarya Paketlerinin Termal Yönetimi için Yeni Bir Soğuk Plaka Tasarımı": "Design of a Novel Cold Plate for Thermal Management of Li-ion Battery Packs",
    "Bilimsel ve Teknolojik Araştırma Projeleri": "Scientific and Technological Research Projects",
    "Lityum İyon Batarya Paketleri için FDM Katkılı Genişletilmiş Grafit Esaslı Termal Kontrol Sistemlerinde Elektrolitik Ni-P-Cu Kaplamaların Etkisi": "Effect of Electrolytic Ni-P-Cu Coatings in PCM-Enhanced Expanded Graphite Thermal Control Systems for Li-ion Battery Packs",
    "Lityum İyon Batarya Paketleri için FDM Katkılı Genişletilmiş Grafit Esaslı Termal Kontrol Sistemlerinde Elektrolitik Ni–P–Cu Kaplamaların Etkisi": "Effect of Electrolytic Ni–P–Cu Coatings in PCM-Enhanced Expanded Graphite Thermal Control Systems for Li-ion Battery Packs",
    "Yurt İçi Doktora Sonrası Araştırma": "National Postdoctoral Research",
    "Biyomimetik Yaklaşımla Mikro Kanatçıklı Yeni Bir İğne Kanatçıklı Isı Alıcının Tasarımı, Optimizasyonu ve İmalatı": "Design, Optimization, and Manufacturing of a Novel Biomimetic Micro-Finned Pin-Fin Heat Sink",
    "Yurt Dışı Doktora Sonrası Araştırma": "International Postdoctoral Research",

    // Patentler (5)
    "Fennec Teknoloji'nin Lisans Sahibi Olduğu Patent": "Patent Licensed by Fennec Technology",
    "Laboratuvar hayvanları için ped": "Thermal pad for laboratory animals",
    "Türkiye · Lisanslı Patent": "Türkiye · Licensed Patent",
    "Ekibimizin Buluşçusu Olduğu Patent ve Faydalı Modeller": "Patents and Utility Models Invented by Our Team",
    "Faz değiştiren madde ve grafit matris kullanımı ile geliştirilen kompozit batarya termal yönetim sistemi: soğutma ve ön ısıtma için yeni bir tasarım": "Composite battery thermal management system developed using phase change material and graphite matrix: a novel design for cooling and preheating",
    "Türkiye · Patent": "Türkiye · Patent",
    "Sıvı soğutmalı ve soğutucu plakalı batarya termal yönetim sistemi": "Battery thermal management system with liquid cooling and cold plate",
    "Uluslararası (PCT) · Patent Başvurusu": "International (PCT) · Patent Application",
    "Elektronik cihazlar ve akıllı telefonların termal kontrolünü sağlayan faz değiştiren madde ilaveli yeni bir kılıf yapısı": "A novel phase change material enhanced casing structure for thermal control of electronic devices and smartphones",
    "Faz değiştiren madde ilaveli dönel yapıda bir ısı depolama sistemi": "A rotary thermal energy storage system with phase change material",
    "Türkiye · Faydalı Model": "Türkiye · Utility Model",

    // Zaman Çizelgesi
    "Kilometre Taşları": "Milestones",
    "Yolculuğumuz": "Our Journey",
    "2018'de başlayan AR-GE yolculuğumuzun ulusal ve uluslararası dönüm noktaları.": "National and international milestones of our R&D journey that began in 2018.",
    "İTÜ ARI Teknokent": "İTÜ ARI Technokent",
    "Kuruluş ve TÜBİTAK 1512 (BiGG) Projesi": "Founding & TÜBİTAK 1512 (BiGG) Project",
    "İTÜ ARI Teknokent'te kuruluşun ardından TÜBİTAK 1512 desteğiyle": "Following establishment at İTÜ ARI Technokent, the",
    "\"FDM İlaveli Batarya Termal Kontrol Sistemi Üretimi\"": "\"Manufacturing of PCM-Enhanced Battery Thermal Control System\"",
    "projesi tamamlandı.": "project was completed with TÜBİTAK 1512 support.",
    "Teknogirişim": "Techno-Entrepreneurship",
    "İlk Prototip": "First Prototype",
    "Türkiye & Birleşik Krallık": "Türkiye & United Kingdom",
    "TÜBİTAK 1507 & University of Nottingham İşbirliği": "TÜBİTAK 1507 & University of Nottingham Collaboration",
    "TÜBİTAK 1507 kapsamında FDM/Grafit Matris kompozit batarya termal yönetim sistemi optimize edildi; TÜBİTAK 2219 ile University of Nottingham'da biyomimetik ısı alıcı araştırmaları yürütüldü.": "Under TÜBİTAK 1507, the PCM/Graphite Matrix composite battery thermal management system was optimized; biomimetic heat sink research was conducted at the University of Nottingham via TÜBİTAK 2219.",
    "PGM Optimizasyonu": "PCM Optimization",
    "Biyomimetik AR-GE": "Biomimetic R&D",
    "Çoklu AR-GE Programı": "Multi-Program R&D",
    "TÜBİTAK 1501 Hibrit Soğutma & Çoklu Akademik Projeler": "TÜBİTAK 1501 Hybrid Cooling & Academic Projects",
    "TÜBİTAK 1501 ile Li-iyon batarya modülleri için pasif-aktif hibrit termal yönetim sistemi geliştirildi; TÜBİTAK 1001, Samsun Üniversitesi ve KTÜ BAP projeleri tamamlandı.": "A passive-active hybrid thermal management system for Li-ion battery modules was developed via TÜBİTAK 1501; TÜBİTAK 1001, Samsun University, and KTU SRP projects were completed.",
    "Hibrit Soğutma": "Hybrid Cooling",
    "2026–Günümüz": "2026–Present",
    "Uluslararası İşbirlikleri ve Samsun Teknopark": "International Collaborations & Samsun Technopark",
    "Samsun Teknopark bünyesinde TÜBİTAK 2518 Özbekistan ikili işbirliği projesi (": "At Samsun Technopark, the TÜBİTAK 2518 Uzbekistan bilateral project (",
    ") ve savunma/enerji sektörlerine yönelik AR-GE faaliyetleri sürüyor.": ") and R&D activities for defense and energy sectors are ongoing.",
    "Ticarileşme & İhracat Vizyonu": "Commercialization & Export Vision",

    // Ekosistem, Bülten, İletişim, Footer, Modal ve Çerez Bildirimi
    "Ekosistem": "Ecosystem",
    "İşbirliklerimiz ve Destekçilerimiz": "Collaborations & Supporters",
    "AR-GE Gelişmelerinden Haberdar Olun": "Stay Updated on R&D Developments",
    "Yeni termal yönetim çözümlerimiz, yayınlarımız ve proje duyurularımız için bültenimize kaydolun.": "Subscribe to our newsletter for new thermal management solutions, publications, and project announcements.",
    "E-posta adresiniz": "Your email address",
    "Abone Ol": "Subscribe",
    "Bize Ulaşın": "Get in Touch",
    "Proje işbirlikleri, teknik danışmanlık ve ürün talepleriniz için bizimle iletişime geçebilirsiniz.": "Contact us for project collaborations, technical consulting, and product inquiries.",
    "Adres": "Address",
    "Samsun Teknopark Aksu Mah. OMÜ No: 165/17-8 Atakum/Samsun": "Samsun Technopark, Aksu Mah. OMÜ No: 165/17-8 Atakum / Samsun, Türkiye",
    "E-posta": "Email",
    "Ad Soyad *": "Full Name *",
    "Kurumsal E-posta *": "Corporate Email *",
    "Konu *": "Subject *",
    "Seçiniz...": "Select...",
    "Termal Yönetim Danışmanlığı": "Thermal Management Consulting",
    "Ürün / Prototip Talebi": "Product / Prototype Request",
    "AR-GE ve Proje İşbirliği": "R&D & Project Collaboration",
    "Yatırımcı İlişkileri": "Investor Relations",
    "Diğer": "Other",
    "Mesajınız *": "Your Message *",
    "KVKK Aydınlatma Metni'ni okudum ve kişisel verilerimin işlenmesini onaylıyorum. *": "I have read the Privacy / KVKK Notice and consent to the processing of my personal data. *",
    "Mesajı Gönder": "Send Message",
    "Savunma, havacılık, uzay, medikal ve enerji sistemleri için yenilikçi termal yönetim çözümleri.": "Innovative thermal management solutions for defense, aerospace, space, medical, and energy systems.",
    "Hızlı Erişim": "Quick Links",
    "Kurumsal": "Corporate",
    "Ekibimiz": "Our Team",
    "İletişim & Konum": "Contact & Location",
    "KVKK Aydınlatma Metni": "Privacy & KVKK Notice",
    "Çerez Tercihleri": "Cookie Settings",
    "Fennec Teknoloji. Tüm hakları saklıdır.": "Fennec Technology. All rights reserved.",
    "Faz Değiştiren Malzeme & Termal Yönetim AR-GE": "Phase Change Material & Thermal Management R&D",

    // KVKK Modal & Çerez Bildirimi
    "Veri Sorumlusu:": "Data Controller:",
    "Fennec Teknoloji (Samsun Teknopark, Samsun / Türkiye)": "Fennec Technology (Samsun Technopark, Samsun / Türkiye)",
    "6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca; iletişim formu ve bülten aboneliği aracılığıyla paylaştığınız ad-soyad, kurumsal e-posta adresi ve mesaj içeriği bilgileriniz yalnızca talebinizin değerlendirilmesi, size geri dönüş sağlanması ve bilgi güvenliği süreçlerinin yürütülmesi amacıyla işlenmektedir.": "In accordance with Law No. 6698 on the Protection of Personal Data (“KVKK”), your full name, corporate email address, and message content submitted through the contact form or newsletter subscription are processed solely to evaluate your inquiry, respond to you, and maintain information security.",
    "[BURAYA İÇERİK: Şirket unvanı, MERSİS/Vergi No ve detaylı KVKK başvuru prosedürü metni eklenecektir.]": "[CONTENT PLACEHOLDER: Company legal title, MERSIS/Tax ID, and detailed data subject request procedure will be added here.]",
    "Web sitemizde kullanıcı deneyimini iyileştirmek, tema ve dil tercihlerinizi hatırlamak amacıyla zorunlu ve işlevsel çerezler kullanılmaktadır.": "Essential and functional cookies are used on our website to improve user experience and remember your theme and language preferences.",
    "Kabul Et": "Accept",
    "Sadece Zorunlu": "Essential Only",

    // Ekip Sayfası (ekip.html)
    "Ana Sayfaya Dön": "Back to Home",
    "Fennec Teknoloji Kadrosu": "Fennec Technology Roster",
    "Bilimsel Birikimi Endüstriyel Çözümlere Dönüştüren Ekip": "Transforming Scientific Expertise into Industrial Solutions",
    "Isıl tasarım, termodinamik, malzeme geliştirme ve yazılım alanlarında uzmanlaşmış kurucu, AR-GE ve akademik danışman kadromuz.": "Our founder, R&D engineers, and academic advisors specializing in thermal design, thermodynamics, materials development, and software.",
    "Yönetim": "Leadership",
    "Kurucu - Genel Müdür": "Founder - General Manager",
    "Kurucu · Genel Müdür": "Founder · General Manager",
    "Isıl Tasarım / Analiz ve Malzeme Geliştirme": "Thermal Design / Analysis & Materials Development",
    "Araştırma ve Geliştirme": "Research & Development",
    "AR-GE Ekibimiz": "Our R&D Team",
    "Danışmanlarımız": "Our Advisors",
    "AR-GE projelerimize bilimsel ve teknik rehberlik sağlayan akademik danışma kurulumuz.": "Our academic advisory board providing scientific and technical guidance to our R&D projects.",
    "AR-GE Ekibimizle İletişime Geçin": "Get in Touch with Our R&D Team",
    "Termal yönetim projeleri, akademik işbirlikleri ve teknik danışmanlık talepleriniz için bize ulaşabilirsiniz.": "Reach out to us for thermal management projects, academic collaborations, and technical consulting inquiries.",
    "Isıl Tasarım / Analiz": "Thermal Design / Analysis",
    "Paketleme ve Yazılım": "Packaging & Software",
    "Malzeme Geliştirme": "Materials Development",
    "Malzeme Geliştirme / Üretimi": "Materials Development / Manufacturing",
    "Danışman": "Advisor",
    "Fennec Teknoloji": "Fennec Technology",
    "AR-GE": "R&D",
    "Isıl Tasarım & Analiz": "Thermal Design & Analysis",
    "PGM & Batarya Termal Yönetimi": "PCM & Battery Thermal Management",
    "Isıl Tasarım": "Thermal Design",
    "Termodinamik": "Thermodynamics",
    "Isıl Analiz": "Thermal Analysis",
    "Paketleme": "Packaging",
    "Yazılım": "Software",
    "Elektronik": "Electronics",
    "Metalurji": "Metallurgy",
    "Akışkanlar Mekaniği": "Fluid Mechanics",
    "Malzeme Üretimi": "Materials Manufacturing",
    "Metalurji & Malzeme": "Metallurgy & Materials",
    "Sistem Paketleme, Gömülü Kontrol ve Yazılım Geliştirme": "System Packaging, Embedded Control, and Software Development",
    "Kompozit Yapılar, FDM ve Malzeme Karakterizasyonu": "Composite Structures, PCM, and Material Characterization"
  };

  const placeholderMap = {
    "kurumsal@firma.com": "corporate@company.com",
    "E-posta adresiniz": "Your email address",
    "Adınız ve soyadınız": "Your full name",
    "ornek@firma.com": "name@company.com"
  };

  const langToggleBtn = document.getElementById('lang-toggle');
  let currentLang = localStorage.getItem('fennec_lang') || 'tr';
  const originalTexts = new WeakMap();
  const originalPlaceholders = new WeakMap();

  const updateValidationMessages = (lang) => {
    document.querySelectorAll('input, textarea, select').forEach((field) => {
      field.oninvalid = () => {
        if (lang === 'en') {
          if (field.validity.valueMissing) {
            field.setCustomValidity(
              field.type === 'checkbox'
                ? 'Please check this box to continue.'
                : 'Please fill out this field.'
            );
          } else if (field.validity.typeMismatch && field.type === 'email') {
            field.setCustomValidity('Please enter a valid email address.');
          } else {
            field.setCustomValidity('Please check this field.');
          }
        } else {
          field.setCustomValidity('');
        }
      };

      field.oninput = () => field.setCustomValidity('');
      field.onchange = () => field.setCustomValidity('');
    });
  };

  const flexibleEnReplacements = [
    [/\bAşama\s*0?1\b/gi, 'Stage 01'],
    [/\bAşama\s*0?2\b/gi, 'Stage 02'],
    [/\bAşama\s*0?3\b/gi, 'Stage 03'],
    [/\bAşama\s*0?4\b/gi, 'Stage 04'],
    [/·\s*Tamamlandı/g, '· Completed'],
    [/·\s*Devam ediyor/gi, '· Ongoing'],
    [/Samsun Üniversitesi/g, 'Samsun University'],
    [/Karadeniz Teknik Üni\./g, 'Karadeniz Technical Univ.'],
    [/Karadeniz Teknik Üniversitesi/g, 'Karadeniz Technical University'],
    [/Tarsus Üniversitesi/g, 'Tarsus University'],
    [/Recep Tayyip Erdoğan Üniversitesi/g, 'Recep Tayyip Erdoğan University'],
    [/Makine Mühendisliği Bölümü/g, 'Department of Mechanical Engineering'],
    [/Maden Mühendisliği Bölümü/g, 'Department of Mining Engineering'],
    [/Metalurji ve Malzeme Mühendisliği Bölümü/g, 'Department of Metallurgical and Materials Engineering'],
    [/Termodinamik Anabilim Dalı/g, 'Division of Thermodynamics'],
    [/Enerji Anabilim Dalı/g, 'Division of Energy'],
    [/Hidromekanik ve Hidrolik Makineler Anabilim Dalı/g, 'Division of Hydromechanics and Hydraulic Machinery'],
    [/Cevher Hazırlama Anabilim Dalı/g, 'Division of Mineral Processing'],
    [/Malzeme Anabilim Dalı/g, 'Division of Materials'],
    [/Dr\. Öğr\. Üyesi/g, 'Asst. Prof. Dr.'],
    [/Arş\. Gör\./g, 'Res. Asst.'],
    [/Doç\. Dr\./g, 'Assoc. Prof. Dr.'],
    [/Elektrik-Elektronik Mühendisi/g, 'Electrical & Electronics Engineer'],
    [/Metalurji ve Malzeme Mühendisi/g, 'Metallurgical & Materials Engineer']
  ];

  const translateDomTree = (lang) => {
    const isTeamPage = window.location.pathname.includes('ekip.html');
    document.title = lang === 'en'
      ? (isTeamPage
          ? 'Our Team & Advisors | Fennec Technology'
          : 'Fennec Technology | Thermal Management Solutions & R&D')
      : (isTeamPage
          ? 'Ekibimiz ve Danışmanlarımız | Fennec Teknoloji'
          : 'Fennec Teknoloji | Termal Yönetim Çözümleri ve AR-GE');

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || parent.id === 'lang-toggle' || parent.closest('script') || parent.closest('style')) {
        continue;
      }

      const svgParent = parent.closest('svg');
      if (svgParent && !svgParent.classList.contains('pgm-svg') && !svgParent.classList.contains('fsc-flow-svg')) {
        continue;
      }

      if (!originalTexts.has(node)) {
        originalTexts.set(node, node.nodeValue);
      }

      const orig = originalTexts.get(node);
      const trimmed = orig.replace(/\s+/g, ' ').trim();
      if (!trimmed) continue;

      if (lang === 'tr') {
        node.nodeValue = orig;
      } else if (fullPhraseMap[trimmed]) {
        const leading = (orig.match(/^\s*/) || [''])[0];
        const trailing = (orig.match(/\s*$/) || [''])[0];
        node.nodeValue = leading + fullPhraseMap[trimmed] + trailing;
      } else {
        let updated = orig;
        flexibleEnReplacements.forEach(([regex, rep]) => {
          updated = updated.replace(regex, rep);
        });
        if (updated !== orig) {
          node.nodeValue = updated;
        }
      }
    }

    document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach((el) => {
      if (!originalPlaceholders.has(el)) {
        originalPlaceholders.set(el, el.getAttribute('placeholder'));
      }
      const origPh = originalPlaceholders.get(el);
      el.setAttribute('placeholder', lang === 'en' && placeholderMap[origPh] ? placeholderMap[origPh] : origPh);
    });
  };

  const translateShowcaseCard = (lang) => {
    const card = document.getElementById('hero-tilt-card');
    if (!card) return;

    const cardMap = {
      "FENNEC BİYO-TERMAL MİMARİ": "FENNEC BIO-THERMAL ARCHITECTURE",
      "ISI KAYNAĞI": "HEAT SOURCE",
      "Batarya / Çip": "Battery / Chip",
      "FDM": "PCM",
      "Isıyı Emer": "Absorbs Heat",
      "GRAFİT": "GRAPHITE",
      "Isıyı Yayar": "Spreads Heat",
      "Fennec Termal Denge Prensibi": "Fennec Thermal Balance Principle",
      "Çöl tilkisinin ısıyı hızla dağıtan yapısından ilham alan pasif/hibrit soğutma": "Passive and hybrid cooling inspired by the desert fox heat-dissipation anatomy",
      "Soğutma & Koruma": "Cooling & Protection",
      "Kritik limit altı kararlı sıcaklık": "Stable temperature below critical limits",
      "Isı Emilimi & Yayılım": "Heat Absorption & Spreading",
      "FDM + Grafit Matris kompozit": "PCM + Graphite Matrix composite"
    };

    const reverseCardMap = Object.fromEntries(
      Object.entries(cardMap).map(([tr, en]) => [en, tr])
    );

    const walker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const text = node.nodeValue.replace(/\s+/g, ' ').trim();
      if (!text) continue;

      if (lang === 'en' && cardMap[text]) {
        const leading = (node.nodeValue.match(/^\s*/) || [''])[0];
        const trailing = (node.nodeValue.match(/\s*$/) || [''])[0];
        node.nodeValue = leading + cardMap[text] + trailing;
      } else if (lang === 'tr' && reverseCardMap[text]) {
        const leading = (node.nodeValue.match(/^\s*/) || [''])[0];
        const trailing = (node.nodeValue.match(/\s*$/) || [''])[0];
        node.nodeValue = leading + reverseCardMap[text] + trailing;
      }
    }
  };

const flagIcons = {
    en: `
      <svg viewBox="0 0 60 36" preserveAspectRatio="none" aria-hidden="true">
        <rect width="60" height="36" fill="#012169"/>
        <path d="M0,0 L60,36 M60,0 L0,36" stroke="#ffffff" stroke-width="7.2"/>
        <path d="M0,0 L60,36 M60,0 L0,36" stroke="#C8102E" stroke-width="3.6"/>
        <path d="M30,0 V36 M0,18 H60" stroke="#ffffff" stroke-width="11"/>
        <path d="M30,0 V36 M0,18 H60" stroke="#C8102E" stroke-width="6.6"/>
      </svg>
    `,
    tr: `
      <svg viewBox="0 0 60 40" preserveAspectRatio="none" aria-hidden="true">
        <rect width="60" height="40" fill="#E30A17"/>
        <circle cx="22.5" cy="20" r="10" fill="#ffffff"/>
        <circle cx="25" cy="20" r="8" fill="#E30A17"/>
        <polygon points="34.5,15.2 35.6,18.5 39.1,18.5 36.3,20.5 37.3,23.8 34.5,21.8 31.7,23.8 32.7,20.5 29.9,18.5 33.4,18.5" fill="#ffffff" transform="rotate(-18 34.5 20)"/>
      </svg>
    `
  };

  const applyLanguage = (lang) => {
    currentLang = lang;
    localStorage.setItem('fennec_lang', lang);
    htmlEl.setAttribute('lang', lang);

   if (langToggleBtn) {
      const nextCode = lang === 'tr' ? 'EN' : 'TR';
      const nextFlag = lang === 'tr' ? flagIcons.en : flagIcons.tr;
      langToggleBtn.innerHTML = `
        <span class="lang-flag-bg" aria-hidden="true">${nextFlag}</span>
        <span class="lang-code-text">${nextCode}</span>
      `;
      langToggleBtn.setAttribute(
        'aria-label',
        lang === 'tr' ? 'Switch to English' : 'Türkçeye Geç'
      );
      langToggleBtn.setAttribute(
        'title',
        lang === 'tr' ? 'English' : 'Türkçe'
      );
    }

    translateDomTree(lang);
    translateShowcaseCard(lang);
    updateValidationMessages(lang);

    const mapIframe = document.getElementById('samsun-map');
    if (mapIframe) {
      mapIframe.src = `https://maps.google.com/maps?q=Samsun%20Teknopark,%20Atakum,%20Samsun&t=&z=15&ie=UTF8&iwloc=&output=embed&hl=${lang}`;
    }
  };

  const domObserver = new MutationObserver(() => {
    if (currentLang === 'en') {
      translateDomTree('en');
      translateShowcaseCard('en');
    }
  });
  domObserver.observe(document.body, { childList: true, subtree: true });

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

      if (currentLang === 'en') {
        translateDomTree('en');
        setTimeout(() => translateDomTree('en'), 80);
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

      if (currentLang === 'en') {
        translateDomTree('en');
        setTimeout(() => translateDomTree('en'), 80);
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
     9. BÖLÜM GEÇİŞLERİ (ARA EKRAN OLMADAN DOĞRUDAN KAYDIRMA)
     ======================================================================== */
  const oldLoader = document.getElementById('section-loader');
  if (oldLoader) oldLoader.remove();

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const targetEl = document.querySelector(href);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth' });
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
      const kvkk1 = document.getElementById('kvkk-consent');
      const kvkk2 = document.getElementById('kvkk');
      const kvkk = (kvkk1 && kvkk1.checked) || (kvkk2 && kvkk2.checked);
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !emailRegex.test(email) || !subject || !message || !kvkk) {
        contactFeedback.className = 'form-feedback error';
        contactFeedback.textContent = currentLang === 'en'
          ? 'Please complete all required fields and check the privacy consent box.'
          : 'Lütfen tüm zorunlu alanları doldurun ve KVKK onay kutusunu işaretleyin.';
        return;
      }

      contactFeedback.className = 'form-feedback success';
      contactFeedback.textContent = currentLang === 'en'
        ? 'Your message has been received. Our team will get back to you as soon as possible.'
        : 'Mesajınız başarıyla alındı. Ekibimiz en kısa sürede dönüş sağlayacaktır.';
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
        newsletterFeedback.textContent = currentLang === 'en'
          ? 'Please enter a valid email address.'
          : 'Lütfen geçerli bir e-posta adresi girin.';
        return;
      }

      newsletterFeedback.className = 'form-feedback success';
      newsletterFeedback.textContent = currentLang === 'en'
        ? 'You have successfully subscribed to the newsletter.'
        : 'Bülten aboneliğiniz tamamlandı.';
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