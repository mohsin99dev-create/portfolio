/* ============================================================
   MOHSIN ALI — PORTFOLIO  |  main.js
   ============================================================ */

/* ── EmailJS (replace with your real IDs) ─────────────────── */
try {
  emailjs.init('YOUR_PUBLIC_KEY'); // ← paste your EmailJS public key
} catch (e) {
  console.warn("EmailJS failed to load or initialize:", e);
}

/* ── Custom Cursor ─────────────────────────────────────────── */
const dot     = document.getElementById('cursor-dot');
const outline = document.getElementById('cursor-outline');
let mouseX = 0, mouseY = 0;
let outlineX = 0, outlineY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
});

function animateOutline() {
  // Lerp position for outline (0.15 creates a smooth lag)
  outlineX += (mouseX - outlineX) * 0.15;
  outlineY += (mouseY - outlineY) * 0.15;
  outline.style.transform = `translate3d(${outlineX}px, ${outlineY}px, 0)`;
  requestAnimationFrame(animateOutline);
}
animateOutline();

document.querySelectorAll('a, button, .color-opt, .nav__toggle, .nav__close, .accordion__header').forEach(el => {
  el.addEventListener('mouseenter', () => outline.classList.add('hover'));
  el.addEventListener('mouseleave', () => outline.classList.remove('hover'));
});

/* ── Header — scroll style change ─────────────────────────── */
const header = document.getElementById('header');
const scrollUp = document.getElementById('scroll-up');

window.addEventListener('scroll', () => {
  if (header) header.classList.toggle('scrolled', window.scrollY > 40);
  if (scrollUp) scrollUp.classList.toggle('show', window.scrollY > 300);
  setActiveLink();
});

/* ── Mobile Nav ────────────────────────────────────────────── */
const navMenu   = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose  = document.getElementById('nav-close');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => navMenu.classList.add('open'));
}
if (navClose && navMenu) {
  navClose.addEventListener('click',  () => navMenu.classList.remove('open'));
}

document.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    if (navMenu) navMenu.classList.remove('open');
  });
});

/* ── Active Link on Scroll ─────────────────────────────────── */
function setActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav__link');
  sections.forEach(sec => {
    const top    = sec.offsetTop - 120;
    const bottom = top + sec.offsetHeight;
    if (window.scrollY >= top && window.scrollY < bottom) {
      links.forEach(l => l.classList.remove('active-link'));
      const active = document.querySelector('.nav__link[href="#' + sec.id + '"]');
      if (active) active.classList.add('active-link');
    }
  });
}

/* ── Typed.js ──────────────────────────────────────────────── */
try {
  new Typed('#typed', {
    strings: [
      'ML Engineer',
      'Computer Vision Dev',
      'Full-Stack Developer',
      'Deep Learning Enthusiast'
    ],
    typeSpeed:    60,
    backSpeed:    35,
    backDelay:    1800,
    startDelay:   500,
    loop:         true,
    showCursor:   true,
    cursorChar:   '|'
  });
} catch (e) {
  console.warn("Typed.js failed to initialize:", e);
}

