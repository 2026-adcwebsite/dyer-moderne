// =========================================================
// PortaProfi Albania — Interactions
// =========================================================

// ---- Mobile Hamburger Menu ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
  });

  // Close menu on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
    });
  });
}

// ---- Pricing Tabs ----
const priceTabs = document.querySelectorAll('.price-tab');
const priceLists = document.querySelectorAll('.price-list');

priceTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const cat = tab.dataset.cat;
    
    priceTabs.forEach(t => t.classList.remove('active'));
    priceLists.forEach(l => l.classList.remove('active'));
    
    tab.classList.add('active');
    const targetList = document.querySelector(`.price-list[data-cat="${cat}"]`);
    if (targetList) targetList.classList.add('active');
  });
});

// ---- Scroll Reveal Animation ----
const revealElements = document.querySelectorAll('.service-card, .project-card, .testi, .for-card, .big-stat, .cf-item');
revealElements.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 60);
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -60px 0px'
});

revealElements.forEach(el => observer.observe(el));

// ---- Smooth scroll offset for sticky nav ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target && this.getAttribute('href') !== '#') {
      e.preventDefault();
      const navHeight = document.querySelector('.nav').offsetHeight;
      const top = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- Hide marquee on scroll down ----
let lastScroll = 0;
const marquee = document.querySelector('.marquee-bar');
window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  if (marquee) {
    if (currentScroll > 200 && currentScroll > lastScroll) {
      marquee.style.maxHeight = '0';
      marquee.style.padding = '0';
      marquee.style.borderWidth = '0';
      marquee.style.overflow = 'hidden';
      marquee.style.transition = 'all 0.4s ease';
    }
  }
  lastScroll = currentScroll;
});
