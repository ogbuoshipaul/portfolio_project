/* Enhanced interactions for the Crimson Monochrome portfolio */
/* Make sure this file is loaded after DOM is ready (index.html does that). */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------ Mobile menu toggle ------------------ */
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
      nav.style.flexDirection = 'column';
      nav.style.gap = '12px';
      nav.style.background = 'rgba(255,255,255,0.02)';
      nav.style.padding = '12px';
      nav.style.borderRadius = '10px';
      nav.style.position = 'absolute';
      nav.style.right = '6%';
      nav.style.top = '64px';
    });
  }

  /* ------------------ Fade-up on scroll (IntersectionObserver) ------------------ */
  const fadeEls = document.querySelectorAll('.fade-up, .glass, .skill-card, .portfolio-card, .portrait, .hero-left');
  const fadeIO = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) en.target.classList.add('visible');
    });
  }, { threshold: 0.12 });

  fadeEls.forEach(el => fadeIO.observe(el));

  /* ------------------ Skill bar animation ------------------ */
  const fills = document.querySelectorAll('.fill');
  const fillIO = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = el.dataset.fill || el.getAttribute('data-fill') || el.style.width || '70%';
      el.style.width = target;
      obs.unobserve(el);
    });
  }, { threshold: 0.25 });
  fills.forEach(f => fillIO.observe(f));

  /* ------------------ Testimonials carousel (sliding) ------------------ */
  (function initCarousel() {
    const wrap = document.querySelector('.carousel-wrap');
    if (!wrap) return;
    const carousel = wrap.querySelector('.carousel');
    const slides = carousel.children;
    let idx = 0;
    let slideW = wrap.clientWidth;

    // set widths
    function layout() {
      slideW = wrap.clientWidth;
      Array.from(slides).forEach(slide => slide.style.minWidth = `${slideW}px`);
      carousel.style.transform = `translateX(-${idx * slideW}px)`;
    }
    layout();
    window.addEventListener('resize', layout);

    function show(i) {
      idx = (i + slides.length) % slides.length;
      carousel.style.transition = 'transform 700ms cubic-bezier(.2,.9,.3,1)';
      carousel.style.transform = `translateX(-${idx * slideW}px)`;
    }

    const nextBtn = wrap.querySelector('.carousel-next');
    const prevBtn = wrap.querySelector('.carousel-prev');
    if (nextBtn) nextBtn.addEventListener('click', () => { show(idx + 1); resetAuto(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { show(idx - 1); resetAuto(); });

    // autoplay
    let auto = setInterval(() => show(idx + 1), 5200);
    function resetAuto() {
      clearInterval(auto);
      auto = setInterval(() => show(idx + 1), 5200);
    }

    // touch support
    let startX = 0, dx = 0;
    carousel.addEventListener('touchstart', e => {
      startX = e.touches[0].clientX; carousel.style.transition = 'none';
    });
    carousel.addEventListener('touchmove', e => {
      dx = e.touches[0].clientX - startX;
      carousel.style.transform = `translateX(${ -idx * slideW + dx }px)`;
    });
    carousel.addEventListener('touchend', () => {
      if (Math.abs(dx) > 60) {
        if (dx > 0) show(idx - 1); else show(idx + 1);
      } else show(idx);
      dx = 0; resetAuto();
    });

    // initial show
    show(0);
  })();

  /* ------------------ Smooth nav scroll and active link highlight ------------------ */
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = Array.from(document.querySelectorAll('section[id]'));
  navLinks.forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const id = a.getAttribute('href');
      const target = document.querySelector(id);
      if (!target) return;
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      navLinks.forEach(l => l.classList.remove('active'));
      a.classList.add('active');
    });
  });

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${en.target.id}`));
      }
    });
  }, { threshold: 0.45 });

  sections.forEach(s => navObserver.observe(s));

  /* ------------------ Portfolio card keyboard/enter open (accessibility) ------------------ */
  document.querySelectorAll('.portfolio-card').forEach(card => {
    const link = card.querySelector('a') || card.closest('a');
    card.setAttribute('tabindex', '0');
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const a = card.closest('a') || card.querySelector('a');
        if (a && a.href) window.open(a.href, '_blank', 'noopener');
      }
    });
  });

  /* ------------------ Contact form demo handler ------------------ */
  const form = document.getElementById('contactForm');
  if (form) {
    const status = document.getElementById('form-status');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.textContent = 'Sending message...';
      setTimeout(() => {
        status.textContent = 'Message sent (demo)! I will get back to you soon.';
        form.reset();
        setTimeout(() => status.textContent = '', 4200);
      }, 900);
    });
  }

}); // DOMContentLoaded
