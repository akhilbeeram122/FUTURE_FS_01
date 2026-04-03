// ===== TYPING EFFECT =====
const phrases = [
  'Data Science Student.',
  'Full Stack Developer.',
  'Problem Solver.',
  'Open Source Enthusiast.'
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById('typed');

function typeEffect() {
  const current = phrases[phraseIndex];

  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex--);
  } else {
    typedEl.textContent = current.substring(0, charIndex++);
  }

  if (!isDeleting && charIndex > current.length) {
    setTimeout(() => {
      isDeleting = true;
      typeEffect();
    }, 2000);
    return;
  }

  if (isDeleting && charIndex < 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(typeEffect, 500);
    return;
  }

  setTimeout(typeEffect, isDeleting ? 40 : 90);
}

typeEffect();

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');

function handleScroll() {
  const scrollY = window.scrollY;

  // Toggle navbar background
  navbar.classList.toggle('scrolled', scrollY > 50);

  // Active nav link
  let current = '';
  sections.forEach(section => {
    if (scrollY >= section.offsetTop - 150) {
      current = section.getAttribute('id');
    }
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}

window.addEventListener('scroll', handleScroll, { passive: true });

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', navLinks.classList.contains('open'));
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// ===== INTERSECTION OBSERVER (fade-in animations) =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ===== COUNTER ANIMATION =====
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-target'));
      let count = 0;
      const duration = 1500;
      const increment = target / (duration / 30);

      const timer = setInterval(() => {
        count += increment;
        if (count >= target) {
          el.textContent = target;
          clearInterval(timer);
        } else {
          el.textContent = Math.floor(count);
        }
      }, 30);

      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(el => counterObserver.observe(el));

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const btn = this.querySelector('.btn-submit');
  const originalText = btn.innerHTML;

  btn.innerHTML = '✓ Message Sent!';
  btn.style.background = '#2d6a4f';

  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.style.background = '';
    this.reset();
  }, 3000);
});

// ===== SMOOTH REVEAL ON LOAD =====
window.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.6s ease';

  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});
