// ============================================================
//  SwiftMove Logistics — Global JavaScript
// ============================================================

// Nav scroll shadow
window.addEventListener('scroll', () => {
  document.getElementById('navbar')?.classList.toggle('scrolled', window.scrollY > 20);
});

// Mobile hamburger
function toggleNav() {
  document.getElementById('navLinks')?.classList.toggle('open');
}
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => document.getElementById('navLinks')?.classList.remove('open'));
  });

  // Mark active nav link based on current page filename
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === 'index.html' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // Intersection observer for fade-in
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
});

// Track modal
function openTrackModal(id) {
  const val = id || document.getElementById('mainTrackInput')?.value || 'SW-2025-8834';
  const el = document.getElementById('modalTrackId');
  if (el) el.textContent = val;
  document.getElementById('trackModal')?.classList.add('open');
}
function closeTrackModal() {
  document.getElementById('trackModal')?.classList.remove('open');
}
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('trackModal')?.addEventListener('click', function(e) {
    if (e.target === this) closeTrackModal();
  });
});

// Booking confirm
function bookingConfirm() {
  const id = 'SW-2025-' + Math.floor(1000 + Math.random() * 9000);
  alert('✅ Booking Request Received!\n\nThank you! Our team will confirm within 15 minutes via call or WhatsApp.\n\nYour Tracking ID: ' + id);
}
