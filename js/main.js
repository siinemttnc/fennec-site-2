/* ==========================================================================
   Akademik Web Sitesi — main.js
   Saf JavaScript (vanilla JS). Her özellik için ayrı fonksiyon,
   IntersectionObserver ile görünürlük ve sayaç animasyonları.
   ========================================================================== */
(function () {
  "use strict";

  var hareketiAzalt = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------
     Sayfa kaydırıldığında üst menüye gölge ve opaklık ekleme
     --------------------------------------------------------------- */
  function sabitMenuBaslat() {
    var menu = document.querySelector("[data-nav]");
    if (!menu) return;
    var kaydirmaKontrol = function () {
      menu.classList.toggle("kaydirildi", window.scrollY > 8);
    };
    kaydirmaKontrol();
    window.addEventListener("scroll", kaydirmaKontrol, { passive: true });
  }

  /* ---------------------------------------------------------------
     Mobil menü çekmecesi açma/kapama
     --------------------------------------------------------------- */
  function mobilMenuBaslat() {
    var buton = document.querySelector("[data-nav-toggle]");
    var cekmece = document.querySelector("[data-drawer]");
    if (!buton || !cekmece) return;

    var durumuAyarla = function (acikMi) {
      buton.setAttribute("aria-expanded", String(acikMi));
      cekmece.classList.toggle("acik", acikMi);
      cekmece.setAttribute("aria-hidden", String(!acikMi));
      document.body.style.overflow = acikMi ? "hidden" : "";
    };
    durumuAyarla(false);

    buton.addEventListener("click", function () {
      durumuAyarla(buton.getAttribute("aria-expanded") !== "true");
    });

    cekmece.addEventListener("click", function (e) {
      if (e.target.closest("a")) durumuAyarla(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && cekmece.classList.contains("acik")) {
        durumuAyarla(false);
        buton.focus();
      }
    });
  }

  /* ---------------------------------------------------------------
     Sayfa içi bağlantılarda yumuşak kaydırma
     --------------------------------------------------------------- */
  function yumusakKaydirmaBaslat() {
    var menuYuksekligi = 76;
    document.addEventListener("click", function (e) {
      var baglanti = e.target.closest('a[href^="#"]');
      if (!baglanti) return;
      var hedefId = baglanti.getAttribute("href");
      if (hedefId === "#" || hedefId.length < 2) return;
      var hedef = document.querySelector(hedefId);
      if (!hedef) return;
      e.preventDefault();
      var konum = hedef.getBoundingClientRect().top + window.scrollY - menuYuksekligi + 2;
      window.scrollTo({ top: konum, behavior: hareketiAzalt ? "auto" : "smooth" });
      hedef.setAttribute("tabindex", "-1");
      hedef.focus({ preventScroll: true });
    });
  }

  /* ---------------------------------------------------------------
     Görünür oldukça elemanları ortaya çıkarma
     --------------------------------------------------------------- */
  function gorunurlukAnimasyonuBaslat() {
    var ogeler = document.querySelectorAll(".gorunur-animasyon");
    if (!ogeler.length) return;
    if (hareketiAzalt || !("IntersectionObserver" in window)) {
      ogeler.forEach(function (el) { el.classList.add("gorunur"); });
      return;
    }
    var gozlemci = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (girdi) {
        if (girdi.isIntersecting) {
          girdi.target.classList.add("gorunur");
          gozlemci.unobserve(girdi.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    ogeler.forEach(function (el) { gozlemci.observe(el); });
  }

  /* ---------------------------------------------------------------
     Metrik sayaçlarını artan sayılarla gösterme
     --------------------------------------------------------------- */
  function sayaclariBaslat() {
    var sayaclar = document.querySelectorAll("[data-count]");
    if (!sayaclar.length) return;

    var bicimlendir = function (deger, ondalik) {
      return deger.toLocaleString("tr-TR", {
        minimumFractionDigits: ondalik,
        maximumFractionDigits: ondalik
      });
    };

    var calistir = function (el) {
      var hedef = parseFloat(el.getAttribute("data-count"));
      var ondalik = (el.getAttribute("data-count").split(".")[1] || "").length;
      var onek = el.getAttribute("data-prefix") || "";
      var sonek = el.getAttribute("data-suffix") || "";
      if (hareketiAzalt) {
        el.textContent = onek + bicimlendir(hedef, ondalik) + sonek;
        return;
      }
      var sure = 1600;
      var baslangic = null;
      var adim = function (zaman) {
        if (baslangic === null) baslangic = zaman;
        var ilerleme = Math.min((zaman - baslangic) / sure, 1);
        var yumusatilan = 1 - Math.pow(1 - ilerleme, 3);
        el.textContent = onek + bicimlendir(hedef * yumusatilan, ondalik) + sonek;
        if (ilerleme < 1) requestAnimationFrame(adim);
        else el.textContent = onek + bicimlendir(hedef, ondalik) + sonek;
      };
      requestAnimationFrame(adim);
    };

    if (!("IntersectionObserver" in window)) {
      sayaclar.forEach(calistir);
      return;
    }
    var gozlemci = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (girdi) {
        if (girdi.isIntersecting) {
          calistir(girdi.target);
          gozlemci.unobserve(girdi.target);
        }
      });
    }, { threshold: 0.5 });
    sayaclar.forEach(function (el) { gozlemci.observe(el); });
  }

  /* ---------------------------------------------------------------
     Yorum / referans kaydırıcısı
     --------------------------------------------------------------- */
  function yorumKaydiriciBaslat() {
    var kapsayici = document.querySelector("[data-quotes]");
    if (!kapsayici) return;
    var slaytlar = Array.prototype.slice.call(kapsayici.querySelectorAll(".yorum-oge"));
    var noktalar = Array.prototype.slice.call(kapsayici.querySelectorAll(".yorum-kaydirici__nokta"));
    if (slaytlar.length < 2) return;
    var aktifIndeks = 0;
    var zamanlayici = null;

    var goster = function (i) {
      aktifIndeks = (i + slaytlar.length) % slaytlar.length;
      slaytlar.forEach(function (slayt, n) {
        slayt.classList.toggle("aktif", n === aktifIndeks);
        slayt.setAttribute("aria-hidden", String(n !== aktifIndeks));
      });
      noktalar.forEach(function (nokta, n) {
        nokta.classList.toggle("aktif", n === aktifIndeks);
        nokta.setAttribute("aria-selected", String(n === aktifIndeks));
      });
    };

    var baslat = function () {
      if (hareketiAzalt) return;
      durdur();
      zamanlayici = window.setInterval(function () { goster(aktifIndeks + 1); }, 6000);
    };
    var durdur = function () { if (zamanlayici) window.clearInterval(zamanlayici); };

    noktalar.forEach(function (nokta, n) {
      nokta.addEventListener("click", function () { goster(n); baslat(); });
    });

    kapsayici.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { goster(aktifIndeks + 1); baslat(); }
      if (e.key === "ArrowLeft") { goster(aktifIndeks - 1); baslat(); }
    });
    kapsayici.addEventListener("mouseenter", durdur);
    kapsayici.addEventListener("mouseleave", baslat);
    kapsayici.addEventListener("focusin", durdur);
    kapsayici.addEventListener("focusout", baslat);

    goster(0);
    baslat();
  }

  /* ---------------------------------------------------------------
     İletişim formu doğrulama ve onay mesajı
     --------------------------------------------------------------- */
  function iletisimFormuBaslat() {
    var form = document.querySelector("[data-contact-form]");
    if (!form) return;
    var onayKutusu = form.querySelector("[data-form-ok]");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (onayKutusu) {
        onayKutusu.classList.add("gorunur");
        onayKutusu.setAttribute("role", "status");
      }
      form.reset();
      window.setTimeout(function () {
        if (onayKutusu) onayKutusu.classList.remove("gorunur");
      }, 6000);
    });
  }

  /* ---------------------------------------------------------------
     Aktif sayfa menü bağlantısını işaretleme
     --------------------------------------------------------------- */
  function aktifMenuyuIsaretle() {
    var mevcutSayfa = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("[data-nav-links] a").forEach(function (baglanti) {
      var hedef = baglanti.getAttribute("href") || "";
      if (hedef === mevcutSayfa || (mevcutSayfa === "index.html" && hedef === "index.html")) {
        baglanti.classList.add("aktif");
      }
    });
  }

  /* ---------------------------------------------------------------
     Başlatma
     --------------------------------------------------------------- */
  function baslat() {
    sabitMenuBaslat();
    mobilMenuBaslat();
    yumusakKaydirmaBaslat();
    gorunurlukAnimasyonuBaslat();
    sayaclariBaslat();
    yorumKaydiriciBaslat();
    iletisimFormuBaslat();
    aktifMenuyuIsaretle();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", baslat);
  } else {
    baslat();
  }
})();