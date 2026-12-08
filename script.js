'use strict';
// Public contact details are intentionally opt-in. Add your personal (not employer)
// address or LinkedIn profile URL when ready to make them visible on the site.
const CONTACT = {
  email: '',             // Example: 'hello@your-personal-email.com'
  linkedin: ''           // Example: 'https://www.linkedin.com/in/your-username/'
};

const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  mobileNav.hidden = isOpen;
});
mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileNav.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}));

const progress = document.querySelector('#scroll-progress');
let scheduled = false;
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? Math.min(100, window.scrollY / max * 100) : 0}%`;
  scheduled = false;
}
window.addEventListener('scroll', () => {
  if (!scheduled) { scheduled = true; requestAnimationFrame(updateProgress); }
}, {passive: true});
updateProgress();

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px 30px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
}

document.querySelector('#year').textContent = String(new Date().getFullYear());
const contactActions = document.querySelector('#contact-actions');
const contactNote = document.querySelector('#contact-note');
function addContactLink(label, href) {
  const el = document.createElement('a');
  el.className = 'btn btn-outline';
  el.textContent = label + ' ↗';
  el.href = href;
  if (/^https:\/\//.test(href)) { el.target = '_blank'; el.rel = 'noopener noreferrer'; }
  contactActions.prepend(el);
}
if (CONTACT.email) addContactLink('Send an email', 'mailto:' + CONTACT.email);
if (CONTACT.linkedin) addContactLink('Connect on LinkedIn', CONTACT.linkedin);
if (CONTACT.email || CONTACT.linkedin) contactNote.textContent = 'I welcome relevant conversations about customer success, operations, and leadership opportunities.';

document.querySelector('#copy-site').addEventListener('click', async () => {
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText(location.href.split('#')[0]);
    status.textContent = 'Portfolio link copied!';
  } catch (_) {
    status.textContent = 'Copy the URL from your browser address bar to share.';
  }
});
