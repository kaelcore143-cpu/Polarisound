// Script del Menú Móvil
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const openIcon = document.getElementById('menu-open-icon');
  const closeIcon = document.getElementById('menu-close-icon');

  menu.classList.toggle('hidden');
  menu.classList.toggle('flex');

  openIcon.classList.toggle('hidden');
  closeIcon.classList.toggle('hidden');

  if(menu.classList.contains('flex')) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
}

// Script del Lightbox
function openLightbox(src, caption) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');
  img.src = src; cap.innerText = caption; lb.classList.remove('hidden');
  setTimeout(() => { lb.classList.remove('opacity-0'); img.classList.remove('scale-95'); img.classList.add('scale-100'); cap.classList.remove('opacity-0'); cap.classList.add('opacity-100'); }, 10);
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');
  lb.classList.add('opacity-0'); img.classList.remove('scale-100'); img.classList.add('scale-95'); cap.classList.remove('opacity-100'); cap.classList.add('opacity-0');
  setTimeout(() => { lb.classList.add('hidden'); img.src = ''; cap.innerText = ''; }, 300);
  document.body.style.overflow = '';
}

// Script de Animación de Scroll (Cascada)
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const index = Array.from(entry.target.parentElement.children).indexOf(entry.target);
      const delay = (index % 3) * 150;
      entry.target.style.transitionDelay = `${delay}ms`;
      entry.target.classList.add('is-visible');
    } else {
      entry.target.style.transitionDelay = '0ms';
      entry.target.classList.remove('is-visible');
    }
  });
}, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

document.querySelectorAll('.scroll-reveal').forEach((el) => {
  observer.observe(el);
});
