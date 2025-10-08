// ========== Smooth Scroll for Navbar Links ==========
document.querySelectorAll('a.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    const offset = 70; // Offset for sticky navbar
    const bodyRect = document.body.getBoundingClientRect().top;
    const targetRect = target.getBoundingClientRect().top;
    const targetPosition = targetRect - bodyRect - offset;

    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  });
});

// ========== Lightbox for Gallery ==========
const lightboxModal = document.getElementById('lightboxModal');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxOverlay = document.getElementById('lightboxOverlay');

document.querySelectorAll('#gallery img').forEach(img => {
  img.style.cursor = 'pointer';
  img.addEventListener('click', () => {
    lightboxImage.src = img.src;
    lightboxModal.classList.add('show');
    lightboxOverlay.classList.add('active');
  });
});

// Close lightbox
lightboxOverlay.addEventListener('click', () => {
  lightboxModal.classList.remove('show');
  lightboxOverlay.classList.remove('active');
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    lightboxModal.classList.remove('show');
    lightboxOverlay.classList.remove('active');
  }
});

// ========== Contact Form Validation & Toast ==========
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e){
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if(!name || !email || !message){
    showToast('Please fill all fields correctly.', 'error');
    return;
  }

  // Simulate sending message
  showToast('Message sent successfully!', 'success');
  this.reset();
});

// ========== Toast Notification ==========
function showToast(message, type){
  const toast = document.createElement('div');
  toast.className = `custom-toast ${type}`;
  toast.innerText = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add('show'), 100);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
