export function triggerLanternSparkles() {
  const container = document.createElement('div');
  container.style.position = 'fixed';
  container.style.inset = '0';
  container.style.pointerEvents = 'none';
  container.style.zIndex = '9999';
  document.body.appendChild(container);

  const colors = ['#f59e0b', '#fbbf24', '#f43f5e', '#a855f7', '#38bdf8', '#fed7aa'];
  const particleCount = 40;

  for (let i = 0; i < particleCount; i++) {
    const p = document.createElement('div');
    const size = 6 + Math.random() * 8;
    p.style.position = 'absolute';
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.borderRadius = Math.random() > 0.5 ? '50%' : '3px';
    p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    p.style.boxShadow = `0 0 10px ${p.style.backgroundColor}`;
    p.style.left = '50%';
    p.style.top = '50%';
    p.style.opacity = '1';
    p.style.transition = 'all 1.2s cubic-bezier(0.1, 0.8, 0.3, 1)';

    container.appendChild(p);

    const angle = Math.random() * Math.PI * 2;
    const velocity = 80 + Math.random() * 220;
    const tx = Math.cos(angle) * velocity;
    const ty = Math.sin(angle) * velocity - 40;

    requestAnimationFrame(() => {
      p.style.transform = `translate(${tx}px, ${ty}px) scale(0)`;
      p.style.opacity = '0';
    });
  }

  setTimeout(() => {
    container.remove();
  }, 1400);
}
