const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  });
});

// Subtle pointer-driven 3D tilt on the profile card; disabled on touch/reduced-motion.
const visual = document.getElementById('heroVisual');
const card = document.getElementById('profileCard');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (visual && card && !reduceMotion && window.matchMedia('(pointer: fine)').matches) {
  visual.addEventListener('pointermove', (event) => {
    const bounds = visual.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    card.style.transform = `rotateY(${-10 + x * 12}deg) rotateX(${4 - y * 10}deg) translateY(-2px)`;
  });
  visual.addEventListener('pointerleave', () => {
    card.style.transform = 'rotateY(-10deg) rotateX(4deg)';
  });
}
