/**
 * Skrip Interaktif Beranda SMK Al Munawwarah
 * Tanpa framework berat. Mengelola:
 * 1. Preloader lambang (maks 1.4 detik, dilewati jika prefers-reduced-motion)
 * 2. Navigasi utama (satu elemen <nav>, toggle hamburger mobile, auto-hide sticky header)
 * 3. Marquee "BERITA / SOSIAL" (membuka panel tab BERITA dan SOSIAL)
 * 4. Panel interaktif 4 jurusan (TKJ, TKRO, AKL, TPTL: hover di desktop, ketuk buka/tutup di HP & desktop)
 * 5. Animasi angka berjalan Quick Facts (IntersectionObserver, menghormati prefers-reduced-motion)
 * 6. Korsel 3 guru terverifikasi (Fitriani, Ismaun, Wanto: kartu tengah berwarna, samping grayscale)
 * 7. Toggle tab Berita dan Agenda
 * 8. Pencarian sisi klien (client-side search)
 */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --------------------------------------------------------------------------
     1. PRELOADER
     -------------------------------------------------------------------------- */
  function initPreloader() {
    var preloader = document.getElementById("site-preloader");
    if (!preloader) return;

    if (prefersReducedMotion) {
      preloader.classList.add("is-hidden");
      preloader.setAttribute("aria-hidden", "true");
      preloader.style.display = "none";
      return;
    }

    var hidePreloader = function () {
      preloader.classList.add("is-hidden");
      preloader.setAttribute("aria-hidden", "true");
      window.setTimeout(function () {
        preloader.style.display = "none";
      }, 520);
    };

    window.setTimeout(hidePreloader, 1250);
  }

  /* --------------------------------------------------------------------------
     2. NAVIGASI UTAMA & AUTO-HIDE STICKY HEADER
     -------------------------------------------------------------------------- */
  function initNavigation() {
    var header = document.getElementById("site-header");
    var nav = document.getElementById("main-nav");
    var toggleBtn = document.getElementById("nav-toggle-btn");
    if (!nav || !toggleBtn) return;

    toggleBtn.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      document.body.classList.toggle("is-locked", isOpen);
    });

    function closeMobileNav(returnFocus) {
      if (nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
        document.body.classList.remove("is-locked");
        if (returnFocus) toggleBtn.focus();
      }
    }

    // Tutup menu mobile saat salah satu tautan anchor diklik
    var navLinks = nav.querySelectorAll("a[href^='#']");
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        closeMobileNav(false);
      });
    });

    // Tutup menu mobile dengan tombol Escape (aksesibilitas keyboard PRD §8.10)
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        closeMobileNav(true);
      }
    });

    // Auto-hide sticky header saat scroll ke bawah, muncul saat scroll ke atas
    var lastScrollY = window.scrollY || 0;
    window.addEventListener("scroll", function () {
      var currentY = window.scrollY || 0;
      if (!header || nav.classList.contains("is-open")) return;

      if (currentY > 180 && currentY > lastScrollY + 8) {
        header.classList.add("is-hidden-scroll");
      } else if (currentY < lastScrollY - 8 || currentY <= 120) {
        header.classList.remove("is-hidden-scroll");
      }
      lastScrollY = currentY;
    }, { passive: true });
  }

  /* --------------------------------------------------------------------------
     3. MARQUEE "BERITA / SOSIAL" DRAWER PANEL
     -------------------------------------------------------------------------- */
  function initMarqueeDrawer() {
    var trigger = document.getElementById("marquee-trigger");
    var drawer = document.getElementById("news-social-drawer");
    var closeBtn = document.getElementById("drawer-close-btn");
    var tabBtns = document.querySelectorAll("[data-drawer-tab]");
    var tabPanels = document.querySelectorAll("[data-drawer-panel]");

    if (!trigger || !drawer) return;

    function openDrawer(defaultTab) {
      drawer.classList.add("is-active");
      drawer.setAttribute("aria-hidden", "false");
      trigger.setAttribute("aria-expanded", "true");
      document.body.classList.add("is-locked");
      if (defaultTab) {
        activateDrawerTab(defaultTab);
      }
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove("is-active");
      drawer.setAttribute("aria-hidden", "true");
      trigger.setAttribute("aria-expanded", "false");
      document.body.classList.remove("is-locked");
      trigger.focus();
    }

    function activateDrawerTab(targetName) {
      tabBtns.forEach(function (btn) {
        var isMatch = btn.getAttribute("data-drawer-tab") === targetName;
        btn.setAttribute("aria-selected", isMatch ? "true" : "false");
      });
      tabPanels.forEach(function (panel) {
        var isMatch = panel.getAttribute("data-drawer-panel") === targetName;
        panel.classList.toggle("is-active", isMatch);
      });
    }

    trigger.addEventListener("click", function () {
      openDrawer("berita");
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closeDrawer);
    }

    drawer.addEventListener("click", function (e) {
      if (e.target === drawer) {
        closeDrawer();
      }
    });

    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activateDrawerTab(btn.getAttribute("data-drawer-tab"));
      });
    });

    // Tutup drawer saat tautan internal di dalam drawer diklik
    var drawerInternalLinks = drawer.querySelectorAll("a[href^='#']");
    drawerInternalLinks.forEach(function (a) {
      a.addEventListener("click", function () {
        closeDrawer();
      });
    });
  }

  /* --------------------------------------------------------------------------
     4. PANEL INTERAKTIF 4 JURUSAN (TKJ, TKRO, AKL, TPTL)
     -------------------------------------------------------------------------- */
  function initJurusanPanels() {
    var panels = document.querySelectorAll(".jurusan-panel");
    if (!panels.length) return;

    panels.forEach(function (panel) {
      var toggleBtn = panel.querySelector(".jurusan-panel__toggle");
      if (!toggleBtn) return;

      toggleBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        var willExpand = !panel.classList.contains("is-expanded");
        panel.classList.toggle("is-expanded", willExpand);
        toggleBtn.setAttribute("aria-expanded", willExpand ? "true" : "false");
        toggleBtn.setAttribute(
          "aria-label",
          (willExpand ? "Tutup rincian " : "Buka rincian ") + (panel.getAttribute("data-jurusan-name") || "jurusan")
        );
      });

      // Ketuk area kartu depan pada layar HP juga membuka rincian jurusan
      var frontArea = panel.querySelector(".jurusan-panel__front");
      if (frontArea) {
        frontArea.addEventListener("click", function () {
          if (window.innerWidth < 1000 && !panel.classList.contains("is-expanded")) {
            panel.classList.add("is-expanded");
            toggleBtn.setAttribute("aria-expanded", "true");
          }
        });
      }
    });
  }

  /* --------------------------------------------------------------------------
     5. ANIMASI ANGKA QUICK FACTS (IntersectionObserver)
     -------------------------------------------------------------------------- */
  function initQuickFactsCounter() {
    var counters = document.querySelectorAll("[data-counter-target]");
    if (!counters.length) return;

    function formatNumberID(num) {
      return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }

    function runCounter(el) {
      if (el.getAttribute("data-counted") === "true") return;
      el.setAttribute("data-counted", "true");

      var targetStr = el.getAttribute("data-counter-target");
      var suffix = el.getAttribute("data-counter-suffix") || "";
      var finalDisplay = el.getAttribute("data-counter-display") || (targetStr + suffix);
      var target = parseInt(targetStr, 10);

      if (isNaN(target) || prefersReducedMotion) {
        el.textContent = finalDisplay;
        return;
      }

      var duration = 1000;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var currentVal = Math.floor(progress * target);
        el.textContent = formatNumberID(currentVal) + suffix;
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = finalDisplay;
        }
      }

      window.requestAnimationFrame(step);
    }

    if (!("IntersectionObserver" in window) || prefersReducedMotion) {
      counters.forEach(runCounter);
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });

    counters.forEach(function (c) {
      observer.observe(c);
    });
  }

  /* --------------------------------------------------------------------------
     6. KORSEL 3 GURU ("Jadilah bagian dari sesuatu yang lebih besar.")
     -------------------------------------------------------------------------- */
  function initTeacherCarousel() {
    var stage = document.getElementById("teacher-stage");
    var prevBtn = document.getElementById("teacher-prev-btn");
    var nextBtn = document.getElementById("teacher-next-btn");
    var counterEl = document.getElementById("teacher-counter");
    if (!stage) return;

    var cards = Array.prototype.slice.call(stage.querySelectorAll(".teacher-card"));
    if (cards.length === 0) return;

    // Default kartu tengah adalah indeks 1 (02 / 03) atau indeks 0
    var activeIndex = 0;

    function updateCarousel(newIndex) {
      activeIndex = (newIndex + cards.length) % cards.length;

      // Urutan visual di desktop 3 kolom: kiri (prev), tengah (active), kanan (next)
      var prevIndex = (activeIndex - 1 + cards.length) % cards.length;
      var nextIndex = (activeIndex + 1) % cards.length;

      cards.forEach(function (card, idx) {
        card.classList.remove("is-center", "is-left", "is-right");
        card.setAttribute("aria-current", idx === activeIndex ? "true" : "false");
        if (idx === activeIndex) {
          card.classList.add("is-center");
          card.style.order = "2";
        } else if (idx === prevIndex) {
          card.classList.add("is-left");
          card.style.order = "1";
        } else if (idx === nextIndex) {
          card.classList.add("is-right");
          card.style.order = "3";
        }
      });

      if (counterEl) {
        var numStr = "0" + (activeIndex + 1) + " / 0" + cards.length;
        counterEl.textContent = numStr;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        updateCarousel(activeIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        updateCarousel(activeIndex + 1);
      });
    }

    cards.forEach(function (card, idx) {
      card.addEventListener("click", function () {
        if (idx !== activeIndex) {
          updateCarousel(idx);
        }
      });
    });

    updateCarousel(0);
  }

  /* --------------------------------------------------------------------------
     7. TOGGLE TAB BERITA DAN AGENDA
     -------------------------------------------------------------------------- */
  function initNewsAgendaToggle() {
    var tabButtons = document.querySelectorAll("[data-news-tab]");
    var tabPanels = document.querySelectorAll("[data-news-panel]");
    if (!tabButtons.length) return;

    function switchTab(target) {
      tabButtons.forEach(function (btn) {
        var active = btn.getAttribute("data-news-tab") === target;
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
      tabPanels.forEach(function (panel) {
        var active = panel.getAttribute("data-news-panel") === target;
        panel.classList.toggle("is-active", active);
      });
    }

    tabButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchTab(btn.getAttribute("data-news-tab"));
      });
    });
  }

  /* --------------------------------------------------------------------------
     8. PENCARIAN SISI KLIEN (Client-Side Search)
     -------------------------------------------------------------------------- */
  function initClientSearch() {
    var openBtns = document.querySelectorAll("[data-open-search]");
    var closeBtn = document.getElementById("search-close-btn");
    var overlay = document.getElementById("search-overlay");
    var input = document.getElementById("search-input");
    var resultsContainer = document.getElementById("search-results-list");
    var statusText = document.getElementById("search-status-text");

    if (!overlay || !input || !resultsContainer) return;

    var searchIndex = (window.SMK_DATA && window.SMK_DATA.indeksPencarian) ? window.SMK_DATA.indeksPencarian : [];

    function renderResults(query) {
      var trimmed = (query || "").trim().toLowerCase();
      resultsContainer.innerHTML = "";

      if (!trimmed) {
        if (statusText) {
          statusText.textContent = "Masukkan kata kunci pencarian (contoh: TKJ, SPMB, syarat, fasilitas, long march, OSIS).";
        }
        return;
      }

      var matches = searchIndex.filter(function (item) {
        return (
          item.judul.toLowerCase().indexOf(trimmed) !== -1 ||
          item.kategori.toLowerCase().indexOf(trimmed) !== -1 ||
          item.cuplikan.toLowerCase().indexOf(trimmed) !== -1
        );
      });

      if (statusText) {
        statusText.textContent = matches.length > 0
          ? "Menampilkan " + matches.length + " hasil pencarian untuk \"" + query.trim() + "\":"
          : "Tidak ditemukan hasil untuk \"" + query.trim() + "\". Silakan coba kata kunci jurusan atau SPMB.";
      }

      matches.forEach(function (item) {
        var div = document.createElement("div");
        div.className = "search-result-item";

        var cat = document.createElement("div");
        cat.className = "eyebrow";
        cat.textContent = item.kategori;

        var title = document.createElement("h4");
        title.style.marginBottom = "8px";
        var link = document.createElement("a");
        link.href = item.url;
        link.textContent = item.judul;
        link.addEventListener("click", closeSearch);
        title.appendChild(link);

        var desc = document.createElement("p");
        desc.style.margin = "0";
        desc.textContent = item.cuplikan;

        div.appendChild(cat);
        div.appendChild(title);
        div.appendChild(desc);
        resultsContainer.appendChild(div);
      });
    }

    function openSearch() {
      overlay.classList.add("is-active");
      overlay.setAttribute("aria-hidden", "false");
      document.body.classList.add("is-locked");
      renderResults(input.value);
      window.setTimeout(function () {
        input.focus();
      }, 60);
    }

    function closeSearch() {
      overlay.classList.remove("is-active");
      overlay.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-locked");
    }

    openBtns.forEach(function (btn) {
      btn.addEventListener("click", openSearch);
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closeSearch);
    }

    input.addEventListener("input", function () {
      renderResults(input.value);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (overlay.classList.contains("is-active")) {
          closeSearch();
        }
        var drawer = document.getElementById("news-social-drawer");
        if (drawer && drawer.classList.contains("is-active")) {
          drawer.classList.remove("is-active");
          drawer.setAttribute("aria-hidden", "true");
          document.body.classList.remove("is-locked");
        }
      }
    });
  }

  /* --------------------------------------------------------------------------
     9. KESIAPAN VIDEO HERO (PRD-LENGKAP §7 Tugas 3)
        Menghormati prefers-reduced-motion: video tidak autoplay, poster tampil
     -------------------------------------------------------------------------- */
  function initHeroVideoReducedMotion() {
    var heroVideos = document.querySelectorAll(".hero-figure video, video.hero-media");
    if (!heroVideos.length) return;

    function applyVideoMotionPreference(reduced) {
      heroVideos.forEach(function (video) {
        if (reduced) {
          video.removeAttribute("autoplay");
          video.autoplay = false;
          try {
            video.pause();
            if (video.readyState > 0) {
              video.currentTime = 0;
            }
            video.load();
          } catch (e) {
            // Abaikan bila lingkungan browser tidak mendukung pemutaran video
          }
        } else {
          video.setAttribute("autoplay", "");
          video.autoplay = true;
          try {
            var playPromise = video.play();
            if (playPromise && typeof playPromise.catch === "function") {
              playPromise.catch(function () {});
            }
          } catch (e) {
            // Abaikan bila autoplay dibatasi kebijakan browser
          }
        }
      });
    }

    applyVideoMotionPreference(prefersReducedMotion);

    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (typeof mq.addEventListener === "function") {
        mq.addEventListener("change", function (event) {
          applyVideoMotionPreference(event.matches);
        });
      }
    }
  }

  /* --------------------------------------------------------------------------
     10. REVEAL SEKSI PROGRESIF (PRD-LENGKAP §3.4 & §7 Tugas 4)
         Opacity 0->1 dan translateY 20px->0 selama 0,5 detik saat masuk viewport.
         Konten tampil penuh bila JS tidak berjalan atau prefers-reduced-motion aktif.
     -------------------------------------------------------------------------- */
  function initSectionReveal() {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) return;

    var sections = Array.prototype.slice.call(document.querySelectorAll("main > section"));
    if (sections.length <= 1) return;

    var viewportH = window.innerHeight || document.documentElement.clientHeight || 800;
    var pending = [];

    sections.forEach(function (sec, idx) {
      // Seksi pertama (hero) selalu tampil langsung
      if (idx === 0) return;
      var rect = sec.getBoundingClientRect();
      if (rect.top > viewportH * 0.95) {
        sec.classList.add("reveal-pending");
        pending.push(sec);
      }
    });

    if (!pending.length) return;

    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: "0px 0px 80px 0px" });

    pending.forEach(function (sec) {
      revealObserver.observe(sec);
    });

    function revealVisibleOrPassed() {
      var vh = window.innerHeight || document.documentElement.clientHeight || 800;
      pending.forEach(function (sec) {
        if (sec.classList.contains("is-revealed")) return;
        if (sec.getBoundingClientRect().top <= vh + 80) {
          sec.classList.add("is-revealed");
          revealObserver.unobserve(sec);
        }
      });
    }

    function revealAll() {
      pending.forEach(function (sec) {
        sec.classList.add("is-revealed");
        revealObserver.unobserve(sec);
      });
    }

    window.addEventListener("scroll", revealVisibleOrPassed, { passive: true });
    window.addEventListener("resize", revealVisibleOrPassed, { passive: true });
    window.addEventListener("hashchange", revealVisibleOrPassed);
    window.addEventListener("beforeprint", revealAll);

    if (window.matchMedia) {
      var mqReveal = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (typeof mqReveal.addEventListener === "function") {
        mqReveal.addEventListener("change", function (event) {
          if (event.matches) revealAll();
        });
      }
    }
  }

  /* --------------------------------------------------------------------------
     INISIALISASI SAAT DOM SIAP
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    initPreloader();
    initNavigation();
    initMarqueeDrawer();
    initJurusanPanels();
    initQuickFactsCounter();
    initTeacherCarousel();
    initNewsAgendaToggle();
    initClientSearch();
    initHeroVideoReducedMotion();
    initSectionReveal();
  });
})();

/* --------------------------------------------------------------------------
   9. PENCARIAN INLINE DI HALAMAN /pencarian.html DAN /berita/index.html
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
  var searchIndex = (window.SMK_DATA && window.SMK_DATA.indeksPencarian) ? window.SMK_DATA.indeksPencarian : [];

  // A. Halaman /pencarian.html
  var pageInput = document.getElementById("page-search-input");
  var pageResults = document.getElementById("page-search-results");
  var pageStatus = document.getElementById("page-search-status");

  if (pageInput && pageResults) {
    function runPageSearch(q) {
      var trimmed = (q || "").trim().toLowerCase();
      pageResults.innerHTML = "";
      if (!trimmed) {
        if (pageStatus) {
          pageStatus.textContent = "Masukkan kata kunci pencarian";
        }
        return;
      }

      var matches = searchIndex.filter(function (item) {
        return (
          item.judul.toLowerCase().indexOf(trimmed) !== -1 ||
          item.kategori.toLowerCase().indexOf(trimmed) !== -1 ||
          item.cuplikan.toLowerCase().indexOf(trimmed) !== -1
        );
      });

      if (pageStatus) {
        pageStatus.textContent = matches.length > 0
          ? "Ditemukan " + matches.length + " halaman untuk kata kunci \"" + q.trim() + "\":"
          : "Tidak ditemukan halaman untuk kata kunci \"" + q.trim() + "\".";
      }

      matches.forEach(function (item) {
        var card = document.createElement("article");
        card.className = "search-result-item";
        card.innerHTML =
          '<span class="eyebrow">' + item.kategori + '</span>' +
          '<h3 style="font-size:1.35rem; line-height:1.35; margin-bottom:8px;"><a href="' + item.url + '">' + item.judul + '</a></h3>' +
          '<p style="margin-bottom:10px;">' + item.cuplikan + '</p>' +
          '<a href="' + item.url + '" class="custom-hyperlink">Buka Halaman <span>→</span></a>';
        pageResults.appendChild(card);
      });
    }

    var params = new URLSearchParams(window.location.search);
    var initialQ = params.get("q") || "";
    if (initialQ) {
      pageInput.value = initialQ;
    }
    runPageSearch(pageInput.value);

    pageInput.addEventListener("input", function () {
      runPageSearch(pageInput.value);
    });
  }

  // B. Filter "Cari Berita" di /berita/index.html
  var newsFilterInput = document.getElementById("news-filter-input");
  var newsCards = document.querySelectorAll("[data-news-searchable]");
  var newsFilterStatus = document.getElementById("news-filter-status");

  if (newsFilterInput && newsCards.length) {
    newsFilterInput.addEventListener("input", function () {
      var q = (newsFilterInput.value || "").trim().toLowerCase();
      var visibleCount = 0;
      newsCards.forEach(function (card) {
        var text = (card.textContent || "").toLowerCase();
        var match = !q || text.indexOf(q) !== -1;
        card.style.display = match ? "" : "none";
        if (match) visibleCount++;
      });
      if (newsFilterStatus) {
        newsFilterStatus.textContent = q
          ? "Menampilkan " + visibleCount + " item yang cocok dengan \"" + newsFilterInput.value.trim() + "\"."
          : "Menampilkan seluruh berita dan agenda terverifikasi (2 berita, 2 arsip agenda).";
      }
    });
  }
});
