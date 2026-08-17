// Le Plus Grand Des Secrets - Site Interactions
document.addEventListener('DOMContentLoaded', () => {
  // Navbar scroll effect
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if(window.scrollY > 50){
      navbar.style.background = 'rgba(10,10,10,0.98)';
      navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
    } else {
      navbar.style.background = 'rgba(10,10,10,0.9)';
      navbar.style.boxShadow = 'none';
    }
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.querySelector('.lightbox-img');
  const closeBtn = document.querySelector('.lightbox-close');
  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const src = item.getAttribute('data-src');
      lightboxImg.src = src;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox(){
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if(e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape') closeLightbox();
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });

  // Equation typewriter effect Hero
  const equation = document.querySelector('.hero-equation');
  if(equation){
    const text = equation.textContent;
    equation.textContent = '';
    let i=0;
    function type(){
      if(i < text.length){
        equation.textContent += text.charAt(i);
        i++;
        setTimeout(type, 40);
      }
    }
    setTimeout(type, 800);
  }

  // Intersection Observer for animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {threshold:0.15});

  document.querySelectorAll('.tri-card, .dossier-card, .quote-card, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Countdown to 2034 easter egg in console
  console.log('%c 6×7×6×7×10 = 17640 ', 'background:#D4AF37;color:#0A0A0A;font-size:20px;font-weight:bold;padding:4px 8px');
  console.log('%c 2034-394 = 1640 → Josaphat // 2 Chroniques 20 ', 'color:#C2A878;font-family:monospace');
  console.log('%c Si vous lisez ceci, vous êtes déjà un Gardien. ', 'color:#D4AF37;font-style:italic');
});
