
// Navbar mudança ao rolar
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  if(window.scrollY > 50){
    header.classList.remove('transparent');
    header.classList.add('solid');
  }else{
    header.classList.remove('solid');
    header.classList.add('transparent');
  }
});

// Modal
const modal = document.getElementById('modal');
document.getElementById('cta-btn').onclick = () => modal.style.display = 'flex';
document.getElementById('close-modal').onclick = () => modal.style.display = 'none';
window.onclick = e => { if(e.target == modal) modal.style.display='none'; }

// Cards animation on scroll
const cards = document.querySelectorAll('.service-card');
const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
    }
  });
}, {threshold:0.3});
cards.forEach(card => observer.observe(card));

// Parallax Hero
window.addEventListener('scroll', ()=>{
  const hero = document.querySelector('.hero');
  hero.style.backgroundPositionY = -(window.scrollY * 0.3) + "px";
});
