/* ============================================================
   THE IGOE SCORE — MAIN JAVASCRIPT
   Handles: Navbar scroll, mobile menu, scroll animations,
            counter animations, floating particles
   ============================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------------
     1. NAVBAR — scroll behaviour & mobile hamburger
  ---------------------------------------------------------------- */
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  // Scroll class on navbar
  function handleNavScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // Mobile menu toggle
  hamburger.addEventListener('click', function () {
    navLinks.classList.toggle('open');
    const open = navLinks.classList.contains('open');
    hamburger.setAttribute('aria-expanded', open);
    // animate hamburger → X
    const spans = hamburger.querySelectorAll('span');
    if (open) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  // Close nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(function (s) {
        s.style.transform = '';
        s.style.opacity   = '';
      });
    });
  });

  /* ----------------------------------------------------------------
     2. FLOATING PARTICLES in hero
  ---------------------------------------------------------------- */
  const particleContainer = document.getElementById('particles');

  function createParticle() {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 4 + 1; // 1–5px
    p.style.cssText = [
      'width:'    + size + 'px',
      'height:'   + size + 'px',
      'left:'     + (Math.random() * 100) + '%',
      'bottom:'   + (-10) + 'px',
      'animation-duration:' + (Math.random() * 8 + 6) + 's',
      'animation-delay:'    + (Math.random() * 6) + 's',
    ].join(';');
    particleContainer.appendChild(p);

    // Remove after animation to prevent DOM bloat
    p.addEventListener('animationend', function () {
      p.remove();
    });
  }

  // Spawn particles in bursts
  function spawnParticles() {
    for (let i = 0; i < 18; i++) {
      setTimeout(createParticle, i * 200);
    }
  }
  spawnParticles();
  setInterval(spawnParticles, 10000);

  /* ----------------------------------------------------------------
     3. SCROLL-TRIGGERED FADE-IN ANIMATIONS
  ---------------------------------------------------------------- */
  const fadeTargets = [
    '.pillar-card',
    '.problem-card',
    '.solution-banner',
    '.step-item',
    '.category-card',
    '.audience-card',
    '.trust-item',
    '.about-grid',
    '.section-title',
    '.section-intro',
    '.stat-item',
  ];

  // Add .fade-in class to all target elements
  fadeTargets.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (el) {
      el.classList.add('fade-in');
      // Respect data-delay for staggered entrances
      const delay = el.getAttribute('data-delay');
      if (delay) {
        el.style.transitionDelay = delay + 'ms';
      }
    });
  });

  // IntersectionObserver to trigger visibility
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.fade-in').forEach(function (el) {
    observer.observe(el);
  });

  /* ----------------------------------------------------------------
     4. COUNTER ANIMATIONS (stats bar)
  ---------------------------------------------------------------- */
  const statItems = document.querySelectorAll('.stats-grid .stat-item');
  let countersStarted = false;

  function animateCounter(el, target, suffix, prefix) {
    const duration  = 1800;
    const start     = performance.now();
    const isDecimal = String(target).includes('.');
    const decimals  = isDecimal ? 1 : 0;

    function update(now) {
      const elapsed  = Math.min(now - start, duration);
      const progress = easeOutQuart(elapsed / duration);
      const current  = progress * target;

      el.textContent = (prefix || '') + current.toFixed(decimals) + (suffix || '');

      if (elapsed < duration) {
        requestAnimationFrame(update);
      } else {
        el.textContent = (prefix || '') + target.toFixed(decimals) + (suffix || '');
      }
    }
    requestAnimationFrame(update);
  }

  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  const statsObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !countersStarted) {
          countersStarted = true;

          // Revenue: $270M+
          animateCounter(document.getElementById('stat-revenue'), 270, 'M+', '$');
          // Doctors: 300+
          animateCounter(document.getElementById('stat-docs'), 300, '+', '');
          // Years: 12+
          animateCounter(document.getElementById('stat-years'), 12, '+', '');
          // Clinics: 18
          animateCounter(document.getElementById('stat-states'), 18, '', '');

          statsObserver.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );

  const statsBar = document.querySelector('.stats-bar');
  if (statsBar) statsObserver.observe(statsBar);

  /* ----------------------------------------------------------------
     5. ACTIVE NAV LINK highlighting on scroll
  ---------------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  function updateActiveNav() {
    let current = '';
    sections.forEach(function (section) {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navAnchors.forEach(function (a) {
      a.style.color = '';
      const href = a.getAttribute('href').replace('#', '');
      if (href === current) {
        a.style.color = 'var(--gold)';
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  /* ----------------------------------------------------------------
     6. SMOOTH ANCHOR SCROLL with offset for fixed nav
  ---------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = navbar.offsetHeight + 16;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ----------------------------------------------------------------
     7. GOLD SHIMMER on hover for section titles
  ---------------------------------------------------------------- */
  document.querySelectorAll('.section-title .gold').forEach(function (el) {
    el.style.backgroundImage    = 'linear-gradient(135deg, #C9A84C 0%, #E2C97E 50%, #B8962E 100%)';
    el.style.webkitBackgroundClip = 'text';
    el.style.backgroundClip    = 'text';
    el.style.webkitTextFillColor = 'transparent';
    el.style.color              = 'transparent';
    el.style.backgroundSize    = '200% auto';
    el.style.transition        = 'background-position 0.6s ease';

    el.closest('.section-title').addEventListener('mouseenter', function () {
      el.style.backgroundPosition = 'right center';
    });
    el.closest('.section-title').addEventListener('mouseleave', function () {
      el.style.backgroundPosition = 'left center';
    });
  });

  /* ----------------------------------------------------------------
     8. HERO — subtle parallax on mouse move
  ---------------------------------------------------------------- */
  const heroContent = document.querySelector('.hero-content');
  document.getElementById('hero').addEventListener('mousemove', function (e) {
    if (window.innerWidth < 768) return;
    const cx = window.innerWidth  / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;
    heroContent.style.transform = 'translate(' + (dx * -8) + 'px, ' + (dy * -5) + 'px)';
  });
  document.getElementById('hero').addEventListener('mouseleave', function () {
    heroContent.style.transform = '';
  });

  /* ----------------------------------------------------------------
     9. CURRENT YEAR in footer
  ---------------------------------------------------------------- */
  const yearEls = document.querySelectorAll('.footer-bottom p');
  yearEls.forEach(function (el) {
    el.innerHTML = el.innerHTML.replace('2026', new Date().getFullYear());
  });

  /* ----------------------------------------------------------------
     10. SCORE EXAMPLE — animated bars on scroll
  ---------------------------------------------------------------- */
  const barFills = document.querySelectorAll('.se-bar-fill');
  const barObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          barObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  barFills.forEach(function (bar) { barObserver.observe(bar); });

})();
