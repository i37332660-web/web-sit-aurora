(() => {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const nav = document.querySelector('.main-nav');
  const liquid = nav.querySelector('.nav-liquid');
  function placeLiquid() {
    const tab = nav.querySelector('[aria-current]');
    if (!tab) return;
    const inset = 0;
    const left = tab.offsetLeft - inset;
    const width = tab.offsetWidth + 2 * inset;
    liquid.style.setProperty('--tab-x', left + 'px');
    liquid.style.setProperty('--tab-width', width + 'px');
    liquid.style.setProperty('--tab-y', tab.offsetTop + tab.offsetHeight / 2 + 'px');
  }
  placeLiquid();
  requestAnimationFrame(() => requestAnimationFrame(() => liquid.classList.add('ready')));
  window.addEventListener('hashchange', placeLiquid);
  new ResizeObserver(placeLiquid).observe(nav);
  document.fonts.ready.then(placeLiquid);

  const hover = matchMedia('(any-hover: hover)');
  const cards = document.querySelectorAll('.countdown, .social-card, .step-card, .dm-install-card, .dm-connect-field');

  for (const card of cards) {
    const tilts = card.classList.contains('countdown');
    function clearSpotlight() {
      card.classList.remove('has-spotlight');
      if (tilts) {
        card.style.removeProperty('--tilt-x');
        card.style.removeProperty('--tilt-y');
      }
    }

    card.addEventListener('pointermove', (event) => {
      if (!motion.matches || !hover.matches || event.pointerType === 'touch') return;

      const bounds = card.getBoundingClientRect();
      if (tilts) {
        const x = Math.max(-1, Math.min(1, 2 * (event.clientX - bounds.left) / bounds.width - 1));
        const y = Math.max(-1, Math.min(1, 2 * (event.clientY - bounds.top) / bounds.height - 1));
        card.style.setProperty('--tilt-x', `${-y * 4}deg`);
        card.style.setProperty('--tilt-y', `${x * 6}deg`);
      }
      card.style.setProperty('--spotlight-x', `${event.clientX - bounds.left}px`);
      card.style.setProperty('--spotlight-y', `${event.clientY - bounds.top}px`);
      card.classList.add('has-spotlight');
    });
    card.addEventListener('pointerleave', clearSpotlight);
    card.addEventListener('pointercancel', clearSpotlight);
    motion.addEventListener('change', clearSpotlight);
    hover.addEventListener('change', clearSpotlight);
  }

  const scene = document.body;
  let frame = 0;
  let offsetX = 0;
  let offsetY = 0;

  function updateAtmosphere() {
    frame = 0;
    scene.style.setProperty('--ambient-x', `${offsetX}px`);
    scene.style.setProperty('--ambient-y', `${offsetY}px`);
  }

  window.addEventListener('pointermove', (event) => {
    if (!motion.matches || !hover.matches || event.pointerType === 'touch') return;

    offsetX = (event.clientX / window.innerWidth - 0.5) * 130;
    offsetY = (event.clientY / window.innerHeight - 0.5) * 90;
    if (!frame) frame = requestAnimationFrame(updateAtmosphere);
  }, { passive: true });

  function resetAtmosphere() {
    offsetX = 0;
    offsetY = 0;
    if (!frame) frame = requestAnimationFrame(updateAtmosphere);
  }

  document.documentElement.addEventListener('pointerleave', resetAtmosphere);
  window.addEventListener('blur', resetAtmosphere);
  motion.addEventListener('change', resetAtmosphere);
  hover.addEventListener('change', resetAtmosphere);

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (motion.matches) entry.target.classList.add('heading-reveal');
      }
    }, { threshold: 0.2 });

    const headings = document.querySelectorAll('.home-content h2, .download-steps h2');

    const revealCards = [...document.querySelectorAll(
      '.mosaic-tile, .social-card, .step-card, .countdown, .dm-install-card, .dm-connect-field, .dm-faq-list details, .buyer-panel'
    )];
    for (const widget of document.querySelectorAll('maj-dm-store')) {
      if (widget.shadowRoot) revealCards.push(...widget.shadowRoot.querySelectorAll('.topup-panel, .calculated'));
    }
    const animations = new WeakMap();
    const cardObserver = new IntersectionObserver((entries) => {
      let stagger = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;

        const card = entry.target;
        cardObserver.unobserve(card);
        card.classList.remove('card-reveal-pending');
        if (!motion.matches) continue;

        const animation = card.animate([
          { opacity: card.classList.contains('mosaic-tile') ? 0 : .14, translate: '0 42px', scale: '.94' },
          { opacity: 1, translate: '0 -3px', scale: '1.008', offset: .76 },
          { opacity: 1, translate: '0 0', scale: '1' }
        ], { duration: 390, delay: Math.min(stagger, 3) * 45, easing: 'cubic-bezier(.2,.7,.25,1)', fill: 'backwards' });
        animations.set(card, animation);
        card.classList.add('card-reveal');
        stagger += 1;
      }
    }, { threshold: 0.12 });

    let activePage;
    function configureCardReveal() {
      activePage = document.querySelector('[data-page]:not([hidden])');
      observer.disconnect();
      observer.takeRecords();
      for (const heading of headings) {
        heading.classList.remove('heading-reveal');
        if (motion.matches && activePage?.contains(heading)) observer.observe(heading);
      }
      cardObserver.disconnect();
      cardObserver.takeRecords();
      for (const card of revealCards) {
        animations.get(card)?.cancel();
        card.classList.remove('card-reveal');
        const pending = motion.matches && activePage?.contains(card.getRootNode().host || card);
        card.classList.toggle('card-reveal-pending', pending);
        if (pending) cardObserver.observe(card);
      }
    }

    configureCardReveal();
    window.addEventListener('hashchange', () => {
      if (activePage !== document.querySelector('[data-page]:not([hidden])')) configureCardReveal();
    });
    motion.addEventListener('change', configureCardReveal);
  }
})();

