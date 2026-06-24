// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Subtle parallax on background glows
const glows = document.querySelectorAll('.bg-glow');
window.addEventListener('pointermove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 2;
  const y = (e.clientY / window.innerHeight - 0.5) * 2;
  glows.forEach((g, i) => {
    const f = i === 0 ? 25 : -25;
    g.style.transform = `translate3d(${x * f}px, ${y * f}px, 0)`;
  });
}, { passive: true });

// Tiny ripple on CTA click
const cta = document.getElementById('cta');
cta?.addEventListener('click', (e) => {
  const rect = cta.getBoundingClientRect();
  const r = document.createElement('span');
  const size = Math.max(rect.width, rect.height);
  Object.assign(r.style, {
    position: 'absolute',
    left: `${e.clientX - rect.left - size / 2}px`,
    top: `${e.clientY - rect.top - size / 2}px`,
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: '50%',
    background: 'rgba(255,255,255,.35)',
    transform: 'scale(0)',
    opacity: '1',
    pointerEvents: 'none',
    transition: 'transform .6s ease, opacity .8s ease',
    zIndex: '-1',
  });
  cta.appendChild(r);
  requestAnimationFrame(() => { r.style.transform = 'scale(2.4)'; r.style.opacity = '0'; });
  setTimeout(() => r.remove(), 800);
});
