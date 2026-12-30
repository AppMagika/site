(() => {
  // Mobile navigation drawer
  const toggleBtn = document.querySelector('[data-nav-toggle]');
  const navMenu = document.querySelector('[data-nav-menu]');

  if (toggleBtn && navMenu) {
    const closeMenu = () => {
      navMenu.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    };

    toggleBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
        closeMenu();
        toggleBtn.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        navMenu.classList.contains('is-open') &&
        !navMenu.contains(event.target) &&
        !toggleBtn.contains(event.target)
      ) {
        closeMenu();
      }
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  // Copy email button on /contatti/
  const copyBtn = document.querySelector('[data-copy-email]');
  const feedbackEl = document.querySelector('[data-copy-feedback]');

  if (copyBtn && feedbackEl) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-copy-email') || 'magic.app.support@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        feedbackEl.textContent = 'Indirizzo copiato negli appunti!';
      } catch {
        feedbackEl.textContent = `Copia manuale: ${email}`;
      }
      window.setTimeout(() => {
        feedbackEl.textContent = '';
      }, 3500);
    });
  }
})();
