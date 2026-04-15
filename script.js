// =====================================================
// MAMITAS EVENTI — Script
// =====================================================

// --- Nav scroll ------------------------------------
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// --- Mobile menu ----------------------------------
const burger = document.getElementById('burger');
const mob    = document.getElementById('mob');

burger.addEventListener('click', () => {
  mob.classList.add('open');
  document.body.style.overflow = 'hidden';
});

function closeMob() {
  mob.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMob();
});

// --- Form submit -----------------------------------
function submitForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.form__submit');
  const orig = btn.textContent;

  btn.textContent = 'Richiesta inviata ✓';
  btn.style.background = '#2a7a4a';
  btn.style.boxShadow = '0 4px 18px rgba(42,122,74,.3)';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = orig;
    btn.style.background = '';
    btn.style.boxShadow = '';
    btn.disabled = false;
    e.target.reset();
  }, 4000);
}

// --- Scroll reveal --------------------------------
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.transition = 'opacity .65s ease, transform .65s ease';
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
  '.numero, .room, .ecard, .pack, .testi, .gal__item, .rc__item, .aside__card'
).forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(22px)';
  // stagger within parent
  const delay = (i % 4) * 80;
  el.style.transitionDelay = delay + 'ms';
  io.observe(el);
});

// --- Active nav on scroll -------------------------
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 110) cur = s.id;
  });
  document.querySelectorAll('.nav__links a').forEach(a => {
    a.style.color = a.getAttribute('href') === `#${cur}` ? 'var(--gold-lt)' : '';
  });
}, { passive: true });
