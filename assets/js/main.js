(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var header = document.getElementById("header");
  var navToggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  var year = document.getElementById("year");
  var themeToggle = document.getElementById("themeToggle");

  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }

  var root = document.documentElement;
  var savedTheme = null;
  try { savedTheme = localStorage.getItem("theme"); } catch (e) {}
  if (savedTheme) {
    root.setAttribute("data-theme", savedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.setAttribute("data-theme", "dark");
  }

  var themeMeta = document.querySelector('meta[name="theme-color"]');
  function applyThemeMeta() {
    if (themeMeta) {
      themeMeta.setAttribute("content", root.getAttribute("data-theme") === "dark" ? "#0E1512" : "#243B31");
    }
  }

  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(root.getAttribute("data-theme") === "dark"));
    applyThemeMeta();
    themeToggle.addEventListener("click", function () {
      var dark = root.getAttribute("data-theme") === "dark";
      var next = dark ? "light" : "dark";
      root.setAttribute("data-theme", next);
      themeToggle.setAttribute("aria-pressed", String(next === "dark"));
      applyThemeMeta();
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  navToggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("is-open");
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  var testimonials = document.querySelectorAll(".testimonial");
  var dots = document.querySelectorAll(".testi-dot");
  var current = 0;
  var timer = null;

  function showSlide(index) {
    current = (index + testimonials.length) % testimonials.length;
    testimonials.forEach(function (t, i) {
      t.classList.toggle("is-active", i === current);
    });
    dots.forEach(function (d, i) {
      d.classList.toggle("is-active", i === current);
    });
  }

  function startAuto() {
    timer = setInterval(function () { showSlide(current + 1); }, 6000);
  }
  function stopAuto() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  dots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      stopAuto();
      showSlide(parseInt(dot.getAttribute("data-slide"), 10));
      startAuto();
    });
  });

  var tWrap = document.getElementById("testimonials");
  if (tWrap) {
    tWrap.addEventListener("mouseenter", stopAuto);
    tWrap.addEventListener("mouseleave", startAuto);

    var touchX = null;
    tWrap.addEventListener("touchstart", function (e) {
      touchX = e.changedTouches[0].clientX;
    }, { passive: true });
    tWrap.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 44) {
        stopAuto();
        showSlide(dx < 0 ? current + 1 : current - 1);
        startAuto();
      }
      touchX = null;
    }, { passive: true });

    startAuto();
  }

  var faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item) other.removeAttribute("open");
        });
      }
    });
  });

  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var delay = parseInt(entry.target.getAttribute("data-delay") || "0", 10);
            setTimeout(function () {
              entry.target.classList.add("is-visible");
            }, delay);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  if (year) year.textContent = new Date().getFullYear();
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;

  if (!reduceMotion) {
    if (finePointer) {
      document.querySelectorAll("[data-tilt]").forEach(function (el) {
        var strength = parseFloat(el.getAttribute("data-tilt")) || 7;
        var onMove = function (e) {
          var rect = el.getBoundingClientRect();
          var px = (e.clientX - rect.left) / rect.width - 0.5;
          var py = (e.clientY - rect.top) / rect.height - 0.5;
          el.style.setProperty("--rx", (-py * strength).toFixed(2) + "deg");
          el.style.setProperty("--ry", (px * strength).toFixed(2) + "deg");
        };
        el.addEventListener("mousemove", onMove, { passive: true });
        el.addEventListener("mouseleave", function () {
          el.style.setProperty("--rx", "0deg");
          el.style.setProperty("--ry", "0deg");
        });
      });
    }

    var heroVisual = document.querySelector(".hero-visual");
    var heroSection = document.querySelector(".hero");
    if (heroVisual && heroSection) {
      window.addEventListener("scroll", function () {
        var y = window.scrollY;
        if (y < window.innerHeight) {
          heroVisual.style.translate = "0 " + (y * 0.14).toFixed(1) + "px";
        }
      }, { passive: true });
    }
  }
})();
