/* ==============================================
   Igreja Comunidade da Graça
   main.js
   ============================================== */

/* =============================================
   NAV — shadow on scroll
   ============================================= */
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('nav--scrolled', window.scrollY > 40);
}, { passive: true });

/* =============================================
   SCROLL REVEAL
   ============================================= */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = Number(entry.target.dataset.delay || 0);
      setTimeout(() => entry.target.classList.add('reveal--visible'), delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => revealObserver.observe(el));

/* =============================================
   FOOTER — DYNAMIC YEAR
   ============================================= */
const yearEl = document.getElementById('js-year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
