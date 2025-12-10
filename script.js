// Basic interactive behavior: menu toggle, project modal, contact validation
document.addEventListener('DOMContentLoaded', () => {
  // year
  document.getElementById('year').textContent = new Date().getFullYear();

  // mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const siteNav = document.getElementById('site-nav');
  navToggle.addEventListener('click', () => {
    const open = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!open));
    siteNav.style.display = open ? '' : 'flex';
  });

  // projects: open modal with card data
  const modal = document.getElementById('modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalTech = document.getElementById('modal-tech');
  const modalLinks = document.getElementById('modal-links');
  const modalClose = document.getElementById('modal-close');

  document.getElementById('projects-grid').addEventListener('click', (e) => {
    const card = e.target.closest('.project-card');
    if (!card) return;
    const data = JSON.parse(card.dataset.project || '{}');
    modalTitle.textContent = data.title || 'Project';
    modalDesc.textContent = data.desc || '';
    modalTech.textContent = (data.tech || []).join(', ');
    modalLinks.innerHTML = '';
    if (data.demo) modalLinks.innerHTML += `<a href="${data.demo}" target="_blank" rel="noopener">Live</a> `;
    if (data.source) modalLinks.innerHTML += `<a href="${data.source}" target="_blank" rel="noopener">Source</a>`;
    openModal();
  });

  function openModal(){
    modal.setAttribute('aria-hidden','false');
    // trap focus simply by focusing close button
    modalClose.focus();
  }
  function closeModal(){
    modal.setAttribute('aria-hidden','true');
  }
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal(); });

  // simple contact form validation
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fm = new FormData(form);
    const name = (fm.get('name') || '').toString().trim();
    const email = (fm.get('email') || '').toString().trim();
    const message = (fm.get('message') || '').toString().trim();
    if (!name || !email || !message) {
      status.textContent = 'Please fill in all fields.';
      status.style.color = 'crimson';
      return;
    }
    // naive email check
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      status.textContent = 'Please enter a valid email.';
      status.style.color = 'crimson';
      return;
    }
    // no server: simulate success
    status.textContent = 'Thanks! Your message has been prepared — open your email app to send or use the mailto fallback.';
    status.style.color = 'green';

    // fallback mailto link that opens user's email client
    const mailto = `mailto:youremail@example.com?subject=${encodeURIComponent('Portfolio contact from ' + name)}&body=${encodeURIComponent(message + '\n\n— ' + name + ' (' + email + ')')}`;
    // open in new tab (let user send)
    window.open(mailto, '_blank');
    form.reset();
  });
});
