// ===== Alma da Mata — interações suaves =====

document.addEventListener('DOMContentLoaded', function () {
  // Fade-in suave ao rolar
  const elements = document.querySelectorAll('section, .step, .cta-anamnese');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach(function (el) {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }

  // Sombra no header ao rolar
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 10) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }
});