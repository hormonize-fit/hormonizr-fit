/* ============================================
   HORMONIZE – Main JavaScript
   GSAP Animations, Parallax, Interactions
   ============================================ */

// ===== Preloader =====
window.addEventListener('load', () => {
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    preloader.classList.add('hidden');
    setTimeout(() => {
      preloader.style.display = 'none';
      initAnimations();
    }, 600);
  }, 2200);
});

// ===== Navigation =====
const navbar = document.getElementById('navbar');
const navHamburger = document.getElementById('navHamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

navHamburger.addEventListener('click', () => {
  navHamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navHamburger.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 200;
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
    if (navLink) {
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLink.classList.add('active');
      } else {
        navLink.classList.remove('active');
      }
    }
  });
});

// ===== GSAP Animations =====
function initAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // Hero entrance
  const heroTl = gsap.timeline({ delay: 0.2 });
  heroTl
    .from('.hero-badge', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' })
    .from('.hero-title', { opacity: 0, y: 50, duration: 1, ease: 'power3.out' }, '-=0.4')
    .from('.hero-subtitle', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' }, '-=0.5')
    .from('.hero-stats', { opacity: 0, y: 20, duration: 0.6, ease: 'power2.out' }, '-=0.3')
    .from('.hero-cta-group', { opacity: 0, y: 20, duration: 0.6, ease: 'power2.out' }, '-=0.3')
    .from('.hero-scroll-indicator', { opacity: 0, y: 20, duration: 0.5, ease: 'power2.out' }, '-=0.2');

  // Hero stat counter animation
  document.querySelectorAll('.hero-stat-number').forEach(stat => {
    const count = parseInt(stat.dataset.count);
    const suffix = stat.textContent.includes('+') ? '+' : stat.textContent.includes('%') ? '%' : '';
    animateCounter(stat, 0, count, 2000, suffix);
  });

  // Floating icons
  gsap.utils.toArray('.float-icon').forEach((icon, i) => {
    gsap.to(icon, {
      y: `random(-25, 25)`,
      x: `random(-10, 10)`,
      rotation: `random(-10, 10)`,
      duration: `random(4, 7)`,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: i * 0.5
    });
  });

  // ===== Parallax =====
  gsap.to('#heroBg', {
    yPercent: -20,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
  });

  gsap.to('#testimonialsBg', {
    yPercent: -15,
    ease: 'none',
    scrollTrigger: { trigger: '.testimonials', start: 'top bottom', end: 'bottom top', scrub: 1 }
  });

  // ===== Reveal Animations =====
  gsap.utils.toArray('.reveal').forEach(el => {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 60%', toggleActions: 'play none none reverse' }
    });
  });

  gsap.utils.toArray('.reveal-left').forEach(el => {
    gsap.to(el, {
      opacity: 1, x: 0, duration: 1.2, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 60%', toggleActions: 'play none none reverse' }
    });
  });

  gsap.utils.toArray('.reveal-right').forEach(el => {
    gsap.to(el, {
      opacity: 1, x: 0, duration: 1.2, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 60%', toggleActions: 'play none none reverse' }
    });
  });

  gsap.utils.toArray('.reveal-scale').forEach((el, i) => {
    gsap.to(el, {
      opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.2)',
      delay: i * 0.1,
      scrollTrigger: { trigger: el, start: 'top 88%', end: 'top 60%', toggleActions: 'play none none reverse' }
    });
  });

  // About features stagger
  gsap.from('.about-feature', {
    opacity: 0, y: 20, duration: 0.5, stagger: 0.12, ease: 'power2.out',
    scrollTrigger: { trigger: '.about-features', start: 'top 85%', toggleActions: 'play none none reverse' }
  });

  // About badge counter
  ScrollTrigger.create({
    trigger: '.about-image-badge',
    start: 'top 90%',
    onEnter: () => {
      const badge = document.querySelector('.badge-number');
      if (badge && !badge.dataset.animated) {
        badge.dataset.animated = 'true';
        animateCounter(badge, 0, 100, 2000, '+');
      }
    }
  });

  // Program cards stagger
  gsap.utils.toArray('.program-card').forEach((card, i) => {
    gsap.to(card, {
      opacity: 1, scale: 1, duration: 0.7,
      delay: i * 0.1,
      ease: 'back.out(1.1)',
      scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none reverse' }
    });
  });

  // Testimonial cards stagger
  gsap.utils.toArray('.testimonial-card').forEach((card, i) => {
    gsap.to(card, {
      opacity: 1, y: 0, duration: 0.8, delay: i * 0.2, ease: 'power3.out',
      scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none reverse' }
    });
  });

  // Contact details stagger
  gsap.from('.contact-detail', {
    opacity: 0, x: -30, duration: 0.6, stagger: 0.15, ease: 'power2.out',
    scrollTrigger: { trigger: '.contact-details', start: 'top 85%', toggleActions: 'play none none reverse' }
  });

  // ===== 3D tilt on pricing cards =====
  document.querySelectorAll('.pricing-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 25;
      const rotateY = (centerX - x) / 25;
      const isFeatured = card.classList.contains('featured');
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) ${isFeatured ? 'scale(1.03)' : ''} translateY(-10px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = card.classList.contains('featured') ? 'scale(1.03)' : '';
    });
  });

  // ===== 3D tilt on program cards =====
  document.querySelectorAll('.program-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 30;
      const rotateY = (centerX - x) / 30;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ===== Counter Animation =====
function animateCounter(element, start, end, duration, suffix) {
  suffix = suffix || '';
  let startTime = null;
  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(start + (end - start) * eased);
    element.textContent = value + suffix;
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }
  requestAnimationFrame(step);
}

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  });
});

// ===== Contact Form =====
function handleSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('form-submit-btn');
  const originalText = btn.innerHTML;

  btn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite">
      <path d="M21 12a9 9 0 1 1-6.219-8.56"></path>
    </svg>
    Sending...
  `;
  btn.style.pointerEvents = 'none';

  setTimeout(() => {
    btn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
      Message Sent!
    `;
    btn.style.background = 'linear-gradient(135deg, #2A5F4E, #3A7A66)';

    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.pointerEvents = '';
      btn.style.background = '';
      e.target.reset();
    }, 2500);
  }, 1500);
}

// Spin animation
const style = document.createElement('style');
style.textContent = `@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`;
document.head.appendChild(style);
