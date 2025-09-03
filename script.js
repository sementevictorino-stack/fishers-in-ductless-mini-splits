// Floating CTA and smooth scroll for nav links

document.addEventListener('DOMContentLoaded', function() {
  // Smooth scroll for nav links
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Floating CTA click scrolls to estimate
  document.querySelector('.floating-cta a').addEventListener('click', function(e) {
    // Allow default tel: behavior
  });

  // Simple form handler (no backend)
  const form = document.querySelector('.estimate-form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you! We have received your request and will contact you soon.');
      form.reset();
    });
  }
});
