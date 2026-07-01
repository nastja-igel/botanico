// BOTÁNICO — "From Plant to Perfume" scroll-driven story

document.addEventListener('DOMContentLoaded', () => {
  const steps = document.querySelectorAll('.p2p-step');
  const stages = document.querySelectorAll('.p2p-stage');
  if (!steps.length || !stages.length) return;

  const activate = (index) => {
    steps.forEach(s => s.classList.toggle('active', Number(s.dataset.step) === index));
    stages.forEach(s => s.classList.toggle('active', Number(s.dataset.stage) === index));
  };

  activate(0);

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          activate(Number(entry.target.dataset.step));
        }
      });
    }, { threshold: 0.55 });
    steps.forEach(step => io.observe(step));
  }
});
