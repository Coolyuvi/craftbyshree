const WHATSAPP_NUMBER = '919029146070';
const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
if (menuButton && mainNav) {
  menuButton.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'मेन्यू बंद करा' : 'मेन्यू उघडा');
  });
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false');
  }));
}
document.querySelectorAll('[data-year]').forEach(node => node.textContent = new Date().getFullYear());
const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox?.querySelector('img');
function openLightbox(src, alt='CraftbyShree फोटो') {
  if (!lightbox || !lightboxImage) return;
  lightboxImage.src = src; lightboxImage.alt = alt;
  lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  if (!lightbox || !lightboxImage) return;
  lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = ''; document.body.style.overflow = '';
}
document.querySelectorAll('[data-lightbox]').forEach(button => button.addEventListener('click', () => {
  const src = button.getAttribute('data-lightbox');
  const img = button.querySelector('img');
  openLightbox(src, img?.alt || 'CraftbyShree फोटो');
}));
lightbox?.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });
async function shareWebsite() {
  const shareData = { title: 'CraftbyShree – मराठी पारंपरिक कलाकृती', text: 'CraftbyShree चे रुखवत, फुलांचे दागिने आणि ओटी रुमाल यांचे सुंदर कलेक्शन पाहा:', url: window.location.href };
  if (navigator.share) { try { await navigator.share(shareData); return; } catch (error) { if (error.name === 'AbortError') return; } }
  const message = `${shareData.text} ${shareData.url}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
}
document.querySelectorAll('[data-share]').forEach(button => button.addEventListener('click', shareWebsite));
