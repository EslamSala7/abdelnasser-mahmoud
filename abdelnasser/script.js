/* ==========================================================================
   Interactivity Script for Abdulnaser Mahmoud Farag's Portfolio
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --- DOM Elements ---
  const htmlElement = document.documentElement;
  const langSwitchBtn = document.getElementById('lang-switch');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const header = document.getElementById('header');
  const navMenu = document.getElementById('nav-menu');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.querySelectorAll('.nav-link');
  const downloadCvBtn = document.getElementById('download-cv');
  const scrollTopBtn = document.getElementById('scroll-top');
  
  // Declare sections early so all functions can reference it
  const sections = document.querySelectorAll('section[id]');

  // ==========================================
  // 1. Active Nav Link Scroll Spy (defined first, no dependencies below)
  // ==========================================
  function updateActiveNavLink() {
    const scrollY = window.scrollY;
    let activated = false;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 130;
      const sectionId = section.getAttribute('id');

      if (!activated && scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${sectionId}`);
        });
        activated = true;
      }
    });

    // If nothing matched (top of page), activate 'home'
    if (!activated) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#home');
      });
    }
  }

  // ==========================================
  // 2. Language Switching Logic
  // ==========================================
  function setLanguage(lang) {
    if (lang === 'ar') {
      htmlElement.setAttribute('lang', 'ar');
      htmlElement.setAttribute('dir', 'rtl');
      localStorage.setItem('portfolio-lang', 'ar');
      document.title = 'عبد الناصر فرج | فني تركيبات كهربائية واسكادا';
    } else {
      htmlElement.setAttribute('lang', 'en');
      htmlElement.setAttribute('dir', 'ltr');
      localStorage.setItem('portfolio-lang', 'en');
      document.title = 'Abdulnaser Farag | Electrical & SCADA Installation Technician';
    }
    updateActiveNavLink();
  }

  // Initialize from LocalStorage or Browser Language
  const savedLang = localStorage.getItem('portfolio-lang');
  if (savedLang) {
    setLanguage(savedLang);
  } else {
    const browserLang = navigator.language || navigator.userLanguage || 'en';
    setLanguage(browserLang.startsWith('ar') ? 'ar' : 'en');
  }

  // Language Switcher Event
  if (langSwitchBtn) {
    langSwitchBtn.addEventListener('click', () => {
      const currentLang = htmlElement.getAttribute('lang');
      const targetLang = currentLang === 'en' ? 'ar' : 'en';

      document.body.style.transition = 'opacity 0.15s ease';
      document.body.style.opacity = '0';
      setTimeout(() => {
        setLanguage(targetLang);
        document.body.style.opacity = '1';
      }, 150);
    });
  }

  // ==========================================
  // 3. Theme Toggle (Light / Dark Mode)
  // ==========================================
  function setTheme(theme) {
    if (theme === 'light') {
      htmlElement.setAttribute('data-theme', 'light');
    } else {
      htmlElement.removeAttribute('data-theme');
    }
    localStorage.setItem('portfolio-theme', theme);
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute(
        'aria-label',
        theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
      );
    }
  }

  // Init theme from localStorage (default to dark)
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme) {
    setTheme(savedTheme);
  } else {
    setTheme('dark');
  }


  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const nextTheme = currentTheme === 'light' ? 'dark' : 'light';

      // Brief pulse animation on the button
      themeToggleBtn.style.transform = 'scale(0.85) rotate(30deg)';
      setTimeout(() => { themeToggleBtn.style.transform = ''; }, 250);

      setTheme(nextTheme);
    });
  }

  // ==========================================
  // 3. Sticky Header & Back-to-Top Visibility
  // ==========================================
  if (scrollTopBtn) {
    scrollTopBtn.style.opacity = '0';
    scrollTopBtn.style.visibility = 'hidden';
    scrollTopBtn.style.transition = 'opacity 0.3s ease, visibility 0.3s ease, transform 0.2s ease';
  }

  function handleScroll() {
    const scrollY = window.scrollY;

    // Sticky header glass effect
    header.classList.toggle('scrolled', scrollY > 50);

    // Show/hide back-to-top button
    if (scrollTopBtn) {
      if (scrollY > 400) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.visibility = 'visible';
      } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.visibility = 'hidden';
      }
    }

    updateActiveNavLink();
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Run once on load

  // ==========================================
  // 4. Mobile Navigation Menu Toggle
  // ==========================================
  function closeMenu() {
    navMenu.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation menu');
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('open');
      if (isOpen) {
        closeMenu();
      } else {
        navMenu.classList.add('open');
        navToggle.classList.add('active');
        navToggle.setAttribute('aria-expanded', 'true');
        navToggle.setAttribute('aria-label', 'Close navigation menu');
      }
    });
  }

  // Wire up the in-menu close button
  const navCloseBtn = document.getElementById('nav-close');
  if (navCloseBtn) {
    navCloseBtn.addEventListener('click', closeMenu);
  }

  // Close mobile menu when a nav link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('open')) {
        closeMenu();
      }
    });
  });

  // Close mobile menu when clicking outside of it
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('open') &&
        !navMenu.contains(e.target) &&
        !navToggle.contains(e.target)) {
      closeMenu();
    }
  });

  // ==========================================
  // 5. Scroll Reveal Animations (Intersection Observer)
  // ==========================================
  const revealTargets = document.querySelectorAll('section, .card, .timeline-item, .skill-card, .cert-item');

  revealTargets.forEach((el, i) => {
    el.classList.add('reveal');
    // Stagger sibling elements within grids
    el.style.transitionDelay = `${(i % 6) * 0.07}s`;
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealTargets.forEach(el => revealObserver.observe(el));

  // ==========================================
  // 6. Download CV → Print Handler
  // ==========================================
  if (downloadCvBtn) {
    downloadCvBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // ==========================================
  // 7. Smooth Scroll for Anchor Links
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const headerHeight = header ? header.offsetHeight : 72;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

});
