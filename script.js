// ===== FALLBACK FOTO DO PROFESSOR =====
document.querySelectorAll('.about-photo-img').forEach((img) => {
  img.onerror = function () {
    this.closest('.about-photo-wrap').classList.add('has-fallback');
  };
  if (img.complete && img.naturalWidth === 0) {
    img.closest('.about-photo-wrap').classList.add('has-fallback');
  }
});

// ===== VÍDEO PROFESSOR =====
const professorVideo = document.getElementById('professorVideo');
const videoPlayOverlay = document.getElementById('videoPlayOverlay');
const videoPlayBtn = document.getElementById('videoPlayBtn');
if (professorVideo && videoPlayOverlay) {
  function showOverlay() {
    videoPlayOverlay.classList.remove('is-hidden');
  }
  function hideOverlay() {
    videoPlayOverlay.classList.add('is-hidden');
  }
  videoPlayOverlay.addEventListener('click', () => {
    professorVideo.play();
    hideOverlay();
  });
  if (videoPlayBtn) {
    videoPlayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      professorVideo.play();
      hideOverlay();
    });
  }
  professorVideo.addEventListener('pause', showOverlay);
  professorVideo.addEventListener('ended', showOverlay);
}

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });
// ===== NAVBAR MOBILE TOGGLE =====
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');
navToggle.addEventListener('click', () => {
  navMobile.classList.toggle('open');
  const icon = navToggle.querySelector('i');
  if (icon) {
    icon.className = navMobile.classList.contains('open') ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  }
});
// ===== SMOOTH SCROLL =====
function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  navMobile.classList.remove('open');
  const icon = navToggle.querySelector('i');
  if (icon) icon.className = 'fa-solid fa-bars';
}
// ===== PARALLAX HERO =====
const heroImage = document.querySelector('.hero-image');
const heroBg = document.getElementById('heroBg');
const PARALLAX_FACTOR = 0.35;
window.addEventListener('scroll', () => {
  const y = window.scrollY * PARALLAX_FACTOR;
  if (heroImage) heroImage.style.transform = `translate3d(0, ${y}px, 0)`;
  if (heroBg) heroBg.style.transform = `translate3d(0, ${y}px, 0)`;
}, { passive: true });
// ===== ANIMATED STATS COUNTER =====
const statNumbers = document.querySelectorAll('.stat-number');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      const duration = 2000;
      const steps = 60;
      const increment = target / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          el.textContent = target.toLocaleString() + suffix;
          clearInterval(timer);
        } else {
          el.textContent = Math.floor(current).toLocaleString() + suffix;
        }
      }, duration / steps);
      statsObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
statNumbers.forEach(el => statsObserver.observe(el));
// ===== URGENCY SLOT COUNTER =====
const slotCounter = document.getElementById('slotCounter');
const urgencyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      let current = 12;
      const timer = setInterval(() => {
        current -= 1;
        if (current <= 3) {
          slotCounter.textContent = '03';
          clearInterval(timer);
        } else {
          slotCounter.textContent = String(current).padStart(2, '0');
        }
      }, 200);
      urgencyObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
if (slotCounter) urgencyObserver.observe(slotCounter);
// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll('.scroll-reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealElements.forEach(el => revealObserver.observe(el));
// ===== MOBILE STICKY BAR =====
const mobileStickyBar = document.getElementById('mobileStickyBar');
window.addEventListener('scroll', () => {
  if (window.innerWidth <= 768) {
    mobileStickyBar.classList.toggle('visible', window.scrollY > 600);
  }
}, { passive: true });
// ===== FAQ ACCORDION =====
function toggleFAQ(btn) {
  const item = btn.parentElement;
  const wasOpen = item.classList.contains('open');
  // Close all
  document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));
  // Toggle clicked
  if (!wasOpen) item.classList.add('open');
}
// ===== FORM SUBMIT =====
const leadForm = document.getElementById('leadForm');
const toast = document.getElementById('toast');
leadForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const whatsapp = document.getElementById('whatsapp').value.trim();
  if (!name || !whatsapp) {
    alert('Preencha todos os campos');
    return;
  }
  // Show toast
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
  // Reset form
  leadForm.reset();
});