/* ── Swiper ────────────────────────────────────────────────── */
try {
  new Swiper('.works__swiper', {
    slidesPerView:  1,
    spaceBetween:   24,
    loop:           true,
    grabCursor:     true,
    pagination:     { el: '.swiper-pagination', clickable: true, dynamicBullets: true },
    navigation:     { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    breakpoints: {
      640:  { slidesPerView: 1 },
      900:  { slidesPerView: 2 },
      1200: { slidesPerView: 3 }
    }
  });
} catch (e) {
  console.warn("Swiper failed to initialize:", e);
}

/* ── Services Accordion ────────────────────────────────────── */
document.querySelectorAll('.accordion__header').forEach(header => {
  header.addEventListener('click', () => {
    const item = header.parentElement;
    const isActive = item.classList.contains('active');
    
    // Close all items
    document.querySelectorAll('.accordion__item').forEach(i => {
      i.classList.remove('active');
      const arrow = i.querySelector('.accordion__arrow');
      if (arrow) arrow.className = 'ri-arrow-down-s-line accordion__arrow';
    });
    
    // Toggle active on clicked item
    if (!isActive) {
      item.classList.add('active');
      const arrow = header.querySelector('.accordion__arrow');
      if (arrow) arrow.className = 'ri-arrow-up-s-line accordion__arrow';
    }
  });
});

/* ── Color Switcher ────────────────────────────────────────── */
const switcherBtn = document.getElementById('color-switcher-btn');
const colorPanel  = document.getElementById('color-panel');

if (switcherBtn && colorPanel) {
  switcherBtn.addEventListener('click', () => colorPanel.classList.toggle('open'));
  document.addEventListener('click', e => {
    if (!e.target.closest('.color-switcher')) colorPanel.classList.remove('open');
  });
}

document.querySelectorAll('.color-opt').forEach(opt => {
  opt.addEventListener('click', () => {
    const color = opt.dataset.color;
    applyColor(color);
    localStorage.setItem('portfolio-accent', color);
  });
});

function applyColor(color) {
  const root = document.documentElement;
  root.style.setProperty('--accent', color);
  root.style.setProperty('--accent-dim', hexToRgba(color, 0.15));
  root.style.setProperty('--accent-glow', hexToRgba(color, 0.25));
}

function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1,3), 16);
  const g = parseInt(hex.slice(3,5), 16);
  const b = parseInt(hex.slice(5,7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

// restore saved color
const saved = localStorage.getItem('portfolio-accent');
if (saved) applyColor(saved);

/* ── ScrollReveal ──────────────────────────────────────────── */
try {
  const sr = ScrollReveal({
    origin:   'bottom',
    distance: '40px',
    duration: 900,
    delay:    100,
    easing:   'ease',
    reset:    false
  });

  sr.reveal('.home__text',        { delay: 100 });
  sr.reveal('.home__about',       { delay: 150 });
  sr.reveal('.about__info',       { origin: 'left' });
  sr.reveal('.about__edu',        { origin: 'right', delay: 150 });
  sr.reveal('.timeline__item',    { interval: 150 });
  sr.reveal('.exp-card',          { interval: 150 });
  sr.reveal('.work-card',         { interval: 100 });
  sr.reveal('.accordion__item',   { interval: 100 });
  sr.reveal('.skill-cat',         { interval: 150 });
  sr.reveal('.cert-card',         { interval: 150 });
  sr.reveal('.contact__info',     { origin: 'left' });
  sr.reveal('.contact__form',     { origin: 'right', delay: 150 });
} catch (e) {
  console.warn("ScrollReveal failed to initialize:", e);
}

/* ── Contact Form ──────────────────────────────────── */
const form      = document.getElementById('contact-form');
const btnText   = document.getElementById('btn-text');
const btnIcon   = document.getElementById('btn-icon');
const formStatus = document.getElementById('form-status');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    btnText.textContent = 'Sending…';
    btnIcon.className   = 'ri-loader-4-line';

    // Simulate successful send if EmailJS has default or empty public key
    const isMock = typeof emailjs === 'undefined' || 
                   !emailjs.sendForm || 
                   !emailjs.init || 
                   emailjs.init.toString().includes('YOUR_PUBLIC_KEY') ||
                   (localStorage.getItem('emailjs-mock') === 'true');

    if (isMock) {
      setTimeout(() => {
        formStatus.textContent = '✅ Message sent (Mock Mode)! Configure EmailJS in main.js to receive real emails.';
        formStatus.className   = 'form__status success';
        form.reset();
        btnText.textContent = 'Send Message';
        btnIcon.className   = 'ri-arrow-right-line';
        setTimeout(() => { formStatus.textContent = ''; formStatus.className = 'form__status'; }, 6000);
      }, 1000);
      return;
    }

    emailjs.sendForm(
      'YOUR_SERVICE_ID',   // ← your EmailJS service ID
      'YOUR_TEMPLATE_ID',  // ← your EmailJS template ID
      form
    ).then(() => {
      formStatus.textContent = '✅ Message sent! I\'ll reply soon.';
      formStatus.className   = 'form__status success';
      form.reset();
      btnText.textContent = 'Send Message';
      btnIcon.className   = 'ri-arrow-right-line';
    }).catch(err => {
      console.error(err);
      formStatus.textContent = '❌ Something went wrong. Please email me directly.';
      formStatus.className   = 'form__status error';
      btnText.textContent = 'Send Message';
      btnIcon.className   = 'ri-arrow-right-line';
    });

    setTimeout(() => { formStatus.textContent = ''; formStatus.className = 'form__status'; }, 6000);
  });
}
