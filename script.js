// ── Scroll Reveal ──
const reveals = document.querySelectorAll(
  '.card, .step, .why-list li, .final-cta-content > *'
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
);

reveals.forEach((el) => {
  el.classList.add('reveal');
  observer.observe(el);
});

// ── Stagger cards ──
document.querySelectorAll('.card').forEach((el, i) => {
  el.style.transitionDelay = `${i * 80}ms`;
});

document.querySelectorAll('.step').forEach((el, i) => {
  el.style.transitionDelay = `${i * 100}ms`;
});

// ── Marquee duplicate (seamless loop) ──
const strip = document.querySelector('.callout-strip p');
if (strip) {
  strip.textContent = strip.textContent + '  ·  ' + strip.textContent;
}

// ── Easter egg: click ball to make it spin fast ──
const ballWrap = document.querySelector('.ball-wrap');
if (ballWrap) {
  ballWrap.style.cursor = 'pointer';
  ballWrap.addEventListener('click', () => {
    const ball = ballWrap.querySelector('.volleyball');
    ball.style.animation = 'none';
    void ball.offsetWidth; // reflow
    ball.style.animation = 'spinFast .6s linear 3, heroball 4s ease-in-out infinite';
  });
}

// Inject @keyframes spinFast dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes spinFast {
    from { transform: rotate(0deg) scale(1.1); }
    to   { transform: rotate(360deg) scale(1.1); }
  }
`;
document.head.appendChild(style);
