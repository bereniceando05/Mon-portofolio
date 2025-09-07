
document.addEventListener('DOMContentLoaded', function () {
	
  const modal = document.getElementById('projectModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const closeBtn = modal.querySelector('.modal-close');

  document.querySelectorAll('.open-project').forEach(btn => {
    btn.addEventListener('click', function () {
      const title = this.dataset.title || 'Projet';
      const desc  = this.dataset.desc || 'Description indisponible.';
      modalTitle.textContent = title;
      modalDesc.textContent = desc;
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  closeBtn.addEventListener('click', () => modal.setAttribute('aria-hidden', 'true'));
  modal.addEventListener('click', e => { if (e.target === modal) modal.setAttribute('aria-hidden','true') });

  const form = document.getElementById('contactForm');
  const msg = document.getElementById('formMsg');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      msg.style.color = 'crimson';
      msg.textContent = 'Merci de remplir tous les champs.';
      return;
    }
    const mailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!mailRegex.test(email)) {
      msg.style.color = 'crimson';
      msg.textContent = 'Adresse e-mail invalide.';
      return;
    }

    msg.style.color = 'green';
    msg.textContent = 'Message envoyé — merci ! (simulation)';
    form.reset();

  });
});

