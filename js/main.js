/* ==========================================================================
   Nexus — main.js
   Vanilla JS only. One function per feature, guard clauses,
   IntersectionObserver for reveals & counters, honours prefers-reduced-motion.
   ========================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------
     Sticky-header state — add shadow/opacity once scrolled
     --------------------------------------------------------------- */
  function initStickyNav() {
    var nav = document.querySelector("[data-nav]");
    if (!nav) return;
    var onScroll = function () {
      nav.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------------------------------------------------------------
     Mobile nav drawer
     --------------------------------------------------------------- */
  function initMobileNav() {
    var toggle = document.querySelector("[data-nav-toggle]");
    var drawer = document.querySelector("[data-drawer]");
    if (!toggle || !drawer) return;

    var setState = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
    };
    setState(false);

    toggle.addEventListener("click", function () {
      setState(toggle.getAttribute("aria-expanded") !== "true");
    });

    drawer.addEventListener("click", function (e) {
      if (e.target.closest("a")) setState(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setState(false);
        toggle.focus();
      }
    });
  }

  /* ---------------------------------------------------------------
     Smooth scroll for in-page anchors (respects reduced motion)
     --------------------------------------------------------------- */
  function initSmoothScroll() {
    var navH = 76;
    document.addEventListener("click", function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;
      var id = link.getAttribute("href");
      if (id === "#" || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - navH + 2;
      window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  }

  /* ---------------------------------------------------------------
     Reveal on scroll
     --------------------------------------------------------------- */
  function initReveal() {
    var items = document.querySelectorAll(".nx-reveal");
    if (!items.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------------
     Count-up metrics on scroll
     --------------------------------------------------------------- */
  function initCounters() {
    var counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;

    var format = function (value, decimals) {
      return value.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      });
    };

    var run = function (el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var decimals = (el.getAttribute("data-count").split(".")[1] || "").length;
      var prefix = el.getAttribute("data-prefix") || "";
      var suffix = el.getAttribute("data-suffix") || "";
      if (reduceMotion) {
        el.textContent = prefix + format(target, decimals) + suffix;
        return;
      }
      var duration = 1600;
      var start = null;
      var step = function (ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = prefix + format(target * eased, decimals) + suffix;
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = prefix + format(target, decimals) + suffix;
      };
      requestAnimationFrame(step);
    };

    if (!("IntersectionObserver" in window)) {
      counters.forEach(run);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          run(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------------
     Testimonial slider (auto + dots + keyboard)
     --------------------------------------------------------------- */
  function initQuotes() {
    var root = document.querySelector("[data-quotes]");
    if (!root) return;
    var slides = Array.prototype.slice.call(root.querySelectorAll(".nx-quote"));
    var dots = Array.prototype.slice.call(root.querySelectorAll(".nx-quotes__dot"));
    if (slides.length < 2) return;
    var index = 0;
    var timer = null;

    var show = function (i) {
      index = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) {
        s.classList.toggle("is-active", n === index);
        s.setAttribute("aria-hidden", String(n !== index));
      });
      dots.forEach(function (d, n) {
        d.classList.toggle("is-active", n === index);
        d.setAttribute("aria-selected", String(n === index));
      });
    };

    var start = function () {
      if (reduceMotion) return;
      stop();
      timer = window.setInterval(function () { show(index + 1); }, 6000);
    };
    var stop = function () { if (timer) window.clearInterval(timer); };

    dots.forEach(function (d, n) {
      d.addEventListener("click", function () { show(n); start(); });
    });

    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { show(index + 1); start(); }
      if (e.key === "ArrowLeft") { show(index - 1); start(); }
    });
    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);
    root.addEventListener("focusin", stop);
    root.addEventListener("focusout", start);

    show(0);
    start();
  }

  /* ---------------------------------------------------------------
     Contact form — inline validation + success message (no backend)
     --------------------------------------------------------------- */
  function initContactForm() {
    var form = document.querySelector("[data-contact-form]");
    if (!form) return;
    var ok = form.querySelector("[data-form-ok]");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (ok) {
        ok.classList.add("is-visible");
        ok.setAttribute("role", "status");
      }
      form.reset();
      window.setTimeout(function () {
        if (ok) ok.classList.remove("is-visible");
      }, 6000);
    });
  }

  /* ---------------------------------------------------------------
     Active nav link based on current page/section
     --------------------------------------------------------------- */
  function initActiveNav() {
    var here = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("[data-nav-links] a").forEach(function (a) {
      var href = a.getAttribute("href") || "";
      if (href === here || (here === "index.html" && href === "index.html")) {
        a.classList.add("is-active");
      }
    });
  }

  /* ---------------------------------------------------------------
     Boot
     --------------------------------------------------------------- */
  function boot() {
    initStickyNav();
    initMobileNav();
    initSmoothScroll();
    initReveal();
    initCounters();
    initQuotes();
    initContactForm();
    initActiveNav();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
