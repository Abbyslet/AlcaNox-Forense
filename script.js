(() => {
  const menuToggle = document.querySelector('#menuToggle');
  const nav = document.querySelector('#primaryNav');
  const revealTargets = document.querySelectorAll('[data-reveal]');
  const hero = document.querySelector('.forensics-hero');
  const layers = document.querySelector('.forensics-layer-stack');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (hero && layers) {
    let current = 0;
    let target = 0;
    let frame = 0;
    const render = () => {
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.001) current = target;
      layers.style.setProperty('--scroll-progress', current.toFixed(4));
      if (current !== target) frame = window.requestAnimationFrame(render);
      else frame = 0;
    };
    const updateLayers = () => {
      const visual = document.querySelector('.forensics-visual');
      const scrollRange = Math.max(window.innerHeight * 0.65, 1);
      const anchor = visual.offsetTop + visual.offsetHeight * 0.15 - window.innerHeight * 0.52;
      target = reducedMotion.matches ? 0 : Math.min(1, Math.max(0, (window.scrollY - Math.max(0, anchor)) / scrollRange));
      if (!frame) frame = window.requestAnimationFrame(render);
    };
    window.addEventListener('scroll', updateLayers, { passive: true });
    window.addEventListener('resize', updateLayers);
    reducedMotion.addEventListener?.('change', updateLayers);
    updateLayers();
  }

  if (menuToggle && nav) {
    const openMenuLabel = document.documentElement.lang === 'en' ? 'Open menu' : 'Abrir menú';
    const closeMenuLabel = document.documentElement.lang === 'en' ? 'Close menu' : 'Cerrar menú';
    const closeMenu = () => {
      nav.classList.remove('is-open');
      menuToggle.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.querySelector('.sr-only').textContent = openMenuLabel;
    };
    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      menuToggle.classList.toggle('is-open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.querySelector('.sr-only').textContent = isOpen ? closeMenuLabel : openMenuLabel;
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        closeMenu();
      });
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        menuToggle.focus();
      }
    });
    document.addEventListener('click', (event) => {
      if (nav.classList.contains('is-open') && !nav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1060) closeMenu();
    });
  }

  // Revelar el contenido de forma gradual sin ocultarlo si JavaScript no está disponible.
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const animatedElements = document.querySelectorAll('.forensic-intro-inner, .forensic-work .section-heading, .work-row, .report-layout, .forensic-questions .editorial-content, .contact-layout');
    const motionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('motion-visible');
        motionObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
    animatedElements.forEach((element) => {
      element.classList.add('motion-reveal');
      motionObserver.observe(element);
    });
  }

  if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealTargets.forEach((element) => element.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.13 });

  revealTargets.forEach((element) => observer.observe(element));
})();
