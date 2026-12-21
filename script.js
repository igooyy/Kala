/* ==========================================================================
   Kala — Script Utama (Vanilla JS, tanpa library eksternal)
   Menangani tema terang/gelap, menu mobile, scroll rAF + parallax,
   IntersectionObserver reveal, counter angka, tab interaktif, toggle harga,
   validasi formulir, dan modal uji coba.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'kala-theme';
  const root = document.documentElement;
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktopQuery = window.matchMedia('(min-width: 768px) and (hover: hover)');

  /* ------------------------------------------------------------------------
     1. Tema Terang / Gelap
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('theme-toggle');
  const metaThemeColor = document.getElementById('meta-theme-color');

  function applyTheme(theme, persist) {
    const nextTheme = theme === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', nextTheme);

    if (metaThemeColor) {
      metaThemeColor.setAttribute(
        'content',
        nextTheme === 'dark' ? '#070b12' : '#f6f8fb'
      );
    }

    if (themeToggle) {
      const isDark = nextTheme === 'dark';
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute(
        'aria-label',
        isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'
      );
    }

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, nextTheme);
      } catch (err) {
        // Abaikan bila storage diblokir browser
      }
    }
  }

  // Sinkronkan status awal tombol dengan atribut yang dipasang script di <head>
  applyTheme(root.getAttribute('data-theme') || 'light', false);

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });
  }

  // Ikuti perubahan tema OS jika pengguna belum memilih manual
  const colorSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
  if (colorSchemeQuery && typeof colorSchemeQuery.addEventListener === 'function') {
    colorSchemeQuery.addEventListener('change', function (event) {
      try {
        if (!localStorage.getItem(STORAGE_KEY)) {
          applyTheme(event.matches ? 'dark' : 'light', false);
        }
      } catch (err) {
        applyTheme(event.matches ? 'dark' : 'light', false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Menu Navigasi Mobile
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  function setMobileMenuOpen(isOpen) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
    );
    mobileMenu.hidden = !isOpen;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!expanded);
    });

    mobileMenu.querySelectorAll('a, button').forEach(function (el) {
      el.addEventListener('click', function () {
        setMobileMenuOpen(false);
      });
    });

    document.addEventListener('click', function (event) {
      if (mobileMenu.hidden) return;
      const target = event.target;
      if (
        target instanceof Node &&
        !mobileMenu.contains(target) &&
        !menuToggle.contains(target)
      ) {
        setMobileMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Navbar Scroll State & Parallax (requestAnimationFrame + passive)
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const parallaxItems = Array.from(document.querySelectorAll('[data-parallax]'));
  let isTicking = false;

  function updateScrollEffects() {
    const scrollY = window.scrollY || window.pageYOffset || 0;

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 12);
    }

    const canParallax =
      !reducedMotionQuery.matches && desktopQuery.matches && parallaxItems.length > 0;

    if (canParallax) {
      const viewportHeight = window.innerHeight || 800;

      parallaxItems.forEach(function (el) {
        const speed = parseFloat(el.getAttribute('data-parallax') || '0');
        const rect = el.getBoundingClientRect();
        // Hanya hitung elemen yang dekat atau berada di viewport
        if (rect.bottom < -120 || rect.top > viewportHeight + 120) {
          return;
        }
        const offsetFromCenter = rect.top + rect.height / 2 - viewportHeight / 2;
        const translateY = Math.max(-42, Math.min(42, offsetFromCenter * speed));
        el.style.transform = 'translate3d(0, ' + translateY.toFixed(2) + 'px, 0)';
      });
    } else {
      parallaxItems.forEach(function (el) {
        el.style.transform = '';
      });
    }

    isTicking = false;
  }

  function requestScrollTick() {
    if (!isTicking) {
      window.requestAnimationFrame(updateScrollEffects);
      isTicking = true;
    }
  }

  window.addEventListener('scroll', requestScrollTick, { passive: true });
  window.addEventListener('resize', requestScrollTick, { passive: true });
  updateScrollEffects();

  /* ------------------------------------------------------------------------
     4. Scroll Reveal dengan IntersectionObserver
     ------------------------------------------------------------------------ */
  const revealElements = Array.from(document.querySelectorAll('.reveal'));

  if (reducedMotionQuery.matches || !('IntersectionObserver' in window)) {
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -32px 0px',
      }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     5. Animasi Counter Angka
     ------------------------------------------------------------------------ */
  const counterElements = Array.from(document.querySelectorAll('[data-counter]'));

  function formatNumberId(value, decimals) {
    return value.toLocaleString('id-ID', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }

  function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-counter') || '0');
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const suffix = el.getAttribute('data-suffix') || '';

    if (reducedMotionQuery.matches) {
      el.textContent = formatNumberId(target, decimals) + suffix;
      return;
    }

    const duration = 900;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = formatNumberId(current, decimals) + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = formatNumberId(target, decimals) + suffix;
      }
    }

    window.requestAnimationFrame(step);
  }

  if (counterElements.length > 0 && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.3 }
    );

    counterElements.forEach(function (el) {
      counterObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     6. Tab Interaktif — Hero Preview Mockup & Timer Fokus Ringan
     ------------------------------------------------------------------------ */
  const heroTabs = Array.from(document.querySelectorAll('[data-hero-tab]'));
  const heroPanels = Array.from(document.querySelectorAll('[data-hero-panel]'));
  const demoClock = document.getElementById('demo-clock');
  let demoSeconds = 42 * 60 + 15;
  let demoInterval = null;

  function stopDemoTimer() {
    if (demoInterval !== null) {
      window.clearInterval(demoInterval);
      demoInterval = null;
    }
  }

  function startDemoTimer() {
    if (!demoClock || demoInterval !== null || reducedMotionQuery.matches) return;
    demoInterval = window.setInterval(function () {
      demoSeconds = demoSeconds > 0 ? demoSeconds - 1 : 45 * 60;
      const mins = String(Math.floor(demoSeconds / 60)).padStart(2, '0');
      const secs = String(demoSeconds % 60).padStart(2, '0');
      demoClock.textContent = mins + ':' + secs;
    }, 1000);
  }

  heroTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const targetName = tab.getAttribute('data-hero-tab');

      heroTabs.forEach(function (btn) {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      heroPanels.forEach(function (panel) {
        const isMatch = panel.getAttribute('data-hero-panel') === targetName;
        panel.hidden = !isMatch;
        panel.classList.toggle('is-active', isMatch);
      });

      if (targetName === 'fokus') {
        startDemoTimer();
      } else {
        stopDemoTimer();
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Tab Interaktif — Showcase Produk
     ------------------------------------------------------------------------ */
  const showcaseTabs = Array.from(document.querySelectorAll('[data-showcase-tab]'));
  const showcasePanels = Array.from(document.querySelectorAll('[data-showcase-panel]'));
  const showcaseTitle = document.getElementById('showcase-window-title');
  const titleMap = {
    mingguan: 'Kala — Tampilan Mingguan',
    fokus: 'Kala — Mode Fokus Penuh',
    tim: 'Kala — Ringkasan Tim',
  };

  showcaseTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const targetName = tab.getAttribute('data-showcase-tab') || 'mingguan';

      showcaseTabs.forEach(function (btn) {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      showcasePanels.forEach(function (panel) {
        const isMatch = panel.getAttribute('data-showcase-panel') === targetName;
        panel.hidden = !isMatch;
        panel.classList.toggle('is-active', isMatch);
      });

      if (showcaseTitle && titleMap[targetName]) {
        showcaseTitle.textContent = titleMap[targetName];
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. Toggle Siklus Pembayaran Harga (Bulanan / Tahunan)
     ------------------------------------------------------------------------ */
  const billingButtons = Array.from(document.querySelectorAll('[data-billing]'));
  const priceAmounts = Array.from(document.querySelectorAll('.price-amount'));

  billingButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const mode = button.getAttribute('data-billing') === 'yearly' ? 'yearly' : 'monthly';

      billingButtons.forEach(function (btn) {
        const active = btn === button;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      priceAmounts.forEach(function (amountEl) {
        const nextPrice = amountEl.getAttribute('data-' + mode);
        if (nextPrice !== null) {
          amountEl.textContent = nextPrice;
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     9. Validasi Email & Formulir CTA Penutup
     ------------------------------------------------------------------------ */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  const ctaForm = document.getElementById('cta-form');
  const ctaEmail = document.getElementById('cta-email');
  const ctaFeedback = document.getElementById('cta-feedback');

  if (ctaForm && ctaEmail && ctaFeedback) {
    ctaForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const value = ctaEmail.value.trim();

      if (!isValidEmail(value)) {
        ctaFeedback.textContent = 'Mohon masukkan alamat email yang valid.';
        ctaFeedback.className = 'form-feedback is-error';
        ctaEmail.focus();
        return;
      }

      ctaFeedback.textContent =
        'Terima kasih. Tautan akses awal telah dicatat untuk ' + value + '.';
      ctaFeedback.className = 'form-feedback is-success';
      ctaForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     10. Modal Uji Coba Aksesibel
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('trial-modal');
  const modalClose = document.getElementById('modal-close');
  const modalPlanLabel = document.getElementById('modal-plan-label');
  const modalForm = document.getElementById('modal-form');
  const modalName = document.getElementById('modal-name');
  const modalEmail = document.getElementById('modal-email');
  const modalFeedback = document.getElementById('modal-feedback');
  const openModalButtons = Array.from(document.querySelectorAll('[data-open-modal]'));
  let lastTriggerEl = null;

  function openModal(planName, triggerEl) {
    if (!modal) return;
    lastTriggerEl = triggerEl || null;
    if (modalPlanLabel) {
      modalPlanLabel.textContent = 'Paket ' + (planName || 'Pro');
    }
    if (modalFeedback) {
      modalFeedback.textContent = '';
      modalFeedback.className = 'form-feedback';
    }
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalName) {
      window.setTimeout(function () {
        modalName.focus();
      }, 20);
    }
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  openModalButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const plan = btn.getAttribute('data-open-modal') || 'Pro';
      openModal(plan, btn);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeModal();
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      setMobileMenuOpen(false);
      closeModal();
    }
  });

  if (modalForm && modalName && modalEmail && modalFeedback) {
    modalForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const nameVal = modalName.value.trim();
      const emailVal = modalEmail.value.trim();

      if (nameVal.length < 2) {
        modalFeedback.textContent = 'Mohon isi nama lengkap Anda.';
        modalFeedback.className = 'form-feedback is-error';
        modalName.focus();
        return;
      }

      if (!isValidEmail(emailVal)) {
        modalFeedback.textContent = 'Mohon masukkan alamat email yang valid.';
        modalFeedback.className = 'form-feedback is-error';
        modalEmail.focus();
        return;
      }

      modalFeedback.textContent =
        'Siap, ' + nameVal + '! Tautan uji coba dikirim ke ' + emailVal + '.';
      modalFeedback.className = 'form-feedback is-success';
      modalForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     11. Tahun Hak Cipta Otomatis
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
