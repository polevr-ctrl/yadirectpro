/* ========================================
   SCRIPT.JS — ЯДиректПро
   Animations: particles, scroll reveal,
   counters, FAQ accordion, navbar, timeline
======================================== */

// ─── 1. NAVBAR scroll effect ───────────────────────────────────────────
const navbar = document.getElementById('navbar');
const burger  = document.getElementById('burger');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// ─── 2. PARTICLES CANVAS ───────────────────────────────────────────────
const canvas = document.getElementById('particles-canvas');
const ctx    = canvas.getContext('2d');

let W, H, particles = [];

function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}

const WORDS = ['CTR', 'CPC', 'ROI', 'CPA', 'CPL', '↑', '₽', '%', '→', '✓'];

class Particle {
  constructor() { this.reset(true); }
  reset(initial = false) {
    this.x    = Math.random() * W;
    this.y    = initial ? Math.random() * H : H + 20;
    this.vy   = -(0.3 + Math.random() * 0.6);
    this.vx   = (Math.random() - 0.5) * 0.3;
    this.alpha = 0;
    this.maxAlpha = 0.08 + Math.random() * 0.12;
    this.size  = 10 + Math.random() * 8;
    this.word  = WORDS[Math.floor(Math.random() * WORDS.length)];
    this.color = Math.random() > 0.7 ? '#FF5C00' : '#ffffff';
    this.life  = 0;
    this.maxLife = 200 + Math.random() * 300;
  }
  update() {
    this.x    += this.vx;
    this.y    += this.vy;
    this.life++;
    const progress = this.life / this.maxLife;
    if (progress < 0.1) {
      this.alpha = (progress / 0.1) * this.maxAlpha;
    } else if (progress > 0.8) {
      this.alpha = ((1 - progress) / 0.2) * this.maxAlpha;
    } else {
      this.alpha = this.maxAlpha;
    }
    if (this.life >= this.maxLife) this.reset();
  }
  draw() {
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle   = this.color;
    ctx.font        = `700 ${this.size}px Inter, sans-serif`;
    ctx.fillText(this.word, this.x, this.y);
  }
}

function initParticles() {
  particles = [];
  for (let i = 0; i < 60; i++) particles.push(new Particle());
}

function animateParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  ctx.globalAlpha = 1;
  requestAnimationFrame(animateParticles);
}

resizeCanvas();
initParticles();
animateParticles();
window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });

// ─── 3. SCROLL REVEAL ──────────────────────────────────────────────────
function createObserver(selector, delay = 0) {
  const els = document.querySelectorAll(selector);
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay + i * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => observer.observe(el));
}

createObserver('.reveal-up');
createObserver('.reveal-left');
createObserver('.reveal-right');

// ─── 4. COUNTER ANIMATION ──────────────────────────────────────────────
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start = performance.now();

  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

// ─── 5. FAQ ACCORDION ──────────────────────────────────────────────────
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');

    // close all
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));

    // open clicked if it was closed
    if (!isOpen) item.classList.add('open');
  });
});

// ─── 6. TIMELINE LINE ANIMATION ────────────────────────────────────────
const timelineLine = document.getElementById('timeline-line');
if (timelineLine) {
  const tlObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => timelineLine.classList.add('animated'), 200);
        tlObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  tlObserver.observe(timelineLine);
}

// ─── 7. CASE CARDS — touch support (flip on tap) ───────────────────────
document.querySelectorAll('.case-card').forEach(card => {
  let isFlipped = false;
  
  card.addEventListener('click', function(e) {
    // Не открывать ссылки внутри карточки
    if (e.target.closest('a')) return;
    
    if (isFlipped) {
      card.classList.remove('flipped');
      isFlipped = false;
    } else {
      card.classList.add('flipped');
      isFlipped = true;
    }
  });
});

const style = document.createElement('style');
style.textContent = `
  .case-card {
    perspective: 1000px;
    cursor: pointer;
  }
  
  .case-front, .case-back {
    transition: transform 0.6s ease-in-out;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
  }
  
  .case-back {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    transform: rotateY(180deg);
  }
  
  .case-card.flipped .case-front {
    transform: rotateY(-180deg);
  }
  
  .case-card.flipped .case-back {
    transform: rotateY(0deg);
  }
`;
document.head.appendChild(style);
  .case-card {
    perspective: 1000px;
  }
  .case-card.flipped .case-front {
    transform: rotateY(-180deg);
    opacity: 0;
    pointer-events: none;
  }
  .case-card.flipped .case-back {
    transform: rotateY(0deg);
    opacity: 1;
    pointer-events: auto;
  }
  .case-front, .case-back {
    transition: all 0.6s ease-in-out;
  }
`;
document.head.appendChild(style);
  
  card.style.cursor = 'pointer';
  card.style.touchAction = 'manipulation';
});

const oldStyles = Array.from(document.querySelectorAll('style')).filter(s => 
  s.textContent.includes('case-card.flipped')
);
oldStyles.forEach(s => s.remove());

// ─── 8. FORM SUBMIT ────────────────────────────────────────────────────
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.form-btn');
    btn.textContent = '✅ Заявка отправлена! Роман скоро свяжется';
    btn.style.background = 'linear-gradient(135deg,#00C851,#007E33)';
    btn.disabled = true;
    form.reset();
  });
}

// ─── 9. SMOOTH NAV LINKS CLOSE on click ────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// ─── 10. HERO GRADIENT GLOW on mouse move ──────────────────────────────
const hero = document.querySelector('.hero');
if (hero) {
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width)  * 100;
    const y = ((e.clientY - rect.top)  / rect.height) * 100;
    hero.style.background =
      `radial-gradient(ellipse at ${x}% ${y}%,
        rgba(255,92,0,0.08) 0%,
        rgba(10,10,15,0) 60%)`;
  });
  hero.addEventListener('mouseleave', () => {
    hero.style.background = '';
  });
}
