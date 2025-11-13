
// script.js - simple interactions
document.addEventListener('DOMContentLoaded', ()=>{
  // modal logic
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modal-img');
  document.querySelectorAll('.zoomable').forEach(img=>{
    img.addEventListener('click', ()=>{
      modalImg.src = img.src;
      modal.classList.add('open');
    });
  });
  modal.addEventListener('click', ()=> modal.classList.remove('open'));

  // simple fade-in on scroll
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting) e.target.style.opacity = 1;
    });
  }, {threshold:0.15});
  document.querySelectorAll('.card, .trip-hero, .hero').forEach(el=>{
    el.style.transition = 'opacity .9s ease-out, transform .6s ease-out';
    el.style.opacity = 0;
    observer.observe(el);
  });
});
