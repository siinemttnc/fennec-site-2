
// Sayfa tamamen yüklendiğinde çalışır
document.addEventListener("DOMContentLoaded", function () {

  // MENÜ LİNKLERİ
  const menuLinkleri = document.querySelectorAll(".navbar-nav .nav-link");
  const menuAlani = document.querySelector("#menuIcerigi");

  // Mobil menüden bir bölüme tıklanınca menüyü kapat
  menuLinkleri.forEach(function (link) {
    link.addEventListener("click", function () {
      if (menuAlani.classList.contains("show")) {
        const menu = bootstrap.Collapse.getOrCreateInstance(menuAlani);
        menu.hide();
      }
    });
  });

  // KAYDIRMADA AKTİF MENÜ
  const bolumler = document.querySelectorAll("main section[id]");

  function aktifBolumuBul() {
    let mevcutBolum = "";

    bolumler.forEach(function (bolum) {
      const bolumUst = bolum.offsetTop - 150;

      if (window.scrollY >= bolumUst) {
        mevcutBolum = bolum.getAttribute("id");
      }
    });

    menuLinkleri.forEach(function (link) {
      link.classList.remove("aktif");

      if (link.getAttribute("href") === "#" + mevcutBolum) {
        link.classList.add("aktif");
      }
    });
  }

  window.addEventListener("scroll", aktifBolumuBul);
  aktifBolumuBul();

  // BÖLÜMLERİN EKRANA GELİNCE GÖRÜNMESİ
  const animasyonAlanlari = document.querySelectorAll(
    ".sayfa-bolumu .bolum-basligi, .hizmet-kart, .bilgi-kart, .teknoloji-kart, .teknoloji-mini-kart, .proje-kart, .isbirligi-kart, .ekip-bilgi"
  );

  animasyonAlanlari.forEach(function (alan) {
    alan.classList.add("animasyonlu");
  });

  const gozlemci = new IntersectionObserver(function (kayitlar) {
    kayitlar.forEach(function (kayit) {
      if (kayit.isIntersecting) {
        kayit.target.classList.add("gorunur");
        gozlemci.unobserve(kayit.target);
      }
    });
  }, {
    threshold: 0.12
  });

  animasyonAlanlari.forEach(function (alan) {
    gozlemci.observe(alan);
  });

});
